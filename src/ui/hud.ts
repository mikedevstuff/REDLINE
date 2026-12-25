import { MatchState, Orders, Unit, Verb, VERBS } from '../sim/types';
import { ASCENT_FLOW, ASCENT_GOAL, HEAT_NEED, ICE_PER_CH4, MAX_ROVERS, PANEL_COST, PANEL_KWH, income, produce, solarFactor, supplied } from '../sim/economy';
import { CLAIM_LEAD, SideView, rovers, viewFor } from '../sim/game';
import { SITES } from '../sim/map';
import { WEAPONS, costOf, specOf } from '../sim/vehicle';
import { visionAt } from '../sim/battle';
import { ICON, fill, h, n0, pct, svg } from './dom';
import { KIND_NAME, SIDE_NAME, VERB_NAME, VERB_TIP, orderText, siteYield } from './words';

export interface HudHost {
  match: MatchState;
  orders: Orders;
  selected: string | null;
  verb: Verb;
  readMode: boolean;
  /** Seconds to reach the order's site, or null when holding. */
  eta(id: string): number | null;
  select(id: string | null, look?: boolean): void;
  setVerb(v: Verb): void;
  toggleRead(): void;
  changed(): void;
  execute(): void;
  menu(): void;
  openGarage(): void;
  enemyLine(): string;
  /** The newest message from Karst, once it has arrived. */
  radio(): string;
}

/** Everything on screen while giving orders. */
export class Hud {
  readonly top = h('header', { class: 'top' });
  private fleet = h('section', { class: 'fleet', 'aria-label': 'Your rovers' });
  private strip = h('section', { class: 'strip', 'aria-label': 'Orders' });
  private base = h('section', { class: 'panel base', 'aria-label': 'Base' });
  private commit = h('section', { class: 'commit' });
  private radio = h('p', { class: 'radio', role: 'status' });
  private flow = h('div');
  private outs: Record<string, HTMLOutputElement> = {};
  private sliders: Record<string, HTMLInputElement> = {};
  private builds = h('div', { class: 'builds' });
  private stock = h('div', { class: 'dim num' });
  private rocketOut = h('output') as HTMLOutputElement;

  constructor(private host: HudHost) {}

  mount(root: HTMLElement): void {
    this.buildBase();
    root.append(this.top, this.radio, this.fleet, this.base, this.strip, this.commit);
    this.refresh();
  }

  refresh(): void {
    renderTop(this.top, this.host.match, () => this.host.menu());
    this.renderFleet();
    this.renderStrip();
    this.refreshBase();
    this.refreshCommit();
    this.refreshTags();
  }

  private renderFleet(): void {
    const { match, orders, selected } = this.host;
    fill(this.fleet, rovers(match, 0).map((u) => {
      const spec = specOf(u.design);
      const o = orders.units[u.id];
      const eta = this.host.eta(u.id);
      const late = eta !== null && eta > 43;
      return h('button', {
        class: 'card', 'aria-pressed': String(selected === u.id), onclick: () => this.host.select(u.id), ondblclick: () => this.host.select(u.id, true), tip: unitTip(u),
      },
        h('div', { class: 'row' }, h('span', { class: 'name' }, `${u.id} ${u.design.name}`), u.supplied ? null : h('span', { class: 'warn cap' }, 'cut off')),
        h('div', { class: `order${o && o.do !== 'hold' ? '' : ' none'}` }, orderText(o), eta !== null ? h('span', { class: late ? 'warn' : 'dim' }, late ? ' (two sols)' : ` ${Math.round(eta)} s`) : null),
        h('div', { class: 'bars' },
          h('div', null, 'Hull', bar(u.hp / u.maxHp)),
          h('div', null, u.design.drive === 'methane' ? 'Fuel' : 'Charge', bar(u.store / spec.store))));
    }));
  }

