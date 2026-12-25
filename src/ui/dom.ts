type Child = Node | string | number | null | undefined | false;
type Props = Record<string, unknown>;

/** Makes an element. `class`, `style`, `on...` handlers, `tip`, and plain attributes. */
export function h(tag: string, props?: Props | null, ...children: (Child | Child[])[]): HTMLElement {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v as EventListener);
    else if (k === 'tip') el.dataset.tip = String(v);
    else if (k === 'value') (el as HTMLInputElement).value = String(v);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  el.append(...children.flat().filter((c): c is Node | string | number => c !== null && c !== undefined && c !== false).map((c) => (c instanceof Node ? c : String(c))));
  return el;
}
export const svg = (markup: string, cls = ''): HTMLElement => {
  const s = document.createElement('span');
  s.className = 'ico ' + cls;
  s.innerHTML = markup;
  return s;
};
export const fill = (el: Element, ...c: (Child | Child[])[]) => el.replaceChildren(...c.flat().filter((x): x is Node | string => x !== null && x !== undefined && x !== false).map((x) => (x instanceof Node ? x : String(x))));
export const n0 = (v: number) => Math.round(v).toLocaleString('en-US');
export const pct = (v: number) => Math.round(v * 100) + '%';
export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** One floating tooltip for everything with data-tip. Works on hover, focus and touch. */
export function initTips(): void {
  const tip = document.getElementById('tip')!;
  let current: HTMLElement | null = null;
  const hide = () => {
    current = null;
    tip.classList.remove('on');
  };
  const show = (el: HTMLElement) => {
    current = el;
    tip.innerHTML = el.dataset.tip!;
    tip.classList.add('on');
    const r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
    let x = r.left + r.width / 2 - t.width / 2, y = r.top - t.height - 10;
    if (y < 8) y = r.bottom + 10;
    if (y + t.height > innerHeight - 8) y = Math.max(8, innerHeight - t.height - 8);
    x = Math.max(8, Math.min(innerWidth - t.width - 8, x));
    tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  };
  const from = (e: Event) => (e.target as HTMLElement)?.closest?.<HTMLElement>('[data-tip]') ?? null;
  document.addEventListener('pointerover', (e) => {
    const el = from(e);
    if (el && el !== current) show(el);
    else if (!el) hide();
  });
  document.addEventListener('focusin', (e) => {
    const el = from(e);
    if (el && el.matches(':focus-visible')) show(el);
  });
  document.addEventListener('focusout', hide);
  document.addEventListener('pointerdown', (e) => {
    if ((e as PointerEvent).pointerType !== 'touch') hide();
  });
  // An element can vanish while its tip is showing.
  setInterval(() => {
    if (current && !current.isConnected) hide();
  }, 300);
}

const I = (d: string) => `<svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const ICON = {
  move: I('<path d="M3 10h13M11 5l5 5-5 5"/>'),
  assault: I('<path d="M2 5l5 5-5 5M8 5l5 5-5 5M14 5l4 5-4 5"/>'),
  sneak: I('<path d="M2 13c3-6 5 4 8-1s4 3 8-3"/><path d="M2 17h16" stroke-dasharray="1.5 3"/>'),
  raid: I('<path d="M11 2 5 11h5l-1 7 6-9h-5z"/>'),
  hold: I('<path d="M10 2l7 3v5c0 4-3 6.500-7 8-4-1.500-7-4-7-8V5z"/>'),
  ice: I('<path d="M10 2v16M3 6l14 8M17 6 3 14M10 5 8 3.500M10 5l2-1.500"/>'),
  solar: I('<path d="M3 5h14l1 9H2zM10 5v9M2.500 9.500h15M10 14v4M7 18h6"/>'),
  ridge: I('<path d="M1 16 7 6l3 5 3-4 6 9zM13 3v4"/>'),
  relay: I('<path d="M4 4a9 9 0 0 0 12 12M4 4l12 12M10 10l5-5M8 17l-2 2"/>'),
  hq: I('<path d="M2 16a8 8 0 0 1 16 0zM10 8V3l4 1.500L10 6"/>'),
  play: I('<path d="M6 4l10 6-10 6z" fill="currentColor"/>'),
  pause: I('<path d="M7 4v12M13 4v12" stroke-width="2.600"/>'),
  again: I('<path d="M4 10a6 6 0 1 0 2-4.500M6 2v4h4"/>'),
  menu: I('<path d="M3 6h14M3 10h14M3 14h14"/>'),
  eye: I('<path d="M1.500 10S4.500 4.500 10 4.500 18.500 10 18.500 10 15.500 15.500 10 15.500 1.500 10 1.500 10z"/><circle cx="10" cy="10" r="2.500"/>'),
};
