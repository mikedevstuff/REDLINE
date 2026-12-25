/** The Model Lab screen: set up a series, watch it run, compare everyone who has ever played. */
import { EngineInfo, ask, findEngines } from '../mind/client';
import { builtInPlan } from '../game/commander';
import { recall, store } from '../game/settings';
import { GameRow, Rate, Standing, headToHead, matchesCsv, standings, standingsCsv } from '../lab/stats';
import { Contender } from '../lab/stats';
import { LAB_DEFAULTS, LabSettings, Live, Player, contender, runSeries } from '../lab/series';
import type { Side } from '../sim/types';
import { esc, fill, h, n0, pct } from './dom';
import { seg } from './sheets';
import { SIDE_NAME } from './words';

const KEY = 'redline.lab', KEEP = 3000;
interface Saved { v: 1; rows: GameRow[]; who: Record<string, Contender>; next: number }
const ENDING: Record<string, string> = { base: 'base taken', ascent: 'rocket', rout: 'rout', claim: 'claim lead', time: 'claim at the end', tiebreak: 'tiebreak' };
const AI: Player[] = [{ ai: 'easy' }, { ai: 'normal' }, { ai: 'hard' }];
const clock = (s: number) => (s < 90 ? `${Math.max(1, Math.round(s))} s` : s < 5400 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1)} h`);
const signed = (v: number) => (v > 0 ? '+' : v < 0 ? '−' : '') + n0(Math.abs(v));

interface Run { series: string; a: Contender; b: Contender; pairs: number; rows: (GameRow | null)[]; index: number; aSide: Side; live: Live | null; began: number; stop: AbortController }

export class LabUi {
  readonly root: HTMLElement;
  private saved: Saved;
  private engines: EngineInfo[] | null | undefined;
  private pick: [Player, Player] = [{ ai: 'hard' }, { ai: 'normal' }];
  private set: LabSettings = { ...LAB_DEFAULTS };
  private run: Run | null = null;
  private last: Run | null = null;
  private note = '';
  private setup = h('section', { class: 'panel lsetup' });
  private now = h('section', { class: 'panel lnow' });
  private head = h('section', { class: 'lhead' });
  private board = h('section', { class: 'panel lboard' });
  private list = h('section', { class: 'panel llist' });
  private timer = 0;

  constructor(private done: () => void) {
    const s = recall<Saved>(KEY);
    this.saved = s?.v === 1 ? s : { v: 1, rows: [], who: {}, next: 1 };
    this.root = h('div', { class: 'lab' },
      h('header', { class: 'ltop' }, h('h1', null, 'Model Lab'), h('p', { class: 'dim' }, 'Fast matches with no graphics. The 3D view is switched off here, so a model gets the whole graphics card.'), h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => this.leave() }, 'Done')),
      h('div', { class: 'lgrid' }, h('div', { class: 'lside' }, this.setup, this.now), h('div', { class: 'lmain' }, this.head, this.board, this.list)));
    this.draw();
    void this.look();
    this.timer = window.setInterval(() => this.run && this.drawNow(), 1000);
  }
  leave(): void {
    this.run?.stop.abort();
    clearInterval(this.timer);
    this.done();
  }
  get running(): boolean {
    return !!this.run;
  }

  private async look(): Promise<void> {
    this.engines = undefined;
    this.drawSetup();
    this.engines = await findEngines();
    // The first visit with a model running is most likely about that model.
    const first = this.engines?.filter((e) => e.up).flatMap((e) => e.models.map((m) => ({ e, m })))[0];
    if (first && !this.saved.rows.length && 'ai' in this.pick[0]) this.pick[0] = { model: { engine: first.e.id, model: first.m.id } };
    this.drawSetup();
  }
  private draw(): void {
    this.drawSetup();
    this.drawNow();
    this.drawResults();
  }

  // ---------------------------------------------------------------- setting up

  private who(i: 0 | 1): HTMLElement {
    const p = this.pick[i], up = this.engines?.filter((e) => e.up && e.models.length) ?? [];
    const value = 'ai' in p ? `ai:${p.ai}` : `${p.model.engine}:${p.model.model}`;
    const choices = new Map<string, Player>(AI.map((x) => [`ai:${(x as { ai: string }).ai}`, x]));
    const groups = up.map((e) => h('optgroup', { label: e.name }, e.models.map((m) => {
      choices.set(`${e.id}:${m.id}`, { model: { engine: e.id, model: m.id } });
      return h('option', { value: `${e.id}:${m.id}` }, [m.id, m.params, m.size].filter(Boolean).join(', '));
    })));
    // A model that has since been switched off stays chosen, so nothing changes behind the player's back.
    if (!choices.has(value)) groups.push(h('optgroup', { label: 'Not running now' }, h('option', { value }, 'ai' in p ? value : p.model.model)));
    const sel = h('select', { class: 'lsel', 'aria-label': `Commander ${'AB'[i]}`, disabled: !!this.run, onchange: () => {
      const next = choices.get(sel.value);
      if (next) this.pick[i] = { ...next };
      this.drawSetup();
      this.drawResults();
    } }, h('optgroup', { label: 'Built-in AI' }, AI.map((x) => h('option', { value: `ai:${(x as { ai: string }).ai}` }, `Built-in AI, ${(x as { ai: string }).ai}`))), groups) as HTMLSelectElement;
    sel.value = value;
    const flag = (k: 'think' | 'advice', text: string, tip: string) => {
      if ('ai' in p) return null;
      const box = h('input', { type: 'checkbox', disabled: !!this.run, onchange: () => {
        p[k] = box.checked;
        this.drawSetup();
        this.drawResults();
      } }) as HTMLInputElement;
      box.checked = !!p[k];
      return h('label', { class: 'lcheck', tip }, box, text);
    };
    return h('div', { class: 'lwho' }, h('div', { class: 'cap' }, `Commander ${'AB'[i]}`), sel,
      'ai' in p ? null : h('div', { class: 'lflags' },
        flag('think', 'Think first', '<b>Think first</b><p>A model that can reason aloud does so before it answers. Usually better plans, and many times slower. Set it for one side only to see whether thinking pays.</p>'),
        flag('advice', 'Staff advice', '<b>Staff advice</b><p>Shows the model the built-in AI’s two best plans, as the real game does unless you turn it off. Leave it unticked to measure the model by itself.</p>')));
  }
  private drawSetup(): void {
    const s = this.set, [a, b] = this.pick.map((p) => contender(p, s)), same = a.key === b.key, models = this.pick.filter((p) => 'model' in p).length;
    const busy = !!this.run;
    const seedBox = h('input', { class: 'lseed', value: s.seed, maxlength: 24, 'aria-label': 'Seed', disabled: busy, tip: '<b>Seed</b><p>Decides the terrain and the weather. The same word always gives the same maps, so two series with one seed can be compared fairly.</p>', oninput: () => (s.seed = seedBox.value.trim() || 'lab') }) as HTMLInputElement;
    const estimate = this.guessTime();
    fill(this.setup,
      h('h2', null, 'New series'),
      this.who(0), this.who(1),
      this.engines === null ? h('p', { class: 'warn lsmall' }, "The game's local server is not answering, so only the built-in AI can play.")
        : this.engines && !this.engines.some((e) => e.up) ? h('p', { class: 'dim lsmall' }, 'No local model is running. Start Ollama, LM Studio or llama.cpp, then press Look again.') : null,
      busy ? h('p', { class: 'dim lsmall' }, `${s.pairs * 2} matches on seed “${s.seed}”.`) : [
        h('div', { class: 'lrow' }, seg('Matches', [['1', '2'], ['5', '10'], ['10', '20'], ['25', '50']], () => String(s.pairs) as '1' | '5' | '10' | '25', (v) => {
          s.pairs = +v;
          this.drawSetup();
        }), h('div', null, h('div', { class: 'cap' }, 'Seed'), seedBox)),
        models ? h('div', { class: 'lrow' },
          seg('If a model gives no legal order', [['hold', 'Rover holds', 'Measures the model alone. A model that writes nonsense loses.'], ['ai', 'Built-in AI steps in', 'As in the real game. Results then mix the model’s skill with the built-in AI’s.']], () => s.gaps, (v) => {
            s.gaps = v;
            this.drawSetup();
            this.drawResults();
          }),
          seg('Give up on a sol after', [['1', '1 min'], ['3', '3 min'], ['10', '10 min']], () => String(s.patienceMin) as '1' | '3' | '10', (v) => (s.patienceMin = +v))) : null],
      h('p', { class: 'dim lsmall' }, 'Every seed is played twice with the sides swapped, so neither commander gets the better ground.', models === 2 ? ' Two models take turns. If both do not fit in video memory together, each sol waits for them to swap.' : '', estimate ? ` About ${estimate} at the speed measured so far.` : ''),
      same ? h('p', { class: 'warn lsmall' }, 'These two are the same commander. Choose another, or change one of its settings.') : null,
      h('div', { class: 'lacts' },
        busy ? h('button', { class: 'btn', onclick: () => this.run?.stop.abort() }, 'Stop series') : h('button', { class: 'btn go', disabled: same, onclick: () => void this.start() }, `Play ${s.pairs * 2} matches`),
        busy ? null : h('button', { class: 'btn', onclick: () => void this.look() }, 'Look again')));
  }
  /** From how long these two have taken before. */
  private guessTime(): string {
    const [a, b] = this.pick.map((p) => contender(p, this.set).key);
    const per = (k: string) => {
      const mine = this.saved.rows.slice(-200).flatMap((r) => r.sides.filter((s) => s.key === k).map((s) => s.planS));
      return mine.length ? mine.reduce((x, y) => x + y, 0) / mine.length : null;
    };
    const x = per(a), y = per(b);
    return x === null || y === null ? '' : clock((x + y) * this.set.pairs * 2);
  }

  // ---------------------------------------------------------------- running

  private async start(): Promise<void> {
    const [pa, pb] = this.pick, a = contender(pa, this.set), b = contender(pb, this.set);
    this.saved.who[a.key] = a;
    this.saved.who[b.key] = b;
    const run: Run = { series: `S${this.saved.next++}`, a, b, pairs: this.set.pairs, rows: Array(this.set.pairs * 2).fill(null), index: 0, aSide: 0, live: null, began: performance.now(), stop: new AbortController() };
    this.run = this.last = run;
    this.note = '';
    this.draw();
    let painted = 0;
    try {
      await runSeries({
        a: pa, b: pb, settings: { ...this.set }, tools: { ask, plan: builtInPlan }, signal: run.stop.signal, series: run.series,
        started: (i, side) => Object.assign(run, { index: i, aSide: side, live: null }),
        live: (l) => {
          run.live = l;
          if (performance.now() - painted > 120) {
            painted = performance.now();
            this.drawNow();
          }
        },
        done: (row, i) => {
          run.rows[i] = row;
          this.saved.rows.push(row);
          if (this.saved.rows.length > KEEP) this.saved.rows.splice(0, this.saved.rows.length - KEEP);
          store(KEY, this.saved);
          this.drawNow();
          this.drawResults();
        },
        // Lets the page breathe between sols.
        pause: () => new Promise((r) => setTimeout(r, 0)),
      });
    } catch (e) {
      const played = run.rows.filter(Boolean).length;
      this.note = run.stop.signal.aborted ? `Stopped. ${played ? `${played} finished match${played > 1 ? 'es' : ''} kept.` : 'No match had finished.'}` : `${(e as Error).message.replace(/[.\s]*$/, '.')} ${played ? `${played} finished match${played > 1 ? 'es are' : ' is'} kept.` : 'Nothing was recorded.'}`;
    }
    this.run = null;
    this.draw();
  }

  private drawNow(): void {
    const r = this.run ?? this.last;
    if (!r) {
      this.now.hidden = true;
      return;
    }
    this.now.hidden = false;
    const played = r.rows.filter((x): x is GameRow => !!x), on = !!this.run, spent = (performance.now() - r.began) / 1000;
    const mark = (row: GameRow | null, i: number) => {
      const aSide = (i % 2) as Side;
      if (!row) return h('i', { class: on && i === r.index ? 'on' : '', tip: on && i === r.index ? 'Playing now' : 'Not played' });
      const won = row.winner === 'draw' ? '=' : row.winner === aSide ? 'A' : 'B';
      return h('i', { class: `w${won === '=' ? 'D' : won}`, tip: `<b>Seed ${esc(row.seed)}</b><p>${won === '=' ? 'Drawn' : `${esc((won === 'A' ? r.a : r.b).name)} won as ${SIDE_NAME[row.winner as Side]}`}, ${ENDING[row.reason] ?? row.reason}, ${row.sols} sols.</p>` }, won);
    };
    const line = (side: Side) => h('div', { class: 'lcells' }, h('span', { class: 'dim' }, `A as ${SIDE_NAME[side]}`), h('div', null, r.rows.map((x, i) => (i % 2 === side ? mark(x, i) : null))));
    const l = r.live, names = l ? (r.aSide === 0 ? [r.a, r.b] : [r.b, r.a]) : null;
    fill(this.now,
      h('h2', null, on ? `Match ${r.index + 1} of ${r.rows.length}` : `Series ${r.series.slice(1)}, ${played.length} of ${r.rows.length} played`),
      on && l && names ? h('p', { class: 'llive', role: 'status' }, `Sol ${Math.min(l.sol, l.maxSols)} of ${l.maxSols}. Claim `, h('b', { class: 'us' }, l.claim[0]), ' to ', h('b', { class: 'them' }, l.claim[1]), '.', h('br'),
        h('span', { class: 'dim' }, l.waitingFor === null ? 'Playing it out' : `${names[l.waitingFor].name} is planning${l.tokens ? `, ${l.tokens} tokens` : ''}`)) : null,
      line(0), line(1),
      h('p', { class: 'dim lsmall' }, h('b', null, 'A'), ` ${r.a.name}${r.a.note ? ', ' + r.a.note : ''}`, h('br'), h('b', null, 'B'), ` ${r.b.name}${r.b.note ? ', ' + r.b.note : ''}`),
      on && played.length ? h('p', { class: 'dim lsmall' }, `${clock((spent / played.length) * (r.rows.length - played.length))} left, going by the matches so far.`) : null,
      !on && this.note ? h('p', { class: 'alarm lsmall', role: 'status' }, this.note) : null);
  }

  // ---------------------------------------------------------------- results

  private label = (key: string): string => {
    const c = this.saved.who[key];
    return c ? `${c.name}${c.note ? `, ${c.note}` : ''}` : key;
  };
  private drawResults(): void {
    const rows = this.saved.rows;
    if (!rows.length) {
      fill(this.head);
      fill(this.board, h('h2', null, 'Results'), h('p', { class: 'dim lempty' }, 'Nothing played yet. Try the built-in AI on hard against normal first: it takes a minute or two and shows how this page works. Then put your own model in seat A.'));
      this.list.hidden = true;
      return;
    }
    const all = standings(rows);
    this.drawHead();
    fill(this.board,
      h('div', { class: 'lbar' }, h('h2', null, 'Everyone so far'), h('span', { class: 'dim' }, `${n0(rows.length)} match${rows.length > 1 ? 'es' : ''}`), h('span', { class: 'grow' }),
        h('button', { class: 'btn small', onclick: () => this.save('redline-lab-standings.csv', standingsCsv(all, this.label)) }, 'Save table as CSV'),
        h('button', { class: 'btn small', onclick: () => this.save('redline-lab-matches.csv', matchesCsv(rows, this.label)) }, 'Save matches as CSV'),
        this.clearButton()),
      this.table(all),
      h('p', { class: 'dim lsmall' }, 'Thin lines show the range the true value lies in 95 times out of 100. While two ranges overlap widely, more matches may still change the order.'));
    this.list.hidden = false;
    fill(this.list, h('details', null, h('summary', null, 'Latest matches'), h('div', { class: 'lscroll' }, h('table', { class: 'ltable' },
      h('thead', null, h('tr', null, ['Series', 'Seed', 'Meridian', 'Karst', 'Winner', 'Won by', 'Sols', 'Claim'].map((t) => h('th', null, t)))),
      h('tbody', null, rows.slice(-40).reverse().map((g) => h('tr', null,
        [g.series.slice(1), g.seed, this.label(g.sides[0].key), this.label(g.sides[1].key), g.winner === 'draw' ? 'Draw' : this.label(g.sides[g.winner].key), ENDING[g.reason] ?? g.reason, g.sols, `${g.sides[0].claim} to ${g.sides[1].claim}`].map((t) => h('td', null, t)))))))));
  }
  /** The chosen pair's record against each other, if they have met. */
  private drawHead(): void {
    const [a, b] = this.pair();
    fill(this.head, a !== b && headToHead(this.saved.rows, a, b).games ? this.verdict(a, b) : null);
  }
  private pair(): [string, string] {
    return this.run ? [this.run.a.key, this.run.b.key] : [contender(this.pick[0], this.set).key, contender(this.pick[1], this.set).key];
  }
  private verdict(a: string, b: string): HTMLElement {
    const x = headToHead(this.saved.rows, a, b), s = x.score, A = this.label(a), B = this.label(b);
    const sure = s.lo > 0.5 ? `${A} is the stronger commander here.` : s.hi < 0.5 ? `${B} is the stronger commander here.` : x.games < 20 ? 'Too few matches to say who is stronger.' : 'Too close to call.';
    return h('div', { class: 'lverdict' },
      h('p', { class: 'lscore' }, h('b', null, `${x.a + x.draws / 2} to ${x.b + x.draws / 2}`), ` ${A} against ${B}`),
      h('p', null, h('b', null, sure), ` ${x.games} matches between them put ${A}’s true win rate between ${pct(s.lo)} and ${pct(s.hi)}. It won ${x.asMeridian[0]} of ${x.asMeridian[1]} as Meridian and ${x.asKarst[0]} of ${x.asKarst[1]} as Karst.`));
  }
  private armed = 0;
  private clearButton(): HTMLElement {
    const el = h('button', { class: 'btn small', disabled: !!this.run, onclick: () => {
      if (performance.now() - this.armed > 4000) {
        this.armed = performance.now();
        el.textContent = `Delete all ${this.saved.rows.length}?`;
        setTimeout(() => (el.textContent = 'Clear results'), 4000);
        return;
      }
      this.saved = { v: 1, rows: [], who: {}, next: 1 };
      this.last = null;
      store(KEY, null);
      this.draw();
    } }, 'Clear results');
    return el;
  }
  private save(name: string, text: string): void {
    // The mark at the front tells Excel the file is UTF-8.
    const url = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' }));
    const a = h('a', { href: url, download: name }) as HTMLAnchorElement;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  /** One row per commander, one small chart per measure. All five share the row, so the eye compares down a column. */
  private table(all: Standing[]): HTMLElement {
    const lo = Math.floor(Math.min(900, ...all.map((s) => s.rating.elo - s.rating.margin)) / 200) * 200, hi = Math.ceil(Math.max(1100, ...all.map((s) => s.rating.elo + s.rating.margin)) / 200) * 200;
    const fast = Math.max(10, ...all.map((s) => s.tps).filter(Number.isFinite)), tick = 10 ** Math.floor(Math.log10(fast)), top = Math.ceil(fast / tick) * tick;
    const worst = Math.max(0.1, ...all.map((s) => s.illegal.hi).filter((x) => x < 1)), badTop = worst > 0.5 ? 1 : worst > 0.25 ? 0.5 : 0.25;
    const none = (why: string) => h('td', { class: 'dim lnone' }, why);
    const rate = (r: Rate, max: number, tip: string, zero: string, base?: number) => (!r.n ? none(zero) : cell(pct(r.p), `n ${n0(r.n)}`, bar(r.p / max, r.lo / max, r.hi / max, base === undefined || Number.isNaN(base) ? null : base / max), tip));
    const head = (name: string, tip: string, a: string, m: string, z: string) => h('th', { tip }, name, h('div', { class: 'laxis' }, h('span', null, a), h('span', null, m), h('span', null, z)));
    const now = new Set(this.pair());
    return h('div', { class: 'lscroll' }, h('table', { class: 'lboardt' },
      h('thead', null, h('tr', null, h('th', null, 'Commander'),
        head('Win rate', '<b>Win rate</b> <code>wins / matches</code><p>A draw counts half. It depends on who the opponents were, so compare commanders by Elo when they have met different ones. The thin line is Wilson’s 95% interval.</p>', '0', '50', '100%'),
        head('Elo', '<b>Elo</b> <code>P(win) = 1 / (1 + 10^((R₂ − R₁) / 400))</code><p>The ratings that best explain every match at once. The built-in AI on normal is fixed at 1000. 100 points more means winning about 64% of the time, 200 points about 76%.</p>', String(lo), String((lo + hi) / 2), String(hi)),
        head('Illegal orders', '<b>Illegal orders</b> <code>refused / checked</code><p>Orders for rovers or sites that do not exist, or that the rules forbid. Second tries are counted too. Lower is better.</p>', '0', pct(badTop / 2).replace('%', ''), pct(badTop)),
        head('Right predictions', '<b>Right predictions</b> <code>right / made</code><p>How often it named a site the enemy really drove to. The upright tick is what blind guessing would score, which is more than 1 in 15 because the enemy visits several sites a sol.</p>', '0', '50', '100%'),
        head('Tokens a second', '<b>Tokens a second</b> <code>tokens written / writing time</code><p>As reported by the program running the model. A token is about three quarters of a word.</p>', '0', String(top / 2), String(top)))),
      h('tbody', null, all.map((s) => {
        const c = this.saved.who[s.key], e = s.rating;
        return h('tr', { class: now.has(s.key) ? 'now' : '' },
          h('th', { scope: 'row' }, h('b', null, c?.name ?? s.key), h('small', null, [c?.note, `${s.games} match${s.games > 1 ? 'es' : ''}`].filter(Boolean).join(', '))),
          rate(s.win, 1, `<b>${s.wins} won of ${s.games}</b>${s.draws ? `, ${s.draws} drawn` : ''}<p>Between ${pct(s.win.lo)} and ${pct(s.win.hi)} with 95% confidence.</p>`, ''),
          cell(n0(e.elo), e.margin ? `± ${n0(e.margin)}` : 'fixed', bar(null, (e.elo - e.margin - lo) / (hi - lo), (e.elo + e.margin - lo) / (hi - lo), null, (e.elo - lo) / (hi - lo)), `<b>${n0(e.elo)}</b><p>${e.margin ? `${signed(e.elo - 1000)} against the built-in AI on normal, give or take ${n0(e.margin)}. That is an expected win rate of ${pct(1 / (1 + 10 ** ((1000 - e.elo) / 400)))} against it.` : 'The yardstick everyone else is measured against.'}</p>`),
          rate(s.illegal, badTop, `<b>${n0(s.illegal.p * s.illegal.n)} refused of ${n0(s.illegal.n)}</b><p>${c?.model ? `${pct(s.filled.p)} of its rovers were left without an order of its own.` : 'The built-in AI only considers legal orders.'}</p>`, 'none given'),
          rate(s.read, 1, `<b>${n0(s.read.p * s.read.n)} right of ${s.read.n}</b><p>Blind guessing would get about ${pct(s.chance)}.</p>`, 'made none', s.chance),
          Number.isFinite(s.tps) ? cell(s.tps < 10 ? s.tps.toFixed(1) : n0(s.tps), `n ${n0(s.tokens)}`, bar(s.tps / top, null, null, null), `<b>${s.tps.toFixed(1)} tokens a second</b><p>Over ${n0(s.tokens)} tokens. Orders took ${s.secondsPerSol.toFixed(1)} s a sol, waiting included.${s.silent ? ` No answer in ${s.silent} of ${s.sols} sols.` : ''}</p>`) : none('no model'));
      }))));
  }
}

const cell = (value: string, n: string, chart: HTMLElement, tip: string) => h('td', { tip, tabindex: 0 }, h('div', { class: 'lval' }, h('b', null, value), h('small', null, n)), chart);
/** A thin bar from zero, a 95% line, and marks for a baseline or a rating. Positions run from 0 to 1. */
function bar(to: number | null, lo: number | null, hi: number | null, base: number | null, dot?: number): HTMLElement {
  const at = (v: number) => `${(Math.max(0, Math.min(1, v)) * 100).toFixed(2)}%`;
  return h('div', { class: 'lchart' },
    to !== null ? h('i', { class: 'fill', style: `width:${at(to)}` }) : null,
    lo !== null && hi !== null ? h('i', { class: 'span', style: `left:${at(lo)};right:${at(1 - Math.min(1, hi))}` }) : null,
    base !== null ? h('i', { class: 'chance', style: `left:${at(base)}` }) : null,
    dot !== undefined ? h('i', { class: 'dot', style: `left:${at(dot)}` }) : null);
}
