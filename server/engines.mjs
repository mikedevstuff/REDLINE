// Talks to the three local model programs and hides their differences from the game.
import http from 'node:http';

/** Only these three addresses are ever contacted, and only on this computer. */
export const ENGINES = [
  { id: 'ollama', name: 'Ollama', port: 11434 },
  { id: 'lmstudio', name: 'LM Studio', port: 1234 },
  { id: 'llamacpp', name: 'llama.cpp', port: 8080 },
];

function call(port, method, path, body, { signal, timeout = 1500 } = {}) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : undefined;
    const req = http.request({
      host: '127.0.0.1', port, method, path, signal,
      headers: { accept: 'application/json', ...(data ? { 'content-type': 'application/json', 'content-length': Buffer.byteLength(data) } : {}) },
    }, resolve);
    // `timeout` counts silence before the first reply only. Loading a big model can take minutes.
    const t = timeout ? setTimeout(() => req.destroy(new Error('No answer in time')), timeout) : null;
    req.on('response', () => t && clearTimeout(t));
    req.on('error', (e) => {
      if (t) clearTimeout(t);
      reject(e);
    });
    req.end(data);
  });
}
async function text(res, limit = 4e6) {
  let s = '';
  res.setEncoding('utf8');
  for await (const c of res) {
    s += c;
    if (s.length > limit) throw new Error('Reply too large');
  }
  return s;
}
async function getJson(port, path) {
  const res = await call(port, 'GET', path);
  const body = await Promise.race([text(res), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 2500).unref())]);
  if (res.statusCode !== 200) throw new Error(`HTTP ${res.statusCode}`);
  return JSON.parse(body);
}

/** The human part of an error reply, which is usually JSON of one shape or another. */
function plainError(body, status) {
  let said = body;
  try {
    const j = JSON.parse(body);
    said = j.error?.message ?? j.error ?? j.message ?? body;
  } catch {
    // Not JSON. Use it as it is.
  }
  return String(typeof said === 'object' ? JSON.stringify(said) : said).trim().slice(0, 300) || `it answered with error ${status}`;
}

const notChat = (m) => /embed|rerank|whisper|bge-|clip/i.test(`${m.id} ${m.type ?? ''}`);

async function modelsOf(e) {
  if (e.id === 'ollama') {
    const list = (await getJson(e.port, '/api/tags')).models;
    if (!Array.isArray(list)) throw new Error('Not Ollama');
    return list.map((m) => ({ id: m.model ?? m.name, size: m.size ? `${(m.size / 1e9).toFixed(1)} GB` : '', params: m.details?.parameter_size ?? '', type: m.details?.family }));
  }
  if (e.id === 'lmstudio') {
    try {
      const list = (await getJson(e.port, '/api/v0/models')).data;
      if (Array.isArray(list)) return list.map((m) => ({ id: m.id, size: m.quantization ?? '', params: '', type: m.type, loaded: m.state === 'loaded' }));
    } catch {
      // Older or newer versions may not have this address. The standard one below always works.
    }
  }
  const list = (await getJson(e.port, '/v1/models')).data;
  if (!Array.isArray(list)) throw new Error('Not a model server');
  return list.map((m) => ({
    id: m.id, size: m.meta?.size ? `${(m.meta.size / 1e9).toFixed(1)} GB` : '', params: m.meta?.n_params ? `${(m.meta.n_params / 1e9).toFixed(1)}B` : '',
  }));
}

export async function findEngines() {
  return Promise.all(ENGINES.map(async (e) => {
    try {
      const models = (await modelsOf(e)).filter((m) => m.id && !notChat(m));
      return { ...e, up: true, models };
    } catch (err) {
      return { ...e, up: false, models: [], why: err.code === 'ECONNREFUSED' ? 'not running' : 'did not answer as expected' };
    }
  }));
}

