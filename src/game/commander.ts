import type { PlanInfo } from '../sim/ai';
import type { Staff } from '../mind/think';
import type { Reach } from '../mind/reach';
import type { Difficulty, SideView } from '../sim/game';

let worker: Worker | null = null;
let nextId = 1;
const waiting = new Map<number, (s: Staff) => void>();

/** Asks the built-in AI for a plan, off the main thread so nothing stutters. */
export function builtInPlan(view: SideView, level: Difficulty): Promise<Staff> {
  if (!worker) {
    worker = new Worker(new URL('../sim/ai.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent<{ id: number; plan: PlanInfo; reach: Reach }>) => {
      const { plan, reach } = e.data;
      waiting.get(e.data.id)?.({ best: plan.orders, options: plan.second ? [plan.orders, plan.second] : [plan.orders], reach });
      waiting.delete(e.data.id);
    };
  }
  const id = nextId++;
  return new Promise((r) => {
    waiting.set(id, r);
    worker!.postMessage({ id, view, level });
  });
}

/** How each difficulty tilts the enemy's power supply. */
export const HANDICAP: Record<Difficulty, number> = { easy: 0.8, normal: 1, hard: 1.15 };
