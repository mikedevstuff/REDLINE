import type { MatchState, Orders, TurnReport } from '../sim/types';
import { ask, EngineInfo, findEngines } from '../mind/client';
import { MindTurn, cameToNothing } from '../mind/think';
import { settings, saveSettings } from '../game/settings';
import { fill, h, n0, pct } from './dom';
import { orderText } from './words';
import { seg, sheet } from './sheets';

const HELP: Record<string, string> = {
  ollama: 'Start the Ollama app, or run “ollama serve”.',
  lmstudio: 'In LM Studio, open the Developer tab and switch the server on.',
  llamacpp: 'Start llama-server with your model. It uses port 8080 unless told otherwise.',
};

export const commanderName = () => (settings.commander ? settings.commander.model : 'Built-in AI');

/** The title-screen button that says who is in command of Karst. */
export function commanderButton(open: () => void): { el: HTMLElement; look: () => Promise<void> } {
  const small = h('span', { class: 'dim' });
  const name = h('b', null, commanderName());
  const el = h('div', null, h('div', { class: 'cap' }, 'Enemy commander'), h('button', { class: 'who', onclick: open }, name, small));
  const look = async () => {
    name.textContent = commanderName();
    small.textContent = 'Looking for local models';
    const found = await findEngines();
    const up = found?.filter((e) => e.up) ?? [];
    const count = up.reduce((n, e) => n + e.models.length, 0);
    const c = settings.commander;
    if (c) {
      const there = up.some((e) => e.id === c.engine && e.models.some((m) => m.id === c.model));
      small.textContent = there ? `ready on ${c.name}` : `not found on ${c.name}. The built-in AI will stand in.`;
      small.className = there ? 'dim' : 'warn';
    } else {
      small.textContent = count ? `${count} local model${count > 1 ? 's' : ''} found. Choose one.` : 'No local model running';
      small.className = count ? 'good' : 'dim';
    }
  };
  return { el, look };
}

export function pickerSheet(close: () => void): HTMLElement {
  const list = h('div', { class: 'engines' });
  const test = h('p', { class: 'dim', role: 'status' });
  let stop: AbortController | null = null;
  const choose = (c: typeof settings.commander) => {
    stop?.abort();
    saveSettings({ commander: c });
    draw();
    if (c) void hello();
    else test.textContent = 'The built-in AI needs no model and no graphics memory.';
  };
  const hello = async () => {
    const c = settings.commander!;
    stop = new AbortController();
    const mine = stop;
    test.textContent = `Calling ${c.model}. The first call can take a minute while it loads.`;
    try {
      const a = await ask({ engine: c.engine, model: c.model, think: false, maxTokens: 400, timeoutMs: 180000, messages: [{ role: 'user', content: 'You are a rival Mars expedition commander. Greet me over the radio in one short sentence.' }] }, mine.signal);
      if (settings.commander?.model !== c.model) return;
      const said = a.text.replace(/<think>[\s\S]*?<\/think>/g, '').trim().slice(0, 200);
      fill(test, h('span', { class: 'them' }, `“${said || '(silence)'}”`), ` Answered in ${(a.ms / 1000).toFixed(1)} s, ${a.tps.toFixed(0)} tokens a second.`);
    } catch (e) {
      if (!mine.signal.aborted) fill(test, h('span', { class: 'warn' }, (e as Error).message), ' You can still play. The built-in AI covers for a model that does not answer.');
    }
  };
  let engines: EngineInfo[] | null | undefined;
  const row = (on: boolean, name: string, note: string, pick: () => void) => h('button', { class: 'model', 'aria-pressed': String(on), onclick: pick }, h('b', null, name), h('span', { class: 'dim' }, note));
  const draw = () => {
    const c = settings.commander;
    fill(list,
      h('div', null, h('h2', null, 'No model'), row(!c, 'Built-in AI', 'plays forward its own battles', () => choose(null))),
      engines === undefined ? h('p', { class: 'dim' }, 'Looking for Ollama, LM Studio and llama.cpp on this computer.') :
        engines === null ? h('p', { class: 'warn' }, "The game's local server is not answering. Start Redline with “npm start” and open the address it prints.") :
          engines.map((e) => h('div', null, h('h2', null, e.name, ' ', h('small', { class: 'dim' }, e.up ? `port ${e.port}` : e.why)),
            e.up ? (e.models.length ? e.models.map((m) => row(c?.engine === e.id && c.model === m.id, m.id, [m.params, m.size, m.loaded ? 'loaded' : ''].filter(Boolean).join(', '), () => choose({ engine: e.id, name: e.name, model: m.id }))) : h('p', { class: 'dim' }, 'Running, but it has no chat models yet.')) : h('p', { class: 'dim' }, HELP[e.id]))));
  };
  const look = async () => {
    engines = undefined;
    draw();
    engines = await findEngines();
    draw();
  };
  void look();
  const flag = (k: 'advice' | 'think', label: string, no: string, yes: string, tip: string) => seg(label, [['off', no], ['on', yes, tip]], () => (settings[k] ? 'on' : 'off'), (v) => saveSettings({ [k]: v === 'on' }));
  return sheet(
    h('h1', null, 'Who commands Karst?'),
    h('p', null, 'A language model on your own computer can plan every enemy move, guess yours, and talk to you by radio. Nothing leaves this machine.'),
    list, test,
    h('div', { class: 'title-opts' },
      flag('advice', 'Staff advice', 'Alone', 'Two ideas', 'The model is shown the built-in AI’s two best plans and may use, mix or ignore them. Helps small models put up a fight.'),
      flag('think', 'Thinking models', 'Answer at once', 'Think first', 'Models that can reason aloud do so before answering. Better plans, often several minutes a sol.'),
      seg('Give up after', [['1', '1 min'], ['3', '3 min'], ['10', '10 min']], () => String(settings.patience) as '1' | '3' | '10', (v) => saveSettings({ patience: +v }))),
    h('div', { class: 'foot' }, h('button', { class: 'btn', onclick: () => void look() }, 'Look again'), h('button', { class: 'btn go', onclick: () => {
      stop?.abort();
      close();
    } }, 'Done')));
}

