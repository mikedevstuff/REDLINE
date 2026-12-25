/** Turns one side's view of the match into a short briefing a small model can follow. */
import { SITES, HQ, nearestSite } from '../sim/map';
import { ASCENT_GOAL, MAX_ROVERS, PANEL_COST } from '../sim/economy';
import { CLAIM_LEAD, SideView } from '../sim/game';
import { BATTLE_SECONDS } from '../sim/battle';
import { WEAPONS, costOf, specOf } from '../sim/vehicle';
import { Orders, Side, VERBS, other } from '../sim/types';
import { Memory, NAMES, recallNotes } from './memory';
import type { Reach } from './reach';

export const TEMPERS = [
  'You are courteous, exact and quietly menacing.',
  'You are dry, tired and very experienced. You find war absurd.',
  'You are proud and keep a ledger of every slight.',
  'You are a geologist first. You are patient, and you talk about rock and time.',
  'You are cheerful and reckless, and you enjoy a good opponent.',
];

const KIND = { hq: 'base', ice: 'ice well', solar: 'solar field', ridge: 'ridge, sees far', relay: 'relay mast, reveals all enemy rovers' };

/** The part that never changes during a match, so the model program can keep it in memory between sols. */
export function rulesBrief(side: Side, temper: string): string {
  const me = NAMES[side], foe = NAMES[other(side)];
  return `You command ${me}, a Mars expedition fighting ${foe} for a crater. ${temper}
Both sides give secret orders, then both play out together for ${BATTLE_SECONDS} seconds. That is one sol.
WIN BY: a claim lead of ${CLAIM_LEAD}, or most claim after the last sol; or ${ASCENT_GOAL} kg of methane in your rocket; or taking the enemy base; or destroying every enemy rover.
ORDERS for each rover:
move = drive to a site and capture it. assault = faster and aggressive, but hot, thirsty and dusty. sneak = slow and hard to see. raid = wreck an enemy site and run home, no capture. hold = dig in, best aim.
FACTS: Two rovers together beat one. Front armor is thick, sides are thin. Rovers refuel only at sites linked to your base through sites you hold. A site must be reached within ${BATTLE_SECONDS} s to count this sol. An empty site only needs one rover.
ECONOMY: split spare power between fuel (methane from ice), build (parts for new rovers) and charge (electric rovers, railguns). rocket = percent of your methane pumped into the rocket.
EXPECT: name the site where you think ${foe} will send rovers. If you are right, your rovers near it shoot 30% better.
SITES (claim per sol; links):
${SITES.map((s) => `${s.id}: ${KIND[s.kind]}${s.ice ? `, ${s.ice} ice` : ''}${s.solar ? `, ${s.solar} kWh` : ''}, claim ${s.claim}; ${s.links.join(', ')}`).join('\n')}
Your base is ${HQ[side]}. The enemy base is ${HQ[other(side)]}, and it has a gun.
Answer with one JSON object and nothing else.`;
}

const place = (x: number, z: number) => {
  const n = nearestSite(x, z);
  return `${n.dist < 70 ? 'at' : 'near'} ${n.site.id}`;
};
const pc = (v: number) => `${Math.round(v * 100)}%`;

export function orderLine(o: Orders): string {
  return Object.entries(o.units).map(([id, u]) => `${id} ${u.do}${u.to ? ' ' + u.to : ''}`).join(', ');
}