  private renderStrip(): void {
    const { selected, verb, readMode, match } = this.host;
    const u = match.units.find((x) => x.id === selected);
    const hint = readMode ? 'Click the site where you expect Karst to strike.'
      : !u ? 'Pick a rover, then click a site.'
      : verb === 'hold' ? `${u.id} will dig in where it stands.`
      : verb === 'raid' ? `Click a Karst site for ${u.id} to sabotage.` : `Click a site to send ${u.id} there.`;
    fill(this.strip,
      h('div', { class: 'hint' }, hint),
      u ? h('div', { class: 'verbs', role: 'group', 'aria-label': 'Order type' }, VERBS.map((v, i) =>
        h('button', { 'aria-pressed': String(!readMode && verb === v), onclick: () => this.host.setVerb(v), tip: VERB_TIP[v] + `<p class="dim">Key ${i + 1}</p>` }, svg(ICON[v]), VERB_NAME[v]))) : null);
  }

  private renderCommit(): void {
    const { orders, readMode } = this.host;
    fill(this.commit,
      h('button', {
        class: 'panel read', 'aria-pressed': String(readMode), onclick: () => this.host.toggleRead(),
        tip: '<b>The Read</b><p>Name the site where you expect the enemy to go. If any Karst rover was ordered there, your rovers within 210 m of it shoot 30% more accurately. Karst is making the same guess about you.</p>',
      }, h('span', null, orders.read ? 'You expect them at' : 'Where will Karst strike?', h('small', null, 'Guess right: 30% better aim there')), h('b', { class: orders.read ? 'them' : 'warn' }, orders.read ?? (readMode ? 'click a site' : 'Guess'))),
      h('button', { class: 'btn go', onclick: () => this.host.execute() }, `Play sol ${this.host.match.turn}`, h('small', null, this.host.enemyLine())));
  }
  refreshCommit(): void {
    this.renderCommit();
    const said = this.host.radio();
    if (this.radio.dataset.said === said) return;
    this.radio.dataset.said = said;
    fill(this.radio, said ? [h('b', { class: 'them' }, 'Karst '), `“${said}”`] : []);
  }

  // ------------------------------------------------------------ base and chemistry

  private buildBase(): void {
    const slider = (k: 'fuel' | 'build' | 'charge', name: string, tip: string) => {
      const input = h('input', { type: 'range', min: 0, max: 100, step: 5, 'aria-label': name }) as HTMLInputElement;
      input.addEventListener('input', () => {
        this.rebalance(k, +input.value);
        this.host.changed();
      });
      this.sliders[k] = input;
      this.outs[k] = h('output') as HTMLOutputElement;
      return h('label', { tip }, name, input, this.outs[k]);
    };
    const rocket = h('input', { type: 'range', min: 0, max: 100, step: 5, 'aria-label': 'Methane sent to the rocket' }) as HTMLInputElement;
    rocket.addEventListener('input', () => {
      this.host.orders.ascent = +rocket.value;
      this.host.changed();
    });
    this.sliders.ascent = rocket;
    fill(this.base,
      h('h2', null, 'Halcyon Base', this.stock),
      this.flow,
      h('div', { class: 'split' },
        slider('fuel', 'Fuel', `<b>Power to fuel</b><p>Runs the electrolysis cell and the ice drills. <code>2 H₂O → 2 H₂ + O₂</code>, then <code>CO₂ + 4 H₂ → CH₄ + 2 H₂O</code>. One kg of methane costs 29.5 kWh and ${ICE_PER_CH4} kg of new ice.</p>`),
        slider('build', 'Shop', '<b>Power to the workshop</b><p>Makes parts for repairs, new rovers and solar panels, at 9 kWh each.</p>'),
        slider('charge', 'Bank', '<b>Power to the battery bank</b><p>Recharges your electric rovers after each battle. Holds 420 kWh. Fuel power that has no ice to work on ends up here too, at a loss.</p>')),
      h('div', { class: 'sect' }, h('div', { class: 'cap', tip: `<b>Workshop</b><p>One job a sol, paid in parts when the sol ends. A solar array adds ${PANEL_KWH} kWh every clear sol. You can have ${MAX_ROVERS} rovers at most.</p>` }, 'Build this sol'), this.builds, h('button', { class: 'btn small gopen', onclick: () => this.host.openGarage(), tip: '<b>Garage</b><p>Change the designs you can build. Rovers already in the field stay as they are.</p>' }, 'Open the Garage')),
      h('div', { class: 'sect split' }, h('label', {
        tip: `<b>Ascent rocket</b><p>Fill it with ${ASCENT_GOAL} kg of methane and it launches: you win at once. Its plumbing takes ${ASCENT_FLOW} kg a sol at most, and every kilogram is one your rovers cannot burn. Both sides can see both rockets.</p>`,
      }, 'Rocket', rocket, this.rocketOut)));
  }

