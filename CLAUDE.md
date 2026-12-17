# CLAUDE.md

## Project
Personal portfolio of **Sharaf Naai** (web developer, Morocco). A bold, Awwwards-style one-page site,
originally based on a studio landing page reference, now rewritten in the first person ("I", not "we").
Repo: https://github.com/sharaf-naai/portfoliov2 (private).
Live: https://portfoliov2-silk-pi.vercel.app (Vercel project `portfoliov2`; every push to `main` deploys).

Signature idea: **the visitor paints on the page with their cursor** (a thick brush trail that sits behind
the content and fades away). The normal system cursor is kept: no custom cursor, no 3D objects.

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger (+ `@gsap/react` for `useGSAP`)
- Lenis (smooth scroll, synced with ScrollTrigger)
- Fonts via `next/font/google`

Use only these dependencies. Ask before adding anything else. Don't use paid GSAP plugins.
(Three.js / React Three Fiber / drei were removed along with the 3D cubes.)

## Design system
### Colors (only these three plus opacity variants)
- `--accent: #3B5BDB` (cobalt, Tailwind `accent`): accent, paint trail, giant numbers, accent sections.
  Accent sections use **cream text** with ink as their highlight color (ink text on cobalt is too low-contrast)
- `--ink: #0B0B0F`: text, dark sections
- `--cream: #EFEBE3`: light sections. This is the site's "white": use it wherever white is asked for
- Scrollbar: accent thumb on an ink track (`app/globals.css`)

### Type
- **Display:** Archivo Black. Huge, `leading-[0.85]`, tracking around `-0.04em`
- **Signature (hero name only):** Mrs Saint Delafield (`font-name`)
- **Accent:** Instrument Serif *italic*, used for one phrase per heading (e.g. "*Built to feel different.*",
  "*played with.*", "How I *work*")
- **Body:** Inter, 14–16px
- **Labels:** JetBrains Mono, uppercase, 10–11px, `tracking-[0.2em]`, low opacity

### Recurring details
- Every section has tiny mono labels in its corners: top-left `01 / ABOUT`, top-right a meta label,
  and sometimes a page counter like `02 / 04`
- Pill buttons: cream background, ink text, and a small round ink circle holding an ↗ arrow
- Link hover = the brand color that is neither the section's background nor its text: ink on accent sections,
  accent on cream and ink sections (one base-layer rule in `globals.css`; links with their own hover utilities keep them)
- Thin 1px hairline dividers at 10–15% opacity
- Lots of empty space. Type does the work, not decoration

## Page structure (top to bottom)

### 0. Nav (fixed, transparent)
- Left: `SHARAF N.` logo in Orbitron Black (`font-logo`), uppercase, small, slightly wide tracking
- Center: Work · Services · Process · Contact. The active link has a small dot before it.
  Links turn accent on hover/focus, or ink when the nav is over an accent section (where accent would vanish)
- Right: "Let's talk" pill with the ↗ circle
- Color follows the section underneath (`data-nav`: ink on cream, cream on accent/ink)
- Below md: links and pill are replaced by a "Menu" button that opens a full-screen ink menu (big display links,
  the pill at the bottom). Closes on link tap, Escape, or resizing to md+; page scroll is locked while open

### 1. Hero (accent background, cream text, 100svh)
- Top-left mono label: `WEB DEVELOPER · BASED IN MOROCCO`. Top-right hint: "Move your cursor. Make your mark."
- A big hand-signed **"Sharaf Naai"** in the signature font, cream. It is sized and centered by its real ink
  bounds (canvas `measureText`), as wide as the hero and at most ~68% of the viewport tall, and floats over the
  middle of the hero without pushing the layout. It refits on resize and when fonts load
- Intro: the signature is wiped in left to right like it is being signed (clip-path), then the rest fades up
- Bottom-left: "Made to look good." / "*Built to feel different.*" + mono `DESIGN / DEVELOPMENT / INTERACTION`
- Bottom-right: first-person intro + "Get in touch" pill + "View my work ↗". Far bottom-right: "Scroll to discover ↓"

### 2. Marquee band (ink background)
- Infinite marquee of huge words, alternating solid cream and outlined, accent dot separators
- Scroll velocity speeds it up and skews it slightly

### 3. About: "live design" scroll scene (cream, pinned)
- Scroll-scrubbed: "Most sites get looked at." grows into "Mine get *played with.*" while a fake design-tool
  inspector panel animates its values. Floating "Design" / "Build" cursor tags drift around

### 4. What I do (ink background)
- Corner label `02 / SERVICES`. Giant cream heading "What I do" + an index list that scrolls to each panel

### 5. Service panels (stacked cards, pinned)
Four full-screen panels; each new one slides up over the previous one.

