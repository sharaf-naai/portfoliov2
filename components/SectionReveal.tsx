"use client";

import { useEffect } from "react";
import { motion } from "./motion";

export default function SectionReveal() {
  useEffect(() => {
    // Let the browser restore a reload instantly before enabling smooth anchor navigation.
    document.documentElement.dataset.motion = "";
    const mobile = matchMedia(motion.mobile);
    const compact = matchMedia(motion.compact);
    const reduced = matchMedia(motion.reduced);
    const running = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) {
          running.get(target)?.finish();
          continue;
        }
        if (running.has(target)) continue;
        if (reduced.matches || (mobile.matches && !compact.matches)) {
          observer.unobserve(target);
          continue;
        }
        const animation = target.animate(
          compact.matches
            ? [{ opacity: 0, translate: "0 10px" }, { opacity: 1, translate: "0 0" }]
            : target.matches(".closing-mark")
            ? [{ clipPath: "inset(100% 0 0)", transform: "translateY(12px)" }, { clipPath: "inset(0)", transform: "none" }]
            : target.matches(".reveal")
            ? [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }]
            : [{ opacity: 0, translate: "0 " + motion.parallax + "px" }, { opacity: 1, translate: "0 0" }],
          { duration: motion.entrance, easing: motion.easing, fill: "backwards" }
        );
        running.set(target, animation);
        animation.onfinish = () => {
          running.delete(target);
          observer.unobserve(target);
        };
      }
    });
    document.querySelectorAll(".reveal, .spread h1, #studio .founder-copy")
      .forEach(el => observer.observe(el));
    if (compact.matches) {
      document.querySelectorAll(".workspace,.chapter-heading,.chapters li,.hero-center")
        .forEach(el => observer.observe(el));
    }
    function finish() {
      running.forEach(animation => animation.finish());
    }
    reduced.addEventListener("change", finish);
    mobile.addEventListener("change", finish);
    return () => {
      delete document.documentElement.dataset.motion;
      reduced.removeEventListener("change", finish);
      mobile.removeEventListener("change", finish);
      observer.disconnect();
      running.forEach(animation => animation.cancel());
    };
  }, []);
  return null;
}