  private rebalance(k: 'fuel' | 'build' | 'charge', v: number): void {
    const p = this.host.orders.power;
    const others = (['fuel', 'build', 'charge'] as const).filter((x) => x !== k);
    const left = 100 - v, sum = p[others[0]] + p[others[1]];
    const a = sum > 0 ? Math.round((left * p[others[0]]) / sum / 5) * 5 : Math.round(left / 10) * 5;
    p[k] = v;
    p[others[0]] = a;
    p[others[1]] = left - a;
  }

  refreshBase(): void {
    const { match, orders } = this.host;
    const s = match.sides[0];
    const dust = match.dust[match.turn - 1] ?? 0;
    const inc = income(match, 0, dust);
    const f = produce(s.ice + inc.ice, inc, orders.power);
    this.stock.textContent = `${n0(s.parts)} parts`;
    this.stock.title = '';
    const set = (k: string, v: number, out: string) => {
      const el = this.sliders[k];
      if (document.activeElement !== el || +el.value !== v) el.value = String(v);
      el.style.setProperty('--p', v + '%');
      if (this.outs[k]) this.outs[k].textContent = out;
    };
    set('fuel', orders.power.fuel, `+${n0(f.methane)} kg CH₄`);
    set('build', orders.power.build, `+${n0(f.parts)} parts`);
    set('charge', orders.power.charge, `+${n0(f.bank)} kWh`);
    set('ascent', orders.ascent, '');
    const up = Math.min(ASCENT_FLOW, ((s.ch4 + f.methane) * orders.ascent) / 100, ASCENT_GOAL - s.ascent);
    this.rocketOut.textContent = `+${n0(up)} kg`;
    this.flow.innerHTML = flowChart({
      power: inc.gross, solar: solarFactor(dust), heat: inc.heat - f.heatFree, free: f.heatFree, iceIn: inc.ice, ice: s.ice, made: f.methane, tank: s.ch4, bank: s.bank, limit: f.limit,
    });
    this.flow.dataset.tip = `<b>This sol at Halcyon</b><p>${n0(inc.gross)} kWh comes in: a 1,150 kWh reactor plus sunlight, at ${pct(solarFactor(dust))} strength through today's dust.</p><p>Heating the habitat takes ${n0(inc.heat)} kWh. The Sabatier reaction gives off heat, which covers ${n0(f.heatFree)} of it for free.</p><p>${
      f.limit === 'ice' ? '<span class="warn">Ice is the bottleneck.</span> Take another ice well, or move power elsewhere.' : f.limit === 'power' ? 'Power is the bottleneck, not ice.' : 'The fuel plant is idle.'}</p>`;

    const full = rovers(match, 0).length >= MAX_ROVERS;
    const have = s.parts + f.parts;
    const opt = (id: string | null, label: string, cost: number, tip: string) => {
      const short = cost > have;
      return h('button', {
        class: short ? 'short' : '', 'aria-pressed': String(orders.build === id), tip, disabled: id !== null && id !== 'solar' && full,
        onclick: () => {
          orders.build = id;
          this.host.changed();
        },
      }, label, h('small', null, cost ? (short ? `${cost}, ${Math.ceil(cost - have)} short` : `${cost} parts`) : 'save up'));
    };
    fill(this.builds,
      s.blueprints.map((b) => {
        const sp = specOf(b), w = WEAPONS[b.weapon];
        return opt(b.name, b.name, costOf(b), `<b>${b.name}</b><p>${b.drive === 'methane' ? 'Methane engine' : 'Battery-electric'}, ${n0(sp.peakKw)} kW, ${(sp.mass / 1000).toFixed(1)} t. ${w.name}: ${w.damage} damage out to ${w.range} m, beats ${w.pen} mm of armor. Front armor ${b.armorFront} mm.</p>`);
      }),
      opt('solar', 'Solar array', PANEL_COST, `<b>Solar array</b><p>Adds ${PANEL_KWH} kWh to every clear sol. Dust storms cut it like any other panel.</p>`),
      opt(null, 'Nothing', 0, '<b>Save up</b><p>Keep the parts for repairs or something bigger next sol.</p>'));
  }

