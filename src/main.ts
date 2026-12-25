import './style.css';
import * as THREE from 'three';
import { Stage, Quality } from './render/stage';
import { Battlefield, RibbonSpec, SIDE_HEX, UnitState } from './render/battlefield';
import { Rig } from './render/rig';
import { Director } from './render/director';
import { air } from './render/air';
import { MatchState, Orders, Side, TurnReport, Verb, VERBS } from './sim/types';
import { HQ, SITES, isSite, nearestSite, site } from './sim/map';
import { READ_RADIUS, climbOf, parkingSpot, visionAt } from './sim/battle';
import { findPath, driveTime, Point } from './sim/path';
import { PACE } from './sim/battle';
import { specOf } from './sim/vehicle';
import { Difficulty, START_PARTS, createMatch, emptyOrders, resolveTurn, rovers, viewFor } from './sim/game';
import { HANDICAP, builtInPlan } from './game/commander';
import { recall, saveSettings, settings, store } from './game/settings';
import { Hud, renderTop, siteTip } from './ui/hud';
import { Tags } from './ui/tags';
import { BattleView } from './ui/battleview';
import { endSheet, helpSheet, menuSheet, reportSheet, titleScreen } from './ui/sheets';
import { h, initTips, n0 } from './ui/dom';
import { commanderButton, mindLog, mindPanel, pickerSheet, waitingSheet } from './ui/mind';
import { MindTurn, Staff, blankMind, cameToNothing, think } from './mind/think';
import { Memory, newMemory, plainRadio, remember } from './mind/memory';
import { TEMPERS } from './mind/brief';
import { ask } from './mind/client';
import { GarageView } from './render/garage';
import type { PartName } from './render/rover';
import { GarageUi } from './ui/garage';
import { ProvingUi } from './ui/proving';
import { COURSE, runTrial } from './sim/proving';
import { LabUi } from './ui/lab';
import { startingFleet, isStock, loadDesigns, saveDesigns } from './game/workshop';
import { Design, STOCK, cloneDesign } from './sim/vehicle';
import { Rng } from './sim/rng';

type Phase = 'title' | 'plan' | 'battle' | 'report' | 'end' | 'garage' | 'drive' | 'lab';
interface Saved { v: 1; match: MatchState; difficulty: Difficulty; orders: Orders; history: SavedReport[]; memory?: Memory; minds?: MindTurn[] }
/** History without the bulky recordings. */
type SavedReport = Omit<TurnReport, 'battle'> & { battle?: TurnReport['battle'] };

const SAVE = 'redline.match';
const TITLE_SEED = 'opening';
const root = document.getElementById('ui')!;

class App {
  readonly stage: Stage;
  readonly field: Battlefield;
  readonly rig: Rig;
  readonly tags: Tags;
  readonly director: Director;
  readonly garage: GarageView;
  private hud: Hud;
  phase: Phase = 'title';
  match!: MatchState;
  difficulty: Difficulty = settings.difficulty;
  orders: Orders = emptyOrders();
  selected: string | null = null;
  verb: Verb = 'move';
  readMode = false;
  auto = true;
  private hover: string | null = null;
  private history: TurnReport[] = [];
  private report: TurnReport | null = null;
  private ownersBefore: Record<string, Side | null> = {};
  private battleView: BattleView | null = null;
  /** Karst's planning for one sol. It starts while the player reads the report, to hide the wait. */
  private enemy: { turn: number; who: string; match: MatchState; promise: Promise<MindTurn>; done: MindTurn | null; stop: AbortController; model: string | null; began: number; tokens: number; musing: boolean; attempt: number } | null = null;
  private memory: Memory = newMemory();
  private minds: MindTurn[] = [];
  private overlay: HTMLElement | null = null;
  private paths = new Map<string, { path: Point[]; time: number }>();
  private sightOn = false;
  private statsBox = h('div', { class: 'stats' });
  private last = performance.now();
  private lastDraw = 0;
  frames = 0;
  /** `?fps=2` in the address holds the picture to a slow rate. Used by the automatic play test. */
  private fpsCap = Number(new URLSearchParams(location.search).get('fps')) || 0;