const others = (o: Orders, r: TurnReport) => {
  const by = new Map<string, string[]>();
  for (const [id, u] of Object.entries(o.units)) if (u.do !== 'hold' && u.to && r.battle.units.some((x) => x.id === id)) by.set(u.to, [...(by.get(u.to) ?? []), id]);
  return [...by].sort((a, b) => b[1].length - a[1].length);
};

/** What Karst planned and predicted, beside what the player really did. */
export function mindPanel(r: TurnReport, mind: MindTurn, more: (() => void) | null, swap?: { failed: number; open: () => void }): HTMLElement {
  const nothing = cameToNothing(mind), stood = !!mind.model && !mind.ownRead;
  // Nothing at all came through, not even a guess or a word on the radio.
  const silent = nothing && !mind.ownRead && !mind.ownRadio && !mind.plan;
  const went = others(r.orders[0], r), hit = r.readHit[1], read = r.orders[1].read;
  const theirs = Object.entries(r.orders[1].units).filter(([id]) => r.battle.units.some((u) => u.id === id));
  const verdict = hit === null ? 'You sent nobody out.' : hit ? `${stood ? 'The built-in AI' : 'It'} read you correctly, and Karst shot better for it.` : `${stood ? 'The built-in AI' : 'It'} guessed wrong.`;
  return h('section', { class: 'mind' },
    h('div', { class: 'mindhead' }, h('h2', null, "Karst's mind"), h('span', { class: 'dim' }, mind.model ?? 'built-in AI', mind.model && mind.ms ? `, ${(mind.ms / 1000).toFixed(0)} s, ${n0(mind.tokens)} tokens${mind.tps ? `, ${mind.tps.toFixed(0)} a second` : ', never finished'}` : '')),
    nothing ? h('div', { class: 'alarm' }, h('b', null, silent ? `${mind.model} played no part in this sol. ` : `None of ${mind.model}’s orders could be used. `), silent ? mind.error || 'It answered, but nothing in the reply could be used.' : mind.error, silent ? ' Everything below is the built-in AI’s work.' : ' The built-in AI commanded every rover.',
      swap && swap.failed > 1 ? h('div', { class: 'gacts' }, h('span', null, `That is ${swap.failed} sols in a row.`), h('button', { class: 'btn small', onclick: swap.open }, 'Choose another commander')) : null) : null,
    mind.radio ? h('p', { class: 'said' }, `“${mind.radio}”`, mind.model && mind.ownRadio === false ? h('small', { class: 'dim' }, ' Stock message. The model sent none.') : null) : null,
    h('div', { class: 'versus' },
      h('div', null, h('div', { class: 'cap' }, stood ? 'The built-in AI expected you at' : 'It expected you at'), h('p', { class: 'big them' }, read ?? 'nowhere in particular'), mind.why && mind.ownRead ? h('p', { class: 'dim' }, mind.why) : null),
      h('div', null, h('div', { class: 'cap' }, 'You went to'), h('p', { class: 'big us' }, went.length ? went.map(([s]) => s).join(', ') : 'nowhere'), h('p', { class: hit ? 'warn' : 'dim' }, verdict)),
      h('div', null, h('div', { class: 'cap' }, nothing && !mind.plan ? 'The built-in AI’s plan' : 'Its plan'), mind.plan ? h('p', null, mind.plan) : null, nothing && mind.plan ? h('div', { class: 'cap' }, 'What the built-in AI ordered') : null,
        h('ul', { class: 'plain' }, theirs.map(([id, o]) => h('li', null, h('b', null, id), ' ', orderText(o), nothing ? '' : mind.model && mind.filled.includes(id) ? h('span', { class: 'dim', tip: 'The model gave no usable order for this rover, so the built-in AI did.' }, ' (built-in AI)') : mind.ownIdeas?.includes(id) ? h('span', { class: 'them', tip: 'This differs from both plans its staff offered.' }, ' (its own idea)') : ''))))),
    mind.model && !nothing && (mind.error || mind.illegal) ? h('p', { class: 'warn' }, [mind.error, mind.illegal ? `${mind.illegal} of its ${mind.checked} orders broke the rules${mind.attempts > 1 ? ', and it was asked again' : ''}.` : ''].filter(Boolean).join(' ')) : null,
    more ? h('button', { class: 'btn small', onclick: more }, mind.model ? 'Read its briefing and reply' : 'Earlier sols') : null);
}

