/** Layoutprüfung aller Zustände: tsx scripts/layout-check.ts 1366x768 360x780 … */
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { layoutProblems, states } from '../tests/layout';
const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
let bad = 0;
for (const size of process.argv.slice(2)) {
  const [width, height] = size.split('x').map(Number);
  const p = await (await b.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })).newPage();
  await p.addInitScript('globalThis.__name = (f) => f'); // tsx-Hilfsfunktion im Browser bereitstellen
  await p.goto('file://' + resolve('standalone/index.html'));
  await p.evaluate(() => document.fonts.ready);
  const found = new Map<string, string[]>();
  for (const [name, hash] of states) {
    await p.evaluate((h) => { window.location.hash = h; }, hash);
    await p.waitForTimeout(90);
    for (const x of await layoutProblems(p, width >= 1000 && height >= 560)) found.set(x, [...(found.get(x) ?? []), name]);
  }
  console.log(`\n${size}: ${found.size ? found.size + ' Auffälligkeiten' : 'ok'} (${states.length} Zustände)`);
  for (const [x, n] of found) console.log('  - ' + x + '  [' + n.slice(0, 4).join(', ') + (n.length > 4 ? ` +${n.length - 4}` : '') + ']');
  bad += found.size;
}
await b.close();
process.exitCode = bad ? 1 : 0;
