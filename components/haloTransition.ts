import { motion, scrollMotion } from "./motion";
import { cameraDistance, rimWidth, bevel, front, ease } from "./galleryMath";

// Both shapes are measured in CSS pixels relative to their own section origins.
export function haloTransition(section: HTMLElement, stage: HTMLElement) {
  const home = document.querySelector<HTMLElement>("#home")!;
  const hero = home.querySelector<HTMLElement>(".hero-layer")!;
  const portrait = hero.querySelector<HTMLElement>(".portrait")!;
  const halo = portrait.querySelector("circle")!;
  const room = section.querySelector<HTMLElement>(".gallery-room")!;
  const outline = room.querySelector<HTMLCanvasElement>(".halo-frame")!;
  const pen = outline.getContext("2d")!;
  let distance = 1, diameter = 1, cx = 0, cy = 0, width = 1, height = 1, mid = 0;
  const advance = scrollMotion();
  const heading = room.querySelector<HTMLElement>(".chapter-heading")!;
  const plaque = room.querySelector<HTMLElement>(".gallery-plaque")!;
  let scale = 1, lastProgress = -1, lastReduced = false, type = 0;
  let across = 0, stageTop = 0, stageHeight = 0;

  function measure(w: number, h: number, stageBounds: DOMRect, compact: boolean) {
    lastProgress = -1;
    distance = compact ? 0 : home.getBoundingClientRect().height;
    if (compact) {
      section.style.removeProperty("--travel");
      return;
    }
    across = stageBounds.width;
    stageTop = stageBounds.top - room.getBoundingClientRect().top;
    stageHeight = stageBounds.height;
    const ring = halo.getBoundingClientRect();
    const photo = portrait.getBoundingClientRect();
    const layer = hero.getBoundingClientRect();
    diameter = ring.width / scale;
    const center = photo.top + photo.height / 2;
    cx = ring.left + ring.width / 2 - layer.left;
    cy = center - layer.top + (ring.top + ring.height / 2 - center) / scale;
    mid = stageTop + stageHeight / 2;
    // Project the front bevel at the same depth and camera distance as galleryScene.
    const projection = cameraDistance / (cameraDistance - front);
    width = w * (1 + rimWidth) * projection;
    height = (h + w * rimWidth) * projection;
    section.style.setProperty("--travel", distance + "px");
    // Only allocate the area swept by the ring, in the same CSS coordinates as the mask.
    const size = Math.ceil(Math.max(diameter, width) + 24);
    const top = Math.floor(Math.min(cy, mid) - Math.max(diameter, height) / 2 - 8);
    const depth = Math.ceil(Math.max(cy, mid) + Math.max(diameter, height) / 2 - top + 8);
    const left = (across - size) / 2;
    const dpr = Math.min(devicePixelRatio, 2);
    if (outline.width !== Math.ceil(size * dpr)) outline.width = Math.ceil(size * dpr);
    if (outline.height !== Math.ceil(depth * dpr)) outline.height = Math.ceil(depth * dpr);
    Object.assign(outline.style, { left: left + "px", top: top + "px", width: size + "px", height: depth + "px" });
    const sx = outline.width / size, sy = outline.height / depth;
    pen.setTransform(sx, 0, 0, sy, -left * sx, -top * sy);
    const gilt = pen.createLinearGradient(left, top, left + size * .35, top + depth);
    gilt.addColorStop(0, "#eed7ac");
    gilt.addColorStop(.55, "#b49766");
    gilt.addColorStop(.82, "#947448");
    gilt.addColorStop(1, "#d2b382");
    pen.strokeStyle = gilt;
  }

  function update(reduced: boolean, dt: number) {
    const position = !distance || window.scrollY >= distance - .5 ? 1 : window.scrollY / distance;
    const { rendered: p, moving } = advance(position, dt, reduced || position >= 1);
    const departure = distance ? p : 0;
    const fade = ease(.15, .41, departure);
    const open = ease(.7, .95, p);
    const reveal = ease(.23, .64, p);
    const zoom = reduced ? 1 : 1 + .08 * (1 - ease(.36, .7, p));
    const goal = reduced ? ease(.42, .8, p) : ease(.7, .88, p);
    const duration = goal > type ? motion.entrance : motion.exit;
    const step = 1000 * dt / duration;
    const oldType = type;
    if (lastProgress < 0 || reduced || p < .55 || position >= 1 || Math.abs(lastProgress - p) > .9) type = goal;
    type += Math.max(-step, Math.min(step, goal - type));
    const state = { p, moving: moving || type !== goal, zoom, reveal: reduced ? 1 : reveal, open: reduced ? 1 : open };
    const unchanged = lastProgress === p && lastReduced === reduced;
    if (unchanged && oldType === type) return state;
    const text = ease(0, 1, type);
    for (const el of [heading, plaque]) {
      el.style.setProperty("--text", String(text));
      el.style.setProperty("--rise", reduced ? "0px" : motion.parallax * (1 - text) + "px");
    }
    if (unchanged) return state;
    lastProgress = p;
    lastReduced = reduced;
    const drift = ease(.3, .7, p);
    const leave = reduced ? ease(.32, .76, departure) : ease(.33, .75, departure);
    scale = reduced ? 1 : 1 - .1 * fade;
    hero.style.setProperty("--portrait", String(1 - leave));
    hero.style.setProperty("--scale", String(scale));
    hero.style.setProperty("--support", String(1 - ease(0, .2, departure)));
    hero.style.setProperty("--word", String(1 - ease(.035, .36, departure)));
    hero.style.setProperty("--drop", reduced ? "0px" : 4 * ease(0, .35, departure) + "svh");
    hero.style.setProperty("--ring", String(reduced ? 1 : 1 - ease(.1, .15, departure)));
    if (hero.inert !== (departure >= .24)) hero.inert = departure >= .24;
    hero.toggleAttribute("data-away", leave === 1);
    if (room.inert !== (p < .95)) room.inert = p < .95;
    stage.style.setProperty("--zoom", String(zoom));
    stage.style.setProperty("--open", String(reduced ? ease(.42,.8,p) : open));
    room.style.setProperty("--ambient", String(reduced ? ease(.42,.8,p) : ease(.19,.68,p)));
    stage.style.setProperty("--reveal", String(reduced ? ease(.42,.8,p) : reveal));

    const morphing = !reduced && p > .1 && p < .89;
    outline.style.visibility = morphing ? "visible" : "hidden";
    if (morphing) {
      const w = diameter + (width - diameter) * drift;
      const h = diameter + (height - diameter) * ease(.35, .7, p);
      const x = cx + (across / 2 - cx) * drift;
      const y = cy + (mid - cy) * ease(.28, .64, p);
      const round = 1 - ease(.49, .7, p);
      const stroke = 1 + (width * (rimWidth + 2 * bevel) - 1) * drift;
      pen.clearRect(0, 0, across, distance + stageHeight);
      pen.lineWidth = stroke;
      pen.beginPath();
      pen.roundRect(x - w/2, y - h/2, w, h, { x: w/2 * round, y: h/2 * round });
      pen.stroke();
      outline.style.opacity = String(ease(.1,.15,p) * (.15 + .43 * ease(.12,.31,p) + .42 * drift) * (1 - ease(.74,.89,p)));
      if (p < .7) {
        const top = y - stageTop;
        stage.style.clipPath = `inset(${top-h/2}px ${across-x-w/2}px ${stageHeight-top-h/2}px ${x-w/2}px round ${w/2*round}px / ${h/2*round}px)`;
      }
    }
    if (p >= .7 || !morphing) stage.style.clipPath = "";
    return state;
  }
  return { measure, update, home, room };
}
