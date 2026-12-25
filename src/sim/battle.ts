import { Rng } from './rng';
import { SITES, Site, site, terrainFor } from './map';
import { Point, findPath } from './path';
import { HALF, Terrain, clamp, lerp, smooth, soilFor } from './terrain';
import { Battle, BattleEvent, FRAME_DT, FRAME_SIZE, MatchState, Orders, Side, Unit, UnitOrder, other } from './types';
import { DriveState, MARS_G, Spec, WEAPONS, Weapon, driveStep, gradeability, slipFor, specOf, traction } from './vehicle';

export const BATTLE_SECONDS = 45;
const DT = 0.1;
export const CAPTURE_RADIUS = 58;
const CAPTURE_TIME = 4;
export const READ_RADIUS = 210;
/** Ride limit in m/s for each kind of order. */
export const PACE: Record<string, number> = { move: 14, assault: 19, sneak: 8.5, raid: 15, retreat: 16, hold: 0 };

interface Actor {
  u: Unit;
  spec: Spec;
  w: Weapon;
  drive: DriveState;
  order: UnitOrder;
  path: Point[];
  at: number;
  origin: Point;
  goal: Site | null;
  turret: number;
  cool: number;
  phase: 'go' | 'work' | 'home' | 'stay';
  work: number;
  retreating: boolean;
  /** Seconds of remaining visibility to the other side. */
  seen: number;
  everSeen: boolean;
  target: Actor | null;
  arrived: boolean;
  dugIn: number;
  bogged: number;
  underFire: number;
  climb: number;
  driedOut: boolean;
}

const climbCache = new Map<Spec, number>();
/** Steepest climb on average ground. */
export function climbOf(spec: Spec): number {
  let c = climbCache.get(spec);
  if (c === undefined) {
    c = clamp(gradeability(spec.design, soilFor(0.4)), 0.12, 0.75);
    if (climbCache.size > 300) climbCache.clear();
    climbCache.set(spec, c);
  }
  return c;
}

export const angleDiff = (a: number, b: number) => {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};

/** Where the n-th rover sent to a site should park, so they do not stack. */
export function parkingSpot(s: Site, n: number, side: Side): Point {
  const a = (side === 0 ? 2.4 : -0.74) + n * 1.9;
  const r = s.kind === 'hq' ? 46 : 30;
  return [s.x + Math.cos(a) * r, s.z + Math.sin(a) * r];
}

/** How far a rover can be picked out, metres, before terrain is considered. */
export function signature(a: { speed: number; tempK: number; radiatorM2: number; order: string; still: boolean }): number {
  const glow = 0.42 * Math.pow(a.tempK / 480, 4) * (a.radiatorM2 / 7.5);
  const plume = 0.4 * smooth(4, 18, a.speed);
  let s = 0.62 + glow + plume;
  if (a.order === 'sneak') s *= 0.62;
  if (a.still) s *= 0.72;
  return s;
}

export const VISION_BASE = 290;
export const visionAt = (dust: number) => VISION_BASE * (1 - 0.62 * dust);

/** Thin plate lets splinters and near misses in as well: up to 45% more damage, fading out by 16 mm. */
export const splinters = (armor: number) => 1 + 0.45 * (1 - smooth(3, 16, armor));
/** Damage share that gets through armor. */
export const pierce = (pen: number, armor: number) => lerp(0.1, 1, smooth(0.45, 1.35, pen / Math.max(1, armor))) * splinters(armor);

export interface BattleOutcome { battle: Battle; fallen: Side | null }

/**
 * Plays both sets of orders at once. Changes units and sites in `state`.
 * With record = false no frames are kept, which is what the AI uses to look ahead.
 */