/** Lays out a reply that is plain JSON. Anything else is shown exactly as it came. */
const tidyReply = (t: string): string => {
  try {
    return JSON.stringify(JSON.parse(t), null, 2);
  } catch {
    return t;
  }
};

/** Every sol so far, with the exact words sent and received. */
export function mindLog(minds: MindTurn[], history: TurnReport[], close: () => void): HTMLElement {
  const model = minds.some((m) => m.model);
  // Only guesses the model made itself count for or against it.
  const tally = (own: boolean) => history.filter((r) => r.readHit[1] !== null && (minds.find((m) => m.turn === r.turn)?.ownRead ?? false) === own);
  const mark = (list: TurnReport[]) => `${list.filter((r) => r.readHit[1]).length} of ${list.length} sols (${pct(list.filter((r) => r.readHit[1]).length / list.length)})`;
  const own = tally(true), stand = tally(false);
  const box = h('div');
  const show = (m: MindTurn) => fill(box,
    m.plan ? h('p', null, m.plan) : null,
    m.radio ? h('p', { class: 'said' }, `“${m.radio}”`, m.model && m.ownRadio === false ? h('small', { class: 'dim' }, ' Stock message. The model sent none.') : null) : null,
    m.model ? [
      m.problems.length ? h('div', null, h('h2', null, 'What had to be corrected'), h('ul', { class: 'plain' }, [...new Set(m.problems)].map((p) => h('li', null, p)))) : null,
      h('div', { class: 'talk' }, h('div', null, h('h2', null, 'What it was told'), h('pre', null, m.brief)), h('div', null, h('h2', null, 'What it answered'), h('pre', null, tidyReply(m.reply) || m.error || '(nothing)'))),
    ] : h('p', { class: 'dim' }, 'The built-in AI planned this one by playing its options forward. It has no words to show.'));
  const last = minds[minds.length - 1];
  if (last) show(last);
  let at = last?.turn ?? 1;
  return sheet(h('h1', null, "Karst's mind, sol by sol"),
    h('p', { class: 'dim' }, [own.length ? `The model has read you correctly on ${mark(own)}.` : '', stand.length ? `${model ? 'When it named no site, the built-in AI guessed for it and was right' : 'It has read you correctly'} on ${mark(stand)}.` : ''].filter(Boolean).join(' ') || 'No predictions to judge yet.'),
    seg('Sol', minds.map((m) => [String(m.turn), String(m.turn)] as [string, string]), () => String(at), (v) => {
      at = +v;
      const m = minds.find((x) => x.turn === at);
      if (m) show(m);
    }), box, h('div', { class: 'foot' }, h('button', { class: 'btn go', onclick: close }, 'Back')));
}

/** Shown over the plan when the player is ready and the model is not. */
export function waitingSheet(o: { model: string; status: () => string; giveUp: () => void; back: () => void }): HTMLElement {
  const line = h('p', { class: 'num', role: 'status' }, o.status());
  const el = h('div', { class: 'veil clear' }, h('div', { class: 'sheet small', role: 'dialog' }, h('h1', null, `${o.model} is still planning`), line,
    h('p', { class: 'dim' }, 'The battle starts as soon as it answers. The picture is running slowly so the model gets the graphics card.'),
    h('div', { class: 'foot' }, h('button', { class: 'btn', onclick: o.giveUp }, 'Let the built-in AI take this sol'), h('button', { class: 'btn go', onclick: o.back }, 'Keep planning'))));
  const t = setInterval(() => (el.isConnected ? (line.textContent = o.status()) : clearInterval(t)), 500);
  return el;
}
export type { MatchState };
