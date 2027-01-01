"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo, Project } from "@/lib/exhibits";

function Thumbnail({ item, fr }: { item: Project; fr: boolean }) {
  const { title, slug, featured, video, studies, screens = [] } = item;
  const frames: Photo[] = [[item.cover, item.alt, item.focalPoint], ...studies, ...screens];
  const cover = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const touch = useRef<React.Touch | null>(null);
  const [requested, request] = useState(0);
  const [shown, show] = useState(0);
  const [loaded, setLoaded] = useState([0]);
  const multiple = frames.length > 1;
  const sizes = slug === "varenne" ? "92vw" : "(max-width: 800px) 92vw, " + (featured ? "56vw" : "53vw");

  useEffect(() => {
    const box = cover.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) box.classList.add("in-view");
      else {
        request(0);
        show(0);
      }
    });
    observer.observe(box.closest("article")!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (loaded.includes(requested)) show(requested);
  }, [loaded, requested]);

  function playCover() {
    const clip = player.current;
    if (!clip || !video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll<HTMLVideoElement>(".work-cover video").forEach(other => {
      if (other !== clip) other.pause();
    });
    if (!clip.src) clip.src = video;
    clip.play().catch(() => { clip.hidden = true; });
  }

  useEffect(() => {
    const clip = player.current;
    if (!clip) return;
    const pause = () => clip.pause();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    observer.observe(cover.current!);
    reduced.addEventListener("change", pause);
    return () => {
      pause();
      observer.disconnect();
      reduced.removeEventListener("change", pause);
    };
  }, [video, requested, shown]);

  function move(step: number) {
    request(i => (i + step + frames.length) % frames.length);
  }

  return <div ref={cover} className="work-cover" role="group" aria-label={title}
    onPointerEnter={playCover} onPointerLeave={() => player.current?.pause()}
    onFocus={playCover} onBlur={() => player.current?.pause()}
    onKeyDown={event => {
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }}
    onTouchStart={event => {
      touch.current = event.touches.length === 1 && !(event.target as Element).closest("button")
        ? event.touches[0] : null;
    }}
    onTouchCancel={() => { touch.current = null; }}
    onTouchEnd={event => {
      if (!touch.current || !multiple) return;
      const dx = event.changedTouches[0].clientX - touch.current.clientX;
      const dy = event.changedTouches[0].clientY - touch.current.clientY;
      touch.current = null;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
    }}>
    {frames.map(([src, alt, focalPoint], index) => (index === requested || loaded.includes(index)) &&
      <Image key={src} src={src} alt={alt} fill sizes={sizes} draggable={false}
        data-temporary={src.startsWith("/editorial/") || undefined}
        style={{ objectPosition: focalPoint }} aria-hidden={shown !== index}
        onLoad={() => setLoaded(list => list.includes(index) ? list : [...list, index])}
        onError={() => request(i => i === index ? shown : i)} />)}
    {video && requested === 0 && shown === 0 && <video ref={player} hidden muted loop playsInline preload="none" aria-hidden="true"
      style={{ objectPosition: item.focalPoint }} onPlaying={event => { event.currentTarget.hidden = false; }}
      onPause={event => { event.currentTarget.hidden = true; }} />}
    {multiple && <div className="work-controls">
      {[-1, 1].map(step => <button key={step} type="button" onClick={() => move(step)}
        aria-label={(step < 0 ? (fr ? "Image précédente" : "Previous image") : (fr ? "Image suivante" : "Next image")) + " · " + title}>
        <svg aria-hidden="true" width="14" height="34" viewBox="0 0 14 34" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M13 1 1 17l12 16" />
        </svg>
      </button>)}
      <span aria-live="polite" aria-atomic="true">
        {String(shown + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
        <span className="sr-only"> {frames[shown][1]}</span>
      </span>
    </div>}
  </div>;
}

export function WorkPiece({ item, fr }: { item: Project; fr: boolean }) {
  const { title, slug, featured, website } = item;
  const status = item.status === "concept" ? (fr ? "Projet conceptuel" : "Concept project") : (fr ? "Projet client" : "Client project");
  return <article id={slug} tabIndex={-1}>
    <Thumbnail item={item} fr={fr} />
    <div className="work-info">
      <div>
        {featured && <p className="work-index">{String(item.order).padStart(2, "0")}　/　{status}</p>}
        <h3>{title}</h3>
        <p className="work-industry">{item.industry}</p>
      </div>
      <div>
        {featured && <p className="work-description">{item.description}</p>}
        <p className="work-fields">{!featured && status + " · "}{item.disciplines}</p>
      </div>
      {website && <a className="work-visit" href={website} target="_blank" rel="noopener noreferrer">
        {fr ? "Voir le site" : "Visit website"} <span aria-hidden="true">↗</span>
      </a>}
    </div>
  </article>;
}
