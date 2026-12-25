/** Talks to the game's own local server, which passes the words on to the model. */
export type EngineId = 'ollama' | 'lmstudio' | 'llamacpp';
export interface ModelInfo { id: string; size: string; params: string; loaded?: boolean }
export interface EngineInfo { id: EngineId; name: string; port: number; up: boolean; why?: string; models: ModelInfo[] }
export interface Message { role: 'system' | 'user' | 'assistant'; content: string }
export interface Answer { text: string; thinking: string; tokens: number; promptTokens: number; tps: number; ms: number; firstMs: number; level: number }
export interface Ask {
  engine: EngineId; model: string; messages: Message[]; schema?: object; think?: boolean; temperature?: number; maxTokens?: number; timeoutMs?: number; seed?: number;
}
export class ModelError extends Error {
  constructor(message: string, readonly kind: 'offline' | 'timeout' | 'error' | 'stopped') {
    super(message);
  }
}

export async function findEngines(): Promise<EngineInfo[] | null> {
  try {
    const r = await fetch('api/engines', { signal: AbortSignal.timeout(6000) });
    if (!r.ok) return null;
    return ((await r.json()) as { engines: EngineInfo[] }).engines;
  } catch {
    return null;
  }
}

export async function ask(o: Ask, signal?: AbortSignal, progress?: (tokens: number, thinking: boolean) => void): Promise<Answer> {
  let res: Response;
  try {
    res = await fetch('api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o), signal });
    if (!res.ok || !res.body) throw new ModelError(`The game's local server answered ${res.status}.`, 'error');
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = '';
    for (;;) {
      const { value, done } = await reader.read();
      buffer += value ?? '';
      let i: number;
      while ((i = buffer.indexOf('\n')) >= 0) {
        const m = JSON.parse(buffer.slice(0, i)) as { tokens?: number; thinking?: boolean; done?: Answer; error?: string; kind?: 'offline' | 'timeout' | 'error' };
        buffer = buffer.slice(i + 1);
        if (m.done) return m.done;
        if (m.error) throw new ModelError(m.error, m.kind ?? 'error');
        progress?.(m.tokens ?? 0, !!m.thinking);
      }
      if (done) throw new ModelError('The connection closed before the reply was complete.', 'error');
    }
  } catch (e) {
    if (e instanceof ModelError) throw e;
    if (signal?.aborted) throw new ModelError('Stopped.', 'stopped');
    throw new ModelError("The game's local server is not answering.", 'offline');
  }
}
