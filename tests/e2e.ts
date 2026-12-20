/**
 * Abnahme im echten Browser gegen die fertige Datei über file://, ohne Server und offline.
 * Aufruf: npm test   (Browserpfad bei Bedarf über CHROME=/pfad/zu/chrome)
 */
import { mkdirSync, copyFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import type { BrowserContextOptions, Page } from 'playwright-core';
import { layoutProblems, states } from './layout';

// Die HTML-Datei liegt allein, umbenannt und in einem Ordner mit Leerzeichen.
const dir = join(tmpdir(), 'Digitale Souveränität Test');
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const file = join(dir, 'Umbenannte App.html');
copyFileSync('standalone/index.html', file);
const base = pathToFileURL(file).href;

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const results: [string, boolean, string][] = [];
const network: string[] = [];
const consoleErrors: string[] = [];

async function open(hash = '#/', opt: BrowserContextOptions = {}, clock = false): Promise<Page> {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, acceptDownloads: true, ...opt });
  await ctx.setOffline(true);
  const p = await ctx.newPage();
  await p.addInitScript('globalThis.__name = (f) => f');
  p.on('request', (r) => /^(https?|wss?):/.test(r.url()) && network.push(r.url()));
  p.on('pageerror', (e) => consoleErrors.push(e.message));
  p.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
  if (clock) await p.clock.install();
  await p.goto(base + hash);
  await p.evaluate(() => document.fonts.ready.then(() => true));
  return p;
}
async function test(name: string, fn: () => Promise<void>) {
  try {
    await fn();
    results.push([name, true, '']);
  } catch (e) {
    results.push([name, false, (e as Error).message.split('\n').slice(0, 3).join(' ')]);
  }
}
const assert = (c: unknown, m: string) => {
  if (!c) throw new Error(m);
};
const hash = (p: Page) => p.evaluate(() => location.hash);
const h1 = (p: Page) => p.locator('main h1').innerText();

await test('Start: fünf Bereiche, Modi, Takeaways und Quellen direkt erreichbar', async () => {
  const p = await open();
  assert((await p.locator('.poster').count()) === 5, 'fünf Panels');
  for (const n of ['Rundgang starten', 'Präsentation', 'ab Projekte', 'Key Takeaways auf einen Blick', 'Quellen', 'Methodik', 'Themen']) assert(await p.getByRole('button', { name: n }).first().isVisible(), n);
  const inView = await p.evaluate(() => [...document.querySelectorAll('.poster, .cta button, .home-foot button')].every((e) => e.getBoundingClientRect().bottom <= innerHeight));
  assert(inView, 'alles ohne Scrollen sichtbar');
  await p.context().close();
});

await test('Warum: Perspektiven ändern das Schaubild, Hypothese markiert, Reset', async () => {
  const p = await open('#/why');
  const before = await p.locator('.net').innerHTML();
  await p.getByRole('button', { name: 'Wirtschaft' }).click();
  assert(await p.getByText('Wechselkosten', { exact: true }).isVisible(), 'Kennzeichnung am Kabel');
  assert((await p.locator('.net').innerHTML()) !== before, 'Grafik unverändert');
  await p.getByRole('button', { name: 'Was wäre, wenn' }).click();
  assert(await p.getByText('Hypothetisches Szenario, keine Prognose').isVisible(), 'Hypothese markiert');
  assert((await p.locator('.port[data-s="ok"]').count()) === 3, 'nicht alle Dienste betroffen');
  await p.getByRole('button', { name: 'Und mit Wahlfreiheit' }).click();
  const port = p.locator('button.port').first();
  const a = await port.getAttribute('aria-label');
  await port.click();
  assert((await port.getAttribute('aria-label')) !== a, 'Anbieter gewechselt');
  await p.getByRole('button', { name: 'Ansicht zurücksetzen' }).click();
  assert((await hash(p)) === '#/why', 'zurückgesetzt');
  await p.context().close();
});