  constructor() {
    initTips();
    const canvas = document.getElementById('view') as HTMLCanvasElement;
    this.stage = new Stage(canvas, settings.quality);
    this.field = new Battlefield(this.stage);
    this.rig = new Rig(this.stage.camera, canvas, (x, z) => this.field.ground.terrain?.at(x, z) ?? 0);
    this.tags = new Tags(this.field);
    this.director = new Director(this.field, this.rig);
    this.garage = new GarageView(this.stage, canvas);
    this.hud = new Hud(this as never);
    this.tags.onSite = (id) => this.clickSite(id);
    this.tags.onUnit = (id) => this.clickUnit(id);
    this.tags.onHover = (id) => {
      this.hover = id;
      if (this.phase === 'plan') this.drawOrders();
    };
    this.rig.onUserMove = () => {
      if (this.phase === 'battle' && this.auto) this.setAuto(false);
    };
    this.field.onEvent = (e) => this.battleView?.say(e);
    this.field.onEnd = () => {
      if (this.phase === 'battle') setTimeout(() => this.phase === 'battle' && this.showReport(), 900);
    };
    canvas.addEventListener('pointerup', (e) => this.clickGround(e));
    window.addEventListener('resize', () => this.stage.resize());
    window.addEventListener('keydown', (e) => this.key(e));
    document.addEventListener('visibilitychange', () => (this.last = performance.now()));
    this.title();
    requestAnimationFrame((t) => this.frame(t));
  }

  // ---------------------------------------------------------------- screens

  private clearUi(): void {
    root.replaceChildren();
    if (settings.showStats) root.append(this.statsBox);
    this.overlay = null;
    this.battleView = null;
  }

  private sunFor(turn: number, dust: number): void {
    // Late afternoon in the northeast, a touch lower each sol, so shadows stay long.
    this.stage.setSun(-0.74 + (turn - 1) * 0.035, 0.235 - (turn - 1) * 0.004, dust);
    void this.field.ground.bake();
  }

  title(): void {
    this.phase = 'title';
    this.enemy?.stop.abort();
    this.enemy = null;
    this.match = createMatch({ seed: TITLE_SEED });
    this.field.load(this.match);
    this.field.setRibbons([]);
    this.field.setRings([]);
    this.field.ground.showSight(null);
    this.field.ground.showLand(null);
    this.sunFor(1, 0.12);
    this.tags.hidden = true;
    const u = rovers(this.match, 0)[0];
    this.rig.enabled = false;
    this.rig.go({ x: u.x - 8, z: u.z - 22, yaw: 2.5, pitch: 0.1, dist: 86 }, true);
    this.clearUi();
    const saved = recall<Saved>(SAVE);
    const who = commanderButton(() => this.open(pickerSheet(() => {
      this.close();
      void who.look();
    })));
    void who.look();
    root.append(...titleScreen({
      canContinue: saved?.v === 1 && saved.match.winner === null ? `Continue, sol ${saved.match.turn}` : null,
      start: () => this.newMatch(), resume: () => this.resume(), help: () => this.openHelp(), quality: (q) => this.setQuality(q), extras: [h('button', { class: 'btn', onclick: () => this.openGarage() }, 'Garage'), h('button', { class: 'btn', onclick: () => this.openLab() }, 'Model Lab')], options: [who.el],
    }));
  }

  setQuality(q: Quality): void {
    saveSettings({ quality: q });
    // Rock counts and shadow sizes are fixed at start-up, so High takes full effect after a reload.
    this.stage.setQuality(q);
  }

  newMatch(seed = Math.random().toString(36).slice(2, 9)): void {
    this.difficulty = settings.difficulty;
    const mine = loadDesigns();
    // Better rovers than stock at the start are paid for, so a fancy fleet is a choice and not a gift.
    const start = startingFleet(mine, START_PARTS);
    this.match = createMatch({ seed, handicap: [1, HANDICAP[this.difficulty]], blueprints: [mine, undefined], fleets: [start.slots.map((i) => mine[i].name), undefined] });
    this.match.sides[0].parts = start.parts;
    this.history = [];
    this.memory = newMemory();
    this.minds = [];
    this.planView = null;
    this.orders = emptyOrders();
    this.field.load(this.match);
    this.planPhase(true);
  }

  private resume(): void {
    const s = recall<Saved>(SAVE);
    if (!s) return this.newMatch();
    this.match = s.match;
    this.difficulty = s.difficulty;
    this.orders = s.orders;
    this.history = s.history as TurnReport[];
    this.memory = s.memory ?? newMemory();
    this.minds = s.minds ?? [];
    this.field.load(this.match);
    this.planPhase(true);
  }

  private save(): void {
    const slim = this.history.map(({ battle: _drop, ...r }) => r);
    store(SAVE, this.match.winner === null ? ({ v: 1, match: this.match, difficulty: this.difficulty, orders: this.orders, history: slim, memory: this.memory, minds: this.minds } satisfies Saved) : null);
  }

  private planPhase(first = false): void {
    this.phase = 'plan';
    this.paths.clear();
    this.field.showState(this.match, 0);
    this.sunFor(this.match.turn, this.match.dust[this.match.turn - 1] ?? 0);
    this.tags.hidden = false;
    this.rig.enabled = true;
    this.clearUi();
    this.keepSensibleOrders();
    const mine = rovers(this.match, 0);
    if (!mine.some((u) => u.id === this.selected)) this.selected = mine[0]?.id ?? null;
    this.verb = 'move';
    this.readMode = false;
    if (first) this.rig.go(this.overview(), true);
    else this.rig.go(this.planView ?? this.overview());
    this.save();
    this.startEnemy();
    this.hud = new Hud(this as never);
    this.hud.mount(root);
    this.drawOrders();
  }

