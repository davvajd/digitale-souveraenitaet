import type { Page } from 'playwright-core';

/**
 * Sucht im gerenderten Browser nach echten Layoutfehlern:
 * Elemente außerhalb ihres Rahmens, abgeschnittener Text, überlappende Texte, Umbrüche mitten im Wort.
 */
export async function layoutProblems(page: Page, stage: boolean): Promise<string[]> {
  return page.evaluate((isStage) => {
    const out = new Set<string>();
    const desc = (e: Element) => `${e.tagName.toLowerCase()}.${(e.getAttribute('class') ?? '').split(' ').join('.')} „${(e.textContent ?? '').trim().slice(0, 40)}“`;
    const doc = document.documentElement;
    if (doc.scrollWidth > window.innerWidth + 1) out.add(`Seite breiter als das Fenster (${doc.scrollWidth} > ${window.innerWidth})`);
    const main = document.querySelector('main')!;
    const root = document.querySelector('dialog[open]:last-of-type') ?? document.querySelector('.app')!;
    if (isStage && !document.querySelector('dialog[open]') && main.scrollHeight > main.clientHeight + 1) out.add(`Ansicht muss scrollen (${main.scrollHeight} > ${main.clientHeight})`);

    const visible = (e: Element) => {
      const s = getComputedStyle(e);
      const r = e.getBoundingClientRect();
      return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0 && !e.closest('.sr-only, .cables');
    };
    const inside = (box: Element | null, sel: string) => {
      if (!box) return;
      const b = box.getBoundingClientRect();
      box.querySelectorAll(sel).forEach((e) => {
        if (!visible(e) || e.closest('svg, canvas')) return;
        const r = e.getBoundingClientRect();
        if (r.left < b.left - 2 || r.right > b.right + 2 || r.top < b.top - 2 || r.bottom > b.bottom + 2) out.add(`ragt aus .${box.className.toString().split(' ')[0]}: ${desc(e)}`);
      });
    };
    if (isStage) inside(root.querySelector('.view-body'), '*');
    else
      root.querySelectorAll('.view *').forEach((e) => {
        if (!visible(e) || e.closest('svg, canvas')) return;
        const r = e.getBoundingClientRect();
        if (r.left < -1 || r.right > window.innerWidth + 1) out.add(`ragt aus dem Fenster: ${desc(e)}`);
      });
    root.querySelectorAll('.side, .detail, .phase-detail, .pan, .poster, .ta, .proj, .principle, .phase, .rack-mod, .rack-port, .mod-tile, .hit-pick, .port, .svc, .mod, .unit, .view-foot, .view-head, .topbar, .hero, .home-foot, .eco, .pick, .core, .segmented, .opt, .desk').forEach((b) => visible(b) && inside(b, '*'));

    // Inhalte müssen auch den Innenabstand ihrer Fläche einhalten.
    if (isStage)
      root.querySelectorAll('.detail, .side, .phase-detail, .proj, .ta').forEach((b) => {
        const s = getComputedStyle(b);
        const bottom = b.getBoundingClientRect().bottom - parseFloat(s.paddingBottom);
        b.querySelectorAll('p, button, span, li').forEach((e) => {
          if (visible(e) && !e.closest('svg') && e.getBoundingClientRect().bottom > bottom + 3) out.add(`verletzt den Innenabstand: ${desc(e)}`);
        });
      });

    // Textknoten: Überlappung und Umbruch mitten im Wort
    const words: { r: DOMRect; e: Element }[] = [];
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const e = n.parentElement!;
      if (!n.nodeValue?.trim() || !visible(e) || e.closest('table, .steps, .source-list, select')) continue;
      if (Number(getComputedStyle(e).opacity) < 0.1) continue;
      const range = document.createRange();
      const re = /[^\s\-–/]+/g;
      for (let m = re.exec(n.nodeValue); m; m = re.exec(n.nodeValue)) {
        range.setStart(n, m.index);
        range.setEnd(n, m.index + m[0].length);
        const rs = [...range.getClientRects()].filter((r) => r.width > 0.5);
        if (rs.length > 1 && Math.abs(rs[0].top - rs[rs.length - 1].top) > 4) out.add(`Wort getrennt: „${m[0]}“ in ${desc(e)}`);
        if (rs[0]) {
          // Zeilenkästen großer Schriften sind höher als die Buchstaben selbst: auf die sichtbare Höhe reduzieren.
          const ink = Math.min(rs[0].height, parseFloat(getComputedStyle(e).fontSize) * 0.78);
          words.push({ r: new DOMRect(rs[0].x, rs[0].y + (rs[0].height - ink) / 2, rs[0].width, ink), e });
        }
      }
    }
    // Kabel dürfen nicht durch freistehende Texte laufen (Merksatz der Waage, Stationen im Zeitstrahl).
    root.querySelectorAll<SVGPathElement>('.scale .cable-core, .rail .cable-core, .loop .cable-core').forEach((path) => {
      if (!path.getAttribute('d')) return;
      const len = path.getTotalLength();
      const o = path.ownerSVGElement!.getBoundingClientRect();
      const texts = words.filter((x) => x.e.closest('.motto, .station'));
      for (let d = 0; d <= len; d += 4) {
        const pt = path.getPointAtLength(d);
        const hit = texts.find((t) => pt.x + o.left > t.r.left - 3 && pt.x + o.left < t.r.right + 3 && pt.y + o.top > t.r.top - 2 && pt.y + o.top < t.r.bottom + 2);
        if (hit) out.add(`Kabel läuft durch Text: ${desc(hit.e)}`);
      }
    });
    // Enden der Kabel müssen ihren Knoten berühren.
    root.querySelectorAll<SVGPathElement>('.rail [data-cable="end"] .cable-core').forEach((path) => {
      const end = root.querySelector('.rail-end')!;
      if (!visible(end) || !path.getAttribute('d')) return;
      const o = path.ownerSVGElement!.getBoundingClientRect();
      const q = path.getPointAtLength(path.getTotalLength());
      const r = end.getBoundingClientRect();
      if (q.x + o.left < r.left - 4 || q.x + o.left > r.right + 4 || q.y + o.top < r.top - 4 || q.y + o.top > r.bottom + 4) out.add('Kabelende sitzt nicht am Endpunkt des Zeitstrahls');
    });
    for (let i = 0; i < words.length; i++)
      for (let j = i + 1; j < words.length; j++) {
        const [a, b] = [words[i], words[j]];
        if (a.e === b.e) continue;
        // Scrollbereiche: nur Sichtbares vergleichen
        const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
        const y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        const h = Math.min(a.r.height, b.r.height);
        if (x > 2 && y > h * 0.2) {
          if (a.e.closest('.topbar') !== b.e.closest('.topbar') && !isStage) continue;
          out.add(`Text überlappt: ${desc(a.e)} mit ${desc(b.e)}`);
        }
      }
    return [...out];
  }, stage);
}

