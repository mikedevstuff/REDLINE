import type { MatchState, Side, TurnReport } from '../sim/types';
import type { Difficulty } from '../sim/game';
import { CLAIM_LEAD } from '../sim/game';
import { ASCENT_GOAL } from '../sim/economy';
import { settings, saveSettings } from '../game/settings';
import type { Quality } from '../render/stage';
import { fill, h, n0, pct } from './dom';
import { DIFF_TIP, SIDE_NAME, WEAPON, endingText, orderText } from './words';
import { nearestSite } from '../sim/map';

const kv = (k: string, v: string, cls = '') => h('div', { class: 'kv' }, h('span', null, k), h('span', { class: cls }, v));

export function seg<T extends string>(label: string, options: [T, string, string?][], get: () => T, set: (v: T) => void): HTMLElement {
  const box = h('div', { class: 'seg', role: 'group', 'aria-label': label });
  const draw = () => fill(box, options.map(([v, name, tip]) => h('button', {
    'aria-pressed': String(get() === v), tip: tip ? `<b>${name}</b><p>${tip}</p>` : undefined, onclick: () => {
      set(v);
      draw();
    },
  }, name)));
  draw();
  return h('div', null, h('div', { class: 'cap' }, label), box);
}

export const difficultyPicker = () => seg<Difficulty>('Difficulty', (['easy', 'normal', 'hard'] as Difficulty[]).map((d) => [d, d[0].toUpperCase() + d.slice(1), DIFF_TIP[d]]), () => settings.difficulty, (v) => saveSettings({ difficulty: v }));
export const qualityPicker = (apply: (q: Quality) => void) => seg<Quality>('Graphics', [
  ['shared', 'Shared GPU', 'For a graphics card that is also running a language model. Aims to stay under 500 MB of video memory.'],
  ['high', 'High', 'Sharper shadows, more rocks and dust. Takes a few hundred megabytes more.'],
], () => settings.quality, (v) => {
  saveSettings({ quality: v });
  apply(v);
});

export function titleScreen(o: { canContinue: string | null; start: () => void; resume: () => void; help: () => void; quality: (q: Quality) => void; extras: (HTMLElement | null)[]; options: (HTMLElement | null)[] }): HTMLElement[] {
  return [
    h('div', { class: 'shade' }),
    h('main', { class: 'title' },
      h('h1', null, 'Redline'),
      h('p', { class: 'sub' }, 'Two expeditions, one crater, twelve sols. You both give orders at the same moment, and then you find out.'),
      h('div', { class: 'opts' }, difficultyPicker(), qualityPicker(o.quality), o.options),
      h('div', { class: 'acts' },
        o.canContinue ? h('button', { class: 'btn go', onclick: o.resume }, o.canContinue) : null,
        h('button', { class: `btn${o.canContinue ? '' : ' go'}`, onclick: o.start }, 'New match'),
        o.extras,
        h('button', { class: 'btn', onclick: o.help }, 'How to play'))),
  ];
}