await test('Projekte: LiMux öffnen, Station wählen, direkt zu SH wechseln', async () => {
  const p = await open('#/projects');
  await p.locator('.proj[data-case="muc"]').click();
  await p.locator('.station', { hasText: '2013' }).click();
  assert((await p.locator('.detail h2').innerText()) === '14.663 erreicht', 'Station 2013');
  await p.getByRole('button', { name: 'Schleswig-Holstein', exact: true }).click();
  await p.locator('.station', { hasText: '2025' }).click();
  assert(await p.locator('.mod-tile', { hasText: '44.000' }).isVisible(), 'SH 2025');
  assert(await p.locator('.mod-tile', { hasText: 'Linux' }).isDisabled(), 'Späteres noch nicht aktiv');
  await p.context().close();
});

await test('Abwägungen: Fallstudien und allgemeine Abwägungen je ein Klick, Gewöhnung getrennt', async () => {
  const p = await open('#/challenges');
  assert(await p.getByText('49 %').isVisible(), '49 %');
  assert(await p.getByText('keine absolute Mehrheit').isVisible(), 'Einordnung');
  await p.getByRole('button', { name: 'Gewöhnung' }).click();
  assert(await p.getByText('Gewöhnung ist nicht Zustimmung.').isVisible(), 'Hinweis');
  await p.getByRole('button', { name: 'Allgemeine Abwägungen' }).click();
  assert(await p.getByText('keine Gewichtung').isVisible(), 'neutral');
  for (const d of ['Kosten', 'Wahlfreiheit', 'Sicherheit & Daten', 'Kompatibilität', 'Menschen & Support', 'Kooperation']) {
    await p.locator('.dims').getByRole('button', { name: d }).click();
    assert((await p.locator('.pan li').count()) >= 4, d);
  }
  await p.context().close();
});

await test('Ergebnisse: Kennzahlen mit Bezug, Regler steckt Kabel um, Tastatur am Regler', async () => {
  const p = await open('#/achievements');
  assert(await p.locator('.hit-num').getByText('nahezu').isVisible(), 'nahezu sichtbar');
  await p.locator('.hit-pick', { hasText: 'LibreOffice' }).click();
  assert((await p.locator('.hit-label').innerText()).includes('außerhalb der Steuerverwaltung'), 'Bezugsgröße');
  await p.getByRole('button', { name: 'Wie das praktisch geht' }).click();
  const cables = () => p.locator('.rack .cable').count();
  const mid = await cables();
  await p.getByRole('slider').focus();
  await p.keyboard.press('ArrowLeft');
  assert((await cables()) !== mid && (await hash(p)).includes('stage=0'), 'Regler per Pfeiltaste');
  await p.getByRole('button', { name: 'Zielbild' }).click();
  assert(await p.getByText('noch nicht erreicht').first().isVisible(), 'Zielbild eingeordnet');
  await p.context().close();
});

await test('Vorgehen: sechs Learnings, ASSESS betont, fünf Phasen, Gates in der Tiefe', async () => {
  const p = await open('#/way-forward');
  assert((await p.locator('.principle').count()) === 6, 'sechs Prinzipien');
  await p.locator('.principle', { hasText: 'Operational Continuity' }).click();
  await p.locator('.crosslink').click();
  assert((await p.locator('.phase[aria-pressed="true"] strong').innerText()) === 'TRANSFORM', 'Sprung in die Phase');
  for (const n of ['ASSESS', 'DESIGN', 'VALIDATE', 'TRANSFORM', 'SUSTAIN']) {
    await p.locator('.phase', { hasText: n }).click();
    assert((await p.locator('.phase-points li').count()) === 4, n);
  }
  await p.locator('.gate').first().click();
  assert(await p.getByRole('heading', { name: 'Gate ausprobieren' }).isVisible(), 'Gate-Vertiefung');
  assert((await p.locator('.gate-result').innerText()).startsWith('HOLD'), 'fehlender Rückfalltest blockiert');
  await p.getByLabel('Rückfalloption erprobt?').check();
  assert((await p.locator('.gate-result').innerText()).startsWith('GO'), 'GO');
  await p.context().close();
});

