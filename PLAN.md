# Redline: plan and status

A new session should read CLAUDE.md (the brief), this file, then DECISIONS.md.

## Status
- [x] Step 1: World, turn loop, full match against the built-in AI (built; review in REVIEWS.md)
- [x] Step 2: Enemy Mind (built and reviewed)
- [x] Step 3: Garage (built and reviewed)
- [ ] Step 4: Model Lab (built, review under way)
- [ ] Step 5: Sound, cinematic camera, guided first match
- [ ] Final review (same model as builder), fix top five, README

## Under way: several agents at once (see DECISIONS.md)
Builders work on local branches `swarm/sound`, `camera`, `guide`, `looks`, `mind`, `balance` and `docs`. The lead merges each one here,
rebuilds `dist/` and runs the tests before pushing. `wip/swarm.bundle` is a safety copy of their unfinished work. To get the branches back:
`git fetch wip/swarm.bundle 'refs/wip/*:refs/heads/swarm/*'`. Delete the `wip` folder once everything is merged.

**Stopped by the owner on 25 Dec 2026.** No builder is running and none of their branches is merged. The Model Lab review, the first-time
playtest and the security and performance checks were cut off before they reported, so they need running again.

## Known leftovers
- A rover with the smallest radiator (1 m²) can overheat and never recover, because slowing down also loses its cooling air. It takes
  longer than one battle, and 2 m² and up are fine.
- The test drive's hill still looks flatter than it is. The camera builder has it.

## Where things are
- `src/sim/` the rules, no graphics. `src/render/` the 3D view. `src/ui/` panels and sheets. `src/main.ts` the turn flow.
- `server/index.mjs` the local server. `dist/` the built game: run `npx vite build` and commit it with every change.
- `npm test` runs the rules tests. `node tools/play.mjs [seed] [easy|normal|hard]` plays a match in a real browser
  by clicking, and prints the worst triangles, draw calls and memory (needs `npm start` running and Playwright).

- `src/mind/` the language model commander: `brief` (what it is told), `parse` (reading untidy replies), `memory`
  (what it remembers), `think` (ask, check, ask once more, fill gaps). `server/engines.mjs` talks to the three programs.
- Garage: `src/sim/vehicle.ts` (formulas), `src/sim/proving.ts` (test drive), `src/game/workshop.ts` (saved designs),
  `src/ui/garage.ts`, `src/ui/proving.ts`, `src/ui/chart.ts`, `src/render/garage.ts`, `src/render/cutaway.ts`.
- Model Lab: `src/lab/series.ts` (plays matches with no graphics), `src/lab/stats.ts` (win rate, Elo, CSV), `src/ui/lab.ts`.
- `npm run fake-llm` starts stand-ins for Ollama, LM Studio and llama.cpp with well and badly behaved "models".
- Add `?fps=1` to the address when testing in a browser here. Without it the software renderer starves everything else.

## This machine (checked 25 Dec 2026)
Linux, 4 CPU cores, 15 GB RAM, no graphics card. Node 22.24, npm 10.9, git, gh, ffmpeg.
Chrome for Testing 159 at /opt/pw-browsers/chromium, driven by the pre-installed Playwright
(`require('playwright')`). WebGL runs in software, so it is slow: judge looks from stills only.

## The five steps and what "done" means

1. **World, turn loop, built-in AI.** A 3D crater basin; 15 named sites; simultaneous turns; the
   battle plays in 3D with orbit, pause, scrub and replay; ice -> electrolysis -> Sabatier -> fuel
   economy; line of sight, supply, dust storms; four ways to win; three difficulties; Shared GPU
   and High settings. *Done when* a match can be played start to finish in a real browser with no
   errors, rules tests pass, and the frame stays inside the budgets below.
2. **Enemy Mind.** Local server finds Ollama / LM Studio / llama.cpp and relays calls; compact
   briefing; orders + prediction + radio; validate, retry once, built-in AI fills gaps; Mind panel;
   radio memory; low frame rate while thinking; stand-in model server. *Done when* full matches
   finish with the stand-in being good, slow, broken, illegal and silent, and no turn ever breaks.
3. **Garage.** Exploded 3D rover; every part in the brief adjustable; live torque and power curves
   from real formulas; hover explains formula and battlefield meaning; designs change driving.
   *Done when* two different designs measurably and visibly drive differently in a battle.
4. **Model Lab.** Headless matches, any two commanders, same seeds with swapped sides; win rate, Elo,
   illegal orders, prediction accuracy, tokens/s, sample sizes, CSV. *Done when* a series against the
   stand-in completes, charts are right, and the CSV opens cleanly.
5. **Sound, camera, guided match.** Engine sound from actual RPM and load; camera director that picks
   shots from the known battle timeline; five-minute guided first match. *Done when* a first-time
   player can finish the guide without outside help.

## Budgets (Shared GPU setting, 1080p)
| Budget | Limit |
|---|---|
| Triangles per frame, shadows included | 350,000 |
| Draw calls per frame | 150 |
| Textures and render targets | 150 MB |
| All video memory (estimate) | under 500 MB |
| Battle playback work per frame | 2 ms |
| Working out one whole battle | 250 ms |

## Measured on a real computer (25 Dec 2026)
A gaming laptop with an RTX 5080 (16 GB) and built-in Intel graphics, in Chrome at 1920x1080, with `node tools/measure.mjs`:

| Setting | As played | With the frame limit off (title, plan, battle, garage) | Script time per frame | Own memory estimate |
|---|---|---|---|---|
| Shared GPU | 60 in every scene, slowest 1% about 58 | 175, 161, 173, 197 | 1 ms, worst 1.8 | 178 MB |
| High | 60 in every scene, slowest 1% about 58 | 149, 134, 148, 173 | 1 ms, worst 2.0 | 240 MB |

**Chrome drew the game on the built-in Intel graphics, not on the RTX card.** The RTX card's memory use changed by 4 MB at most, so
on a laptop like this a model has the whole card. The page opened in about a second. No model was running, so playing while a real
model thinks is still not measured.

## First match against a real local model (25 Dec 2026)
Qwen4 35B A3B in Basalt (port 8080, treated as llama.cpp), RTX 5080 laptop, `node tools/measure.mjs --model llamacpp:qwen4`, seed alpha.
Basalt needed no changes to the game. One match against a scripted player, so this shows that it works, not how strong the model is.
- All 12 sols answered at the first try, in 0.7 to 1.1 s, at 289 to 414 tokens per second. 0 of 87 checked orders were refused.
- The brief took 1,375 to 1,694 tokens. The card was at 15.0 of 16.3 GB. Battles stayed at 60 frames a second, no page errors.
- 7 of 12 predictions were right. It lost on claim, 56 to 100, to a player who only repeats fixed orders.
- **To fix: "hold" with a site is silently read as "stay where you are".** On sol 1 it wrote `K4 hold Frostgate` and K4 never left the base.
- **To fix: its radio is dull.** Nearly every line is "quiet day, nothing to report", probably because the brief asks it to give nothing away.

## Biggest technical risks
1. **Small models give bad orders.** Mitigation: short briefing listing legal choices, JSON schema, tolerant
   parser, one retry with the exact errors, built-in AI fills what is left.
2. **Cannot measure real frame rate here.** Mitigation: hard budgets checked by a script, adaptive resolution. Since measured on
   one real laptop, see above.
3. **Balance.** Mitigation: rotationally symmetric map, hundreds of automatic matches.
4. **Looks without assets.** Mitigation: baked long shadows, dust, sky and grading carry the image.
5. **Real models differ from the stand-in.** Mitigation: follow published APIs, fall back when a feature is refused.
