/** Baut eine einzige HTML-Datei: JS, CSS, Schriften, Inhalte und Quellenregister sind eingebettet. */
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const js = readFileSync('dist/app.js', 'utf8').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const css = readFileSync('dist/app.css', 'utf8');
let html = readFileSync('dist/index.html', 'utf8');
html = html.replace(/\s*<script[^>]*src="[^"]*"[^>]*><\/script>/g, '').replace(/\s*<link rel="stylesheet"[^>]*>/g, '');

html = html.replace(/<p data-dev[\s\S]*?<\/p>/, ''); // Hinweis nur für die Entwicklungsdatei

const hash = createHash('sha256').update(js, 'utf8').digest('base64');
// Sperrt jede Laufzeitverbindung. Externe Quellen öffnen nur per bewusstem Klick in einem neuen Tab.
const csp = `default-src 'none'; script-src 'sha256-${hash}'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'`;
const notice = '<!-- Enthält React (MIT, (c) Meta Platforms, Inc. and affiliates) sowie die Schriften Instrument Sans und JetBrains Mono (SIL Open Font License 1.1). Details: THIRD_PARTY.md im Entwicklungsprojekt. -->';
html = html
  .replace('<html lang="de">', () => `<html lang="de">\n  ${notice}`)
  .replace('<meta charset="utf-8" />', () => `<meta charset="utf-8" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`)
  .replace('</head>', () => `  <style>${css}</style>\n  </head>`)
  .replace('</body>', () => `  <script>${js}</script>\n  </body>`);

if (/(?:src|href)="(?:\.?\/|https?:)/.test(html.replace(js, '').replace(css, ''))) throw new Error('Externe Datei im HTML gefunden');
mkdirSync('standalone', { recursive: true });
writeFileSync('standalone/index.html', html);
copyFileSync('data/sources.json', 'standalone/sources.json');
console.log(`standalone/index.html: ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
