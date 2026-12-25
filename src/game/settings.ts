import type { Difficulty } from '../sim/game';
import type { Quality } from '../render/stage';

export interface Settings {
  quality: Quality;
  difficulty: Difficulty;
  showStats: boolean;
}
const KEY = 'redline.settings';
const DEFAULTS: Settings = { quality: 'shared', difficulty: 'normal', showStats: false };

function load(): Settings {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return { ...DEFAULTS };
  }
}
export const settings: Settings = load();
export function saveSettings(change: Partial<Settings>): void {
  Object.assign(settings, change);
  store(KEY, settings);
}
export function store(key: string, value: unknown): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private windows can refuse storage. The game still plays, it just will not remember.
  }
}
export function recall<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null;
  } catch {
    return null;
  }
}