await test('Key Takeaways: sechs Aussagen, Verweis in die Tiefe, voller Schlusssatz', async () => {
  const p = await open('#/takeaways');
  assert((await p.locator('.ta').count()) === 6, 'sechs');
  await p.getByRole('button', { name: 'Ganzer Satz' }).click();
  assert((await p.locator('.closing').innerText()).includes('mit vertretbarem Aufwand'), 'Schlusssatz');
  await p.locator('.ta', { hasText: 'Kenne deine' }).click();
  assert((await hash(p)).includes('tab=blueprint'), 'Link zum Blueprint');
  await p.context().close();
});

await test('Präsentation: Start bei Projekten, Tasten, Direktwahl, kein Timer, Schaubild bleibt bedienbar', async () => {
  const p = await open('#/', {}, true);
  await p.getByRole('button', { name: 'ab Projekte' }).click();
  assert((await hash(p)) === '#/present?section=projects', await hash(p));
  await p.locator('.proj[data-case="muc"]').click();
  await p.locator('.station', { hasText: '2017' }).click();
  await p.clock.runFor(60_000);
  assert((await h1(p)).startsWith('Zwei Verwaltungen'), 'kein automatischer Wechsel');
  await p.keyboard.press('ArrowRight');
  assert((await h1(p)).startsWith('Ein Wechsel'), 'Pfeil nach Mausklick');
  await p.keyboard.press('ArrowLeft');
  assert((await p.locator('.detail h2').innerText()) === 'Strategiewechsel', 'Zustand erhalten');
  for (const k of ['PageDown', ' ', 'PageDown', 'ArrowRight']) await p.keyboard.press(k);
  assert((await h1(p)) === 'Key Takeaways', 'Abschluss nach vier Schritten');
  await p.keyboard.press('ArrowRight');
  assert((await h1(p)) === 'Key Takeaways', 'Ende bleibt stehen');
  await p.locator('.steps').getByRole('button', { name: 'Warum' }).click();
  assert((await hash(p)) === '#/present?section=why', 'Direktwahl bleibt im Modus');
  await p.locator('.steps').getByRole('button', { name: 'Ergebnisse' }).click();
  await p.getByRole('button', { name: 'Wie das praktisch geht' }).click();
  await p.getByRole('slider').focus();
  await p.keyboard.press('ArrowRight');
  assert((await h1(p)).startsWith('Digitale Souveränität'), 'Regler blättert nicht');
  await p.getByRole('button', { name: 'Beenden' }).click();
  assert(!(await hash(p)).includes('present'), 'beendet');
  await p.context().close();
});

await test('Rundgang: ein Klick, läuft bis zu den Key Takeaways, Dauer 154 s', async () => {
  const p = await open('#/', {}, true);
  await p.getByRole('button', { name: 'Rundgang starten' }).click();
  const seen = new Set<string>();
  for (let t = 0; t < 150; t += 3) {
    seen.add(await h1(p));
    await p.clock.runFor(3000);
  }
  seen.add(await h1(p));
  assert(seen.size === 6, [...seen].join(' | '));
  assert((await h1(p)) === 'Key Takeaways', 'endet auf Takeaways');
  await p.clock.runFor(10_000);
  assert((await p.locator('.tourbar').count()) === 0, 'Rundgang beendet sich');
  await p.context().close();
});

await test('Rundgang: Pause, Weiter, Zurück, Pause bei Eingriff und Beleg, Beenden', async () => {
  const p = await open('#/', {}, true);
  await p.getByRole('button', { name: 'Rundgang starten' }).click();
  await p.getByRole('button', { name: 'Rundgang anhalten' }).click();
  await p.clock.runFor(30_000);
  assert((await h1(p)).startsWith('Wer kontrolliert'), 'Pause hält');
  await p.getByRole('button', { name: 'Rundgang fortsetzen' }).click();
  await p.getByRole('button', { name: 'Nächster Bereich' }).click();
  assert((await h1(p)).startsWith('Zwei Verwaltungen'), 'Vor');
  await p.locator('.proj').first().click();
  assert(await p.getByRole('button', { name: 'Rundgang fortsetzen' }).isVisible(), 'Eingriff pausiert');
  await p.getByRole('button', { name: 'Rundgang fortsetzen' }).click();
  await p.getByRole('button', { name: 'Voriger Bereich' }).click();
  await p.locator('.lead .cite').click();
  await p.clock.runFor(30_000);
  assert(await p.locator('dialog.evidence').isVisible(), 'Beleg bleibt offen');
  await p.keyboard.press('Escape');
  await p.getByRole('button', { name: 'Beenden' }).click();
  assert((await p.locator('.tourbar').count()) === 0, 'beendet');
  await p.context().close();
});

