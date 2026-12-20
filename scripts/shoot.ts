/** Screenshots frei wählbarer Zustände: tsx scripts/shoot.ts <ordner> <breite>x<höhe> name=hash … */
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
const [dir, size, ...items] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: width < 800 });
const p = await ctx.newPage();
p.on('pageerror', (e) => console.log('FEHLER', e.message));
p.on('console', (m) => m.type() === 'error' && console.log('KONSOLE', m.text()));
for (const it of items) {
  const i = it.indexOf('=');
  const [name, hash] = [it.slice(0, i), it.slice(i + 1)];
  await p.goto('about:blank');
  await p.goto('file://' + resolve('standalone/index.html') + hash);
  await p.waitForTimeout(hash === '#/' ? 2600 : 1100);
  await p.screenshot({ path: `${dir}/${name}_${size}.png`, fullPage: width < 1000 });
}
await b.close();
