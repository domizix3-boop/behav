// Screenshots for review: node tests/shoot.mjs [width...]
import { mkdir } from 'node:fs/promises';
import { start, stop, openPage, revealAll } from './helpers.mjs';

const widths = process.argv.slice(2).map(Number);
const sizes = (widths.length ? widths : [1280, 768, 375]).map((w) => ({ w, h: w < 600 ? 844 : w < 1100 ? 1024 : 900 }));
await mkdir(new URL('./shots/', import.meta.url), { recursive: true });
await start();
for (const { w, h } of sizes) {
  const { page, context, errors } = await openPage('/', { width: w, height: h, hasTouch: w < 600 });
  await page.waitForTimeout(2600);
  await page.screenshot({ path: `tests/shots/hero-${w}.png` });
  await revealAll(page);
  await page.screenshot({ path: `tests/shots/full-${w}.png`, fullPage: true });
  if (errors.length) console.log(w, errors);
  await context.close();
}
await stop();
console.log('ok');
