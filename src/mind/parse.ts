/** Finds the orders in whatever a model sent back, however untidy. */
import { SITES } from '../sim/map';
import { CheckedOrders, SideView, checkOrders } from '../sim/game';
import { VERBS, Verb } from '../sim/types';

/** Removes thinking aloud, then returns the last complete-looking JSON object, or null. */
export function findJson(text: string): unknown {
  let t = text.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, ' ');
  const end = t.search(/<\/(think|thinking|reasoning)>/i);
  if (end >= 0) t = t.slice(end);
  const starts: number[] = [];
  let depth = 0, inText = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (inText) {
      if (c === '\\') i++;
      else if (c === '"') inText = false;
    } else if (c === '"' && depth) inText = true;
    else if (c === '{') {
      if (!depth) starts.push(i);
      depth++;
    } else if (c === '}' && depth) depth--;
  }
  const looksRight = (v: unknown) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0;
  let spare: unknown = null;
  for (const s of starts.slice(-6).reverse()) {
    const v = loosely(t.slice(s));
    if (!looksRight(v)) continue;
    if (Object.keys(v as object).some((k) => /order|rover|unit/i.test(k))) return v;
    spare ??= v;
  }
  return spare;
}

/** A forgiving JSON reader: comments, single quotes, bare words, stray commas, and replies cut off half way. */
export function loosely(s: string): unknown {
  let i = 0;
  const fail = Symbol('end');
  const skip = () => {
    for (;;) {
      while (i < s.length && /[\s,;]/.test(s[i])) i++;
      if (s.startsWith('//', i) || s[i] === '#') while (i < s.length && s[i] !== '\n') i++;
      else if (s.startsWith('/*', i)) i = s.indexOf('*/', i) < 0 ? s.length : s.indexOf('*/', i) + 2;
      else return;
    }
  };
  const quoted = (): string => {
    const open = s[i++], close = open === '“' ? '”' : open === '‘' ? '’' : open;
    let out = '';
    while (i < s.length && s[i] !== close) {
      if (s[i] === '\\') {
        const c = s[++i];
        if (c === 'u') {
          out += String.fromCharCode(parseInt(s.slice(i + 1, i + 5), 16) || 32);
          i += 4;
        } else out += c === 'n' ? '\n' : c === 't' ? '\t' : c ?? '';
      } else out += s[i];
      i++;
    }
    i++;
    return out;
  };
  const bare = (stop: RegExp): string => {
    let out = '';
    while (i < s.length && !stop.test(s[i])) out += s[i++];
    return out.trim();
  };
  const isQuote = (c: string) => c === '"' || c === "'" || c === '“' || c === '‘' || c === '`';
  const value = (depth: number): unknown => {
    skip();
    if (i >= s.length || depth > 12) return fail;
    if (s[i] === '{') {
      i++;
      const o: Record<string, unknown> = {};
      for (;;) {
        skip();
        if (i >= s.length) return o;
        if (s[i] === '}' || s[i] === ']') {
          i++;
          return o;
        }
        const at = i;
        const key = isQuote(s[i]) ? quoted() : bare(/[:=\s{}\[\],]/);
        while (i < s.length && /[\s:=>]/.test(s[i])) i++;
        const v = value(depth + 1);
        if (v === fail) return o;
        if (key && key !== '__proto__') o[key] = v;
        if (i === at) i++;
      }
    }
    if (s[i] === '[') {
      i++;
      const a: unknown[] = [];
      for (;;) {
        skip();
        if (i >= s.length) return a;
        if (s[i] === ']' || s[i] === '}') {
          if (s[i] === ']') i++;
          return a;
        }
        const at = i, v = value(depth + 1);
        if (v === fail) return a;
        a.push(v);
        if (i === at) i++;
      }
    }
    if (isQuote(s[i])) return quoted();
    const w = bare(/[,}\]\n]/);
    if (/^(null|none|undefined)$/i.test(w)) return null;
    if (/^true$/i.test(w)) return true;
    if (/^false$/i.test(w)) return false;
    const n = Number(w.replace(/%$/, ''));
    return w !== '' && Number.isFinite(n) ? n : w;
  };
  const v = value(0);
  return v === fail ? null : v;
}