await test('Vertiefung und Beleg: öffnen, schließen, Zustand und Fokus bleiben', async () => {
  const p = await open('#/projects?case=sh&station=2025');
  const btn = p.getByRole('button', { name: 'Vertiefen' });
  await btn.focus();
  await p.keyboard.press('Enter');
  assert(await p.getByRole('heading', { name: 'Was Schleswig-Holstein bereits umgestellt hat' }).isVisible(), 'passendes Thema');
  await p.locator('.drawer .cite').first().click();
  assert(await p.locator('dialog.evidence').isVisible(), 'Beleg über der Vertiefung');
  assert((await p.locator('.evidence a').first().getAttribute('rel')) === 'noopener noreferrer', 'sicherer Link');
  await p.keyboard.press('Escape');
  assert((await p.locator('dialog.evidence').count()) === 0 && (await p.locator('dialog.drawer').isVisible()), 'zurück zur Vertiefung');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(80);
  assert((await hash(p)) === '#/projects?case=sh&station=2025', 'Zustand erhalten');
  assert(await btn.evaluate((e) => e === document.activeElement), 'Fokus zurück');
  await p.context().close();
});

await test('Browser Zurück und Vor', async () => {
  const p = await open('#/');
  await p.locator('.poster').nth(1).click();
  await p.locator('.proj[data-case="sh"]').click();
  await p.getByRole('button', { name: 'Vertiefen' }).click();
  await p.goBack();
  assert((await p.locator('dialog').count()) === 0, 'Zurück schließt Vertiefung');
  await p.goBack();
  assert((await hash(p)) === '#/projects', 'Zurück zu beiden');
  await p.goBack();
  assert((await p.locator('.poster').count()) === 5, 'Zurück zur Übersicht');
  await p.goForward();
  assert((await h1(p)).startsWith('Zwei Verwaltungen'), 'Vor');
  await p.context().close();
});

await test('Quellen: Suche, Filter, Sprung, Download byte-identisch', async () => {
  const p = await open('#/sources?id=Q45');
  await p.waitForTimeout(150);
  assert(await p.locator('#Q45').evaluate((e) => { const r = e.getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight; }), 'Q45 im Blick');
  assert((await p.locator('.source-list li').count()) === 58, '58 Einträge');
  assert((await p.locator('.src-links a').count()) === 67, '67 Links');
  await p.getByLabel('Quellen durchsuchen').fill('dobusch');
  assert((await p.locator('.source-list li').count()) === 2, 'Suche');
  const [d] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'sources.json' }).click()]);
  assert(readFileSync(await d.path()).equals(readFileSync('data/sources.json')), 'Download identisch');
  await p.context().close();
});

await test('Themen: alle Deep Dives öffnen sich, Suche findet Inhalte', async () => {
  const p = await open('#/knowledge');
  const n = await p.locator('.topic-row').count();
  assert(n === 42, `${n} Themen`);
  for (let i = 0; i < n; i++) {
    await p.locator('.topic-row').nth(i).click();
    assert((await p.locator('.drawer .prose').innerText()).length > 250, `Thema ${i}`);
    await p.keyboard.press('Escape');
  }
  for (const [q, t] of [['TCO', 'Grenzen: Open Source kostet auch'], ['2.700', 'Die Befragung Fokus Mensch'], ['Rollback', 'Gates: wer entscheidet was?']]) {
    await p.getByLabel('Themen durchsuchen').fill(q);
    assert(await p.locator('.topic-row', { hasText: t }).isVisible(), q);
  }
  await p.context().close();
});

