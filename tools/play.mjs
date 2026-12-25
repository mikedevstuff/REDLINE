// Plays a whole match in a real browser by clicking what a player would click, and checks the budgets.
//   node tools/play.mjs [seed] [difficulty] [folder for screenshots]
// The game must already be running (npm start).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [seed = 'alpha', difficulty = 'normal', out = '.shots', url = 'http://localhost:4173/'] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 400)));
page.on('pageerror', (e) => errors.push(String(e.stack).slice(0, 600)));
await page.goto(url + '?fps=1.2');
await page.waitForFunction(() => window.redline?.frames > 1);
await page.getByRole('button', { name: difficulty[0].toUpperCase() + difficulty.slice(1), exact: true }).click();
await page.evaluate((s) => window.redline.newMatch(s), seed);

const worst = { triangles: 0, calls: 0, memory: 0 };
const measure = async () => {
  const m = await page.evaluate(() => ({ ...window.redline.stage.stats, memory: window.redline.stage.memory().total }));
  for (const k of Object.keys(worst)) worst[k] = Math.max(worst[k], m[k]);
};
const PLAN = [['Lookout', 'Causeway', 'Bitterwell', 'Gantry'], ['Gantry', 'Bitterwell', 'Relay', 'Lookout'], ['Relay', 'Relay', 'Quarry', 'Relay'], ['Quarry', 'Relay', 'Deepwell', 'Relay']];
let clicked = 0, forced = 0;
for (let sol = 1; sol <= 12; sol++) {
  await page.waitForSelector('.commit .go');
  const cards = await page.locator('.fleet .card').count();
  for (let i = 0; i < cards; i++) {
    await page.locator('.fleet .card').nth(i).click();
    await page.keyboard.press(String((i + sol) % 3 === 0 ? 2 : 1));
    const target = PLAN[Math.min(PLAN.length - 1, sol - 1)][i % 4];
    try {
      await page.locator('.tag.site', { hasText: target }).click({ timeout: 900 });
      clicked++;
    } catch {
      await page.evaluate((t) => window.redline.clickSite(t), target);
      forced++;
    }
  }
  if (sol === 1) await page.locator('.builds button', { hasText: 'Solar' }).click();
  else {
    const can = page.locator('.builds button:not(.short):not([disabled])').first();
    if (await can.count()) await can.click();
  }
  await page.waitForTimeout(1000);
  await measure();
  if (sol <= 2 || sol === 6) await page.screenshot({ path: `${out}/sol${sol}-plan.png` });
  await page.locator('.commit .go').click();
  await page.waitForSelector('.reel');
  await page.waitForTimeout(1000);
  await measure();
  if (sol === 2 || sol === 4) await page.screenshot({ path: `${out}/sol${sol}-battle.png` });
  await page.locator('.reel .go').click();
  await page.waitForSelector('.sheet');
  if (sol === 2) await page.screenshot({ path: `${out}/sol${sol}-report.png` });
  const s = await page.evaluate(() => { const m = window.redline.match; return { winner: m.winner, reason: m.reason, claim: m.sides.map((x) => x.claim), rovers: [0, 1].map((k) => m.units.filter((u) => u.side === k && !u.fixed).length), dust: +m.dust[m.turn - 2].toFixed(2) }; });
  console.log(`sol ${sol}`, JSON.stringify(s));
  await page.locator('.sheet .btn.go').click();
  if (s.winner !== null) {
    await page.waitForSelector('.sheet h1');
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/end.png` });
    console.log('ended:', await page.locator('.sheet h1').innerText(), '|', await page.locator('.sheet p').first().innerText());
    break;
  }
}
console.log('site clicks that landed', clicked, 'blocked', forced);
console.log('worst frame', JSON.stringify(worst), 'budgets', JSON.stringify({ triangles: 350000, calls: 150, memory: 500 }));
console.log(errors.length ? 'ERRORS\n' + [...new Set(errors)].join('\n') : 'no browser errors');
await browser.close();
process.exit(errors.length ? 1 : 0);
