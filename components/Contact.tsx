"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { nav, studio, whatsappLink } from "@/lib/content";
import { invalidField, limits } from "@/lib/inquiry";
import { motion } from "./motion";

function traceInvitation(section: HTMLElement) {
  const signature = document.querySelector<SVGSVGElement>(".endorsement svg")!;
  const line = section.querySelector<SVGPathElement>(".continuation")!;
  const halo = section.querySelector<SVGPathElement>(".invitation-halo")!;
  const invitation = section.querySelector<HTMLElement>(".invitation")!;
  const photo = section.querySelector<HTMLElement>(".meeting")!;
  function measure() {
    const box = invitation.getBoundingClientRect();
    const pen = signature.getBoundingClientRect();
    const frame = photo.getBoundingClientRect();
    const x = pen.right-box.left, y = pen.top-box.top+pen.height*35/90;
    const cx = box.width/2, cy = frame.top-box.top+frame.height/2;
    const r = Math.min(frame.height*.53,cx*.76);
    const side = matchMedia(motion.compact).matches ? box.width - 12 : cx + Math.min(cx*.92, Math.max(410,cx*.78));
    const top = cy-r;
    line.setAttribute("d",`M${x} ${y} C${side} ${y-(side-x)*.2} ${side} ${y/2} ${side} 0 V${top*.66} Q${side} ${top} ${cx} ${top}`);
    line.style.strokeWidth = String(1.75*pen.width/260);
    halo.setAttribute("d",`M${cx} ${top} a${r} ${r} 0 1 0 0 ${2*r} a${r} ${r} 0 1 0 0 ${-2*r}`);
  }
  const size = new ResizeObserver(measure);
  for (const el of [invitation,signature,photo]) size.observe(el);
  measure();
  const reduced = matchMedia(motion.skipTransitions);
  let waiting = true;
  function reveal(animate: boolean) {
    if (!waiting) return;
    waiting = false;
    section.classList.remove("awaiting");
    if (animate && !reduced.matches) section.classList.add("inviting");
  }
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    if (reduced.matches || entry.boundingClientRect.top < innerHeight*.32) {
      reveal(false);
      section.classList.remove("inviting");
      observer.disconnect();
    } else {
      reveal(true);
    }
  }, { threshold: [0,.7] });
  if (!reduced.matches) section.classList.add("awaiting");
  observer.observe(invitation);
  return () => {
    waiting = false;
    section.classList.remove("awaiting","inviting");
    size.disconnect();
    observer.disconnect();
  };
}

type Props = { fr: boolean; arrow: ReactNode; mark: ReactNode };

