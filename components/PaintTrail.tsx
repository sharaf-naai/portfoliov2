"use client";
import { useEffect, useRef } from "react";

export const CLEAR_EVENT = "paint:clear";

// keep in sync with the `paint:` variant in globals.css
export const PAINT_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 768px)";

const COLORS = { ink: "#0B0B0F", accent: "#3B5BDB" } as const;
const LIFE_MS = 1000; // paint fully disappears this long after it is laid down
// the front of each stroke swells from a thin tip to full width over this much paint time, so no full-width
// round blob trails the pointer; measured from the stroke's newest point, so a finished stroke keeps a thin tip
const HEAD_MS = 90;
const TIP = 0.1; // width at the very tip, as a fraction of full width
// Speed gate (px/ms, smoothed): paint starts above START_SPEED and stops below STOP_SPEED.
// Slow drifting never paints (that is where the brush tip trembled); the gap between the two avoids flicker.
const START_SPEED = 0.45;
const STOP_SPEED = 0.2;
const MIN_STEP = 4; // px the pointer must travel before a new point is laid; filters the 1px mouse jitter that wobbles the brush edges on slow moves

// x/y are local to the section, so paint scrolls (and sticks) with its section
type Point = { x: number; y: number; t: number; s: boolean };
type Surface = { el: HTMLElement; canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; pts: Point[]; color: string; dirty: boolean };

const surfaces = new Map<HTMLElement, Surface>();

/**
 * Paint layer for one section. Put it as the first child of every `data-trail` element:
 * it sits on the section background and under the content (see globals.css).
 */
export function PaintSurface() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const el = canvas.parentElement!;
    const s: Surface = {
      el,
      canvas,
      ctx: canvas.getContext("2d")!,
      pts: [],
      color: el.dataset.trail === "ink" ? COLORS.ink : COLORS.accent,
      dirty: false,
    };
    const ro = new ResizeObserver(() => {
      const w = el.offsetWidth, h = el.offsetHeight;
      // cap the pixel count so tall sections don't allocate huge canvases
      const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2e6 / Math.max(1, w * h)));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      s.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    ro.observe(el);
    surfaces.set(el, s);
    return () => {
      ro.disconnect();
      surfaces.delete(el);
    };
  }, []);

  return <canvas ref={ref} data-paint aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}

function surfaceAt(x: number, y: number) {
  for (const el of document.elementsFromPoint(x, y)) {
    const s = surfaces.get(el.closest<HTMLElement>("[data-trail]")!);
    if (s) return s;
  }
  return null;
}

function draw(s: Surface, now: number, lw: number) {
  const { pts, ctx, canvas } = s;
  while (pts.length && now - pts[0].t > LIFE_MS) pts.shift();
  if (pts.length) pts[0].s = true;
  if (!pts.length && !s.dirty) return;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
  s.dirty = pts.length > 0;
  ctx.lineCap = "round";
  ctx.strokeStyle = ctx.fillStyle = s.color;
  // newest time of the stroke each point belongs to (strokes start at points with s set)
  const head: number[] = new Array(pts.length);
  for (let i = pts.length - 1; i >= 0; i--) head[i] = i === pts.length - 1 || pts[i + 1].s ? pts[i].t : head[i + 1];
  // tapers at both ends: thin at the head (newest), full width just behind it, thinner with age toward the tail
  const width = (i: number) => {
    const t = pts[i].t;
    return lw * Math.min(1, TIP + (head[i] - t) / HEAD_MS) * Math.max(0, 1 - (now - t) / LIFE_MS);
  };

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], next = pts[i + 1];
    const endsHere = !next || next.s;
    if (p.s) {
      if (endsHere) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, width(i) / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      continue;
    }
    // quadratic through midpoints: from mid(prev2, prev) via prev to mid(prev, p)
    const a = pts[i - 1], b = pts[i - 2];
    const x0 = a.s ? a.x : (b.x + a.x) / 2, y0 = a.s ? a.y : (b.y + a.y) / 2;
    const x2 = endsHere ? p.x : (a.x + p.x) / 2, y2 = endsHere ? p.y : (a.y + p.y) / 2;
    // the width changes along the curve (fast at the head), so draw it in short pieces with blended widths;
    // one width per segment shows as beads where neighbouring segments differ
    const w0 = width(i - 1), w1 = width(i);
    const n = Math.min(32, Math.max(1, Math.ceil(Math.abs(w1 - w0) / 1.5), Math.ceil(Math.hypot(x2 - x0, y2 - y0) / 6)));
    let qx = x0, qy = y0;
    for (let k = 1; k <= n; k++) {
      const u = k / n, v = 1 - u;
      const rx = v * v * x0 + 2 * v * u * a.x + u * u * x2, ry = v * v * y0 + 2 * v * u * a.y + u * u * y2;
      ctx.beginPath();
      ctx.moveTo(qx, qy);
      ctx.lineTo(rx, ry);
      ctx.lineWidth = w0 + (w1 - w0) * (k - 0.5) / n;
      ctx.stroke();
      qx = rx; qy = ry;
    }
  }
}