/** Alle wichtigen Interaktionszustände als Deep Links. */
export const states: [string, string][] = [
  ['start', '#/'],
  ['why', '#/why'], ['why-geo', '#/why?view=geo'], ['why-eco', '#/why?view=eco'], ['why-data', '#/why?view=data'], ['why-tech', '#/why?view=tech'], ['why-whatif', '#/why?view=whatif'], ['why-open', '#/why?view=open'],
  ['proj', '#/projects'],
  ...['2003', '2005', '2013', '2017'].map((s): [string, string] => [`muc-${s}`, `#/projects?case=muc&station=${s}`]),
  ...['2018', '2024', '2025', '2026'].map((s): [string, string] => [`sh-${s}`, `#/projects?case=sh&station=${s}`]),
  ['ch-menschen', '#/challenges'], ['ch-gewoehnung', '#/challenges?survey=gewoehnung'],
  ...['technik', 'governance', 'betrieb'].map((s): [string, string] => [`ch-${s}`, `#/challenges?theme=${s}`]),
  ...['kosten', 'wahl', 'sicherheit', 'kompat', 'menschen', 'koop'].map((s): [string, string] => [`to-${s}`, `#/challenges?tab=tradeoffs&dim=${s}`]),
  ...['mail', 'office', 'linux', 'limux'].map((s): [string, string] => [`hit-${s}`, `#/achievements?fact=${s}`]),
  ...['office', 'mail', 'os', 'fach', 'dienste'].map((s): [string, string] => [`um-${s}`, `#/achievements?tab=umbau&part=${s}`]),
  ['um-bisher', '#/achievements?tab=umbau&stage=0'], ['um-ziel', '#/achievements?tab=umbau&stage=2'],
  ...['core', 'strategy', 'governance', 'continuity', 'people', 'economy', 'sovereignty'].map((s): [string, string] => [`le-${s}`, `#/way-forward?principle=${s}`]),
  ...['assess', 'design', 'validate', 'transform', 'sustain'].map((s): [string, string] => [`bp-${s}`, `#/way-forward?tab=blueprint&phase=${s}`]),
  ['takeaways', '#/takeaways'],
];
