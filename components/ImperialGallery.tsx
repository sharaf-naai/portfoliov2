"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { exhibits } from "@/lib/exhibits";
import { motion } from "./motion";
import { mountGallery } from "./galleryMotion";
import MobileSource from "./MobileSource";
import ChapterHeading from "./ChapterHeading";
import "./gallery.css";

function Cover({ src, index, preview = false }: { src: string; index: number; preview?: boolean }) {
  return (
    <picture>
      <MobileSource src={src} sizes={index === 0 ? "88vw" : "145vw"} />
      <img loading={preview ? "eager" : "lazy"} draggable={false} src={src} alt="" />
    </picture>
  );
}

export default function ImperialGallery({ fr }: { fr: boolean }) {
  const works = useMemo(() => exhibits(fr), [fr]);
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const gallery = useRef<ReturnType<typeof mountGallery> | null>(null);
  const [index, select] = useState(0);
  const [detail, setDetail] = useState(false);
  const work = works[index];
  const concept = fr ? "Projet conceptuel" : "Concept project";
  const view = fr ? "Explorer le projet" : "Explore project";
  const back = fr ? "Retour à la galerie" : "Back to gallery";

  useEffect(() => {
    const controller = mountGallery(section.current!, works, select);
    gallery.current = controller;
    function sync() {
      const selected = works.findIndex(item => item.href === location.hash);
      if (selected >= 0) {
        controller.jump(selected);
        section.current!.scrollIntoView({ behavior: "instant", block: matchMedia(motion.compact).matches ? "start" : "center" });
      }
      setDetail(selected >= 0);
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      controller.dispose();
    };
  }, [works]);

  useEffect(() => {
    const panel = dialog.current!;
    if (!detail) return;
    const bounds = section.current!.querySelector(".exhibit[data-slot='0']")!.getBoundingClientRect();
    panel.style.setProperty("--from", `${bounds.left}px ${bounds.top}px`);
    panel.style.setProperty("--width", bounds.width + "px");
    panel.style.setProperty("--height", bounds.height + "px");
    panel.showModal();
    panel.scrollTop = 0;
    return () => panel.close();
  }, [detail]);

  function enter() {
    if (!work.href.startsWith("#")) {
      window.location.assign(work.href);
      return;
    }
    gallery.current?.jump(index);
    history.pushState({ exhibition: true }, "", work.href);
    setDetail(true);
  }

  function leave() {
    if (history.state?.exhibition) history.back();
    else {
      history.replaceState(null, "", "#work");
      setDetail(false);
    }
  }

  return (
    <section id="work" ref={section} aria-labelledby="work-title"
      style={{ "--shadow": work.palette[0], "--tint": work.palette[1], "--metal": work.palette[2], "--ivory": work.palette[3] } as CSSProperties}>
      <div className="gallery-track">
        <div className="gallery-room">
          <ChapterHeading index={0} fr={fr} />
          <canvas className="halo-frame" aria-hidden="true" />
          <div className="gallery-stage">
            {works.map((item, i) => {
              const slot = (i - index + 4) % 3 - 1;
              return (
                <button className="exhibit" key={item.href} data-slot={slot}
                  aria-label={`${slot ? (fr ? "Sélectionner" : "Select") : view} — ${item.title}, ${concept}`}
                  onClick={() => slot ? gallery.current?.step(slot) : enter()}>
                  <Cover src={item.cover} index={i} />
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
          <div className="gallery-plaque">
            <span className="gallery-count">0{index + 1} <b>/</b> 03</span>
            <div aria-live="polite" aria-atomic="true" className="gallery-copy">
              {works.map((item, i) => (
                <div key={item.href} aria-hidden={index !== i}>
                  <p>{item.numeral} — {item.theme}</p>
                  <h3>{item.title}</h3>
                  <i>{item.industry}</i>
                  <small>{item.disciplines}</small>
                  <small className="mobile-discipline">{item.disciplines.split(" / ")[0]}</small>
                </div>
              ))}
            </div>
            <div className="gallery-controls">
              {[-1, 1].map(dir => (
                <button key={dir} onClick={() => gallery.current?.step(dir)}
                  aria-label={dir < 0 ? (fr ? "Projet précédent" : "Previous project") : (fr ? "Projet suivant" : "Next project")}>
                  <svg width="32" height="16" viewBox="0 0 32 16" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M1 8h29m-7-7 7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
            <button className="gallery-view" onClick={enter}>{view} <span aria-hidden="true">↗︎</span></button>
            <small>{concept}</small>
          </div>
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="preview-title" onCancel={event => { event.preventDefault(); leave(); }}>
        {detail && <>
          <button className="gallery-return" onClick={leave}>← &nbsp; {back}</button>
          <div className="preview-cover">
            <Cover src={work.cover} index={index} preview />
            <div>
              <p>{concept} &nbsp; / &nbsp; {work.theme}</p>
              <h2 id="preview-title">{work.title}</h2>
              <i>{work.industry}</i>
            </div>
          </div>
          <div className="preview-summary">
            <p>{work.description}</p>
            <small>{work.disciplines}</small>
          </div>
          <div className="preview-studies">
            {work.studies.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" />)}
          </div>
          <button className="gallery-view" onClick={leave}>← &nbsp; {back}</button>
        </>}
      </dialog>
    </section>
  );
}
