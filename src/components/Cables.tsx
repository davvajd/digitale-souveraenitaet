import { useLayoutEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { reducedMotion } from './motion';

type Side = 'l' | 'r' | 't' | 'b';
/** Anschlusspunkt: Knoten-ID, Seite und optional Position entlang der Seite (0 bis 1). */
type End = [node: string, side: Side, at?: number];
export type Cable = {
  id: string;
  from: End;
  to: End;
  color?: string;
  w?: number;
  /** 0 = straff gespannt, 1 = normal geschwungen */
  slack?: number;
  dash?: boolean;
  dim?: boolean;
  flow?: boolean;
  /** Kabel ist gezogen: das Ende hängt frei. */
  loose?: boolean;
  plug?: boolean;
};
type Geo = number[]; // x1 y1 c1x c1y c2x c2y x2 y2

const normal: Record<Side, [number, number]> = { l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1] };
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Zeichnet Kabel zwischen HTML-Knoten (data-node). Die Endpunkte werden aus dem echten Layout gemessen,
 * deshalb bleiben Beschriftungen normaler Text und das Schaubild passt sich jeder Breite an.
 */
export function CableStage({ cables, children, className = '', style }: { cables: Cable[]; children: ReactNode; className?: string; style?: CSSProperties }) {
  const box = useRef<HTMLDivElement>(null);
  const geo = useRef(new Map<string, Geo>());
  const raf = useRef(0);
  const spec = useRef(cables);
  spec.current = cables;

  const draw = (id: string, g: Geo) => {
    const el = box.current?.querySelector<SVGGElement>(`g[data-cable="${id}"]`);
    if (!el) return;
    const d = `M${g[0].toFixed(1)},${g[1].toFixed(1)}C${g[2].toFixed(1)},${g[3].toFixed(1)} ${g[4].toFixed(1)},${g[5].toFixed(1)} ${g[6].toFixed(1)},${g[7].toFixed(1)}`;
    el.querySelectorAll('path[data-line]').forEach((p) => p.setAttribute('d', d));
    const plug = el.querySelector('[data-plug]');
    if (plug) {
      const a = (Math.atan2(g[7] - g[5], g[6] - g[4]) * 180) / Math.PI;
      plug.setAttribute('transform', `translate(${g[6].toFixed(1)},${g[7].toFixed(1)}) rotate(${a.toFixed(1)})`);
    }
  };

  const measure = (): Map<string, Geo> => {
    const out = new Map<string, Geo>();
    const root = box.current;
    if (!root) return out;
    const r0 = root.getBoundingClientRect();
    const pt = ([node, side, at = 0.5]: End): [number, number] | null => {
      const n = root.querySelector(`[data-node="${node}"]`);
      if (!n) return null;
      const r = n.getBoundingClientRect();
      if (!r.width && !r.height && getComputedStyle(n).display === 'none') return null; // auf kleinen Schirmen ausgeblendet
      const x = side === 'l' ? r.left : side === 'r' ? r.right : r.left + r.width * at;
      const y = side === 't' ? r.top : side === 'b' ? r.bottom : r.top + r.height * at;
      return [x - r0.left, y - r0.top];
    };
    for (const c of spec.current) {
      const a = pt(c.from);
      const b = pt(c.to);
      root.querySelector(`g[data-cable="${c.id}"]`)?.toggleAttribute('hidden', !a || !b);
      if (!a || !b) continue;
      const [n1, n2] = [normal[c.from[1]], normal[c.to[1]]];
      const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const k = Math.max(10, dist * 0.42) * (c.slack ?? 1);
      if (c.loose) {
        const s = b[0] >= a[0] ? 1 : -1;
        const ex = a[0] + s * Math.min(46, dist * 0.22);
        const ey = a[1] + (b[1] - a[1]) * 0.16;
        out.set(c.id, [a[0], a[1], a[0] + n1[0] * k, a[1] + (b[1] - a[1]) * 0.55, ex, a[1] + (b[1] - a[1]) * 0.55, ex, ey]);
      } else out.set(c.id, [a[0], a[1], a[0] + n1[0] * k, a[1] + n1[1] * k, b[0] + n2[0] * k, b[1] + n2[1] * k, b[0], b[1]]);
    }
    return out;
  };

  const key = JSON.stringify(cables);
  useLayoutEffect(() => {
    const target = measure();
    cancelAnimationFrame(raf.current);
    const first = geo.current.size === 0;
    const start = new Map<string, Geo>();
    target.forEach((g, id) => start.set(id, geo.current.get(id) ?? (first ? g : [g[0], g[1], g[0], g[1], g[0], g[1], g[0], g[1]])));
    const set = (t: number) =>
      target.forEach((g, id) => {
        const s = start.get(id)!;
        const cur = g.map((v, i) => s[i] + (v - s[i]) * t);
        geo.current.set(id, cur);
        draw(id, cur);
      });
    if (first || reducedMotion()) {
      geo.current = target;
      set(1);
      return;
    }
    const t0 = performance.now();
    const run = (now: number) => {
      const t = Math.min(1, (now - t0) / 650);
      set(ease(t));
      if (t < 1) raf.current = requestAnimationFrame(run);
    };
    set(0);
    raf.current = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useLayoutEffect(() => {
    const snap = () => {
      cancelAnimationFrame(raf.current);
      geo.current = measure();
      geo.current.forEach((g, id) => draw(id, g));
    };
    const ro = new ResizeObserver(snap);
    if (box.current) ro.observe(box.current);
    document.fonts?.ready.then(snap).catch(() => undefined);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={box} className={'cable-stage ' + className} style={style}>
      <svg className="cables" aria-hidden="true">
        {cables.map((c) => (
          <g key={c.id} data-cable={c.id} className={`cable${c.dim ? ' is-dim' : ''}${c.dash ? ' is-dash' : ''}${c.loose ? ' is-loose' : ''}`} style={{ '--c': c.color ?? 'var(--muted)', '--cw': c.w ?? 4 } as CSSProperties}>
            <path data-line className="cable-casing" />
            <path data-line className="cable-core" />
            <path data-line className="cable-shine" />
            {c.flow && <path data-line className="cable-flow" />}
            {c.plug !== false && (
              <g data-plug>
                <path className="plug" d="M-15,-7h9a6,7 0 0 1 0,14h-9zM-1,-4h6M-1,4h6" />
              </g>
            )}
          </g>
        ))}
      </svg>
      {children}
    </div>
  );
}