  /** Every site from one base to the other, clear of the side panels. */
  private overview() {
    const w = innerWidth, tall = innerHeight, side = w > 900 ? 1 : 0.15;
    const box = { l: (270 * side + 34) / w, r: 1 - (340 * side + 34) / w, t: 136 / tall, b: 1 - 186 / tall };
    // Turn the map to whatever slant lets the camera come closest: wide screens like it diagonal.
    return [0, 0.15, 0.3, 0.45, 0.6].map((turn) => this.rig.fit(SITES, 2.36 + turn, 0.92, box)).sort((a, b) => a.dist - b.dist)[0];
  }
  /** Where the player left the camera while planning, to come back to. */
  private planView: { x: number; z: number; yaw: number; pitch: number; dist: number } | null = null;

  /** Sets Karst planning this sol, unless it already is. */
  private startEnemy(): void {
    const match = this.match, turn = match.turn;
    if (this.enemy?.match === match && this.enemy.turn === turn) return;
    this.enemy?.stop.abort();
    const who = settings.commander, stop = new AbortController();
    const job: NonNullable<App['enemy']> = { turn, who: JSON.stringify(who), match, promise: null as never, done: null, stop, model: who?.model ?? null, began: Date.now(), tokens: 0, musing: false, attempt: 1 };
    const view = viewFor(match, 1), seed = new Rng(`${match.seed}:radio:${turn}`);
    const alone = (staff: Staff): MindTurn => blankMind(turn, staff.best);
    job.promise = (async () => {
      const staff = await builtInPlan(view, this.difficulty);
      const mind = who ? await think({
        who: { engine: who.engine, model: who.model }, view, memory: this.memory, staff, ask, advice: settings.advice, think: settings.think, timeoutMs: settings.patience * 60000, signal: stop.signal,
        temper: new Rng(match.seed + ':temper').int(TEMPERS.length),
        progress: (tokens, musing, attempt) => Object.assign(job, { tokens, musing, attempt }),
      }) : alone(staff);
      // Every sol has a voice on the radio, whoever is planning.
      mind.radio ||= plainRadio(this.memory, turn, 1, match.sides[1].claim - match.sides[0].claim, (n) => seed.int(n));
      job.done = mind;
      if (this.enemy === job && this.phase === 'plan') this.hud.refreshCommit();
      return mind;
    })();
    this.enemy = job;
  }
  private get thinking(): boolean {
    return !!this.enemy?.model && !this.enemy.done;
  }

  /** Rovers still on their way keep going. Everyone else waits for a new order. */
  private keepSensibleOrders(): void {
    const old = this.orders;
    this.orders = { ...emptyOrders(), power: { ...old.power }, ascent: old.ascent, build: old.build };
    for (const u of rovers(this.match, 0)) {
      const o = old.units[u.id];
      if (!o || o.do === 'hold' || !o.to) continue;
      const s = site(o.to);
      if (Math.hypot(s.x - u.x, s.z - u.z) < 70) continue;
      if (o.do === 'raid' && this.match.sites[o.to].owner !== 1) continue;
      this.orders.units[u.id] = { ...o };
    }
  }

  // ---------------------------------------------------------------- the Model Lab

  private lab: LabUi | null = null;
  openLab(): void {
    this.phase = 'lab';
    this.clearUi();
    this.statsBox.remove();
    this.tags.hidden = true;
    this.stage.rest(true);
    this.lab = new LabUi(() => {
      this.lab = null;
      this.stage.rest(false);
      this.title();
    });
    root.append(this.lab.root);
  }

  // ---------------------------------------------------------------- the Garage

  private garageUi: GarageUi | null = null;
  private proving: ProvingUi | null = null;
  private climbing = false;
  private shop = { designs: [] as Design[], slot: 1, part: null as PartName | null, open: true, inMatch: false };