| # | Title | Background | Number color |
|---|-------|-----------|--------------|
| 01 | Design | cream | accent |
| 02 | Development | accent | ink |
| 03 | Mobile | ink | accent |
| 04 | Launch | cream | accent |

Each panel: page counter + meta label, giant title, 2-line description, mono tags, and a giant number on the
right. On enter: the title slides up, the number scales in, the text fades up. No 3D objects.

### 6. Process strip
- A cream row of 4 service tabs with "View process ↗" (goes to `#process`)
- An ink band: "ONE PERSON FROM THE FIRST CALL TO LAUNCH DAY" and a "Book a call" pill

### 7. Process (accent, cream text, `#process`)
- Corner labels `03 / PROCESS` and "4 steps · first call to launch"
- Giant "How I *work*" (accent in cream) + a short intro
- Four steps in columns (Discover, Design, Build, Launch): big cream number, title, description, mono duration
- A cream line along the top fills as you scroll (scrubbed); the steps rise in with a stagger

### 8. Selected work (cream, `#work`)
- Corner labels `04 / PROJECTS` and "Recent projects"
- Giant "Selected *work*" + intro, a numbered project list, and an accent preview card that swaps on hover
- The projects are still placeholders: replace them with real ones

### 9. Footer / CTA (ink, `#contact`)
- Huge "Let's *talk.*", email link, GitHub / LinkedIn / WhatsApp links (open in a new tab), mono copyright line
- A small "Clear canvas" button that wipes the paint trail

## Key interactions

### Paint trail (the most important feature)
- One `<PaintSurface />` canvas per `data-trail` section, behind that section's content (paint sits on the
  background, text stays on top). `PaintTrail` drives them
- Points are stored in section-local coordinates, so strokes scroll (and stick) with their section
- The brush tip sits exactly on the pointer (no easing lag). Points are laid every `MIN_STEP` (4px) and smoothed
  with quadratic curves through their midpoints, with round caps
- **Speed gate:** paint only while the pointer moves fast. Smoothed speed above `START_SPEED` (0.45 px/ms) starts a
  stroke, below `STOP_SPEED` (0.2 px/ms) ends it. Slow drifting never paints, which removes the trembling brush tip
- **Color depends on the section under each point:** ink on accent sections, accent on cream and ink sections
  (`data-trail="ink" | "accent"`)
- Width scales with the viewport (36–110px). Paint tapers from the tail and is gone after `LIFE_MS` (1s).
  The head tapers too: thin at the newest point, full width `HEAD_MS` (90ms) of paint behind it, so no full-width
  round blob trails the pointer. Width is blended along each curve (drawn in short pieces), so tapers don't bead
- **Only with a mouse on screens ≥768px** (`PAINT_QUERY` in PaintTrail.tsx = the `paint:` Tailwind variant in
  globals.css; keep them in sync). Phones, tablets and small windows get no trail, and the hero hint and the
  "Clear canvas" button are hidden there (`hidden paint:flex`)
- Handle `devicePixelRatio` and resize

### Scroll
- Lenis smooth scroll, driven by `gsap.ticker`, with `ScrollTrigger.update` on Lenis scroll. In-page anchors use Lenis
- Headlines reveal line by line (`SplitLines`: words split manually, no SplitText plugin)
- Pinned scenes: the About "live design" scene and the stacked service panels

## File structure
```
app/
  layout.tsx          fonts, metadata, Lenis, nav, paint trail
  page.tsx            assembles sections in order
  globals.css         theme tokens, paint layering, scrollbar
components/
  SmoothScroll.tsx  PaintTrail.tsx  Nav.tsx
  ui/Pill.tsx  ui/MonoLabel.tsx  ui/SplitLines.tsx
  sections/Hero.tsx  Marquee.tsx  Studio.tsx  WhatWeDo.tsx  ServicePanels.tsx
           ProcessStrip.tsx  Process.tsx  SelectedWork.tsx  Footer.tsx
lib/
  content.ts          all copy in one place; personal details live in the `me` object at the top
my-info.md            source of the personal details
```

## Rules
- Keep all copy in `lib/content.ts`. Personal info comes from `my-info.md` → the `me` object
- 60fps target: one `requestAnimationFrame` loop per canvas, refs instead of React state for per-frame values
- Clean up every GSAP context, listener and RAF loop on unmount (`useGSAP`)
- `prefers-reduced-motion`: no Lenis, no marquee motion, no intro/scroll animations, pinned scenes become static
- Responsive from 320px up: no horizontal overflow at any width. Corner label rows use `gap-6`, the left label
  `shrink-0`, the right one `text-right`. Long text (the footer email) scales with `clamp()` and may wrap anywhere
- Touch devices and small screens: no paint trail, pinning is simplified
- Semantic HTML and visible focus states. Decorative canvases are `aria-hidden`
