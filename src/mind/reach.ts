/** How long each rover would take to reach the sites around it. */
import { SITES, terrainFor } from '../sim/map';
import { BATTLE_SECONDS, PACE, climbOf, parkingSpot } from '../sim/battle';
import { driveTime, findPath } from '../sim/path';
import { specOf } from '../sim/vehicle';
import type { SideView } from '../sim/game';

export type Reach = Record<string, { site: string; seconds: number }[]>;

export function reachOf(view: SideView): Reach {
  const T = terrainFor(view.seed), out: Reach = {};
  for (const u of view.own) {
    if (u.fixed) continue;
    const climb = climbOf(specOf(u.design));
    out[u.id] = SITES.map((s) => ({ s, d: Math.hypot(s.x - u.x, s.z - u.z) })).filter((x) => x.d > 60).sort((a, b) => a.d - b.d).slice(0, 6).map(({ s }) => {
      const [x, z] = parkingSpot(s, 0, view.side);
      return { site: s.id, seconds: Math.round(driveTime(T, findPath(T, u.x, u.z, x, z, { climb, hide: 0, avoid: [] }), u.x, u.z, PACE.move, climb)) };
    }).filter((r) => r.seconds <= BATTLE_SECONDS * 2).sort((a, b) => a.seconds - b.seconds);
  }
  return out;
}