  /** Opens the Garage over the title or over a sol being planned. */
  openGarage(): void {
    this.shop.inMatch = this.phase === 'plan';
    this.shop.designs = this.shop.inMatch ? this.match.sides[0].blueprints.map(cloneDesign) : loadDesigns();
    this.shop.part = null;
    this.shop.open = true;
    if (this.shop.inMatch) this.planView = this.rig.view;
    this.showGarage(true);
  }
  private showGarage(fresh: boolean): void {
    this.phase = 'garage';
    this.clearUi();
    this.tags.hidden = true;
    this.rig.enabled = false;
    // The rover stands on the pad at Halcyon, with the base behind it.
    this.field.load({ ...createMatch({ seed: TITLE_SEED }), units: [] });
    this.field.setRibbons([]);
    this.field.setRings([]);
    this.field.ground.showSight(null);
    this.field.ground.showLand(null);
    // Its own low sun, to one side of the camera, so every part has a lit face and a dark one.
    this.stage.setSun(0.12, 0.3, 0.1);
    void this.field.ground.bake();
    const hq = site(HQ[0]), x = hq.x + 20, z = hq.z - 65, shop = this.shop;
    this.garage.setDesign(shop.designs[shop.slot]);
    this.garage.enter(x, this.field.ground.terrain.at(x, z), z);
    this.garage.wantOpen = shop.open ? 1 : 0;
    if (!fresh) this.garage.select(shop.part);
    const self = this;
    this.garageUi = new GarageUi({
      get designs() { return shop.designs; }, get slot() { return shop.slot; }, get part() { return shop.part; }, get open() { return shop.open; }, inMatch: shop.inMatch,
      pickSlot(i) {
        shop.slot = i;
        self.garage.setDesign(shop.designs[i]);
      },
      pickPart(p) {
        shop.part = p;
        self.garage.select(p);
      },
      setOpen(on) {
        shop.open = on;
        self.garage.wantOpen = on ? 1 : 0;
      },
      changed() {
        self.garage.lastInput = performance.now();
        self.garage.setDesign(shop.designs[shop.slot]);
        self.keepDesigns();
      },
      drive: () => this.testDrive(), done: () => this.closeGarage(),
    });
    root.append(this.garageUi.root);
    this.garage.inset = this.garageUi.insets();
  }
  private keepDesigns(): void {
    saveDesigns(this.shop.designs);
    if (this.shop.inMatch) {
      const was = this.match.sides[0].blueprints.map((b) => b.name);
      this.match.sides[0].blueprints = this.shop.designs.map(cloneDesign);
      const i = this.orders.build ? was.indexOf(this.orders.build) : -1;
      if (i >= 0) this.orders.build = this.shop.designs[i].name;
    }
  }
  private closeGarage(): void {
    this.garage.leave();
    this.garageUi = null;
    if (!this.shop.inMatch) return this.title();
    const orders = this.orders;
    this.field.load(this.match);
    this.planPhase();
    this.orders = orders;
    this.save();
    this.changed();
  }
  private testDrive(): void {
    const d = this.shop.designs[this.shop.slot], stock = STOCK[this.shop.slot];
    const trial = runTrial(cloneDesign(d), stock);
    this.garage.leave();
    this.garageUi = null;
    this.phase = 'drive';
    this.clearUi();
    // From an azimuth no ridge blocks, low and across the slope, so the hill shows its shape.
    this.stage.setSun(COURSE.heading - Math.PI + 0.95, 0.26, 0.06);
    void this.field.ground.bake();
    this.field.speed = 1;
    this.field.startBattle({ battle: trial.battle } as TurnReport, {});
    this.rig.enabled = true;
    this.rig.go({ x: COURSE.x, z: COURSE.z, yaw: COURSE.heading + Math.PI - 0.62, pitch: 0.13, dist: 50 }, true);
    this.climbing = false;
    this.proving = new ProvingUi(this.field, trial, d, isStock(d, this.shop.slot), () => {
      this.stage.camera.clearViewOffset();
      this.proving = null;
      this.field.playing = false;
      this.showGarage(false);
    });
    root.append(this.proving.root);
  }

  // ---------------------------------------------------------------- giving orders

  private route(id: string): { path: Point[]; time: number } | null {
    const o = this.orders.units[id];
    const u = this.match.units.find((x) => x.id === id);
    if (!u || !o || o.do === 'hold' || !o.to) return null;
    const key = `${id}:${o.do}:${o.to}`;
    let r = this.paths.get(key);
    if (!r) {
      const s = site(o.to), T = this.field.ground.terrain, climb = climbOf(specOf(u.design));
      const [px, pz] = parkingSpot(s, 0, 0);
      const known = Object.values(this.match.sides[0].intel).filter((i) => i.turn >= this.match.turn - 1);
      const path = findPath(T, u.x, u.z, px, pz, { climb, hide: o.do === 'sneak' ? 3 : o.do === 'raid' ? 1.2 : 0, avoid: known });
      r = { path, time: driveTime(T, path, u.x, u.z, PACE[o.do], climb) };
      this.paths.set(key, r);
    }
    return r;
  }
  eta(id: string): number | null {
    return this.route(id)?.time ?? null;
  }

