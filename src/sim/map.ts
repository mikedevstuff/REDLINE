import { FlatSpot, Terrain } from './terrain';

export type SiteKind = 'hq' | 'ice' | 'solar' | 'ridge' | 'relay';

export interface Site {
  id: string;
  kind: SiteKind;
  x: number;
  z: number;
  links: string[];
  /** Water ice dug per sol, kg. */
  ice: number;
  /** Solar energy per sol in clear air, kWh. */
  solar: number;
  /** Claim points per sol. */
  claim: number;
  /** How far the site's own mast can see, metres. */
  sight: number;
}

const KINDS: Record<SiteKind, Pick<Site, 'ice' | 'solar' | 'claim' | 'sight'>> = {
  hq: { ice: 40, solar: 260, claim: 0, sight: 260 },
  ice: { ice: 70, solar: 0, claim: 1, sight: 130 },
  solar: { ice: 0, solar: 420, claim: 1, sight: 130 },
  ridge: { ice: 0, solar: 0, claim: 1, sight: 400 },
  relay: { ice: 0, solar: 0, claim: 3, sight: 220 },
};

/** The southwest half. The northeast half is the same map turned half a turn. */
const HALF_MAP: [string, string, SiteKind, number, number][] = [
  ['Halcyon', 'Obsidian', 'hq', -580, 400],
  ['Coldwell', 'Frostgate', 'ice', -600, 90],
  ['Causeway', 'Saltpan', 'solar', -310, 500],
  ['Lookout', 'Highmark', 'ridge', -330, 200],
  ['Bitterwell', 'Deepwell', 'ice', -80, 330],
  ['Westflat', 'Eastflat', 'solar', -480, -230],
  ['Gantry', 'Quarry', 'ice', -205, -95],
];

const LINKS: [string, string][] = [
  ['Halcyon', 'Coldwell'], ['Halcyon', 'Causeway'], ['Halcyon', 'Lookout'],
  ['Coldwell', 'Lookout'], ['Coldwell', 'Westflat'], ['Causeway', 'Bitterwell'],
  ['Lookout', 'Bitterwell'], ['Lookout', 'Gantry'], ['Westflat', 'Gantry'],
  ['Gantry', 'Relay'], ['Bitterwell', 'Relay'], ['Bitterwell', 'Quarry'],
];

export const HQ: [string, string] = ['Halcyon', 'Obsidian'];

function buildSites(): Site[] {
  const twin = new Map<string, string>([['Relay', 'Relay']]);
  const sites: Site[] = [];
  const add = (id: string, kind: SiteKind, x: number, z: number) =>
    sites.push({ id, kind, x, z, links: [], ...KINDS[kind] });
  for (const [a, b, kind, x, z] of HALF_MAP) {
    twin.set(a, b);
    twin.set(b, a);
    add(a, kind, x, z);
  }
  add('Relay', 'relay', 0, 0);
  for (const [, b, kind, x, z] of [...HALF_MAP].reverse()) add(b, kind, -x, -z);
  const byId = new Map(sites.map((s) => [s.id, s]));
  const link = (a: string, b: string) => {
    const s = byId.get(a)!;
    if (!s.links.includes(b)) s.links.push(b);
  };
  for (const [a, b] of LINKS) {
    for (const [p, q] of [[a, b], [twin.get(a)!, twin.get(b)!]]) {
      link(p, q);
      link(q, p);
    }
  }
  return sites;
}

export const SITES: Site[] = buildSites();
const SITE_BY_ID = new Map(SITES.map((s) => [s.id, s]));
export const site = (id: string): Site => {
  const s = SITE_BY_ID.get(id);
  if (!s) throw new Error(`Unknown site ${id}`);
  return s;
};
export const siteIndex = (id: string) => SITES.findIndex((s) => s.id === id);
export const isSite = (id: unknown): id is string => typeof id === 'string' && SITE_BY_ID.has(id);

export function flatSpots(): FlatSpot[] {
  return SITES.map((s) => ({
    x: s.x,
    z: s.z,
    r: s.kind === 'hq' ? 62 : s.kind === 'ridge' ? 26 : 36,
    lift: s.kind === 'ridge' ? 30 : s.kind === 'relay' ? 6 : s.kind === 'ice' ? -5 : 0,
    spread: s.kind === 'ridge' ? 105 : s.kind === 'hq' ? 80 : 62,
  }));
}

const cache = new Map<string, Terrain>();
/** Building terrain takes a while, so the most recent few are kept. */
export function terrainFor(seed: string): Terrain {
  let t = cache.get(seed);
  if (!t) {
    t = new Terrain(seed, flatSpots());
    if (cache.size > 6) cache.delete(cache.keys().next().value!);
    cache.set(seed, t);
  }
  return t;
}

/** The named site closest to a point. */
export function nearestSite(x: number, z: number): { site: Site; dist: number } {
  let best = SITES[0], dist = Infinity;
  for (const s of SITES) {
    const d = Math.hypot(s.x - x, s.z - z);
    if (d < dist) {
      dist = d;
      best = s;
    }
  }
  return { site: best, dist };
}