await test('Tastatur: Startseite bis Vertiefung ohne Maus, sichtbarer Fokus', async () => {
  const p = await open('#/');
  for (let i = 0; i < 25 && !(await p.evaluate(() => document.activeElement?.classList.contains('poster'))); i++) await p.keyboard.press('Tab');
  assert((await p.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle)) !== 'none', 'Fokusrahmen');
  await p.keyboard.press('Enter');
  assert((await h1(p)).startsWith('Wer kontrolliert'), 'Enter öffnet');
  const unnamed = await p.evaluate(() => [...document.querySelectorAll('button, a, input, select')].filter((e) => !(e.getAttribute('aria-label') || e.textContent?.trim())).length);
  assert(unnamed === 0, `${unnamed} Bedienelemente ohne Namen`);
  await p.context().close();
});

await test('Reduzierte Bewegung: keine laufenden Animationen', async () => {
  const p = await open('#/why?view=data', { reducedMotion: 'reduce' });
  await p.waitForTimeout(200);
  const running = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && Number(a.effect?.getComputedTiming().duration) > 50).length);
  assert(running === 0, `${running} laufen`);
  await p.context().close();
});

// Layout: jeder Zustand in jeder Größe
const sizes = ['1920x1080', '1440x900', '1366x768', '1280x720', '1366x633', '1280x600', '768x1024', '390x844', '360x780', '960x540'];
for (const size of sizes) {
  const [width, height] = size.split('x').map(Number);
  await test(`Layout ${size}${size === '960x540' ? ' (entspricht 200 % Zoom bei Full HD)' : ''}: ${states.length} Zustände plus Dialoge`, async () => {
    const p = await open('#/', { viewport: { width, height }, reducedMotion: 'reduce' });
    const stage = width >= 1000 && height >= 560;
    const bad: string[] = [];
    const go = async (h: string) => {
      await p.evaluate((x) => { location.hash = x; }, h);
      await p.waitForTimeout(60);
    };
    for (const [name, h] of states) {
      await go(h);
      (await layoutProblems(p, stage)).forEach((x) => bad.push(`${name}: ${x}`));
    }
    for (const h of states.filter(([n]) => ['proj', 'muc-2013', 'ch-menschen', 'to-kosten', 'um-office', 'bp-assess', 'takeaways'].includes(n)).map((s) => s[1])) {
      const s = h.replace('#/', '');
      const [sec, q] = s.split('?');
      await go(`#/present?section=${sec}${q ? '&' + q : ''}`);
      (await layoutProblems(p, stage)).forEach((x) => bad.push(`Präsentation ${sec}: ${x}`));
    }
    for (const h of ['#/projects?topic=dim-wirtschaftlichkeit', '#/projects?topic=limux-steckbrief', '#/projects?beleg=Q45&stelle=Anlage S. 1–4', '#/sources', '#/method', '#/knowledge']) {
      await go(h);
      const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (wide) bad.push(`${h}: Seite zu breit`);
    }
    assert(!bad.length, `${bad.length}: ${bad.slice(0, 5).join(' || ')}`);
    await p.context().close();
  });
}

await test('Offline: keine HTTP(S)-Anfrage im gesamten Testlauf', async () => assert(network.length === 0, network.slice(0, 3).join()));
await test('Keine JavaScript- oder CSP-Fehler im gesamten Testlauf', async () => assert(consoleErrors.length === 0, [...new Set(consoleErrors)].slice(0, 3).join(' | ')));

console.log(`Browser: Chrome ${browser.version()}, Datei: ${file}\n`);
for (const [n, good, d] of results) console.log(`${good ? '  ok   ' : 'FEHLER '} ${n}${d ? '\n         ' + d : ''}`);
const failed = results.filter((r) => !r[1]).length;
console.log(`\n${results.length - failed} von ${results.length} Tests bestanden`);
await browser.close();
process.exit(failed ? 1 : 0);