  select(id: string | null, look = false): void {
    this.selected = id;
    this.readMode = false;
    const u = this.match.units.find((x) => x.id === id);
    const o = id ? this.orders.units[id] : undefined;
    this.verb = o ? o.do : 'move';
    if (u && look) this.rig.go({ x: u.x, z: u.z, dist: Math.min(this.rig.view.dist, 420) });
    this.changed();
  }
  setVerb(v: Verb): void {
    if (!this.selected) return;
    this.verb = v;
    this.readMode = false;
    const o = this.orders.units[this.selected];
    if (v === 'hold') this.orders.units[this.selected] = { do: 'hold', to: null };
    else if (o?.to && (v !== 'raid' || this.match.sites[o.to].owner === 1)) this.orders.units[this.selected] = { do: v, to: o.to };
    this.changed();
  }
  toggleRead(): void {
    this.readMode = !this.readMode;
    this.changed();
  }
  changed(): void {
    this.hud.refresh();
    this.drawOrders();
  }
  menu(): void {
    this.openMenu();
  }
  enemyLine(): string {
    const e = this.enemy;
    if (e?.done) return 'Karst has sealed its orders';
    return e?.model ? `${e.model} is planning, ${this.waitLine()}` : 'Karst is planning';
  }
  radio(): string {
    return this.enemy?.done?.radio ?? '';
  }
  private waitLine(): string {
    const e = this.enemy;
    if (!e) return '';
    const s = Math.floor((Date.now() - e.began) / 1000), clock = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    if (!e.tokens) return `${clock}, waiting for its first word`;
    return `${clock}, ${e.tokens} tokens ${e.musing ? 'of thinking' : 'written'}${e.attempt > 1 ? ', second try' : ''}`;
  }

  private clickSite(id: string): void {
    if (this.phase !== 'plan' || this.overlay) return;
    if (this.readMode) {
      this.orders.read = this.orders.read === id ? null : id;
      this.readMode = false;
      return this.changed();
    }
    if (!this.selected) return;
    let v = this.verb === 'hold' ? 'move' : this.verb;
    if (v === 'raid' && (this.match.sites[id].owner !== 1 || id === HQ[1])) v = 'move';
    this.verb = v;
    this.orders.units[this.selected] = { do: v, to: id };
    this.changed();
  }
  private clickUnit(id: string): void {
    if (this.phase === 'plan') {
      const u = this.match.units.find((x) => x.id === id);
      if (u && u.side === 0 && !u.fixed) this.select(id);
      else if (u) this.clickSite(nearestSite(u.x, u.z).site.id);
    } else if (this.phase === 'battle') {
      this.setAuto(false);
      this.follow = id;
    }
  }
  private follow: string | null = null;