  private refreshTags(): void {}
}

const bar = (v: number) => {
  const i = h('i');
  i.style.width = `${Math.max(0, Math.min(1, v)) * 100}%`;
  if (v < 0.3) i.style.background = 'var(--them)';
  return h('div', { class: 'bar' }, i);
};

function unitTip(u: Unit): string {
  const s = specOf(u.design), w = WEAPONS[u.design.weapon];
  const hurt = [u.radiator < 0.99 ? `radiator ${pct(u.radiator)}` : '', u.mobility < 0.99 ? `wheels ${pct(u.mobility)}` : '', u.gun < 0.99 ? `gun ${pct(u.gun)}` : ''].filter(Boolean);
  return `<b>${u.id} ${u.design.name}</b><p>${w.name}, ${u.ammo} rounds, reaches ${w.range} m and beats ${w.pen} mm of armor.</p><p>${n0(s.peakKw)} kW ${
    u.design.drive === 'methane' ? 'methane engine' : 'electric'}, ${(s.mass / 1000).toFixed(1)} t. Armor ${u.design.armorFront} mm front, ${u.design.armorSide} mm sides.</p>${
    hurt.length ? `<p class="warn">Damaged: ${hurt.join(', ')}. Repairs fastest at base.</p>` : ''}${
    u.supplied ? '' : '<p class="warn">Not next to a site joined to base, so it gets no fuel, ammo or repairs.</p>'}<p class="dim">Double-click to look closer. Tab picks the next one.</p>`;
}

/** Tooltip for a site in the world. */
export function siteTip(m: MatchState, id: string): string {
  const s = SITES.find((x) => x.id === id)!;
  const st = m.sites[id];
  const chain = supplied(m, 0).has(id);
  const what = s.kind === 'ridge' ? `High ground. Sees ${s.sight} m, and rovers firing from it hit more often.` : s.kind === 'relay' ? 'The most valuable claim, and it overhears where every enemy rover ends its sol.' : s.kind === 'hq' ? 'Lose this and lose the match.' : '';
  return `<b>${s.id}</b><p>${KIND_NAME[s.kind]}${siteYield(s) ? `: ${siteYield(s)} a sol` : ''}. ${what}</p><p>${
    st.owner === null ? 'Unclaimed.' : `Held by <span class="${st.owner === 0 ? 'us' : 'them'}">${SIDE_NAME[st.owner]}</span>.`} ${
    st.wrecked > 0 ? `<span class="warn">Sabotaged, back in ${st.wrecked} sol${st.wrecked > 1 ? 's' : ''}.</span>` : ''} ${
    st.owner === 0 && !chain ? '<span class="warn">Cut off from base, so it sends nothing home.</span>' : ''}</p><p class="dim">Roads to ${s.links.join(', ')}</p>`;
}

