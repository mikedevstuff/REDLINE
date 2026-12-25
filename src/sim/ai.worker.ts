import { planTurn, AiLevel } from './ai';
import type { SideView } from './game';
import { reachOf } from '../mind/reach';

self.onmessage = (e: MessageEvent<{ id: number; view: SideView; level: AiLevel }>) => {
  const { id, view, level } = e.data;
  const plan = planTurn(view, level);
  (self as unknown as Worker).postMessage({ id, plan, reach: reachOf(view) });
};