/** What is true this sol. */
export function situation(view: SideView, mem: Memory, reach: Reach, staff: Orders[]): string {
  const me = view.side, foe = other(me), them = NAMES[foe];
  const holds = (s: Side | null) => SITES.filter((x) => view.sites[x.id].owner === s).map((x) => x.id + (view.sites[x.id].wrecked ? ' (sabotaged)' : '')).join(', ') || 'none';
  const sky = (v: number) => (v > 0.7 ? 'storm' : v > 0.35 ? 'dusty' : 'clear');
  const rover = view.own.filter((u) => !u.fixed).map((u) => {
    const spec = specOf(u.design), hurt = [u.gun < 0.7 && 'gun damaged', u.mobility < 0.7 && 'wheels damaged', u.radiator < 0.7 && 'radiator holed'].filter(Boolean);
    const near = (reach[u.id] ?? []).slice(0, 5).map((r) => `${r.site} ${r.seconds}s`).join(', ');
    return `${u.id} ${u.design.name} (${WEAPONS[u.design.weapon].name}) ${place(u.x, u.z)}, hull ${pc(u.hp / u.maxHp)}, ${u.design.drive === 'methane' ? 'fuel' : 'charge'} ${pc(u.store / spec.store)}${u.supplied ? '' : ', CUT OFF'}${hurt.length ? ', ' + hurt.join(', ') : ''}. Reaches: ${near || 'nothing soon'}`;
  });
  const seen = view.enemies.map((e) => `${e.id} ${e.name} ${place(e.x, e.z)}, hull ${pc(e.health)}${e.turn < view.turn - 1 ? `, seen ${view.turn - e.turn} sols ago` : ''}`);
  const s = view.me;
  const builds = view.me.blueprints.map((b) => `${b.name} ${costOf(b)}`).concat(`solar ${PANEL_COST}`).join(', ');
  const notes = recallNotes(mem, view.turn);
  const mine = mem.radio.filter((r) => r.from === 'me').slice(-3).map((r) => `"${r.text}"`);
  const lines = [
    `SOL ${view.turn} of ${view.maxTurns}. Sky: ${sky(view.dust[0])}, then ${sky(view.dust[1])}.`,
    `CLAIM you ${s.claim}, ${them} ${view.enemyClaim}. ROCKET you ${pc(s.ascent / ASCENT_GOAL)}, ${them} ${pc(view.enemyAscent / ASCENT_GOAL)}.`,
    `YOU HOLD ${holds(me)}. ${them.toUpperCase()} HOLDS ${holds(foe)}. EMPTY ${holds(null)}.`,
    `STORES methane ${Math.round(s.ch4)} kg, ice ${Math.round(s.ice)} kg, parts ${Math.round(s.parts)}. Can build (parts needed): ${builds}. Limit ${MAX_ROVERS} rovers.`,
    'YOUR ROVERS', ...rover,
    `${them.toUpperCase()} ROVERS YOU KNOW OF`, ...(seen.length ? seen : ['none seen']),
  ];
  if (notes.length) lines.push('WHAT HAS HAPPENED', ...notes);
  if (mine.length) lines.push(`YOUR LAST RADIO MESSAGES (do not repeat yourself): ${mine.join(' ')}`);
  if (staff.length) lines.push('YOUR STAFF OFFERS (use, mix or ignore)', ...staff.map((o, i) => `${'AB'[i]}: ${orderLine(o)}`));
  const ids = view.own.filter((u) => !u.fixed).map((u) => u.id);
  lines.push(`Reply as JSON with these keys, in this order:
{"plan": "your idea this sol, one sentence", "expect": "a site", "why": "why you expect them there, a few words", "orders": {${ids.map((id) => `"${id}": {"do": "${VERBS.join('|')}", "to": "site"}`).slice(0, 1).join('')}${ids.length > 1 ? `, ...one for each of ${ids.join(', ')}` : ''}}, "power": {"fuel": 40, "build": 45, "charge": 15}, "build": "name|solar|none", "rocket": 0, "radio": "one short message to ${them}, under 25 words${notes.length ? ', about something that has happened' : ''}, giving nothing away"}`);
  return lines.join('\n');
}

export function replySchema(view: SideView): object {
  const sites = SITES.map((s) => s.id), ids = view.own.filter((u) => !u.fixed).map((u) => u.id);
  const obj = (properties: Record<string, object>) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
  const int = { type: 'integer' }, str = { type: 'string' };
  return obj({
    plan: str, expect: { type: 'string', enum: sites }, why: str,
    orders: obj(Object.fromEntries(ids.map((id) => [id, obj({ do: { type: 'string', enum: VERBS }, to: { type: 'string', enum: sites } })]))),
    power: obj({ fuel: int, build: int, charge: int }),
    build: { type: 'string', enum: [...view.me.blueprints.map((b) => b.name), 'solar', 'none'] },
    rocket: int, radio: str,
  });
}