export function runBattle(state: MatchState, orders: [Orders, Orders], record = true): BattleOutcome {
  const terrain = terrainFor(state.seed);
  const rng = new Rng(`${state.seed}:battle:${state.turn}`);
  const dust = state.dust[state.turn - 1] ?? 0;
  const cold = dust > 0.55 ? 1 : dust * 0.5;
  const units = state.units.filter((u) => u.hp > 0);
  const events: BattleEvent[] = [];
  const frames: number[] = [];
  const startUnits = record ? units.map((u) => ({ ...u })) : [];
  const parked = new Map<string, number>();
  const holding: Record<string, { side: Side | null; time: number }> = {};
  for (const s of SITES) holding[s.id] = { side: null, time: 0 };
  let fallen: Side | null = null;

  const knownFoes = (side: Side) => Object.values(state.sides[side].intel).filter((i) => i.turn >= state.turn - 1);

  const actors: Actor[] = units.map((u) => {
    const spec = specOf(u.design);
    const order: UnitOrder = u.fixed ? { do: 'hold', to: null } : orders[u.side].units[u.id] ?? { do: 'hold', to: null };
    const climb = climbOf(spec);
    const a: Actor = {
      u, spec, w: WEAPONS[u.design.weapon], order, climb,
      drive: { speed: 0, rpm: spec.idle, gear: 0, load: 0, slip: 0, tempK: u.tempK, store: u.store, hot: false },
      path: [], at: 0, origin: [u.x, u.z], goal: null, turret: u.heading, cool: rng.range(0.2, 1.4),
      phase: 'stay', work: 0, retreating: false, seen: 0, everSeen: false, target: null, arrived: false,
      dugIn: 0, bogged: 0, underFire: 0, driedOut: false,
    };
    if (order.do !== 'hold' && order.to) {
      const s = site(order.to);
      const key = `${u.side}:${s.id}`;
      const n = parked.get(key) ?? 0;
      parked.set(key, n + 1);
      const [px, pz] = parkingSpot(s, n, u.side);
      a.goal = s;
      a.phase = 'go';
      a.path = findPath(terrain, u.x, u.z, px, pz, {
        climb, hide: order.do === 'sneak' ? 3 : order.do === 'raid' ? 1.2 : 0, avoid: knownFoes(u.side),
      });
    }
    return a;
  });
  const alive = (a: Actor) => a.u.hp > 0;
  const incoming: { at: number; from: Actor; to: Actor; hit: boolean; x: number; z: number }[] = [];

  const look = (t: number) => {
    const reach = visionAt(dust);
    for (const a of actors) {
      if (!alive(a)) continue;
      a.seen = Math.max(0, a.seen - 0.5);
      const sig = a.u.fixed ? 1.3 : signature({
        speed: a.drive.speed, tempK: a.drive.tempK, radiatorM2: a.u.design.radiator * a.u.radiator,
        order: a.order.do, still: a.drive.speed < 0.5,
      });
      const ah = terrain.at(a.u.x, a.u.z);
      let spotted = false;
      for (const s of SITES) {
        if (spotted || state.sites[s.id].owner !== other(a.u.side)) continue;
        const range = s.sight * (1 - 0.62 * dust) * sig;
        if (Math.hypot(s.x - a.u.x, s.z - a.u.z) < range && terrain.sees(s.x, s.z, 16, a.u.x, a.u.z, 3)) spotted = true;
      }
      for (const b of actors) {
        if (spotted) break;
        if (b.u.side === a.u.side || !alive(b)) continue;
        const d = Math.hypot(b.u.x - a.u.x, b.u.z - a.u.z);
        const above = clamp((terrain.at(b.u.x, b.u.z) - ah) / 90, 0, 0.5);
        if (d < reach * sig * (1 + above) && (d < 40 || terrain.sees(b.u.x, b.u.z, 5, a.u.x, a.u.z, 3))) spotted = true;
      }
      if (spotted) {
        if (!a.everSeen) {
          a.everSeen = true;
          events.push({ t, k: 'spotted', side: other(a.u.side), unit: a.u.id });
        }
        a.seen = 2.4;
      }
    }
  };

  const faceOf = (a: Actor, fx: number, fz: number): 'front' | 'side' | 'rear' => {
    const off = Math.abs(angleDiff(a.u.heading, Math.atan2(fz - a.u.z, fx - a.u.x)));
    return off < 0.87 ? 'front' : off < 2.2 ? 'side' : 'rear';
  };
  const armorOf = (a: Actor, face: string) =>
    face === 'front' ? a.u.design.armorFront : face === 'side' ? a.u.design.armorSide : a.u.design.armorSide * 0.75;

  const damage = (t: number, from: Actor, to: Actor, amount: number, face: 'front' | 'side' | 'rear' | 'top') => {
    const share = pierce(from.w.pen, armorOf(to, face));
    const dealt = Math.min(to.u.hp, amount * share * rng.range(0.85, 1.15));
    to.u.hp -= dealt;
    to.underFire = 4;
    let broke: string | null = null;
    if (share > 0.45 && !to.u.fixed && to.u.hp > 0) {
      const roll = rng.next() * (30 / Math.max(12, dealt));
      if (roll < 0.1) {
        broke = 'radiator';
        to.u.radiator = Math.max(0.2, to.u.radiator * 0.55);
      } else if (roll < 0.17) {
        broke = 'wheels';
        to.u.mobility = Math.max(0.35, to.u.mobility * 0.65);
      } else if (roll < 0.23) {
        broke = 'gun';
        to.u.gun = Math.max(0.4, to.u.gun * 0.65);
      }
    }
    events.push({ t, k: 'hit', from: from.u.id, to: to.u.id, weapon: from.w.id, damage: dealt, face, pierced: share > 0.45, broke, x: to.u.x, z: to.u.z });
    if (to.u.hp <= 0) {
      to.u.hp = 0;
      from.u.kills++;
      events.push({ t, k: 'kill', from: from.u.id, to: to.u.id, x: to.u.x, z: to.u.z });
    } else if (!to.retreating && !to.u.fixed && to.order.do !== 'assault' && to.order.do !== 'hold' && to.u.hp < to.u.maxHp * 0.28) {
      to.retreating = true;
      to.phase = 'home';
      const home = SITES.filter((s) => state.sites[s.id].owner === to.u.side)
        .sort((p, q) => Math.hypot(p.x - to.u.x, p.z - to.u.z) - Math.hypot(q.x - to.u.x, q.z - to.u.z))
        .find((s) => Math.hypot(s.x - from.u.x, s.z - from.u.z) > 260) ?? site(to.u.side === 0 ? 'Halcyon' : 'Obsidian');
      to.path = findPath(terrain, to.u.x, to.u.z, home.x, home.z, { climb: to.climb, hide: 1.5, avoid: [from.u] });
      to.at = 0;
      events.push({ t, k: 'retreat', unit: to.u.id });
    }
  };

  const hitChance = (a: Actor, b: Actor, d: number): number => {
    const cross = b.drive.speed * Math.abs(Math.sin(angleDiff(b.u.heading, Math.atan2(b.u.z - a.u.z, b.u.x - a.u.x))));
    let p = a.w.accuracy * (1 - 0.5 * (d / a.w.range) ** 2);
    p *= 1 / (1 + cross / (a.w.id === 'mortar' ? 7 : a.w.id === 'missile' ? 60 : 24));
    p *= 1 / (1 + a.drive.speed / (a.w.id === 'missile' ? 40 : 20));
    if (b.dugIn > 3) p *= a.w.indirect ? 0.9 : 0.68;
    if (a.dugIn > 3) p *= 1.12;
    if (a.w.id === 'missile') p *= clamp(b.drive.tempK / 380, 0.72, 1.15) * (1 - 0.55 * dust);
    else p *= 1 - 0.22 * dust;
    const high = terrain.at(a.u.x, a.u.z) - terrain.at(b.u.x, b.u.z);
    p *= 1 + clamp(high / 220, -0.12, 0.18);
    const read = orders[a.u.side].read;
    if (read) {
      const s = site(read);
      if (Math.hypot(s.x - b.u.x, s.z - b.u.z) < READ_RADIUS) p *= 1.3;
    }
    return clamp(p, 0.04, 0.95);
  };

  const canSee = (a: Actor, b: Actor) => terrain.sees(a.u.x, a.u.z, 4.5, b.u.x, b.u.z, 3);

  const chooseTarget = (a: Actor) => {
    let best: Actor | null = null, score = 0;
    for (const b of actors) {
      if (b.u.side === a.u.side || !alive(b) || b.seen <= 0) continue;
      const d = Math.hypot(b.u.x - a.u.x, b.u.z - a.u.z);
      if (d > a.w.range || (a.w.indirect && d < 90)) continue;
      if (!a.w.indirect && !canSee(a, b)) continue;
      const face = a.w.indirect ? 'side' : faceOf(b, a.u.x, a.u.z);
      const expect = hitChance(a, b, d) * a.w.damage * pierce(a.w.pen, armorOf(b, face));
      let s = expect * (1 + 0.8 * (1 - b.u.hp / b.u.maxHp)) + (b === a.target ? expect * 0.25 : 0);
      if (b.u.fixed) s *= 0.75;
      if (b.u.hp < expect * 1.5) s *= 1.4;
      if (s > score) {
        score = s;
        best = b;
      }
    }
    a.target = best;
  };

  const steps = Math.round(BATTLE_SECONDS / DT);
  let nextFrame = 0;
  for (let n = 0; n <= steps; n++) {
    const t = n * DT;
    if (n % 5 === 0) look(t);

    for (let i = 0; i < actors.length; i++) {
      const a = actors[i];
      if (!alive(a)) continue;
      a.underFire = Math.max(0, a.underFire - DT);
      if ((n + i) % 3 === 0) chooseTarget(a);

      // ---- drive
      if (!a.u.fixed) {
        let want = 0;
        const wp = a.path[a.at];
        if ((a.phase === 'go' || a.phase === 'home') && wp) {
          const dx = wp[0] - a.u.x, dz = wp[1] - a.u.z;
          const dist = Math.hypot(dx, dz);
          const last = a.at === a.path.length - 1;
          const heading = Math.atan2(dz, dx);
          const err = angleDiff(a.u.heading, heading);
          const speed = a.drive.speed;
          const turn = Math.min(1.5, (0.55 * MARS_G) / Math.max(2.4, speed));
          a.u.heading += clamp(err, -turn * DT, turn * DT);
          const pace = a.retreating ? PACE.retreat : PACE[a.order.do];
          want = pace * Math.max(0.16, Math.cos(Math.min(1.45, Math.abs(err)))) * a.u.mobility * Math.sqrt(a.u.design.tireR / 0.55);
          if (a.target && a.order.do === 'move' && !a.retreating) want *= 0.42;
          if (last) want = Math.min(want, Math.max(1.5, dist * 0.42));
          if (dist < (last ? 6 : 20)) {
            if (!last) a.at++;
            else if (a.phase === 'go') {
              a.phase = a.order.do === 'raid' ? 'work' : 'stay';
              if (!a.arrived && a.goal) {
                a.arrived = true;
                events.push({ t, k: 'arrive', unit: a.u.id, site: a.goal.id });
              }
            } else a.phase = 'stay';
          }
        } else if (a.phase === 'go' || a.phase === 'home') a.phase = 'stay';
        const hx = Math.cos(a.u.heading), hz = Math.sin(a.u.heading);
        const grade = terrain.gradeAt(a.u.x, a.u.z, hx, hz);
        const soil = terrain.soilAt(a.u.x, a.u.z);
        driveStep(a.spec, a.drive, { target: want, grade, soil, dust, cold, radiator: a.u.radiator }, DT);
        const v = a.drive.speed * DT;
        a.u.x = clamp(a.u.x + hx * v, -HALF + 12, HALF - 12);
        a.u.z = clamp(a.u.z + hz * v, -HALF + 12, HALF - 12);
        a.dugIn = a.drive.speed < 0.3 && a.phase === 'stay' ? a.dugIn + DT * (a.order.do === 'hold' ? 1 : 0.45) : 0;
        if (want > 3 && a.drive.slip > 0.3 && a.drive.speed < 4) {
          a.bogged += DT;
          if (a.bogged > 2.5) {
            events.push({ t, k: 'bogged', unit: a.u.id, slip: a.drive.slip });
            a.bogged = -12;
          }
        } else if (a.bogged > 0) a.bogged = 0;
        if (a.drive.hot && a.spec.tLimit > 0 && !(a as { wasHot?: boolean }).wasHot) {
          events.push({ t, k: 'overheat', unit: a.u.id });
        }
        (a as { wasHot?: boolean }).wasHot = a.drive.hot;
        if (a.drive.store <= 0 && !a.driedOut) {
          a.driedOut = true;
          events.push({ t, k: 'dry', unit: a.u.id });
        }
        if (a.phase === 'work' && a.goal) {
          a.work += DT;
          if (a.work > 3) {
            const st = state.sites[a.goal.id];
            if (st.owner !== a.u.side && st.owner !== null && a.goal.kind !== 'hq') {
              st.wrecked = 2;
              events.push({ t, k: 'wreck', side: a.u.side, site: a.goal.id, from: a.u.id });
            }
            a.phase = 'home';
            a.path = findPath(terrain, a.u.x, a.u.z, a.origin[0], a.origin[1], { climb: a.climb, hide: 1.2, avoid: [] });
            a.at = 0;
          }
        }
      }

      // ---- shoot
      a.cool -= DT * a.u.gun;
      const aim = a.target ? Math.atan2(a.target.u.z - a.u.z, a.target.u.x - a.u.x) : a.u.heading;
      a.turret += clamp(angleDiff(a.turret, aim), -1.9 * DT, 1.9 * DT);
      const quiet = a.order.do === 'sneak' && a.underFire <= 0 && a.phase === 'go';
      if (a.target && alive(a.target) && a.cool <= 0 && a.u.ammo > 0 && !quiet && Math.abs(angleDiff(a.turret, aim)) < 0.09) {
        const b = a.target;
        const d = Math.hypot(b.u.x - a.u.x, b.u.z - a.u.z);
        if (d <= a.w.range && (a.w.indirect || canSee(a, b))) {
          const hit = rng.chance(hitChance(a, b, d));
          const tof = a.w.id === 'mortar' ? 2.6 + d / 260 : d / a.w.velocity;
          // The big gun needs a big bus: an electric rover recharges its capacitors faster.
          const pace = a.w.id === 'rail' && a.u.design.drive === 'electric' ? 0.78 : 1;
          a.cool = a.w.reload * pace * rng.range(0.9, 1.12);
          a.u.ammo--;
          a.seen = 2.4; // The flash gives it away.
          a.drive.tempK += a.w.id === 'cannon' ? 0.7 : a.w.id === 'rail' ? 7 : 1;
          const off = hit ? 0 : rng.range(5, 13) * (rng.chance(0.5) ? 1 : -1);
          const across = aim + Math.PI / 2;
          const lead = b.drive.speed * tof;
          const tx = b.u.x + Math.cos(b.u.heading) * lead + Math.cos(across) * off;
          const tz = b.u.z + Math.sin(b.u.heading) * lead + Math.sin(across) * off;
          events.push({ t, k: 'fire', from: a.u.id, to: b.u.id, weapon: a.w.id, hit, tof, x: a.u.x, z: a.u.z, tx, tz });
          incoming.push({ at: t + tof, from: a, to: b, hit, x: tx, z: tz });
        }
      }
    }

    // ---- shells landing
    for (let i = incoming.length - 1; i >= 0; i--) {
      const s = incoming[i];
      if (s.at > t) continue;
      incoming.splice(i, 1);
      if (s.hit && alive(s.to)) {
        damage(t, s.from, s.to, s.from.w.damage, s.from.w.indirect ? 'top' : faceOf(s.to, s.from.u.x, s.from.u.z));
      } else {
        events.push({ t, k: 'miss', from: s.from.u.id, to: s.to.u.id, weapon: s.from.w.id, x: s.x, z: s.z });
        s.to.underFire = Math.max(s.to.underFire, 2);
      }
      if (s.from.w.splash > 0) {
        for (const o of actors) {
          if (o === s.to || !alive(o) || o.u.side === s.from.u.side) continue;
          const d = Math.hypot(o.u.x - s.x, o.u.z - s.z);
          if (d < s.from.w.splash) damage(t, s.from, o, s.from.w.damage * 0.5 * (1 - d / s.from.w.splash), 'top');
        }
      }
    }

    // ---- keep rovers from overlapping
    if (n % 2 === 0) {
      for (let i = 0; i < actors.length; i++) for (let j = i + 1; j < actors.length; j++) {
        const a = actors[i], b = actors[j];
        if (!alive(a) || !alive(b)) continue;
        const dx = b.u.x - a.u.x, dz = b.u.z - a.u.z;
        const d = Math.hypot(dx, dz);
        if (d > 13 || d < 0.001) continue;
        const push = (13 - d) * 0.12;
        if (!a.u.fixed && a.drive.speed > 0.3) {
          a.u.x -= (dx / d) * push;
          a.u.z -= (dz / d) * push;
        }
        if (!b.u.fixed && b.drive.speed > 0.3) {
          b.u.x += (dx / d) * push;
          b.u.z += (dz / d) * push;
        }
      }
    }

    // ---- taking ground
    if (n % 5 === 0) {
      for (const s of SITES) {
        const here: [number, number] = [0, 0];
        let turret = false;
        for (const a of actors) {
          if (!alive(a)) continue;
          if (Math.hypot(a.u.x - s.x, a.u.z - s.z) > CAPTURE_RADIUS) continue;
          if (a.u.fixed) turret = true;
          if (a.order.do !== 'raid' || a.u.fixed) here[a.u.side]++;
        }
        const st = state.sites[s.id], h = holding[s.id];
        const only: Side | null = here[0] && !here[1] ? 0 : here[1] && !here[0] ? 1 : null;
        if (only === null || only === st.owner || (s.kind === 'hq' && turret)) {
          h.side = null;
          h.time = 0;
          continue;
        }
        if (h.side !== only) {
          h.side = only;
          h.time = 0;
        }
        h.time += DT * 5;
        if (h.time >= (s.kind === 'hq' ? 6 : CAPTURE_TIME)) {
          events.push({ t, k: 'capture', side: only, site: s.id, was: st.owner });
          if (s.kind === 'hq') {
            fallen = st.owner;
            if (fallen !== null) events.push({ t, k: 'hqfall', side: fallen });
          }
          st.owner = only;
          h.side = null;
        }
      }
    }

    if (record && t + 1e-6 >= nextFrame) {
      nextFrame += FRAME_DT;
      for (const a of actors) {
        frames.push(a.u.x, a.u.z, a.u.heading, a.drive.speed, a.drive.rpm, a.drive.load, a.drive.slip, a.drive.tempK,
          a.u.hp, a.turret, a.drive.gear, a.seen > 0 ? 1 : 0, a.drive.store, a.drive.hot ? 1 : 0);
      }
    }
  }

  for (const a of actors) {
    a.u.store = a.drive.store;
    a.u.tempK = a.drive.tempK;
    const mem = state.sides[other(a.u.side)].intel;
    if (!alive(a)) delete mem[a.u.id];
    else if (!a.u.fixed && a.seen > 0) mem[a.u.id] = intelOf(a.u, state.turn);
  }
  const count = actors.length ? frames.length / (actors.length * FRAME_SIZE) : 0;
  return {
    fallen,
    battle: {
      duration: BATTLE_SECONDS, unitIds: units.map((u) => u.id), units: startUnits,
      frames: new Float32Array(frames), frameCount: count, events,
    },
  };
}

export const intelOf = (u: Unit, turn: number) => ({
  id: u.id, name: u.design.name, weapon: u.design.weapon, drive: u.design.drive, x: u.x, z: u.z,
  health: u.hp / u.maxHp, turn,
});

export type { Terrain };
export { slipFor, traction };
