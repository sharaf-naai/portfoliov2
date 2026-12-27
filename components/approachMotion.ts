import { damp, motion } from "./motion";
import { ease } from "./galleryMath";

export function approachMotion(reduce: MediaQueryList) {
  const root = document.getElementById("process")!;
  const seal = root.querySelector<HTMLElement>(".seal")!;
  const intro = root.querySelector<HTMLElement>(".approach-intro")!;
  const thread = root.querySelector<SVGSVGElement>(".gold-thread")!;
  const path = thread.querySelector("path")!;
  const signature = root.querySelector<SVGSVGElement>(".endorsement svg")!;
  const chapters = [...root.querySelectorAll("li")];
  const compact = matchMedia(motion.compact);
  const desktop = matchMedia("(min-width: 801px) and (pointer: fine)");
  const plates = chapters.map(row => ({ image: row.querySelector("img")!, mid: 0, height: 0 }));
  const running = new Map<Element, Animation[]>();
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) {
        running.get(target)?.forEach(a => a.finish());
        continue;
      }
      if (running.has(target)) continue;
      if (reduce.matches || boundingClientRect.top < innerHeight * .18) {
        observer.unobserve(target);
        continue;
      }
      const animations: Animation[] = [];
      function play(el: Element, from: Keyframe, to: Keyframe, duration: number, delay = 0, easing = motion.easing) {
        animations.push(el.animate([from,to], { duration, delay, easing, fill: "backwards" }));
      }
      if (target === signature) {
        play(signature.querySelector("path")!, { strokeDashoffset: 1 }, { strokeDashoffset: 0 }, 1400, 180, "ease-in-out");
      } else {
        const clipPath = target.matches(":nth-child(even)") ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";
        play(target.querySelector(".plate")!, { clipPath }, { clipPath: "inset(0)" }, 990);
        play(target.querySelector("img")!, { scale: 1.045 }, { scale: 1 }, 1400);
        target.querySelectorAll(".chapter-copy > *").forEach((el,i) => {
          play(el, { opacity: 0, translate: desktop.matches ? "0 17px" : "0 10px" },
            { opacity: 1, translate: "0 0" }, [600,700,650,550,550][i], 140+i*85);
        });
      }
      running.set(target,animations);
      Promise.all(animations.map(a => a.finished)).then(() => {
        running.delete(target);
        observer.unobserve(target);
      }).catch(() => {});
    }
  });
  [...chapters,signature].forEach(el => observer.observe(el));

  let top = 0, height = 0, current = NaN;
  function measure() {
    if (reduce.matches) running.forEach(list => list.forEach(a => a.finish()));
    const bounds = root.getBoundingClientRect();
    top = bounds.top + scrollY;
    height = bounds.height;
    current = NaN;
    const center = bounds.width/2;
    const mark = seal.getBoundingClientRect();
    if (compact.matches) {
      thread.style.visibility = "";
      thread.style.clipPath = "";
      path.style.strokeDasharray = "";
      for (const { image } of plates) image.style.translate = "";
      const sign = signature.getBoundingClientRect();
      const end = sign.top - bounds.top + sign.height * 58/90;
      const side = 12;
      const start = mark.bottom - bounds.top;
      path.setAttribute("d",`M${center} ${start} C${center} ${start+12} ${side} ${start-10} ${side} ${start+26} V${end-40} Q${side} ${end} ${sign.left} ${end}`);
      return mark;
    }
    const start = mark.top-bounds.top + mark.width * .767;
    const title = intro.getBoundingClientRect();
    const side = title.left-36;
    const bend = start+22;
    let d = `M${center} ${start} V${bend-10} q0 10 -10 10 H${side+10} q-10 0 -10 10`;
    let x = side, bottom = title.bottom-bounds.top;
    for (const [i,row] of chapters.entries()) {
      const frame = row.querySelector(".plate")!.getBoundingClientRect();
      const copy = row.querySelector(".chapter-copy")!.getBoundingClientRect();
      const box = row.getBoundingClientRect();
      plates[i].mid = frame.top-bounds.top+frame.height/2;
      plates[i].height = frame.height;
      const next = i%2 ? (copy.right+frame.left)/2 : (frame.right+copy.left)/2;
      const y = (bottom+box.top-bounds.top)/2;
      d += ` V${y-26} C${x} ${y+18} ${next} ${y-18} ${next} ${y+26}`;
      x = next;
      bottom = box.bottom-bounds.top;
    }
    const quote = root.querySelector(".endorsement p")!.getBoundingClientRect();
    const sign = signature.getBoundingClientRect();
    const end = sign.top-bounds.top+sign.height*58/90;
    const left = Math.min(quote.left-32,sign.left-40);
    const y = (bottom+quote.top-bounds.top)/2;
    d += ` V${y-22} C${x} ${y+15} ${left} ${y-15} ${left} ${y+22}`;
    d += ` V${end-22} Q${left} ${end} ${left+22} ${end} H${sign.left}`;
    path.setAttribute("d",d);
    return mark;
  }

  function update(dt: number, reduced: boolean, exit: number) {
    const target = scrollY-top;
    const delta = target-current;
    current = reduced || !Number.isFinite(current) || Math.abs(delta)>innerHeight*.48 || Math.abs(delta)<.05
      ? target : damp(current,target,motion.damping,dt);
    const line = current+innerHeight-Math.min(60,innerHeight*.1);
    thread.style.visibility = reduced || exit > .86 ? "visible" : "hidden";
    path.style.strokeDasharray = reduced || exit === 1 ? "" : `${ease(.86,1,exit)*innerHeight} ${height*3}`;
    thread.style.clipPath = reduced ? "none" : `inset(0 0 ${Math.max(0,height-line)}px)`;
    for (const { image,mid,height:h } of plates) {
      const travel = ease(-h/2,innerHeight+h/2,mid-current);
      image.style.translate = desktop.matches && !reduced ? `0 ${(0.5-travel)*28}px` : "";
    }
    return target !== current;
  }

  return { root, measure, update, dispose() {
    observer.disconnect();
    running.forEach(list => list.forEach(a => a.cancel()));
  }};
}
