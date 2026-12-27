import { approach, ease } from "./galleryMath";
import { scrollMotion } from "./motion";

export function atelierTransition(room: HTMLElement) {
  const studio = document.getElementById("studio")!;
  const intro = studio.querySelector<HTMLElement>(".atelier")!;
  // Both sticky tracks share one viewport of native travel, keeping the anchors in flow.
  const track = studio.querySelector<HTMLElement>(".studio-track")!;
  const advance = scrollMotion();
  let start = 0, length = 1, width = 1, height = 1, mid = 0, w = 1, h = 1;
  let overflow = 0, lift = 0, last = -1;

  function measure(artWidth: number, artHeight: number, box: DOMRect, compact: boolean) {
    studio.parentElement!.style.setProperty("--passage", compact ? "0px" : "100svh");
    const bounds = room.getBoundingClientRect();
    length = -parseFloat(getComputedStyle(track).marginTop);
    start = studio.getBoundingClientRect().top + window.scrollY - length;
    overflow = Math.max(0, bounds.height - length);
    mid = box.top - bounds.top + box.height / 2 - overflow;
    width = box.width;
    height = intro.getBoundingClientRect().height;
    w = artWidth;
    h = artHeight;
    last = -1;
  }

  function update(reduced: boolean, dt: number) {
    // Let short screens scroll through the full plaque before approaching the frame.
    const offset = length ? Math.min(overflow, Math.max(0, window.scrollY - start + overflow)) : 0;
    if (offset !== lift) {
      lift = offset;
      room.style.top = -lift + "px";
    }
    const position = length ? (window.scrollY - start) / length : 1;
    reduced ||= !length;
    const { rendered: p, moving } = advance(position, dt, reduced || position <= 0);
    const retreat = length ? ease(.05, .33, p) : 0;
    if (last !== p) {
      last = p;
      room.style.setProperty("--stay", String(1 - retreat));
      const { scale, shift, top, side, bottom } = approach(reduced ? 0 : p, w, h, mid, width, height);
      room.style.setProperty("--approach", String(scale));
      room.style.setProperty("--approach-y", shift + "px");
      intro.style.clipPath = reduced || p >= .84 ? "none" :
        `inset(${top}px ${side}px ${bottom}px)`;
      const wipe = ease(.17, .72, p);
      intro.style.visibility = wipe ? "visible" : "hidden";
      intro.style.maskImage = reduced || wipe === 1 ? "none" :
        `linear-gradient(106deg, black ${155 * wipe - 55}%, transparent ${155 * wipe}%)`;
      intro.style.opacity = String(reduced ? wipe : 1);
      intro.style.setProperty("--push", String(reduced ? 1 : .86 + .14 * ease(.18,.62,p)));
      intro.style.setProperty("--arrival", String(reduced ? 1 : ease(.6,.96,p)));
      intro.style.setProperty("--chapter", String(ease(.58,.84,p)));
      intro.style.setProperty("--intro", String(ease(.69,.98,p)));
      if (intro.inert !== (p < .76)) intro.inert = p < .76;
    }
    return { retreat, moving };
  }
  return { measure, update, intro, finished: () => last === 1 && scrollY >= start + length };
}
