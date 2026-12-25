/** What one commander remembers of the match, built only from what its side could see. */
import { nearestSite } from '../sim/map';
import { Side, TurnReport, other } from '../sim/types';

export interface Note { turn: number; text: string; /** Big moments stay in the briefing all match. */ big: boolean }
export interface Memory {
  notes: Note[];
  radio: { turn: number; from: 'me' | 'them'; text: string }[];
}
export const newMemory = (): Memory => ({ notes: [], radio: [] });
export const NAMES = ['Meridian', 'Karst'] as const;

export function remember(mem: Memory, r: TurnReport, side: Side): void {
  const foe = other(side), them = NAMES[foe];
  const called = new Map(r.battle.units.map((u) => [u.id, `${u.id} ${u.design.name}`]));
  const mine = (id: string) => r.battle.units.find((u) => u.id === id)?.side === side;
  const add = (text: string, big = false) => mem.notes.push({ turn: r.turn, text, big });
  for (const e of r.battle.events) {
    if (e.k === 'kill') {
      const at = nearestSite(e.x, e.z).site.id;
      // Only a shooter this side had in sight has a name.
      const known = r.battle.events.some((s) => s.k === 'spotted' && s.side === side && s.unit === e.from && s.t <= e.t);
      if (mine(e.to)) add(known ? `${them} rover ${called.get(e.from) ?? e.from} destroyed your ${called.get(e.to)} near ${at}` : `an unseen ${them} gun destroyed your ${called.get(e.to)} near ${at}`, true);
      else add(`your ${called.get(e.from) ?? e.from} destroyed ${them}'s ${called.get(e.to)} near ${at}`, true);
    } else if (e.k === 'capture') {
      if (e.side === side) add(e.was === foe ? `you took ${e.site} from ${them}` : `you claimed ${e.site}`, e.was === foe);
      else add(e.was === side ? `${them} took ${e.site} from you` : `${them} claimed ${e.site}`, e.was === side);
    } else if (e.k === 'wreck') add(e.side === side ? `you sabotaged ${e.site}` : `${them} sabotaged your ${e.site}`, true);
  }
  const read = r.orders[side].read, hit = r.readHit[side];
  if (read) add(hit === null ? `you expected ${them} at ${read}, but nobody came` : hit ? `you expected ${them} at ${read} and you were right` : `you expected ${them} at ${read} and you were wrong`);
  if (r.dust > 0.7) add('a dust storm blinded everyone');
}

/** The notes worth repeating now: everything from the last two sols, and the big moments before that. */
export function recallNotes(mem: Memory, turn: number): string[] {
  const recent = mem.notes.filter((n) => n.turn >= turn - 2);
  const old = mem.notes.filter((n) => n.turn < turn - 2 && n.big).slice(-6);
  const line = (list: Note[]) => {
    const by = new Map<number, string[]>();
    for (const n of list) by.set(n.turn, [...(by.get(n.turn) ?? []), n.text]);
    return [...by].map(([t, x]) => `Sol ${t}: ${x.slice(-7).join('; ')}.`);
  };
  return [...line(old), ...line(recent)];
}

/** Radio lines for when no language model is talking. Still built from what really happened. */
export function plainRadio(mem: Memory, turn: number, side: Side, lead: number, pick: (n: number) => number): string {
  const them = NAMES[other(side)], me = NAMES[side];
  const last = mem.notes.filter((n) => n.turn === turn - 1);
  const find = (re: RegExp, list = last) => [...list].reverse().map((n) => ({ n, m: re.exec(n.text) })).find((x) => x.m);
  const lines: string[] = [];
  const lost = find(/rover (\S+ \S+) destroyed your (\S+ \S+) near (\w+)/), killed = find(/destroyed \w+'s (\S+ \S+) near (\w+)/);
  const took = find(/you took (\w+) from/), gave = find(/took (\w+) from you/), right = find(/at (\w+) and you were right/);
  if (lost) lines.push(`${lost.m![2]} had a good crew, ${them}. We know it was ${lost.m![1]}.`, `You will find ${lost.m![3]} an expensive place to have won a fight.`);
  const blind = find(/unseen \w+ gun destroyed your (\S+ \S+) near (\w+)/);
  if (blind) lines.push(`We never saw what killed ${blind.m![1]} at ${blind.m![2]}. We will come and look.`);
  if (killed) lines.push(`Your ${killed.m![1]} is still smoking at ${killed.m![2]}. Send someone for it, if you can spare them.`);
  if (took) lines.push(`${took.m![1]} has changed its transponder. Update your maps.`);
  if (gave) lines.push(`Enjoy ${gave.m![1]}. We left the heating on.`);
  if (right) lines.push(`We were expecting you at ${right.m![1]}. You were punctual.`);
  if (turn > 4) {
    const grudge = find(/destroyed your (\S+ \S+) near (\w+)/, mem.notes.filter((n) => n.turn < turn - 1));
    if (grudge) lines.push(`Sol ${grudge.n.turn}, ${grudge.m![2]}. We have not forgotten ${grudge.m![1]}.`);
  }
  if (!lines.length) {
    if (turn === 1) lines.push(`${me} to ${them}. There is ice enough here for one expedition. We counted.`, `Good evening, ${them}. Your lights are visible from our ridge.`);
    else if (lead > 12) lines.push('The survey office is already spelling our name.', 'You could still leave with your rovers.');
    else if (lead < -12) lines.push('A long way ahead is a long way from home.', 'Count your methane before you count the crater.');
    else lines.push('Quiet sol. We do not trust it either.', 'Dust on the horizon. Yours or the weather?');
  }
  return lines[pick(lines.length)];
}
