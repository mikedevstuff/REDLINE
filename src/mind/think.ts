/** One turn of a language model commander: brief it, check what it says, ask once more if needed, fill what is left. */
import { SideView, mergeOrders } from '../sim/game';
import { Orders } from '../sim/types';
import { Answer, Ask, EngineId, Message, ModelError } from './client';
import { Memory } from './memory';
import { TEMPERS, replySchema, rulesBrief, situation } from './brief';
import { Reply, readReply } from './parse';
import type { Reach } from './reach';

export interface Commander { engine: EngineId; model: string }
export interface Staff { best: Orders; options: Orders[]; reach: Reach }

/** Everything worth knowing afterwards about how one side planned one sol. */
export interface MindTurn {
  turn: number;
  /** Null when the built-in AI planned alone. */
  model: string | null;
  orders: Orders;
  plan: string;
  why: string;
  radio: string;
  /** Rovers whose orders came from the built-in AI, not the model. */
  filled: string[];
  /** The radio line is the model's own words. False when the game had to supply one. */
  ownRadio?: boolean;
  /** The model named a site itself, so its prediction counts. */
  ownRead: boolean;
  /** Rovers whose orders match neither of the staff's ideas. Only known when staff advice was given. */
  ownIdeas?: string[];
  attempts: number;
  problems: string[];
  /** Orders looked at and orders refused, over all attempts. */
  checked: number;
  illegal: number;
  tokens: number;
  promptTokens: number;
  tps: number;
  ms: number;
  error: string;
  /** What kind of trouble the last call ran into, if it failed. */
  fault?: ModelError['kind'];
  brief: string;
  reply: string;
}

/** A model was asked, and not one of its orders could be used. */
export const cameToNothing = (m: MindTurn): boolean => !!m.model && Object.keys(m.orders.units).length > 0 && m.filled.length >= Object.keys(m.orders.units).length;

export const blankMind = (turn: number, orders: Orders): MindTurn => ({
  turn, model: null, orders, plan: '', why: '', radio: '', filled: Object.keys(orders.units), ownRead: false, attempts: 0, problems: [], checked: 0, illegal: 0,
  tokens: 0, promptTokens: 0, tps: 0, ms: 0, error: '', brief: '', reply: '',
});

export interface ThinkOptions {
  who: Commander;
  view: SideView;
  memory: Memory;
  staff: Staff;
  /** Show the model the built-in AI's two best ideas. */
  advice: boolean;
  think: boolean;
  timeoutMs: number;
  temper: number;
  signal?: AbortSignal;
  seed?: number;
  progress?: (tokens: number, thinking: boolean, attempt: number) => void;
  ask: (a: Ask, signal?: AbortSignal, progress?: (tokens: number, thinking: boolean) => void) => Promise<Answer>;
}

/** Never throws. Whatever goes wrong, a full set of legal orders comes back. */
export async function think(o: ThinkOptions): Promise<MindTurn> {
  const { view, staff } = o;
  const out = { ...blankMind(view.turn, staff.best), model: o.who.model };
  const began = Date.now(), deadline = began + o.timeoutMs;
  const messages: Message[] = [
    { role: 'system', content: rulesBrief(view.side, TEMPERS[o.temper % TEMPERS.length]) },
    { role: 'user', content: situation(view, o.memory, staff.reach, o.advice ? staff.options : []) },
  ];
  out.brief = messages.map((m) => m.content).join('\n\n');
  let good: Reply['checked']['good'] = { units: {} };
  let speed = 0, timed = 0, heard = 0;
  const moved = () => (heard ? 'You did not wait, so the built-in AI took over.' : 'It had not said a word when you moved on, so the built-in AI took over.');
  try {
    for (let attempt = 1; attempt <= 2; attempt++) {
      if (o.signal?.aborted) {
        out.error = moved();
        break;
      }
      const left = deadline - Date.now();
      if (left < 1500) {
        out.error ||= 'It ran out of time.';
        break;
      }
      out.attempts = attempt;
      let a: Answer;
      heard = 0;
      try {
        a = await o.ask({
          ...o.who, messages, schema: replySchema(view), think: o.think, temperature: attempt === 1 ? 0.7 : 0.3, maxTokens: o.think ? 4000 : 1800, timeoutMs: left, seed: o.seed,
        }, o.signal, (n, t) => {
          heard = n;
          o.progress?.(n, t, attempt);
        });
      } catch (e) {
        out.tokens += heard; // Written, but never finished.
        out.fault = e instanceof ModelError ? e.kind : 'error';
        out.error = o.signal?.aborted ? moved() : e instanceof Error ? e.message : String(e);
        // No point asking again when nobody is there, time is up, or the player has moved on.
        if (e instanceof ModelError && e.kind !== 'error') break;
        continue;
      }
      out.fault = undefined;
      out.tokens += a.tokens;
      out.promptTokens = a.promptTokens || out.promptTokens;
      speed += a.tps * a.tokens;
      timed += a.tokens;
      out.reply += (out.reply ? '\n\n--- second try ---\n' : '') + (a.text || '(nothing)');
      const r = readReply(view, a.text);
      out.checked += r.checked.checked;
      out.illegal += r.checked.problems.length;
      // Later answers win, but nothing legal from the first is thrown away.
      good = { ...good, ...r.checked.good, units: { ...good.units, ...r.checked.good.units } };
      out.plan = r.plan || out.plan;
      out.why = r.why || out.why;
      out.radio = r.radio || out.radio;
      const missing = view.own.filter((u) => !u.fixed && !(u.id in good.units)).map((u) => u.id);
      const wrong = r.checked.problems.map((p) => `${p.path}: ${p.message}`);
      if (!r.found) wrong.push('There was no JSON object in your reply.');
      else if (missing.length) {
        const silent = missing.filter((id) => !r.checked.problems.some((p) => p.path === id));
        if (silent.length) wrong.push(`No order for ${silent.join(', ')}.`);
      }
      out.problems.push(...wrong);
      out.error = '';
      if (!wrong.length) break;
      if (attempt === 1) {
        messages.push({ role: 'assistant', content: a.text.slice(0, 2500) || '(empty)' });
        messages.push({ role: 'user', content: `Some of that could not be carried out:\n${wrong.slice(0, 8).join('\n')}\nSend the whole JSON object again, corrected. JSON only.` });
      }
    }
  } catch (e) {
    out.error = e instanceof Error ? e.message : String(e);
  }
  out.orders = mergeOrders(good, staff.best);
  out.filled = Object.keys(out.orders.units).filter((id) => !(id in good.units));
  out.ownRead = !!good.read;
  out.ownRadio = !!out.radio;
  if (o.advice) out.ownIdeas = Object.entries(good.units).filter(([id, u]) => !staff.options.some((s) => s.units[id]?.do === u.do && (s.units[id]?.to === u.to || u.do === 'hold'))).map(([id]) => id);
  out.tps = timed ? speed / timed : 0;
  out.ms = Date.now() - began;
  return out;
}
