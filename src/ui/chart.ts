/** Small line charts that share one horizontal axis, with a crosshair and a readout. */
import { h } from './dom';

export interface Line { pts: [number, number][]; kind: 'mine' | 'stock' | 'limit' | 'ref'; label?: string; /** x where the label sits */ at?: number; below?: boolean }
export interface Pane { title: string; tip?: string; height: number; max: number; ticks: number[]; unit: string; lines: Line[]; min?: number; fill?: boolean }
export interface ChartSpec { width: number; x: [number, number]; xTicks: number[]; xLabel: string; panes: Pane[]; read: (x: number) => string; idle: string; mark?: { x: number; label: string } }

export const L = 34, R = 8, GAP = 23, FOOT = 34;
export function niceTicks(max: number, count = 3): number[] {
  const raw = max / count, p = 10 ** Math.floor(Math.log10(raw)), k = raw / p;
  const step = (k > 5 ? 10 : k > 2 ? 5 : k > 1 ? 2 : 1) * p;
  return Array.from({ length: Math.floor(max / step + 1e-6) + 1 }, (_, i) => i * step);
}

export function chart(c: ChartSpec): HTMLElement {
  const W = c.width, plot = W - L - R, [x0, x1] = c.x;
  const X = (v: number) => L + ((v - x0) / (x1 - x0)) * plot;
  let y = 0, out = '';
  const total = c.panes.reduce((a, p) => a + p.height + GAP, 0) + FOOT - 8;
  c.panes.forEach((p) => {
    const top = y + GAP - 4, H = p.height, lo = p.min ?? 0;
    const Y = (v: number) => top + H - ((Math.max(lo, Math.min(p.max, v)) - lo) / (p.max - lo)) * H;
    out += `<text class="ct" x="${L}" y="${y + 13}">${p.title}</text>`;
    for (const t of p.ticks) if (t <= p.max && t >= lo) out += `<line class="cg" x1="${L}" x2="${W - R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text class="ca" x="${L - 5}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end">${t}</text>`;
    for (const l of p.lines) {
      if (l.pts.length < 2) continue;
      const path = l.pts.map(([a, b], i) => `${i ? 'L' : 'M'}${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join('');
      if (p.fill && l.kind === 'mine') out += `<path class="cf" d="${path}L${X(l.pts[l.pts.length - 1][0])} ${top + H}L${X(l.pts[0][0])} ${top + H}Z"/>`;
      out += `<path class="c-${l.kind}" d="${path}"/>`;
    }
    for (const l of p.lines) if (l.label && l.pts.length > 1) {
      const at = l.at ?? l.pts[l.pts.length - 1][0];
      const q = l.pts.reduce((a, b) => (Math.abs(b[0] - at) < Math.abs(a[0] - at) ? b : a));
      const px = X(q[0]), end = px > W - 90;
      out += `<text class="cl" x="${(end ? Math.min(px, W - R) : px).toFixed(1)}" y="${(Y(q[1]) + (l.below ? 14 : -6)).toFixed(1)}" text-anchor="${end ? 'end' : px < L + 30 ? 'start' : 'middle'}">${l.label}</text>`;
    }
    y += H + GAP;
  });
  const bottom = y - 4;
  for (const t of c.xTicks) out += `<text class="ca" x="${X(t).toFixed(1)}" y="${bottom + 14}" text-anchor="middle">${t.toLocaleString('en-US')}</text>`;
  out += `<text class="ca" x="${W - R}" y="${bottom + 27}" text-anchor="end">${c.xLabel}</text>`;
  if (c.mark) out += `<line class="cm" x1="${X(c.mark.x)}" x2="${X(c.mark.x)}" y1="${GAP - 4}" y2="${bottom}"/><text class="cl" x="${X(c.mark.x) + 4}" y="${GAP + 8}">${c.mark.label}</text>`;
  const box = h('div', { class: 'chart' });
  const read = h('p', { class: 'cread' });
  read.innerHTML = c.idle;
  const s = h('div');
  s.innerHTML = `<svg viewBox="0 0 ${W} ${total + 2}" role="img" aria-label="${c.panes.map((p) => p.title.replace(/<[^>]*>/g, '')).join(', ')}">${out}<line class="cx" x1="0" x2="0" y1="${GAP - 4}" y2="${bottom}" visibility="hidden"/></svg>`;
  const el = s.firstElementChild as SVGSVGElement, cross = el.querySelector('.cx')!;
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const px = Math.max(L, Math.min(W - R, ((e.clientX - r.left) / r.width) * W));
    cross.setAttribute('x1', String(px));
    cross.setAttribute('x2', String(px));
    cross.setAttribute('visibility', 'visible');
    read.innerHTML = c.read(x0 + ((px - L) / plot) * (x1 - x0));
  });
  el.addEventListener('pointerleave', () => {
    cross.setAttribute('visibility', 'hidden');
    read.innerHTML = c.idle;
  });
  box.append(el, read);
  return box;
}
