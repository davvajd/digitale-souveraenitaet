/** Bildbögen aller Zustände für die Sichtprüfung: tsx scripts/sheets.ts <ordner> 1280x720 [spalten] */
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { states } from '../tests/layout';
const [dir, size, c = '4'] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
const cols = Number(c);
const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await (await b.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })).newPage();
await p.goto('file://' + resolve('standalone/index.html'));
await p.evaluate('document.fonts.ready.then(() => 1)');
const extra: [string, string][] = [['praes-why', '#/present?section=why'], ['praes-proj', '#/present?section=projects&case=muc&station=2013'], ['praes-ta', '#/present?section=takeaways'], ['beleg', '#/challenges?theme=betrieb&beleg=Q45&stelle=Anlage S. 1–4'], ['deep', '#/challenges?topic=vergleich'], ['gate', '#/way-forward?tab=blueprint&topic=gates'], ['quellen', '#/sources?id=Q45'], ['themen', '#/knowledge']];
const shots: string[] = [];
for (const [, h] of [...states, ...extra]) {
  await p.evaluate((x) => { location.hash = x; }, h);
  await p.waitForTimeout(160);
  shots.push((await p.screenshot({ type: 'jpeg', quality: 82 })).toString('base64'));
}
const per = cols * 3;
const w = 2400 / cols;
const q = await b.newPage({ viewport: { width: 2400, height: 900 } });
for (let i = 0; i * per < shots.length; i++) {
  await q.setContent(`<body style="margin:0;background:#555;display:flex;flex-wrap:wrap">${shots.slice(i * per, (i + 1) * per).map((s) => `<img style="width:${w - 8}px;margin:4px" src="data:image/jpeg;base64,${s}">`).join('')}</body>`);
  await q.waitForTimeout(200);
  await q.screenshot({ path: `${dir}/bogen_${size}_${i + 1}.png`, fullPage: true });
}
console.log(shots.length, 'Zustände');
await b.close();