export function renderTop(el: HTMLElement, m: MatchState, menu: () => void, view: SideView = viewFor(m, 0)): void {
  const [a, b] = [m.sides[0], m.sides[1]];
  const lead = a.claim - b.claim;
  const off = Math.max(-1, Math.min(1, lead / CLAIM_LEAD)) * 50;
  const seg = h('i');
  seg.style.left = `${off < 0 ? 50 + off : 50}%`;
  seg.style.width = `${Math.abs(off)}%`;
  seg.style.background = lead >= 0 ? 'var(--us)' : 'var(--them)';
  const last = Math.min(m.turn, m.maxTurns);
  // How close the match is to ending on claim, in words, and louder as it gets near.
  const ahead = Math.abs(lead), pace = ahead ? Math.max(1, CLAIM_LEAD - ahead) : 0;
  const state = !ahead ? `level, ${CLAIM_LEAD} ahead wins` : `${lead > 0 ? 'You lead' : 'Karst leads'} by ${ahead}, ${m.winner === null ? `wins in ${pace} more` : 'match over'}`;
  fill(el,
    h('div', { class: 'left' },
      h('span', { class: 'sol' }, `Sol ${last} `, h('small', null, `of ${m.maxTurns}`)),
      h('span', { class: 'dust', tip: `<b>Dust: today, tomorrow, the day after</b><p>Dust starves solar panels and shortens sight. Rovers can see ${n0(visionAt(view.dust[0]))} m today, against ${n0(visionAt(0))} m in clear air. Tomorrow's forecast is firm. The third is a guess.</p>` },
        ['Now', '+1', '+2'].map((n, i) => {
          const f = h('i');
          f.style.height = `${view.dust[i] * 100}%`;
          return h('span', null, h('b', null, f), n);
        }))),
    h('div', { class: 'tally', tip: `<b>Claim</b><p>Every working site you hold earns 1 claim a sol, and the Relay earns 3. Lead by ${CLAIM_LEAD} and you win at once. Otherwise the higher claim after sol ${m.maxTurns} wins.</p><p>You also win by taking Obsidian, by destroying every rover, or by fuelling your rocket with ${ASCENT_GOAL} kg of methane.</p>` },
      h('span', { class: 'v us num' }, String(a.claim)),
      h('div', { class: 'rail' }, seg, h('i', { class: 'mid' })),
      h('span', { class: 'v them num' }, String(b.claim)),
      h('div', { class: 'rockets' }, h('span', null, `Meridian, rocket ${pct(a.ascent / ASCENT_GOAL)}`), h('span', { class: ahead >= CLAIM_LEAD * 0.5 ? (lead > 0 ? 'us' : 'warn') : '' }, state), h('span', null, `Karst, rocket ${pct(b.ascent / ASCENT_GOAL)}`))),
    h('div', { class: 'right' }, h('button', { class: 'iconbtn', 'aria-label': 'Menu', onclick: menu }, svg(ICON.menu))));
}

/** The plant, drawn as the actual reaction with this sol's real quantities. */
function flowChart(v: { power: number; solar: number; heat: number; free: number; iceIn: number; ice: number; made: number; tank: number; bank: number; limit: string }): string {
  const h2 = v.made * 0.503, water = v.made * 4.5, back = v.made * 2.25;
  const box = (x: number, y: number, w: number, name: string, hot = false) =>
    `<rect x="${x}" y="${y}" width="${w}" height="30" rx="2" fill="rgba(0,0,0,.3)" stroke="${hot ? '#eebb5c' : 'rgba(242,234,223,.35)'}"/><text x="${x + w / 2}" y="${y + 19}" text-anchor="middle">${name}</text>`;
  const line = (d: string, c = 'rgba(242,234,223,.55)') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.4" marker-end="url(#ar)"/>`;
  const t = (x: number, y: number, s: string, a = 'middle', c = 'lab') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
  return `<svg class="flow" viewBox="0 0 280 150" role="img" aria-label="Ice to methane">
  <defs><marker id="ar" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 6 3 0 6z" fill="rgba(242,234,223,.7)"/></marker></defs>
  ${t(0, 12, 'Power', 'start')}<text x="0" y="28">${n0(v.power)} kWh</text>
  ${t(140, 12, 'Heating')}<text x="140" y="28" text-anchor="middle">−${n0(v.heat)}</text>
  ${t(280, 12, 'Bank', 'end')}<text x="280" y="28" text-anchor="end">${n0(v.bank)} kWh</text>
  ${box(0, 58, 58, 'Ice', v.limit === 'ice')}${box(92, 58, 82, 'Electrolysis', v.limit === 'power')}${box(208, 58, 72, 'Sabatier')}
  ${line('M58 73H90')}${line('M174 73H206')}
  ${line('M244 88V101H133V90', '#a9cfe2')}
  ${line('M222 40V56')}
  ${t(74, 67, n0(water / 2))}${t(190, 67, `H₂ ${h2.toFixed(0)}`)}
  ${t(218, 50, 'CO₂', 'end')}
  ${t(188, 113, `water back ${n0(back)} kg`)}
  ${t(0, 104, `${n0(v.ice)} kg, +${n0(v.iceIn)}`, 'start')}
  <path d="M0 124H280" stroke="rgba(242,234,223,.15)"/>
  ${t(0, 143, 'Methane tank', 'start')}<text x="280" y="143" text-anchor="end">${n0(v.tank)} kg <tspan fill="#b9cf9a">+${n0(v.made)}</tspan></text></svg>`;
}
export { HEAT_NEED };
