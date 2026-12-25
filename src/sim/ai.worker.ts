import { planTurn, AiLevel } from './ai';
import type { SideView } from './game';

self.onmessage = (e: MessageEvent<{ id: number; view: SideView; level: AiLevel }>) => {
  const { id, view, level } = e.data;
  (self as unknown as Worker).postMessage({ id, plan: planTurn(view, level) });
};
