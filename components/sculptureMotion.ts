import { approachMotion } from "./approachMotion";
import { damp, motion, scrollMotion, sealMotion } from "./motion";
import { ease } from "./galleryMath";
import type { createSculpture } from "./sculptureScene";

export function mountSculpture(section: HTMLElement, select: (index: number) => void) {
  const stage = section.querySelector<HTMLElement>(".sculpture")!;
  const face = stage.querySelector<HTMLElement>(".sculpture-face")!;
  const nav = section.querySelector<HTMLElement>(".discipline-nav")!;
  const signature = document.querySelector<SVGSVGElement>("#studio .signature")!;
  const founder = document.querySelector<HTMLElement>(".studio-founder")!;
  const thread = section.querySelector<SVGSVGElement>(".signature-thread")!;
  const path = thread.querySelector("path")!;
  const axis = thread.querySelectorAll("path")[1];
  const heading = section.querySelector<HTMLElement>(".chapter-heading")!;
  const compact = matchMedia(motion.compact);
  const reduce = matchMedia(motion.skipTransitions);
  const approach = approachMotion(reduce);
  let reading = false, distance = 0, scale = 1, bottom = 0;
  const seal = sealMotion();
  let previousExit = -1;
  const events = new AbortController();
  const { signal } = events;
  const advance = scrollMotion();
  let scene: ReturnType<typeof createSculpture> | undefined;
  let frame = 0, last = 0, visible = false, top = 0, size = 1, travel = 1;
  let targetX = 0, targetY = 0, x = 0, y = 0, hover = 0, over = false;
  let active = 0, turn = 0, startTurn = 0, started = -Infinity;
  let drag: number | null = null, origin = 0, lastProgress = -1;
  let signed = false, ink = 0, dirty = true;
  // Keep both sides of the material sweep so an interruption starts at the displayed mix.
  const weights = [1,0,0,0, 1,0,0,0];
  const from = [...weights];

  function wake() {
    if ((visible || reading) && !frame && !document.hidden) frame = requestAnimationFrame(render);
  }

  function choose(index: number) {
    if (index === active) return;
    active = index;
    select(index);
    started = performance.now();
    startTurn = turn;
    for (let i=0;i<weights.length;i++) from[i] = weights[i];
    dirty = true;
    wake();
  }

  function measure() {
    const bounds = section.getBoundingClientRect();
    const box = stage.getBoundingClientRect();
    const mark = signature.getBoundingClientRect();
    top = scrollY + bounds.top;
    const destination = approach.measure();
    distance = destination.top + destination.width/2 - box.top - box.width/2;
    scale = destination.width * 1.31 / box.width;
    bottom = scrollY + bounds.bottom;
    previousExit = -1;
    size = box.width;
    travel = Math.min(innerHeight*.94,box.top-bounds.top + size*.85);
    const left = mark.left - bounds.left;
    const height = bounds.top - mark.bottom;
    const center = box.left + size/2 - bounds.left;
    const bend = Math.min(100,height*.7);
    const title = heading.getBoundingClientRect();
    axis.setAttribute("d",`M${center} ${height+title.bottom-bounds.top+4}V${height+box.top-bounds.top+size/2}`);
    // On phones the portrait follows the signature. Take the stroke through the margin.
    const route = height > 180
      ? `Q${left*.46} 0 ${left*.46} 24 V${height-20} Q${left*.46} ${height} ${left+4} ${height}`
      : "";
    const start = route ? left+mark.width*.63 : left;
    const end = route ? left : left+mark.width*.63;
    thread.style.top = -height+"px";
    thread.style.height = height+"px";
    const depth = route ? height+4 : height-bend;
    path.setAttribute("d",`M${start} 0H${end} ${route} C${center*.5} ${height} ${center} ${depth} ${center} ${height+title.top-bounds.top-4}`);
    scene?.resize(size);
    dirty = true;
    lastProgress = -1;
    wake();
  }

  function render(now: number) {
    frame = 0;
    if (document.hidden) return;
    const elapsed = (now-last)/1000;
    const dt = Math.min(.05,elapsed);
    last = now;
    const reduced = reduce.matches;
    if (!visible && !reading) return;

    const { progress: exit, moving: sealing } = seal((bottom-scrollY)/innerHeight,elapsed,reduced);
    if (sealing) wake();
    if (exit !== previousExit) {
      if (Math.min(previousExit,exit)<.55) dirty = true;
      previousExit = exit;
      const pull = ease(.36,.96,exit);
      const stay = 1-ease(.12,.57,exit);
      section.style.setProperty("--stay",String(stay));
      section.toggleAttribute("data-sealed",stay === 0);
      nav.inert = stay === 0;
      face.style.transform = exit ? `translateY(${distance*pull}px) scale(${1+(scale-1)*pull})` : "";
      face.style.filter = exit ? `drop-shadow(0 ${ease(.22,.52,exit)*4}px 4px #000c)` : "";
      approach.root.style.setProperty("--open",String(ease(.42,.87,exit)));
    }
    if (reading && !compact.matches && approach.update(dt,reduced,exit)) wake();
    if (!visible) return;
    const position = compact.matches ? 1 : (scrollY + innerHeight - top)/travel;
    const { rendered: p, moving } = advance(position,dt,reduced || position < -.05);
    const entry = reduced ? 1 : ease(.36,.83,p);
    if (p > .55 || reduced) signed = true;
    const drawing = signed && ink < 1;
    if (drawing) {
      ink = p > .55 || reduced ? 1 : damp(ink,1,9,dt);
      if (ink > .999) ink = 1;
      if (ink < 1) wake();
    }
    if (drawing || p !== lastProgress) path.style.strokeDashoffset = String(1-ink*ease(.02,.38,p));
    if (p !== lastProgress) {
      dirty = true;
      lastProgress = p;
      section.style.setProperty("--entry",String(entry));
      section.style.setProperty("--title-in",String(reduced ? 1 : ease(.19,.58,p)));
      founder.style.setProperty("--departure",String(reduced ? 1 : 1-.72*ease(.62,1,p)));
      axis.style.strokeDashoffset = String(1-ease(.34,.64,p));
      thread.style.opacity = String(1-ease(.53,.85,p));
    }

    if (moving) wake();
    if (!dirty) return;
    const t = reduced ? 1 : Math.min(1,Math.max(0,(now-started)/1040));
    const leading = ease(.1,.71,t), trailing = ease(.31,.92,t);
    for (let i=0;i<weights.length;i++) {
      const blend = i<4 ? leading : trailing;
      weights[i] = from[i]*(1-blend) + (active === i%4 ? blend : 0);
    }
    turn = startTurn*(1-ease(0,.65,t)) + (1-startTurn)*Math.sin(Math.PI*t)**2;
    const aim = over && !reduced ? 1 : 0;
    x = reduced ? 0 : damp(x,targetX, motion.damping,dt);
    y = reduced ? 0 : damp(y,targetY, motion.damping,dt);
    hover = reduced ? 0 : damp(hover,aim,8,dt);
    const arrival = reduced ? 1 : ease(.55,1,p);
    const construction = reduced ? 0 : ease(.29,.56,p)*(1-ease(.66,.99,p));
    scene?.draw(weights,x,y,hover,turn,arrival,construction,ease(0,.36,exit),ease(.24,.55,exit));
    dirty = t<1 || (!reduced && Math.abs(x-targetX)+Math.abs(y-targetY)+Math.abs(hover-aim)>.001);
    if (dirty) wake();
  }

  const preload = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    preload.disconnect();
    Promise.all([import("./sculptureScene"), fetch("/brand/honor-standard.svg",{ signal }).then(res=>res.text())])
      .then(([module,svg]) => {
        if (signal.aborted) return;
        scene = module.createSculpture(face,svg);
        scene.resize(size);
        dirty = true;
        wake();
      }).catch(() => { scene?.dispose(); scene = undefined; });
  }, { rootMargin: "90% 0px" });
  preload.observe(section);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      lastProgress = -1;
      thread.style.opacity = "0";
      founder.style.removeProperty("--departure");
      rest();
    }
    wake();
  },{rootMargin: compact.matches ? "0px" : "0px 0px 140px"});
  observer.observe(compact.matches ? stage : section);
  const reader = new IntersectionObserver(([entry]) => {
    reading = entry.isIntersecting;
    wake();
  });
  reader.observe(approach.root);
  const sizing = new ResizeObserver(measure);
  for (const el of [section,stage,founder,signature,approach.root]) sizing.observe(el);
  measure();
  window.addEventListener("resize",measure,{signal});
  function scroll() {
    if (!compact.matches) wake();
  }
  window.addEventListener("scroll",scroll,{signal,passive:true});
  compact.addEventListener("change", () => {
    observer.disconnect();
    observer.observe(compact.matches ? stage : section);
    measure();
  }, {signal});
  signature.addEventListener("animationend", () => { signed = true; wake(); },{signal});
  reduce.addEventListener("change",measure,{signal});
  document.addEventListener("visibilitychange",wake,{signal});
  document.fonts.addEventListener("loadingdone",measure,{signal});
  stage.addEventListener("pointerdown",event=>{
    if (!event.isPrimary || event.button) return;
    origin = event.clientX;
    drag = event.pointerId;
    stage.setPointerCapture(drag);
  },{signal});
  stage.addEventListener("pointermove",event=>{
    if (!event.isPrimary || reduce.matches) return;
    over = true;
    dirty = true;
    targetX = Math.min(1,Math.max(-1,event.offsetX*2/size-1));
    targetY = Math.min(1,Math.max(-1,1-event.offsetY*2/size));
    wake();
  },{signal});
  function rest() {
    over = false;
    dirty = true;
    targetX = targetY = 0;
    wake();
  }
  stage.addEventListener("pointerleave",rest,{signal});
  stage.addEventListener("pointercancel",()=>{ drag=null; rest(); },{signal});
  stage.addEventListener("pointerup",event=>{
    if (event.pointerId !== drag) return;
    drag = null;
    const distance = origin-event.clientX;
    if (Math.abs(distance)>Math.min(48,size*.12)) choose((active+Math.sign(distance)+4)%4);
    if (event.pointerType !== "mouse") rest();
  },{signal});

  return { choose, dispose(){
    events.abort();
    cancelAnimationFrame(frame);
    observer.disconnect();
    preload.disconnect();
    reader.disconnect();
    approach.dispose();
    sizing.disconnect();
    founder.style.removeProperty("--departure");
    scene?.dispose();
  }};
}
