"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function SectionReveal() {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = document.querySelector<HTMLElement>("header#home");
    if (hero) {
      gsap.timeline({ delay: 0.15, defaults: { ease: "power3.out" } })
        .from(hero.querySelectorAll(".portrait, .brand, .wordmark"), {
          y: (index) => index === 2 ? 0 : 28,
          scale: (index) => index === 0 ? 1.06 : 1,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.16,
        })
        .from(hero.querySelectorAll(".hero-role, .hero-link, .edition, .scroll"), {
          y: 20,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.08,
        }, "-=0.5");
    }
    gsap.utils.toArray<HTMLElement>("main > section, footer").forEach(section => {
      gsap.from(section, {
        y: 36,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 88%", once: true },
      });
    });
  });
  return null;
}
