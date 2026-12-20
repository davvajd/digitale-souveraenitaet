import { useEffect, useRef } from 'react';
import { reducedMotion } from './motion';

export type FieldItem = { color: string; alpha?: number; outline?: boolean };
type Shape = 'mail' | 'square' | 'person' | 'screen';
type Dot = { x: number; y: number; s: number; h: number; a: number; rgb: [number, number, number]; outline: number };

const toRgb = (c: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  const n = parseInt(m ? m[1] : 'ffffff', 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/**
 * Mengenbild: Jede Einheit ist ein Zeichen. Beim Wechsel ordnen sich dieselben Zeichen neu.
 * Zahlen stehen immer als Text daneben, das Bild ist rein illustrativ.
 */
export function Field({ items, shape, cols, label }: { items: FieldItem[]; shape: Shape; cols?: number; label: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const dots = useRef<Dot[]>([]);
  const raf = useRef(0);
  const last = useRef<Shape>(shape);
  const key = JSON.stringify([shape, cols, items.length, items[0], items[items.length - 1], items.filter((i) => i.color === items[0].color).length]);

  useEffect(() => {
    const el = cv.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const css = getComputedStyle(el);
    const colors = new Map<string, [number, number, number]>();
    const rgb = (c: string) => {
      if (!colors.has(c)) colors.set(c, toRgb(c.startsWith('--') ? css.getPropertyValue(c) : c));
      return colors.get(c)!;
    };

    const layout = (w: number, h: number): Dot[] => {
      const n = items.length;
      let best = { c: cols ?? 1, s: 0 };
      if (cols) best.s = Math.min(w / cols, h / Math.ceil(n / cols));
      else for (let c = 1; c <= n; c++) {
        const s = Math.min(w / c, h / Math.ceil(n / c));
        if (s > best.s) best = { c, s };
      }
      const rows = Math.ceil(n / best.c);
      // Feldraster darf die verfügbare Höhe nutzen, alle anderen Zeichen bleiben quadratisch.
      const ch = shape === 'square' ? Math.min(h / rows, best.s * 2) : best.s;
      const ox = (w - best.c * best.s) / 2;
      const oy = (h - rows * ch) / 2;
      return items.map((it, i) => ({
        x: ox + ((i % best.c) + 0.5) * best.s,
        y: oy + (Math.floor(i / best.c) + 0.5) * ch,
        s: best.s, h: ch, a: it.alpha ?? 1, rgb: rgb(it.color), outline: it.outline ? 1 : 0,
      }));
    };

    const paint = (ds: Dot[], sh: Shape) => {
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      for (const d of ds) {
        if (d.a < 0.01) continue;
        const c = `rgba(${d.rgb.map(Math.round).join(',')},${d.a.toFixed(3)})`;
        const u = d.s;
        ctx.beginPath();
        if (sh === 'person') {
          ctx.arc(d.x, d.y - u * 0.2, u * 0.16, 0, 7);
          ctx.moveTo(d.x - u * 0.28, d.y + u * 0.36);
          ctx.arc(d.x, d.y + u * 0.32, u * 0.28, Math.PI, 0);
          ctx.closePath();
        } else if (sh === 'mail') ctx.roundRect(d.x - u * 0.39, d.y - u * 0.28, u * 0.78, u * 0.56, u * 0.07);
        else if (sh === 'screen') {
          ctx.roundRect(d.x - u * 0.38, d.y - u * 0.34, u * 0.76, u * 0.52, u * 0.07);
          ctx.rect(d.x - u * 0.16, d.y + u * 0.24, u * 0.32, u * 0.09);
        } else ctx.roundRect(d.x - u * 0.42, d.y - d.h / 2 + u * 0.08, u * 0.84, d.h - u * 0.16, u * 0.16);
        if (d.outline > 0.5) {
          ctx.strokeStyle = c;
          ctx.lineWidth = Math.max(1, u * 0.07);
          ctx.stroke();
        } else {
          ctx.fillStyle = c;
          ctx.fill();
          if (sh === 'mail') {
            ctx.beginPath();
            ctx.moveTo(d.x - u * 0.33, d.y - u * 0.2);
            ctx.lineTo(d.x, d.y + u * 0.06);
            ctx.lineTo(d.x + u * 0.33, d.y - u * 0.2);
            ctx.strokeStyle = 'rgba(11,15,23,.75)';
            ctx.lineWidth = Math.max(1, u * 0.07);
            ctx.stroke();
          }
        }
      }
    };

    const size = () => {
      const dpr = window.devicePixelRatio || 1;
      const r = el.getBoundingClientRect();
      const [W, H] = [Math.round(r.width * dpr), Math.round(r.height * dpr)];
      if (el.width !== W) el.width = W;
      if (el.height !== H) el.height = H;
      return [r.width, r.height] as const;
    };

    const [w, h] = size();
    const target = layout(w, h);
    const from = dots.current;
    const prevShape = last.current;
    last.current = shape;
    cancelAnimationFrame(raf.current);
    const n = Math.max(from.length, target.length);
    const finish = () => {
      dots.current = target;
      paint(target, shape);
    };
    if (!from.length || reducedMotion() || w < 2) finish();
    else {
      const t0 = performance.now();
      const A: Dot[] = [];
      const B: Dot[] = [];
      for (let i = 0; i < n; i++) {
        const b = target[i] ?? { ...target[i % target.length], a: 0, s: target[0].s * 0.4, h: target[0].h * 0.4 };
        A.push(from[i] ?? { ...from[i % from.length], a: 0 });
        B.push(b);
      }
      const run = (now: number) => {
        const el2 = now - t0;
        const cur = A.map((a, i) => {
          const b = B[i];
          const t0i = (i / n) * 260;
          const t = Math.min(1, Math.max(0, (el2 - t0i) / 560));
          const e = 1 - Math.pow(1 - t, 3);
          const m = (x: number, y: number) => x + (y - x) * e;
          return { x: m(a.x, b.x), y: m(a.y, b.y), s: m(a.s, b.s), h: m(a.h, b.h), a: m(a.a, b.a), outline: e < 0.5 ? a.outline : b.outline, rgb: [m(a.rgb[0], b.rgb[0]), m(a.rgb[1], b.rgb[1]), m(a.rgb[2], b.rgb[2])] as [number, number, number] };
        });
        dots.current = cur;
        paint(cur, el2 < 400 ? prevShape : shape);
        if (el2 < 840) raf.current = requestAnimationFrame(run);
        else finish();
      };
      raf.current = requestAnimationFrame(run);
    }
    let seen = `${w}x${h}`;
    const ro = new ResizeObserver(() => {
      const [a, b] = size();
      if (`${a}x${b}` === seen) return;
      seen = `${a}x${b}`;
      cancelAnimationFrame(raf.current);
      dots.current = layout(a, b);
      paint(dots.current, shape);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return <canvas ref={cv} className="field" role="img" aria-label={label} />;
}
