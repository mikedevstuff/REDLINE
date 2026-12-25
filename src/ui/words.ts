import type { Difficulty } from '../sim/game';
import type { SiteKind, Site } from '../sim/map';
import type { BattleEvent, Side, UnitOrder, Verb } from '../sim/types';

export const SIDE_NAME = ['Meridian', 'Karst'] as const;
export const KIND_NAME: Record<SiteKind, string> = { hq: 'Base', ice: 'Ice well', solar: 'Solar field', ridge: 'Ridge lookout', relay: 'Relay mast' };

export const VERB_TIP: Record<Verb, string> = {
  move: '<b>Move</b><p>Drive at a steady pace. Stops to shoot if it meets the enemy, then carries on.</p>',
  assault: '<b>Assault</b><p>Flat out, guns first. Gets there soonest, but burns fuel, builds heat and throws a dust plume the enemy can see.</p>',
  sneak: '<b>Sneak</b><p>Slow, using low ground. Spotted from about 40% closer. Holds fire until found or in place.</p>',
  raid: '<b>Raid</b><p>Dash to an enemy site, wreck its machinery for two sols, then run home. Does not capture it.</p>',
  hold: '<b>Hold</b><p>Dig in here. Steadier aim, harder to hit, and the engine cools.</p>',
};
export const VERB_NAME: Record<Verb, string> = { move: 'Move', assault: 'Assault', sneak: 'Sneak', raid: 'Raid', hold: 'Hold' };

export const orderText = (o: UnitOrder | undefined) => (!o || o.do === 'hold' ? 'Holding' : `${VERB_NAME[o.do]} to ${o.to}`);

export const siteYield = (s: Site) =>
  [s.ice ? `${s.ice} kg ice` : '', s.solar ? `${s.solar} kWh` : '', s.claim ? `+${s.claim} claim` : ''].filter(Boolean).join(', ');

export const DIFF_TIP: Record<Difficulty, string> = {
  easy: 'The enemy plans one move at a time and has 20% less power.',
  normal: 'Equal footing. The enemy compares several plans before it commits.',
  hard: 'The enemy weighs dozens of plans against your likely replies, and has 15% more power.',
};

export function endingText(reason: string, winner: Side | 'draw'): string {
  const us = winner === 0;
  switch (reason) {
    case 'base': return us ? 'Your rovers took Obsidian. Karst has nowhere left to go.' : 'Karst rovers took Halcyon.';
    case 'ascent': return us ? 'Your rocket is fuelled and away. The survey data, and the claim, go home with it.' : 'The Karst rocket launched first. Their claim is filed.';
    case 'rout': return us ? 'Karst has no rovers left to fight with.' : 'Your last rover is gone.';
    case 'claim': return us ? 'Your claim lead is beyond their reach.' : 'Karst pulled too far ahead on claim.';
    case 'time': return us ? 'The window closes with your claim ahead.' : 'The window closes with Karst ahead on claim.';
    default: return winner === 'draw' ? 'Level on claim and level on strength.' : us ? 'Level on claim, but your rovers are in better shape.' : 'Level on claim, but theirs are in better shape.';
  }
}

export const WEAPON: Record<string, string> = { cannon: 'autocannon', rail: 'railgun', missile: 'missile', mortar: 'mortar' };
/** One line of battle commentary, or null when it is not worth saying. */
export function eventText(e: BattleEvent, name: (id: string) => string): { text: string; side: Side | null } | null {
  const sideOf = (id: string): Side => (id.startsWith('M') ? 0 : 1);
  switch (e.k) {
    case 'kill': return { text: `${name(e.to)} destroyed by ${name(e.from)}`, side: sideOf(e.from) };
    case 'hit':
      if (e.broke) return { text: `${name(e.to)}: ${e.broke === 'gun' ? 'gun damaged' : e.broke === 'wheels' ? 'wheels damaged' : 'radiator holed'}`, side: sideOf(e.from) };
      if (e.weapon === 'rail' || e.weapon === 'missile') return { text: `${WEAPON[e.weapon]} hits ${name(e.to)}, ${e.face} armor${e.pierced ? '' : ' holds'}, ${Math.round(e.damage)} damage`, side: sideOf(e.from) };
      return null;
    case 'capture': return { text: `${e.site} taken by ${SIDE_NAME[e.side]}`, side: e.side };
    case 'wreck': return { text: `${e.site} sabotaged by ${SIDE_NAME[e.side]}`, side: e.side };
    case 'spotted': return e.side === 0 ? { text: `${name(e.unit)} spotted`, side: 0 } : { text: `${name(e.unit)} has been seen`, side: 1 };
    case 'overheat': return sideOf(e.unit) === 0 ? { text: `${name(e.unit)} overheating, power cut`, side: 1 } : null;
    case 'dry': return sideOf(e.unit) === 0 ? { text: `${name(e.unit)} is out of fuel`, side: 1 } : { text: `${name(e.unit)} is out of fuel`, side: 0 };
    case 'retreat': return { text: `${name(e.unit)} pulls back`, side: sideOf(e.unit) === 0 ? 1 : 0 };
    case 'bogged': return sideOf(e.unit) === 0 ? { text: `${name(e.unit)} bogged, ${Math.round(e.slip * 100)}% wheel slip`, side: 1 } : null;
    case 'hqfall': return { text: `${SIDE_NAME[e.side]} base has fallen`, side: e.side === 0 ? 1 : 0 };
    default: return null;
  }
}