function requestFor(engine, o, level) {
  // level 0 asks for everything; 1 drops the thinking switch; 2 asks for loose JSON; 3 asks for nothing special.
  if (engine.id === 'ollama') {
    return ['/api/chat', {
      model: o.model, messages: o.messages, stream: true,
      ...(level < 1 ? { think: !!o.think } : {}),
      ...(level < 2 && o.schema ? { format: o.schema } : level === 2 && o.schema ? { format: 'json' } : {}),
      options: { temperature: o.temperature, num_predict: o.maxTokens, ...(o.seed !== undefined ? { seed: o.seed } : {}) },
    }];
  }
  return ['/v1/chat/completions', {
    model: o.model, messages: o.messages, stream: true, stream_options: { include_usage: true },
    temperature: o.temperature, max_tokens: o.maxTokens, ...(o.seed !== undefined ? { seed: o.seed } : {}),
    ...(level < 1 && engine.id === 'llamacpp' ? { chat_template_kwargs: { enable_thinking: !!o.think } } : {}),
    ...(level < 2 && o.schema ? { response_format: { type: 'json_schema', json_schema: { name: 'orders', strict: true, schema: o.schema } } } : {}),
  }];
}

/**
 * Asks a model. Calls `progress(tokens, thinking)` as words arrive.
 * Returns { text, thinking, tokens, promptTokens, tps, ms, firstMs, level }.
 */
export async function chat(engine, o, { signal, progress }) {
  const began = Date.now();
  let res, level = 0;
  for (; ; level++) {
    const [path, body] = requestFor(engine, o, level);
    res = await call(engine.port, 'POST', path, body, { signal, timeout: 0 });
    if (res.statusCode === 200) break;
    const said = (await text(res, 1e5)).slice(0, 400);
    // A server that dislikes a feature answers 400 or 500. Ask again without it.
    if (level >= 3 || ![400, 422, 500, 501].includes(res.statusCode)) {
      const err = new Error(plainError(said, res.statusCode));
      err.status = res.statusCode;
      throw err;
    }
  }
  const out = { text: '', thinking: '', tokens: 0, promptTokens: 0, tps: 0, ms: 0, firstMs: 0, level };
  let pieces = 0, first = 0, buffer = '', told = 0;
  const add = (words, thought) => {
    if (!words && !thought) return;
    if (!first) first = Date.now();
    pieces++;
    out.text += words ?? '';
    out.thinking += thought ?? '';
    if (Date.now() - told > 250) {
      told = Date.now();
      progress(pieces, !out.text);
    }
  };
  const line = (s) => {
    s = s.trim();
    if (s.startsWith('data:')) s = s.slice(5).trim();
    if (!s || s === '[DONE]' || s[0] !== '{') return;
    let j;
    try {
      j = JSON.parse(s);
    } catch {
      return;
    }
    if (j.error) throw new Error(typeof j.error === 'string' ? j.error : j.error.message ?? 'The model program reported an error');
    if (engine.id === 'ollama') {
      add(j.message?.content, j.message?.thinking);
      if (j.done) {
        out.tokens = j.eval_count ?? 0;
        out.promptTokens = j.prompt_eval_count ?? 0;
        if (j.eval_duration) out.tps = j.eval_count / (j.eval_duration / 1e9);
      }
      return;
    }
    const d = j.choices?.[0]?.delta ?? j.choices?.[0]?.message;
    if (d) add(d.content, d.reasoning_content ?? d.reasoning);
    if (j.usage) {
      out.tokens = j.usage.completion_tokens ?? out.tokens;
      out.promptTokens = j.usage.prompt_tokens ?? out.promptTokens;
    }
    if (j.timings?.predicted_per_second) out.tps = j.timings.predicted_per_second;
  };
  res.setEncoding('utf8');
  // Node reports a server that hangs up as "aborted", which would read as if the player had stopped it.
  const dropped = (e) => {
    throw signal?.aborted || e.code !== 'ECONNRESET' ? e : new Error('it hung up in the middle of its answer');
  };
  for await (const chunk of (async function* () { try { yield* res; } catch (e) { dropped(e); } })()) {
    buffer += chunk;
    if (out.text.length + out.thinking.length > 200_000) throw new Error('The model would not stop talking');
    let i;
    while ((i = buffer.indexOf('\n')) >= 0) {
      line(buffer.slice(0, i));
      buffer = buffer.slice(i + 1);
    }
  }
  if (buffer.trim()) line(buffer);
  const now = Date.now();
  out.ms = now - began;
  out.firstMs = first ? first - began : out.ms;
  out.tokens ||= pieces;
  out.tps ||= first && now > first ? (out.tokens / (now - first)) * 1000 : 0;
  return out;
}