export default function Contact({ fr, arrow, mark }: Props) {
  const root = useRef<HTMLElement>(null);
  const dismissedReceipt = useRef(false);
  const [writing, setWriting] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "limited" | "sent">("idle");
  const [error, setError] = useState<ReturnType<typeof invalidField>>();
  const sending = status === "sending";
  const sent = status === "sent";
  const errors = fr ? {
    name: "Indiquez votre nom.", email: "Indiquez une adresse e-mail valide.", project: "Décrivez votre idée en quelques mots.",
  } : {
    name: "Please enter your name.", email: "Please enter a valid email address.", project: "Please tell us a little about your idea.",
  };

  useEffect(() => traceInvitation(root.current!), []);
  useEffect(() => {
    if (!writing) return;
    const viewport = window.visualViewport;
    const short = matchMedia(motion.compact).matches && innerHeight < 680;
    const last = root.current?.querySelector<HTMLElement>(short ? "#letter label:nth-of-type(2), .receipt" : "#letter label:last-of-type, .receipt");
    if (last?.offsetParent) {
      // Offset coordinates exclude the field's 12px entrance motion.
      const top = last.offsetParent.getBoundingClientRect().top;
      const bottom = Math.min(top + last.offsetTop + last.offsetHeight + 16, top + (viewport?.height ?? innerHeight));
      const overflow = bottom - (viewport ? viewport.offsetTop + viewport.height : innerHeight);
      if (overflow > 0) window.scrollBy({ top: overflow, behavior: matchMedia(motion.reduced).matches ? "instant" : "smooth" });
    }
    if (!viewport) return;
    let frame = 0;
    function keepFieldVisible() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const field = root.current?.querySelector("input:focus,textarea:focus");
        if (!field || !viewport) return;
        const { top, bottom } = field.getBoundingClientRect();
        const above = top-viewport.offsetTop-32;
        const below = bottom-viewport.offsetTop-viewport.height+16;
        if (above < 0 || below > 0) window.scrollBy({ top: above < 0 ? above : below, behavior: "instant" });
      });
    }
    const letter = root.current?.querySelector("#letter");
    if (matchMedia(motion.compact).matches) letter?.addEventListener("focusin", keepFieldVisible);
    viewport.addEventListener("resize", keepFieldVisible);
    return () => {
      letter?.removeEventListener("focusin", keepFieldVisible);
      viewport.removeEventListener("resize", keepFieldVisible);
      cancelAnimationFrame(frame);
    };
  }, [writing]);

  function toggleLetter() {
    root.current!.classList.remove("inviting");
    // A response arriving while collapsed still needs to be shown on reopen.
    if (writing) dismissedReceipt.current = sent;
    else if (dismissedReceipt.current) setStatus("idle");
    setWriting(!writing);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const field = invalidField(data);
    setError(field);
    if (field) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), signal: AbortSignal.timeout(16000),
      });
      if (!res.ok || (await res.json()).accepted !== true) {
        setStatus(res.status === 429 ? "limited" : "failed");
        return;
      }
      form.reset();
      setStatus("sent");
      requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(".receipt")?.focus());
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section id="contact" ref={root} aria-label={nav.links[4].label} data-writing={writing}>
      <div className="invitation">
        <svg className="invitation-line" aria-hidden="true">
          <path className="continuation" pathLength="1" />
          <path className="invitation-halo" pathLength="1" />
        </svg>
        <div className="chapter-heading">
          <span className="chapter-number">V</span>
          <h2>{fr ? <>Créons ensemble quelque chose<i>d’inoubliable.</i></> :
            <>Let’s create something<i>worth remembering.</i></>}</h2>
        </div>
        <div className="meeting" aria-hidden="true">
          <img className="offering" loading="lazy" src="/editorial/invitation.webp" alt="" width="2172" height="724" />
          <img className="handshake" loading="lazy" src="/editorial/partnership.webp" alt="" width="2172" height="724" />
        </div>
        <div className="invitation-copy">
          <p className="studio-body">{fr ? "Parlez-nous de votre projet. Même si ce n’est encore qu’une idée." :
            "Tell us what you have in mind. Even if it’s just an idea."}</p>
          <div className="contact-actions">
            <button type="button" className="conversation" aria-controls="letter" aria-expanded={writing} onClick={toggleLetter}>
              {fr ? "Engager la conversation" : "Start a conversation"} {arrow}
            </button>
            <a className="alternative" href={whatsappLink(fr)}>WhatsApp {arrow}</a>
          </div>
        </div>
      </div>
      <div id="letter" inert={!writing}>
        <div className="letter-content">
          {sent ? (
            <div className="receipt" role="status" tabIndex={-1}>
              {mark}
              <h2>{fr ? "Nous avons bien reçu votre message." : "Your message has been received."}</h2>
              <p>{fr ? "Merci de penser à HONOR. Nous vous répondrons très bientôt." :
                "Thank you for considering HONOR. We’ll be in touch soon."}</p>
            </div>
          ) : (
            <form method="post" action="/api/inquiry" noValidate onSubmit={submit} aria-label={fr ? "Votre idée" : "Your idea"} aria-busy={sending}>
              <input name="website" className="sr-only" aria-hidden="true" autoComplete="off" tabIndex={-1} />
              {(["name","email","project"] as const).map((field,i) => {
                const invalid = error === field;
                const props = {
                  name: field, required: true, maxLength: limits[field], readOnly: sending,
                  "aria-invalid": invalid, "aria-describedby": invalid ? "field-error" : undefined,
                  onChange: () => { if (invalid) setError(undefined); },
                };
                return (
                  <label key={field}>
                    <span>0{i+1}</span>
                    {(fr ? ["Votre nom","Votre adresse e-mail","Votre idée"] : ["Your name","Your email","Your idea"])[i]}
                    {field === "project" ? <textarea {...props} rows={3} placeholder={fr ? "Décrivez ce que vous imaginez…" : "Tell us what you’re imagining…"} /> :
                      <input {...props} type={field === "email" ? "email" : "text"} autoComplete={field}
                        placeholder={field === "email" ? "you@company.com" : fr ? "Comment vous appeler ?" : "How should we address you?"} />}
                    {invalid && <small id="field-error" role="alert">{errors[field]}</small>}
                  </label>
                );
              })}
              {(status === "failed" || status === "limited") && <p role="alert">
                {status === "limited" ? (fr ? "Réessayez dans une minute ou écrivez-nous à " : "Try again in a minute or email ") :
                  (fr ? "Envoi non confirmé. Réessayez ou écrivez-nous à " : "We couldn’t confirm delivery. Try again or email ")}
                <a href={`mailto:${studio.email}`}>{studio.email}</a>
              </p>}
              <button className="conversation" disabled={sending}>
                {sending ? (fr ? "Envoi en cours…" : "Sending…") : (fr ? "Envoyer ma demande" : "Send inquiry")} {arrow}
              </button>
              <p className="reassurance">{fr ? "Sans engagement. Sharaf vous répondra personnellement." :
                "No commitment required. You'll hear directly from Sharaf."}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function FooterEmail({ fr }: { fr: boolean }) {
  const link = useRef<HTMLAnchorElement>(null);
  const [name, domain] = studio.email.split("@");
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 3000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(studio.email);
      setFeedback(fr ? "Copié" : "Copied");
    } catch {
      window.getSelection()?.selectAllChildren(link.current!);
      setFeedback(fr ? "Copiez le texte sélectionné" : "Copy the selected text");
    }
  }

  return (
    <div className="footer-email">
      <a ref={link} href={`mailto:${studio.email}`}>{name}<wbr />@{domain}</a>
      <button type="button" onClick={copy} aria-label={fr ? "Copier l’adresse e-mail" : "Copy email address"}>
        <span role="status">{feedback || (fr ? "Copier" : "Copy")}</span>
      </button>
    </div>
  );
}