export function sheet(...children: (HTMLElement | null)[]): HTMLElement {
  return h('div', { class: 'veil' }, h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true' }, children));
}

export function helpSheet(close: () => void): HTMLElement {
  return sheet(
    h('h1', null, 'How to play'),
    h('div', { class: 'cols' },
      h('div', null, h('h2', null, 'Each sol'), h('p', null, 'Click a rover, choose an order, click a site. Set how the base spends its power. Then press Play. Karst has been planning at the same time, and both sets of orders run together for 45 seconds.'),
        h('p', null, 'You cannot steer once it starts. What you can do is guess well.')),
      h('div', null, h('h2', null, 'Four ways to win'), h('ul', null,
        h('li', null, `Claim: hold sites. Lead by ${CLAIM_LEAD}, or be ahead when time runs out.`),
        h('li', null, `Rocket: pump ${ASCENT_GOAL} kg of methane into it and launch.`),
        h('li', null, 'Base: take Obsidian, past its gun.'),
        h('li', null, 'Rout: destroy every enemy rover.'))),
      h('div', null, h('h2', null, 'What decides fights'), h('ul', null,
        h('li', null, 'Armor is thick in front and thin on the sides. Come from two directions.'),
        h('li', null, 'Hills hide you. Press V to see what the selected rover can see.'),
        h('li', null, 'Fast rovers throw dust, and hot radiators glow. Both give you away.'),
        h('li', null, 'Rovers refuel only beside a site joined to your base by sites you hold.'),
        h('li', null, 'Storms blind everyone and starve solar panels.'))),
      h('div', null, h('h2', null, 'Controls'), h('ul', null,
        h('li', null, 'Drag to orbit, right-drag or arrow keys to slide, wheel to zoom.'),
        h('li', null, 'Tab next rover. 1 to 5 choose an order. R names your Read. C sees the whole crater.'),
        h('li', null, 'Enter plays the sol. Space pauses a battle.'),
        h('li', null, 'Hover over almost anything for what it means.')))),
    h('div', { class: 'foot' }, h('button', { class: 'btn go', onclick: close }, 'Got it')));
}

export function menuSheet(o: { close: () => void; quit: () => void; help: () => void; mind: (() => void) | null; commander: () => void; quality: (q: Quality) => void }): HTMLElement {
  const stats = h('button', { class: 'btn small', 'aria-pressed': String(settings.showStats), onclick: () => {
    saveSettings({ showStats: !settings.showStats });
    stats.textContent = settings.showStats ? 'Hide graphics load' : 'Show graphics load';
  } }, settings.showStats ? 'Hide graphics load' : 'Show graphics load');
  return sheet(h('h1', null, 'Paused'),
    h('div', { class: 'cols' }, qualityPicker(o.quality), h('div', null, h('div', { class: 'cap' }, 'Video memory, triangles and frame time'), stats)),
    h('p', { class: 'dim' }, 'The match is saved at the start of every sol, so you can close the page and come back.'),
    h('div', { class: 'foot' }, o.mind ? h('button', { class: 'btn', onclick: o.mind }, "Karst's mind") : null, h('button', { class: 'btn', onclick: o.commander }, 'Enemy commander'), h('button', { class: 'btn', onclick: o.help }, 'How to play'), h('button', { class: 'btn', onclick: o.quit }, 'Leave match'), h('button', { class: 'btn go', onclick: o.close }, 'Back to it')));
}

/** Who was lost, where, and to whom. */
function losses(m: MatchState, r: TurnReport): HTMLElement | null {
  const name = (id: string) => {
    const u = m.units.find((x) => x.id === id) ?? r.battle?.units?.find((x) => x.id === id);
    return u ? (u.fixed ? `${SIDE_NAME[u.side]}'s base gun` : `${id} ${u.design.name}`) : id;
  };
  const rows = r.battle.events.flatMap((e) => {
    if (e.k !== 'kill') return [];
    const by = m.units.find((x) => x.id === e.from) ?? r.battle?.units?.find((x) => x.id === e.from);
    const mine = e.to.startsWith('M');
    return [h('li', null, h('b', { class: mine ? 'us' : 'them' }, name(e.to)), ` destroyed near ${nearestSite(e.x, e.z).site.id} by ${name(e.from)}${by ? `, ${WEAPON[by.design.weapon]}` : ''}`)];
  });
  return rows.length ? h('ul', { class: 'losses' }, rows) : null;
}

/** What the player's own designs got wrong this sol, so the Garage and the battle join up. */
function strain(r: TurnReport): HTMLElement | null {
  const first = (k: 'overheat' | 'dry' | 'bogged') => {
    const seen = new Map<string, number>();
    for (const e of r.battle.events) if (e.k === k && e.unit.startsWith('M') && !seen.has(e.unit)) seen.set(e.unit, e.t);
    return [...seen].map(([id, t]) => `${id} at ${Math.max(1, Math.round(t))} s`);
  };
  const hot = first('overheat'), dry = first('dry'), stuck = first('bogged');
  const say = [hot.length ? `Overheated and lost power: ${hot.join(', ')}.` : '', dry.length ? `Ran out of fuel: ${dry.join(', ')}.` : '', stuck.length ? `Wheels dug into sand: ${stuck.join(', ')}.` : ''].filter(Boolean);
  if (!say.length) return null;
  const fix = [hot.length ? 'bigger radiators' : '', dry.length ? 'more fuel' : '', stuck.length ? 'wider tires' : ''].filter(Boolean).join(' or ');
  return h('p', { class: 'strain' }, say.join(' '), h('span', { class: 'dim' }, ` The Garage can fit ${fix}.`));
}

/** A plain warning when the match could end on claim within a sol or two. */
function claimWarning(m: MatchState, r: TurnReport): HTMLElement | null {
  const lead = m.sides[0].claim - m.sides[1].claim, left = CLAIM_LEAD - Math.abs(lead), swing = Math.max(1, Math.abs(r.claimGain[0] - r.claimGain[1]));
  if (m.winner !== null || left > swing * 2 || Math.sign(lead) !== Math.sign(r.claimGain[0] - r.claimGain[1])) return null;
  const sols = Math.ceil(left / swing);
  return h('p', { class: 'alarm' }, lead < 0
    ? `Karst wins ${sols <= 1 ? 'next sol' : `in ${sols} sols`} on claim unless you take land back. The Relay is worth 3 a sol, every other site 1.`
    : `You win ${sols <= 1 ? 'next sol' : `in ${sols} sols`} on claim if you hold what you have.`);
}

function headline(r: TurnReport): string {
  const took = r.captured.filter((c) => c.side === 0).map((c) => c.site), gone = r.captured.filter((c) => c.side === 1 && c.was === 0).map((c) => c.site);
  const kills = r.lost[1].length, losses = r.lost[0].length;
  const bits: string[] = [];
  if (kills) bits.push(`${kills} Karst rover${kills > 1 ? 's' : ''} destroyed`);
  if (losses) bits.push(`${losses} of yours lost`);
  if (took.length) bits.push(`${took.join(' and ')} taken`);
  if (gone.length) bits.push(`${gone.join(' and ')} lost`);
  if (!bits.length) return r.battle.events.some((e) => e.k === 'hit') ? 'Shots traded, nothing settled' : 'A quiet sol';
  const s = bits.slice(0, 3).join(', ');
  return s[0].toUpperCase() + s.slice(1);
}

export function reportSheet(m: MatchState, r: TurnReport, o: { next: () => void; again: () => void; mind: HTMLElement }): HTMLElement {
  const e = r.econ[0];
  const read = r.readHit[0];
  return sheet(
    h('h1', null, headline(r)),
    claimWarning(m, r), losses(m, r), strain(r),
    h('div', { class: 'cols' },
      h('div', null, h('h2', null, `Claim after sol ${r.turn}`),
        kv(SIDE_NAME[0], `${m.sides[0].claim}  (+${r.claimGain[0]})`, 'us'), kv(SIDE_NAME[1], `${m.sides[1].claim}  (+${r.claimGain[1]})`, 'them'),
        kv('Your rocket', pct(m.sides[0].ascent / ASCENT_GOAL)), kv('Their rocket', pct(m.sides[1].ascent / ASCENT_GOAL))),
      h('div', null, h('h2', null, 'Base'),
        kv('Methane made', `${n0(e.methane)} kg`), kv('Fuelling rovers', e.refuelled >= 0.5 ? `−${n0(e.refuelled)} kg` : 'none'), e.toAscent ? kv('Into the rocket', `−${n0(e.toAscent)} kg`) : null,
        kv('Left in the tank', `${n0(m.sides[0].ch4)} kg`), kv('Parts in store', n0(m.sides[0].parts)),
        kv('Workshop', e.built === 'solar' ? 'solar array added' : e.built ? `${e.built} rolled out` : r.orders[0].build ? 'not enough parts' : 'nothing ordered', e.built || !r.orders[0].build ? '' : 'warn')),
      h('div', null, h('h2', null, 'Your read'),
        h('p', { style: 'margin:4px 0 8px' }, r.orders[0].read ? h('span', null, 'You expected them at ', h('b', null, r.orders[0].read), read === null ? '. They stayed home.' : read ? '. Right, and your aim was sharper there.' : '. They went elsewhere.') : 'You named no site this sol. Naming the right one makes your rovers near it shoot 30% better.'))),
    o.mind,
    h('div', { class: 'foot' }, h('button', { class: 'btn', onclick: o.again }, 'Watch again'), h('button', { class: 'btn go', onclick: o.next }, m.winner !== null ? 'See how it ended' : `Plan sol ${m.turn}`)));
}

export function endSheet(m: MatchState, history: TurnReport[], o: { fresh: () => void; title: () => void; again: () => void; mind: () => void }): HTMLElement {
  const w = m.winner!;
  const kills = (s: Side) => history.reduce((n, r) => n + r.lost[s === 0 ? 1 : 0].length, 0);
  const reads = (s: Side) => {
    const asked = history.filter((r) => r.readHit[s] !== null);
    return asked.length ? `${asked.filter((r) => r.readHit[s]).length} of ${asked.length}` : 'none';
  };
  const row = (k: string, a: string, b: string) => h('tr', null, h('td', null, k), h('td', { class: 'us num' }, a), h('td', { class: 'them num' }, b));
  return sheet(
    h('h1', null, w === 'draw' ? 'A draw' : w === 0 ? 'You hold the crater' : 'Karst holds the crater'),
    h('p', null, endingText(m.reason, w)),
    h('div', { class: 'cols' }, claimChart(history, m),
      h('table', { style: 'border-spacing:0 6px;width:100%' }, h('tr', { class: 'cap' }, h('td'), h('td', null, SIDE_NAME[0]), h('td', null, SIDE_NAME[1])),
        row('Claim', String(m.sides[0].claim), String(m.sides[1].claim)),
        row('Rovers destroyed', String(kills(0)), String(kills(1))),
        row('Reads that were right', reads(0), reads(1)),
        row('Methane made', `${n0(history.reduce((n, r) => n + r.econ[0].methane, 0))} kg`, `${n0(history.reduce((n, r) => n + r.econ[1].methane, 0))} kg`),
        row('Rocket', pct(m.sides[0].ascent / ASCENT_GOAL), pct(m.sides[1].ascent / ASCENT_GOAL)))),
    h('div', { class: 'foot' }, h('button', { class: 'btn', onclick: o.mind }, "Karst's mind"), h('button', { class: 'btn', onclick: o.again }, 'Watch the last battle'), h('button', { class: 'btn', onclick: o.title }, 'Title'), h('button', { class: 'btn go', onclick: o.fresh }, 'New match')));
}

function claimChart(history: TurnReport[], m: MatchState): HTMLElement {
  const W = 420, H = 190, turns = Math.max(1, history.length);
  const run: [number, number][] = [[0, 0]];
  for (const r of history) run.push([run[run.length - 1][0] + r.claimGain[0], run[run.length - 1][1] + r.claimGain[1]]);
  const top = Math.max(10, ...run.flat());
  const x = (i: number) => 30 + (i / turns) * (W - 70), y = (v: number) => H - 24 - (v / top) * (H - 44);
  const path = (s: Side) => run.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v[s]).toFixed(1)}`).join('');
  const el = h('figure', { style: 'margin:0' });
  const end = run[run.length - 1];
  let ya = y(end[0]) + 5, yb = y(end[1]) + 5;
  if (Math.abs(ya - yb) < 17) {
    const mid = (ya + yb) / 2, up = end[0] >= end[1] ? -8.5 : 8.5;
    ya = mid + up;
    yb = mid - up;
  }
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Claim by sol">
    <g stroke="rgba(242,234,223,.14)">${[0, 0.5, 1].map((k) => `<path d="M30 ${y(top * k)}H${W - 40}"/>`).join('')}</g>
    <g fill="#b9aa9a" font-size="13" text-anchor="end">${[0, 0.5, 1].map((k) => `<text x="24" y="${y(top * k) + 4}">${Math.round(top * k)}</text>`).join('')}</g>
    <g fill="#b9aa9a" font-size="13" text-anchor="middle"><text x="${x(turns)}" y="${H - 5}">sol ${turns}</text><text x="${x(0)}" y="${H - 5}">start</text></g>
    <path d="${path(1)}" fill="none" stroke="#f07c4e" stroke-width="2.500"/><path d="${path(0)}" fill="none" stroke="#a9cfe2" stroke-width="2.500"/>
    <g font-size="16" font-weight="600"><text x="${x(turns) + 7}" y="${ya}" fill="#a9cfe2">${end[0]}</text><text x="${x(turns) + 7}" y="${yb}" fill="#f07c4e">${end[1]}</text></g></svg>`;
  void m;
  return el;
}

export const ordersList = (r: TurnReport, side: Side) => Object.entries(r.orders[side].units).map(([id, o]) => `${id} ${orderText(o)}`);
