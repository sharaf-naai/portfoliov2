import { damp, motion as settings } from "./motion";
import { cameraDistance, settle } from "./galleryMath";
import { atelierTransition } from "./atelierTransition";
import { haloTransition } from "./haloTransition";
import type { exhibits } from "@/lib/exhibits";
import type { createScene } from "./galleryScene";

export function mountGallery(section: HTMLElement, works: ReturnType<typeof exhibits>, select: (index: number) => void) {
  const stage = section.querySelector<HTMLElement>(".gallery-stage")!;
  const buttons = Array.from(stage.querySelectorAll("button"));
  const transition = haloTransition(section, stage);
  const atelier = atelierTransition(transition.room);
  const compact = matchMedia(settings.compact);
  const motion = matchMedia(settings.reduced);
  const events = new AbortController();
  const { signal } = events;
  let scene: ReturnType<typeof createScene> | undefined;
  let width = 1, height = 1, visible = false, loaded = false;
  let pull = 0, progress = 0;
  let prepare = false, lastScene = -1, lastDraw = 0, slowFrames = 0;
  let measuredWidth = 0, measuredHeight = 0, pixelRatio = 0;
  let idle = 0;
  let position = 0, target = 0, chosen = 0, velocity = 0;
  let interacting = true;
  let frame = 0, last = 0, wheelEnd = 0, wheelTime = 0;
  let pointer = -1, start = 0, startY = 0, origin = 0, moved = false, sample = 0, speed = 0;
  let hover = -1, x = 0, y = 0, cursorX = 0, cursorY = 0;
  const light = buttons.map(() => 0);
  const wrap = (n: number) => ((n % 3) + 3) % 3;

  function interact() {
    interacting = true;
    wake();
  }

  function wake() {
    if (!signal.aborted && !frame) frame = requestAnimationFrame(render);
  }

  function jump(index: number) {
    clearTimeout(wheelEnd);
    wheelEnd = 0;
    hover = -1;
    position = target = chosen = index;
    velocity = 0;
    select(index);
    interact();
  }

  function step(direction: number) {
    target = Math.round(target) + direction;
    interact();
  }

  function render(now: number) {
    frame = 0;
    const dt = last ? Math.min(1 / 30, (now - last) / 1000) : 0;
    last = now;
    const { p, zoom, reveal, open, moving: scrolling } = transition.update(motion.matches, dt);
    const { retreat, moving: entering } = atelier.update(motion.matches, dt);
    if (scrolling || entering) wake();
    if (section.inert !== (retreat > .25)) section.inert = retreat > .25;
    const available = p >= .95 && !section.inert;
    if (progress >= .95 && !available) {
      jump(chosen);
      light.fill(0);
      pull = 0;
      pointer = -1;
      scene?.pause();
    }
    progress = available ? p : 0;
    if (!visible || document.hidden || (!compact.matches && atelier.finished())) return;
    if (!compact.matches && p >= .14 && !loaded && !motion.matches) loadScene();
    const warming = prepare && p < .23;
    if (p < .23 && !warming) return;
    prepare = false;
    // A static WebGL canvas can scroll with the document without another draw.
    const sceneProgress = Math.min(.95, p) + retreat;
    if (!warming && lastScene === sceneProgress && !interacting) return;
    lastScene = warming ? -1 : sceneProgress;
    // Critically damped spring, integrated analytically to keep the release consistent across frame rates.
    const rate = pointer >= 0 || wheelEnd ? 38 : compact.matches ? 17 : 10;
    const delta = position - target;
    const impulse = velocity + rate * delta;
    const decay = Math.exp(-rate * dt);
    position = target + (delta + impulse * dt) * decay;
    velocity = (velocity - impulse * rate * dt) * decay;
    if (motion.matches || Math.abs(position - target) + Math.abs(velocity) < .001) {
      position = target;
      velocity = 0;
    }
    const current = wrap(Math.round(position));
    if (chosen !== current) select(chosen = current);
    x = damp(x, cursorX, settings.damping, dt);
    y = damp(y, cursorY, settings.damping, dt);
    let moving = position !== target || Math.abs(cursorX - x) + Math.abs(cursorY - y) > .001;
    const dragging = (moved && pointer >= 0) || wheelEnd;
    const depth = dragging && !motion.matches ? .12 + Math.min(.06, Math.abs(velocity) * .018) : 0;
    pull = damp(pull, depth, dragging ? 12 : 6, dt);
    if (Math.abs(pull - depth) < .001) pull = depth;
    else moving = true;
    const sway = motion.matches ? 0 : Math.sin(position * Math.PI * 2) * .024;
    const spread = warming ? 1 : open * (1 - retreat);
    buttons.forEach((button, i) => {
      const offset = wrap(i - position + 1.5) - 1.5;
      const distance = Math.abs(offset);
      if (compact.matches) {
        button.style.transform = `translate3d(${offset * 104}%,0,0)`;
        button.style.opacity = String(1 - Math.min(1, distance) * .62);
        return;
      }
      const side = Math.min(1, distance);
      const blend = side * side * (3 - 2 * side);
      const aim = available && hover === i && pointer < 0 && !motion.matches ? 1 : 0;
      light[i] = damp(light[i], aim, 8, dt);
      if (Math.abs(aim - light[i]) < .001) light[i] = aim;
      else moving = true;
      const focus = light[i] * (1 - blend);
      const angle = Math.sign(offset) * blend * (.42 + .19 * (1 - spread) - light[i] * .075) + x * focus * .013;
      const left = offset * ((1 - spread) * .23 + (height > width ? 1.105 : 1.14) + Math.max(0, distance - 1) * .52);
      const z = -(.69 + (1-spread)*.75 + pull*.5) * blend + focus * .035;
      const brightness = .93 + focus * .07 - blend * (.42 - light[i] * .21);
      button.style.transform = `translate3d(${left * width}px,0,${(z - pull) * width}px) rotateY(${angle}rad)`;
      button.style.setProperty("--brightness", String(brightness));
      scene?.place(i, left, z, angle, brightness, focus, x, y, warming ? 1 : zoom, warming ? 1 : reveal, warming ? 1 : open, retreat, aim === 1 && !distance && !pull);
    });
    if (scene && !warming && now - lastDraw < 90 && pixelRatio > 1) {
      slowFrames = Math.max(0, slowFrames + (now - lastDraw > 25 ? 1 : -1));
      if (slowFrames >= 8) {
        pixelRatio = Math.max(1, pixelRatio * .8);
        scene.resolution(pixelRatio);
        slowFrames = 0;
      }
    } else slowFrames = 0;
    lastDraw = now;
    interacting = Boolean(scene?.draw(sway, pull)) || moving;
    if (warming) scene?.flush();
    if (interacting) wake();
  }

  function resize() {
    const box = stage.getBoundingClientRect();
    const styles = getComputedStyle(buttons[0]);
    const w = parseFloat(styles.width), h = parseFloat(styles.height);
    atelier.measure(w, h, box, compact.matches);
    transition.measure(w, h, box, compact.matches);
    if (width !== w || height !== h || measuredWidth !== box.width || measuredHeight !== box.height || !pixelRatio) {
      width = w;
      height = h;
      measuredWidth = box.width;
      measuredHeight = box.height;
      pixelRatio = Math.min(devicePixelRatio, navigator.hardwareConcurrency <= 4 ? 1.25 : 2, 2600 / box.width);
      stage.style.perspective = cameraDistance * width + "px";
      scene?.resize(box.width, box.height, width, height, pixelRatio);
      interact();
    } else wake();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      hover = -1;
      scene?.pause();
      return;
    }
    interact();
  });
  observer.observe(stage);

  function loadScene() {
    loaded = true;
    const images = buttons.map(button => button.querySelector("img")!);
    Promise.all([import("./galleryScene"), ...images.map(img => img.decode())])
      .then(([module]) => {
        if (signal.aborted) return;
        if (compact.matches) { loaded = false; return; }
        scene = module.createScene(stage, images, works, interact);
        pixelRatio = 0;
        prepare = true;
        resize();
      }).catch(() => { scene?.dispose(); scene = undefined; });
  }
  const portrait = transition.home.querySelector(".portrait")!;
  const ready = new MutationObserver(warm);
  function warm() {
    if (portrait.getAttribute("data-phase") !== "ready") return;
    ready.disconnect();
    const start = () => {
      if (!compact.matches && !loaded && !motion.matches && !signal.aborted && visible) loadScene();
    };
    if (window.requestIdleCallback) idle = window.requestIdleCallback(start, { timeout: 600 });
    else idle = window.setTimeout(start, 80);
  }
  ready.observe(portrait, { attributes: true, attributeFilter: ["data-phase"] });
  warm();

  const sizing = new ResizeObserver(resize);
  sizing.observe(section);
  sizing.observe(atelier.intro);
  sizing.observe(stage);
  sizing.observe(transition.home);
  sizing.observe(transition.room);
  sizing.observe(buttons[0]);
  // Commit the current scroll offset before reload, including between anchor targets.
  window.addEventListener("pagehide", () => {
    if (window.scrollY > 0 && window.scrollY < transition.home.offsetHeight) history.replaceState(history.state, "");
  }, { signal });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      hover = -1;
      scene?.pause();
    } else interact();
  }, { signal });
  function onScroll() {
    if (!compact.matches && !atelier.finished()) wake();
  }
  window.addEventListener("scroll", onScroll, { signal, passive: true });
  document.fonts.addEventListener("loadingdone", resize, { signal });
  compact.addEventListener("change", () => {
    scene?.dispose();
    scene = undefined;
    loaded = false;
    buttons.forEach(button => button.style.removeProperty("opacity"));
    jump(chosen);
    resize();
  }, { signal });
  motion.addEventListener("change", resize, { signal });
  resize();

  section.querySelectorAll<HTMLButtonElement>(".gallery-controls button").forEach((button, index) => {
    button.addEventListener("pointermove", event => {
      if (compact.matches || motion.matches || event.pointerType !== "mouse") return;
      const sign = index ? 1 : -1;
      button.style.setProperty("--mx", sign * (event.offsetX / button.clientWidth - .5) * 7 + "px");
      button.style.setProperty("--my", sign * (event.offsetY / button.clientHeight - .5) * 7 + "px");
    }, { signal });
  });

  stage.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button || pointer >= 0) return;
    pointer = event.pointerId;
    origin = position;
    start = event.clientX;
    startY = event.clientY;
    sample = event.timeStamp;
    moved = false;
    speed = 0;
  }, { signal });

  stage.addEventListener("pointermove", event => {
    if (pointer === event.pointerId) {
      const dx = start - event.clientX;
      if (!moved && Math.abs(dx) < Math.max(6, Math.abs(event.clientY-startY))) return;
      stage.setPointerCapture(pointer);
      moved = true;
      const next = origin + Math.max(-1, Math.min(1, dx / width));
      const elapsed = event.timeStamp - sample;
      if (elapsed > 0) speed = damp(speed, (next - target) / elapsed, 30, elapsed / 1000);
      sample = event.timeStamp;
      target = next;
    } else if (!compact.matches && event.pointerType === "mouse") {
      hover = buttons.indexOf((event.target as Element).closest("button")!);
      const rect = stage.getBoundingClientRect();
      cursorX = (event.clientX - rect.left - rect.width / 2) / width;
      cursorY = (event.clientY - rect.top - rect.height / 2) / height;
    } else return;
    interact();
  }, { signal });
  stage.addEventListener("pointerleave", () => {
    if (hover < 0) return;
    hover = -1;
    interact();
  }, { signal });

  function release(event: PointerEvent) {
    if (pointer !== event.pointerId) return;
    pointer = -1;
    if (!moved) return;
    target = event.type === "pointercancel" ? Math.round(origin) : settle(origin, target, event.timeStamp - sample < 95 ? speed : 0);
    velocity = Math.max(-5, Math.min(5, velocity));
    interact();
  }
  window.addEventListener("pointerup", release, { signal });
  window.addEventListener("pointercancel", release, { signal });
  stage.addEventListener("wheel", event => {
    if (event.ctrlKey || !progress || Math.abs(event.deltaX) <= 2 * Math.abs(event.deltaY)) return;
    if (!wheelEnd || event.timeStamp - wheelTime > 140) origin = Math.round(target);
    wheelTime = event.timeStamp;
    target += event.deltaX * (event.deltaMode ? 16 : 1) / width;
    clearTimeout(wheelEnd);
    wheelEnd = window.setTimeout(() => {
      wheelEnd = 0;
      const shift = target - origin;
      target = Math.abs(shift) > .12 && Math.abs(shift) < .5 ? origin + Math.sign(shift) : Math.round(target);
      interact();
    }, 100);
    interact();
  }, { signal, passive: true });
  window.addEventListener("keydown", event => {
    if (progress < .95 || !visible || event.altKey || event.ctrlKey || event.metaKey || document.querySelector(":modal, :popover-open")) return;
    const rect = stage.getBoundingClientRect();
    if (rect.top > innerHeight * .75 || rect.bottom < innerHeight * .25) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  }, { signal });

  return { step, jump, dispose() {
    events.abort();
    ready.disconnect();
    if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
    else clearTimeout(idle);
    observer.disconnect();
    sizing.disconnect();
    clearTimeout(wheelEnd);
    cancelAnimationFrame(frame);
    scene?.dispose();
  } };
}