  private ray = new THREE.Raycaster();
  private clickGround(e: PointerEvent): void {
    if (this.phase !== 'plan' || this.rig.moved > 6 || e.button !== 0 || this.overlay) return;
    this.ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), this.stage.camera);
    // March the ray over the height field: cheaper than testing 130,000 triangles.
    const T = this.field.ground.terrain, p = this.ray.ray.origin.clone(), d = this.ray.ray.direction;
    for (let i = 0; i < 900; i++) {
      p.addScaledVector(d, 4);
      if (Math.abs(p.x) < 800 && Math.abs(p.z) < 800 && p.y < T.at(p.x, p.z)) {
        const u = rovers(this.match, 0).map((x) => ({ x, d: Math.hypot(x.x - p.x, x.z - p.z) })).sort((a, b) => a.d - b.d)[0];
        if (u && u.d < 14) return this.select(u.x.id);
        const n = nearestSite(p.x, p.z);
        if (n.dist < 75) this.clickSite(n.site.id);
        return;
      }
    }
  }

  private drawOrders(): void {
    if (this.phase !== 'plan') return;
    const lines: RibbonSpec[] = this.field.supplyRibbons(this.match);
    for (const u of rovers(this.match, 0)) {
      const r = this.route(u.id);
      if (!r) continue;
      const on = u.id === this.selected;
      lines.push({ points: [[u.x, u.z], ...r.path], color: SIDE_HEX[0], width: on ? 3 : 2, dash: this.orders.units[u.id].do === 'sneak' ? 9 : 22, arrow: true, alpha: on ? 0.95 : 0.6 });
    }
    this.field.setRibbons(lines);
    const rings: Parameters<Battlefield['setRings']>[0] = [];
    const sel = this.match.units.find((x) => x.id === this.selected);
    if (sel) rings.push({ x: sel.x, z: sel.z, r: 13, color: SIDE_HEX[0], alpha: 0.95 });
    if (this.orders.read) {
      const s = site(this.orders.read);
      rings.push({ x: s.x, z: s.z, r: 62, color: SIDE_HEX[1], alpha: 0.9, width: 2 }, { x: s.x, z: s.z, r: READ_RADIUS, color: SIDE_HEX[1], alpha: 0.4, dash: 20 });
    }
    if (this.hover && isSite(this.hover)) {
      const s = site(this.hover);
      rings.push({ x: s.x, z: s.z, r: 58, color: 0xf2eadf, alpha: 0.7 });
    }
    this.field.setRings(rings);
    this.field.ground.showLand(Object.fromEntries(SITES.map((s) => [s.id, this.match.sites[s.id].owner])));
    for (const s of SITES) {
      this.tags.setNote(s.id, this.match.sites[s.id].wrecked > 0 ? 'sabotaged' : '');
      this.tags.setTip(s.id, siteTip(this.match, s.id));
    }
    this.showSight();
  }

  private showSight(): void {
    const u = this.match.units.find((x) => x.id === this.selected);
    if (!this.sightOn || !u || this.phase !== 'plan') return this.field.ground.showSight(null);
    this.field.ground.showSight({ x: u.x, z: u.z, eye: 5, range: visionAt(this.match.dust[this.match.turn - 1] ?? 0) });
  }

  // ---------------------------------------------------------------- playing it out

  private busy = false;
  async execute(): Promise<void> {
    if (this.phase !== 'plan' || this.busy || !this.enemy) return;
    this.busy = true;
    try {
      const job = this.enemy;
      if (!job.done && job.model) {
        let back = false;
        this.open(waitingSheet({ model: job.model, status: () => this.waitLine(), giveUp: () => job.stop.abort(), back: () => {
          back = true;
          this.close();
        } }));
        const sheet = this.overlay;
        while (!job.done && !back && this.overlay === sheet) await Promise.race([job.promise, new Promise((r) => setTimeout(r, 150))]);
        if (this.overlay === sheet) this.close();
        if (!job.done) return;
      }
      const plan = await job.promise;
      if (this.phase !== 'plan' || this.enemy !== job) return;
      this.ownersBefore = Object.fromEntries(Object.entries(this.match.sites).map(([k, v]) => [k, v.owner]));
      this.report = resolveTurn(this.match, [this.orders, plan.orders]);
      this.planView = this.rig.view;
      this.history.push(this.report);
      this.minds.push(plan);
      this.memory.radio.push({ turn: this.report.turn, from: 'me', text: plan.radio });
      remember(this.memory, this.report, 1);
      this.save();
      this.startBattle();
    } finally {
      this.busy = false;
    }
  }

  private startBattle(): void {
    this.phase = 'battle';
    this.clearUi();
    this.field.setRibbons([]);
    this.field.setRings([]);
    this.field.ground.showSight(null);
    this.field.ground.showLand(null);
    this.rig.enabled = true;
    this.auto = true;
    this.follow = null;
    this.director.reset();
    this.field.startBattle(this.report!, this.ownersBefore);
    const top = h('header', { class: 'top' });
    renderTop(top, { ...this.match, turn: this.report!.turn, sides: this.match.sides.map((s, i) => ({ ...s, claim: s.claim - this.report!.claimGain[i] })) as MatchState['sides'] }, () => this.openMenu());
    root.append(top);
    this.battleView = new BattleView({
      field: this.field, auto: true, setAuto: (on) => this.setAuto(on), finish: () => this.showReport(), watched: () => this.watched(),
    });
    this.battleView.mount(root);
  }
  private watched(): UnitState | null {
    const id = this.auto ? this.director.watching : this.follow ?? this.director.watching;
    const u = id ? this.field.units.get(id) : null;
    return u && u.hp > 0 && this.field.isVisible(u) ? u : null;
  }
  setAuto(on: boolean): void {
    this.auto = on;
    if (on) {
      this.director.reset();
      this.follow = null;
    }
    if (this.battleView) {
      (this.battleView as unknown as { host: { auto: boolean } }).host.auto = on;
      this.battleView.refresh();
    }
  }

  private showReport(): void {
    if (this.phase !== 'battle') return;
    this.phase = 'report';
    this.field.playing = false;
    this.clearUi();
    this.field.seek(this.report!.battle.duration);
    this.field.keepWrecks();
    this.tags.hidden = true;
    const top = h('header', { class: 'top' });
    renderTop(top, this.match, () => this.openMenu());
    root.append(top, reportSheet(this.match, this.report!, {
      next: () => (this.match.winner !== null ? this.showEnd() : this.planPhase()),
      again: () => this.replay(), mind: mindPanel(this.report!, this.minds[this.minds.length - 1], () => this.openMind(), { failed: this.failedInARow(), open: () => this.openPicker() }),
    }));
    // Karst starts on the next sol now, while the player reads.
    if (this.match.winner === null) this.startEnemy();
    this.focusFirst();
  }
  /** How many of the latest sols the chosen model had no part in. */
  private failedInARow(): number {
    let n = 0;
    while (n < this.minds.length && cameToNothing(this.minds[this.minds.length - 1 - n])) n++;
    return n;
  }
  /** Change commander in the middle of a match. The new one starts on this sol at once. */
  private openPicker(): void {
    this.open(pickerSheet(() => {
      this.close();
      this.swapCommander();
    }));
  }
  private swapCommander(): void {
    if (!this.enemy || this.overlay || this.busy || (this.phase !== 'plan' && this.phase !== 'report') || this.match.winner !== null) return;
    if (this.enemy.who === JSON.stringify(settings.commander)) return;
    this.enemy.stop.abort();
    this.enemy = null;
    this.startEnemy();
    if (this.phase === 'plan') this.hud.refreshCommit();
  }
  private slowNote = h('div', { class: 'slownote' });
  private replay(): void {
    this.tags.hidden = false;
    this.startBattle();
  }
  private showEnd(): void {
    this.phase = 'end';
    this.clearUi();
    this.tags.hidden = true;
    const w = this.match.winner;
    if (this.match.reason === 'ascent' && w !== 'draw' && w !== null) {
      const hq = site(HQ[w]);
      this.field.startLaunch(w);
      this.rig.go({ x: hq.x, z: hq.z, dist: 260, pitch: 0.16, yaw: 2.4 }, true);
    } else {
      const hq = site(HQ[w === 1 ? 1 : 0]);
      this.rig.go({ x: hq.x, z: hq.z, dist: 190, pitch: 0.2, yaw: 2.36 + (w === 1 ? 0.5 : 0) }, true);
    }
    root.append(endSheet(this.match, this.history, { fresh: () => this.newMatch(), title: () => this.title(), again: () => this.replay(), mind: () => this.openMind() }));
    this.focusFirst();
  }
  private focusFirst(): void {
    root.querySelector<HTMLElement>('.sheet .btn.go')?.focus({ preventScroll: true });
  }

  // ---------------------------------------------------------------- overlays and keys

  private open(el: HTMLElement): void {
    this.overlay?.remove();
    this.overlay = el;
    root.append(el);
    el.querySelector<HTMLElement>('.btn.go')?.focus({ preventScroll: true });
  }
  private close = (): void => {
    this.overlay?.remove();
    this.overlay = null;
    if (settings.showStats) root.append(this.statsBox);
    else this.statsBox.remove();
  };
  private openHelp(): void {
    this.open(helpSheet(this.close));
  }
  private openMind(): void {
    this.open(mindLog(this.minds, this.history, this.close));
  }
  private openMenu(): void {
    this.field.playing = false;
    this.open(menuSheet({ close: this.close, quit: () => this.title(), help: () => this.openHelp(), mind: this.minds.length ? () => this.openMind() : null, commander: () => this.openPicker(), quality: (q) => this.setQuality(q) }));
  }

  private key(e: KeyboardEvent): void {
    if ((e.target as HTMLElement)?.closest?.('input,select,textarea') && e.key !== 'Escape') return;
    if (e.key === 'Escape') {
      if (this.overlay) this.close();
      else if (this.readMode) this.toggleRead();
      else if (this.phase === 'garage') {
        if (this.shop.part) {
          this.shop.part = null;
          this.garage.select(null);
          this.garageUi?.refresh();
        } else this.closeGarage();
      } else if (this.phase === 'drive') this.proving?.leave();
      else if (this.phase === 'lab') {
        // A long series should not die to a stray key.
        if (!this.lab?.running) this.lab?.leave();
      }
      else if (this.phase !== 'title') this.openMenu();
      return;
    }
    if (this.overlay || e.ctrlKey || e.metaKey || e.altKey) return;
    if (this.phase === 'plan') {
      const list = rovers(this.match, 0);
      if (e.key === 'Tab' && !(e.target as HTMLElement)?.closest?.('button')) {
        const i = list.findIndex((u) => u.id === this.selected);
        this.select(list[(i + (e.shiftKey ? list.length - 1 : 1)) % list.length]?.id ?? null);
      } else if (/^[1-5]$/.test(e.key)) this.setVerb(VERBS[+e.key - 1]);
      else if (e.key === 'r') this.toggleRead();
      else if (e.key === 'c') this.rig.go(this.overview());
      else if (e.key === 'v') {
        this.sightOn = !this.sightOn;
        this.showSight();
      } else if (e.key === 'Enter' && !(e.target as HTMLElement)?.closest?.('button')) void this.execute();
      else return;
      e.preventDefault();
    } else if (this.phase === 'battle' && e.key === ' ') {
      e.preventDefault();
      this.battleView?.toggle();
    }
  }

  // ---------------------------------------------------------------- the loop

  /** Frames per second to aim for. Drops while a local model needs the graphics card. */
  private targetFps(): number {
    if (document.hidden) return 1;
    if (this.fpsCap) return this.fpsCap;
    // The model needs the graphics card more than the picture does. Quicker while the camera is being moved.
    if (this.thinking && this.phase === 'battle' || this.thinking && this.phase === 'drive') return this.field.playing ? 15 : 8;
    if (this.thinking) return performance.now() - Math.max(this.rig.lastInput, this.garage.lastInput) < 700 ? 24 : 8;
    return this.stage.settings.fps;
  }

  private frame(now: number): void {
    requestAnimationFrame((t) => this.frame(t));
    if (this.phase === 'lab') return; // Nothing is drawn, so the model gets the hardware.
    const fps = this.targetFps();
    if (now - this.lastDraw < 1000 / fps - 3) return;
    const gap = now - this.last;
    this.last = this.lastDraw = now;
    const dt = Math.min(0.25, Math.max(0, gap / 1000));
    this.step(dt);
    if (fps >= 60 && gap < 400) this.stage.adapt(gap);
  }

  private lastTick = 0;
  /** Once a second: how long the model has been at it. */
  private tick(): void {
    if (performance.now() - this.lastTick < 1000) return;
    this.lastTick = performance.now();
    this.swapCommander();
    if (this.phase === 'plan' && this.thinking) {
      const line = document.querySelector('.commit .go small');
      if (line) line.textContent = this.enemyLine();
    }
    const slow = this.thinking && (this.phase === 'battle' || this.phase === 'drive');
    if (!slow) this.slowNote.remove();
    else if (!this.slowNote.isConnected) {
      this.slowNote.textContent = `The picture runs slower while ${this.enemy!.model} plans`;
      root.append(this.slowNote);
    }
  }
  step(dt: number): void {
    this.tick();
    if (this.phase === 'title' || this.phase === 'end') this.rig.go({ yaw: this.rig.view.yaw + dt * 0.006 });
    if (this.phase === 'battle') {
      if (this.auto) this.director.update(this.field.playing ? dt * this.field.speed : 0);
      else if (this.follow) {
        const u = this.field.units.get(this.follow);
        if (u) this.rig.go({ x: u.x, z: u.z });
      }
    }
    if (this.phase === 'drive') {
      const [a, b] = [...this.field.units.values()], near = a && b && Math.hypot(a.x - b.x, a.z - b.z) < 45;
      // Behind them over the sand, then side-on for the climb, so the slope reads as a slope.
      const up = !!a && Math.hypot(a.x - COURSE.x, a.z - COURSE.z) > COURSE.sand - 25;
      if (up !== this.climbing) {
        this.climbing = up;
        this.rig.go(up ? { yaw: COURSE.heading + Math.PI / 2 + 0.55, pitch: 0.1, dist: 62 } : { yaw: COURSE.heading + Math.PI - 0.62, pitch: 0.13, dist: 50 });
      }
      if (a) this.rig.go({ x: near ? (a.x + b.x) / 2 : a.x, z: near ? (a.z + b.z) / 2 : a.z });
      // Keep the rovers above the panels.
      this.stage.camera.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.23, innerWidth, innerHeight);
    }
    this.field.update(dt);
    if (this.garage.active) {
      if (this.garageUi) this.garage.inset = this.garageUi.insets();
      this.garage.update(dt);
      this.garageUi?.place(this.garage.tags());
      this.stage.aimShadow(this.garage.focus, 22);
    } else {
      this.rig.update(dt);
      this.stage.aimShadow(this.rig.target, Math.max(60, Math.min(420, this.rig.dist * 0.75)));
    }
    this.proving?.update(this.stage.camera);
    this.stage.sky.position.copy(this.stage.camera.position);
    this.stage.camera.updateMatrixWorld();
    this.tags.update(this.stage.camera, this.phase === 'plan' ? this.selected : null, this.hover, this.ghosts());
    this.battleView?.update();
    this.stage.render();
    this.frames++;
    if (settings.showStats) {
      const m = this.stage.memory(), s = this.stage.stats;
      this.statsBox.textContent = `video memory  ~${n0(m.total)} MB\ntriangles     ${n0(s.triangles)}\ndraw calls    ${s.calls}\nresolution    ${Math.round(this.stage.scale * 100)}%\nframe         ${s.ms.toFixed(1)} ms`;
    }
  }
  private none = new Set<string>();
  private ghosts(): Set<string> {
    if (this.phase !== 'plan') return this.none;
    const g = new Set<string>();
    for (const i of Object.values(this.match.sides[0].intel)) if (i.turn < this.match.turn - 1) g.add(i.id);
    return g;
  }
}

declare global { interface Window { redline: App } }
window.redline = new App();
void air;