/** Drives the brush: follows the pointer and lays paint into the section under it. */
export default function PaintTrail() {
  useEffect(() => {
    let raf = 0, last = performance.now(), lx = 0, ly = 0, speed = 0, painting = false;
    let tx = 0, ty = 0, bx = 0, by = 0, px = 0, py = 0;
    let active = false, broken = true;
    let cur: Surface | null = null;

    const add = (s: Surface, x: number, y: number, now: number, start: boolean) => {
      const r = s.el.getBoundingClientRect();
      s.pts.push({ x: x - r.left, y: y - r.top, t: now, s: start });
      s.dirty = true;
    };

    const sample = (now: number) => {
      const s = surfaceAt(bx, by);
      if (!s) { broken = true; return; }
      if (broken) add(s, bx, by, now, true);
      else if (s !== cur) {
        // crossing into another section: finish the stroke in the old one, start it from the same spot in the new one
        if (cur) add(cur, bx, by, now, false);
        add(s, px, py, now, true);
        add(s, bx, by, now, false);
      } else add(s, bx, by, now, false);
      cur = s; px = bx; py = by; broken = false;
    };

    const loop = (now: number) => {
      const dt = Math.max(now - last, 1);
      last = now;
      // smoothed pointer speed; frames without a pointer event count as 0, which the smoothing absorbs
      speed += (Math.hypot(tx - lx, ty - ly) / dt - speed) * 0.25;
      lx = tx; ly = ty;
      if (!active || (painting && speed < STOP_SPEED)) { painting = false; broken = true; }
      else if (!painting && speed > START_SPEED) painting = true;

      if (painting) {
        // tip follows the pointer with no easing lag; points are spaced MIN_STEP apart and the curves through their midpoints do the smoothing
        if (broken || Math.hypot(tx - bx, ty - by) >= MIN_STEP) {
          bx = tx; by = ty;
          sample(now);
        }
      }
      const lw = Math.max(36, Math.min(110, innerWidth * 0.08));
      surfaces.forEach((s) => draw(s, now, lw));
      raf = requestAnimationFrame(loop);
    };

    const start = (x: number, y: number) => {
      tx = bx = lx = x; ty = by = ly = y;
      active = true; broken = true;
    };
    // paint only with a mouse on screens 768px and up; phones, tablets and small windows get no trail
    const canPaint = matchMedia(PAINT_QUERY);
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !canPaint.matches) { stop(); return; }
      if (!active) start(e.clientX, e.clientY);
      tx = e.clientX; ty = e.clientY;
    };
    const stop = () => { active = false; broken = true; };
    const onClear = () => surfaces.forEach((s) => { s.pts.length = 0; s.dirty = true; });

    raf = requestAnimationFrame(loop);
    addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("mouseleave", stop);
    addEventListener(CLEAR_EVENT, onClear);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("mouseleave", stop);
      removeEventListener(CLEAR_EVENT, onClear);
    };
  }, []);

  return null;
}