const near = (a: string, b: string): number => {
  let row = Array.from({ length: b.length + 1 }, (_, k) => k);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
};
/** "gantry", "the Gantry" and "Gantrey" all mean Gantry. */
export function siteNamed(v: unknown): unknown {
  if (typeof v !== 'string') return v;
  const w = v.toLowerCase().replace(/[^a-z ]/g, ' ').trim();
  const exact = SITES.find((s) => s.id.toLowerCase() === w) ?? SITES.find((s) => new RegExp(`\\b${s.id}\\b`, 'i').test(v));
  if (exact) return exact.id;
  const close = SITES.map((s) => ({ s, d: near(w, s.id.toLowerCase()) })).sort((a, b) => a.d - b.d)[0];
  return close.d <= 2 && w.length >= 5 ? close.s.id : v;
}
const SAME: Record<string, Verb> = {
  attack: 'assault', charge: 'assault', rush: 'assault', capture: 'move', go: 'move', advance: 'move', drive: 'move', take: 'move', claim: 'move', travel: 'move',
  defend: 'hold', stay: 'hold', wait: 'hold', guard: 'hold', dig: 'hold', stop: 'hold', stealth: 'sneak', infiltrate: 'sneak', sabotage: 'raid', wreck: 'raid', retreat: 'move', withdraw: 'move',
};
const verbNamed = (v: unknown): unknown => {
  if (typeof v !== 'string') return v;
  const w = v.toLowerCase().trim();
  return VERBS.includes(w as Verb) ? w : SAME[w] ?? VERBS.find((x) => w.startsWith(x)) ?? v;
};

const pick = (o: Record<string, unknown>, ...keys: string[]): unknown => {
  for (const k of keys) for (const name of Object.keys(o)) if (name.toLowerCase().replace(/[^a-z]/g, '') === k) return o[name];
  return undefined;
};
const words = (v: unknown, max: number): string => {
  if (v && typeof v === 'object') v = Object.values(v).filter((x) => typeof x === 'string').join(' ');
  const s = typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '';
  return s.length > max ? s.slice(0, max).replace(/\s+\S*$/, '') + '…' : s;
};

export interface Reply {
  found: boolean;
  checked: CheckedOrders;
  /** Rovers the reply said nothing usable about. */
  missing: string[];
  plan: string;
  why: string;
  radio: string;
}

export function readReply(view: SideView, text: string): Reply {
  const j = findJson(text);
  const o = (j && typeof j === 'object' && !Array.isArray(j) ? j : {}) as Record<string, unknown>;
  const ids = view.own.filter((u) => !u.fixed).map((u) => u.id);
  const idNamed = (v: string) => ids.find((id) => new RegExp(`(^|[^a-z0-9])${id}([^a-z0-9]|$)`, 'i').test(v)) ?? v;

  const units: Record<string, { do: unknown; to: unknown }> = {};
  const take = (id: string, v: unknown) => {
    if (typeof v === 'string') {
      const w = v.trim().split(/[\s:]+/);
      units[idNamed(id)] = { do: verbNamed(w[0]), to: siteNamed(w.slice(1).join(' ')) };
    } else if (v && typeof v === 'object') {
      const x = v as Record<string, unknown>;
      units[idNamed(id)] = { do: verbNamed(pick(x, 'do', 'order', 'action', 'verb', 'type', 'command')), to: siteNamed(pick(x, 'to', 'target', 'site', 'destination', 'location', 'where')) };
    }
  };
  // Some models drop the wrapper and put rovers at the top level.
  let raw = pick(o, 'orders', 'units', 'rovers', 'rover', 'moves', 'commands');
  if (raw === undefined && ids.some((id) => id in o)) raw = Object.fromEntries(ids.filter((id) => id in o).map((id) => [id, o[id]]));
  if (Array.isArray(raw)) {
    for (const v of raw) {
      if (typeof v === 'string') {
        const m = /^\W*([A-Za-z]\d+)\W+(.*)$/.exec(v);
        if (m) take(m[1], m[2]);
      } else if (v && typeof v === 'object') take(String(pick(v as Record<string, unknown>, 'id', 'unit', 'rover', 'name') ?? '?'), v);
    }
  } else if (raw && typeof raw === 'object') for (const [k, v] of Object.entries(raw)) take(k, v);

  let expect = pick(o, 'expect', 'read', 'prediction', 'predict', 'expected');
  let why = pick(o, 'why', 'because', 'reason');
  if (expect && typeof expect === 'object') {
    why ??= pick(expect as Record<string, unknown>, 'why', 'reason', 'text');
    expect = pick(expect as Record<string, unknown>, 'site', 'to', 'target', 'where');
  }
  const build = pick(o, 'build', 'construct', 'produce');
  const checked = checkOrders(view, {
    units, power: pick(o, 'power', 'energy') ?? undefined, read: expect === undefined ? undefined : siteNamed(expect),
    build: typeof build === 'string' ? (/^(none|nothing|no|null)$/i.test(build.trim()) ? null : build.trim()) : build === undefined ? undefined : null, ascent: pick(o, 'rocket', 'ascent') ?? undefined,
  });
  return {
    found: j !== null, checked, missing: ids.filter((id) => !(id in checked.good.units)),
    plan: words(pick(o, 'plan', 'intent', 'strategy', 'idea'), 260), why: words(why, 180), radio: words(pick(o, 'radio', 'message', 'radiomessage', 'taunt'), 220).replace(/^["“]|["”]$/g, ''),
  };
}
