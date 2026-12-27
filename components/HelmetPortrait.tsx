"use client";

import { motion as settings } from "./motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { canvasRenderer, crop, cropStyle, loadFace, renderer } from "./portraitBrush";
import { createCells, type ArmorCells } from "./armorCells";
import { coronation, duration } from "./coronation";

const oncePerSession = process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_CORONATION_ONCE === "true";
const sessionKey = "honor-coronation";

export default function HelmetPortrait({ fr }: { fr: boolean }) {
  const target = useRef<HTMLButtonElement>(null);
  const human = useRef<HTMLImageElement>(null);
  const armor = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const mobile = matchMedia(settings.mobile);
    let cleanup = mount();
    function reset() {
      cleanup?.();
      cleanup = mount();
    }
    mobile.addEventListener("change", reset);
    return () => {
      mobile.removeEventListener("change", reset);
      cleanup?.();
    };
  }, []);

  function mount() {
    const button = target.current!;
    const motion = matchMedia(settings.reduced);
    const mobile = matchMedia(settings.mobile);
    button.disabled = mobile.matches;
    if (mobile.matches) {
      button.parentElement!.dataset.phase = "ready";
      return;
    }
    let opening = !motion.matches;
    try {
      if (oncePerSession && sessionStorage.getItem(sessionKey)) opening = false;
    } catch { /* Storage is optional. */ }
    let intro: Awaited<ReturnType<typeof coronation>> | undefined;
    let elapsed = 0;
    let previous = 0;
    let brush: ArmorCells | undefined;
    let frame = 0;
    let disposed = false;
    let pinned = false;
    let output: ReturnType<typeof renderer> | undefined;
    let face: HTMLCanvasElement | undefined;

    const portrait = button.parentElement!;
    const hero = portrait.parentElement!;
    let visible = true;
    let matte: Uint8ClampedArray | undefined;
    let idle: number | undefined;

    function prepareBrush() {
      if (!matte || disposed || motion.matches || opening) return;
      brush = createCells(crop.width, crop.height, matte, navigator.hardwareConcurrency <= 4);
      matte = undefined;
    }
    function warmBrush() {
      if (matte && !opening && !disposed && !motion.matches && window.requestIdleCallback) {
        idle = window.requestIdleCallback(prepareBrush);
      }
    }

    function finish() {
      opening = false;
      intro?.canvas.remove();
      intro?.dispose();
      intro = undefined;
      portrait.dataset.phase = "ready";
      light(0);
      warmBrush();
    }
    function light(amount: number) {
      portrait.style.setProperty("--glory", Math.max(.15, 1 - amount * (.6 + .8 * amount)).toFixed(3));
    }
    function depth(event?: PointerEvent) {
      if (event && (mobile.matches || opening || event.pointerType !== "mouse" || motion.matches || !visible)) return;
      const rect = hero.getBoundingClientRect();
      portrait.style.setProperty("--dx", event ? (2 * (event.clientX - rect.left) / rect.width - 1) + "px" : "0px");
      portrait.style.setProperty("--dy", event ? (2 * (event.clientY - rect.top) / rect.height - 1) + "px" : "0px");
    }
    function center() { depth(); }
    function visibility() {
      previous = 0;
      const active = visible && !hero.hasAttribute("data-away") && !document.hidden;
      portrait.toggleAttribute("data-paused", !active);
      cancelAnimationFrame(frame);
      frame = active ? requestAnimationFrame(render) : 0;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibility();
    });
    observer.observe(hero);
    const departure = new MutationObserver(() => {
      if (hero.hasAttribute("data-away")) {
        restore();
        portrait.setAttribute("data-paused", "");
      } else {
        visibility();
      }
    });
    departure.observe(hero, { attributes: true, attributeFilter: ["data-away"] });
    document.addEventListener("visibilitychange", visibility);
    hero.addEventListener("pointermove", depth);
    hero.addEventListener("pointerleave", center);

    function render() {
      frame = 0;
      if (pinned || !visible || document.hidden) return;
      if (opening && intro) {
        const now = performance.now();
        if (previous) elapsed += now - previous;
        previous = now;
        if (elapsed >= duration) {
          finish();
          try {
            if (oncePerSession) sessionStorage.setItem(sessionKey, "1");
          } catch { /* Storage is optional. */ }
          return;
        }
        intro.draw(elapsed);
        const t = Math.max(0, (elapsed - 2100) / 900);
        portrait.style.setProperty("--glory", String(.06 + .94*t*t*(3-2*t)));
        if (portrait.dataset.phase !== "forming") portrait.dataset.phase = "forming";
        frame = requestAnimationFrame(render);
        return;
      }
      if (!output || !brush) return;
      const coverage = brush.sample(performance.now());
      light(coverage ?? 0);
      output.canvas.hidden = coverage === null;
      if (coverage !== null) {
        output.draw();
        frame = requestAnimationFrame(render);
      }
    }
    function restore() {
      if (opening) finish();
      pinned = false;
      light(0);
      center();
      button.setAttribute("aria-pressed", "false");
      brush?.clear();
      cancelAnimationFrame(frame);
      frame = 0;
      if (face) face.hidden = true;
      if (output) output.canvas.hidden = true;
    }
    function blur() {
      if (pinned) restore();
    }
    function toggle(event: MouseEvent) {
      if (!face || (event.detail && !motion.matches)) return;
      if (pinned) return restore();
      restore();
      pinned = true;
      light(1);
      button.setAttribute("aria-pressed", "true");
      face.hidden = false;
    }
    function endStroke() { brush?.end(); }
    function paint(event: PointerEvent) {
      if (mobile.matches || opening || !face || !event.isPrimary || motion.matches || pinned) return;
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return endStroke();
      if (!brush) prepareBrush();
      if (!brush) return;
      if (!output) {
        output = renderer(face, armor.current!, brush);
        output.canvas.addEventListener("webglcontextlost", fallback);
        button.append(output.canvas);
      }
      brush.paint(x, y, event.timeStamp, rect.width / crop.width);
      if (!frame) frame = requestAnimationFrame(render);
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") restore();
    }
    function fallback() {
      if (!face || !output || !brush) return;
      output.dispose();
      output.canvas.remove();
      output = canvasRenderer(face, brush);
      button.append(output.canvas);
      if (!frame) render();
    }
    if (opening) {
      portrait.dataset.phase = "human";
      portrait.style.removeProperty("--glory");
      coronation(human.current!, armor.current!).then(result => {
        if (disposed || !opening) return result.dispose();
        intro = result;
        intro.canvas.addEventListener("webglcontextlost", finish, { once: true });
        button.append(intro.canvas);
        if (!frame) render();
      }).catch(() => { if (!disposed) finish(); });
    } else finish();
    loadFace(human.current!).then(image => {
      if (disposed) return;
      matte = image.matte;
      face = image.canvas;
      face.hidden = true;
      button.append(face);
      warmBrush();
    }).catch(() => { if (!disposed) button.disabled = true; });

    button.addEventListener("pointermove", paint);
    button.addEventListener("pointerdown", paint);
    button.addEventListener("pointerleave", endStroke);
    button.addEventListener("pointercancel", endStroke);
    button.addEventListener("click", toggle);
    button.addEventListener("keydown", key);
    button.addEventListener("blur", blur);
    motion.addEventListener("change", restore);
    return () => {
      disposed = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      observer.disconnect();
      departure.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      hero.removeEventListener("pointermove", depth);
      hero.removeEventListener("pointerleave", center);
      restore();
      portrait.dataset.phase = "human";
      button.removeEventListener("pointermove", paint);
      button.removeEventListener("pointerdown", paint);
      button.removeEventListener("pointerleave", endStroke);
      button.removeEventListener("pointercancel", endStroke);
      button.removeEventListener("click", toggle);
      button.removeEventListener("keydown", key);
      button.removeEventListener("blur", blur);
      motion.removeEventListener("change", restore);
      output?.canvas.removeEventListener("webglcontextlost", fallback);
      output?.dispose();
      button.replaceChildren();
    };
  }

  return (
    <div className="portrait" data-phase="human">
      <picture>
        <source media={settings.mobile} srcSet="/brand/honor-standard.svg" />
        <Image ref={human} className="human" fill unoptimized loading="eager" fetchPriority="high" draggable={false}
          src="/editorial/honor-unmasked.webp" alt="" />
      </picture>
      <Image ref={armor} className="armor" fill unoptimized preload draggable={false}
        src="/editorial/honor-visor.webp"
        alt={fr ? "Portrait de chevalier au heaume d’acier couronné de feuilles d’argent" : "Knight in a steel helmet crowned with silver leaves"} />
      <svg className="halo" aria-hidden="true" viewBox="0 0 264 264">
        <defs>
          {/* Trace the top of the mantle where it crosses the lower arc. */}
          <clipPath id="mantle">
            <path d="M0 0H264V250H224L218 240Q215 237 207 239Q206 228 194 231Q190 223 179 225L82 228Q74 228 71 232L63 236Q50 235 48 248L0 254Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#mantle)">
          <circle cx="132" cy="132" r="131" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <button ref={target} type="button" className="helmet" aria-pressed="false"
        aria-label={fr ? "Révéler le visage du fondateur" : "Reveal the founder’s face"}
        style={cropStyle} />
    </div>
  );
}
