# 🍫☠️ JOLO CHOCOLATE — HOW THIS SITE WAS BUILT
### A Complete Engineering Blueprint

> **For**: Anyone who wants to understand how this site went from idea → production.  
> **By**: JinWoo × Antigravity AI  
> **Stack**: Pure HTML · Vanilla CSS · Vanilla JS · GSAP · Lenis · Canvas API  
> **No frameworks. No React. No Tailwind. Just craft.**

---

## PART 0 — PHILOSOPHY BEFORE CODE

Before writing a single line, two things were locked in:

1. **The brand is dangerous.** 2.2 Million SHU. Carolina Reaper. The site must *feel* like a threat. Not a product page — an experience.
2. **Scroll = Story.** Every pixel of scroll moves the narrative forward. The user is not browsing. They are descending into something.

This philosophy shaped every tech decision that followed.

---

## PART 1 — PROJECT STRUCTURE

```
Jolo Chocolate/
├── index.html          ← Single page, all sections
├── css/
│   └── style.css       ← One file, ~2600 lines, full design system
├── js/
│   ├── app.js          ← All animation logic, GSAP setup
│   ├── testimonials.js ← Dome gallery component (standalone)
│   └── vendor/
│       ├── gsap.min.js
│       ├── ScrollTrigger.min.js
│       └── lenis.min.js
├── hero-frames/        ← 207 JPG frames for the scroll animation
│   ├── ezgif-frame-001.jpg
│   └── ... (207 files)
├── images/             ← Product shots, ingredient photos
├── product-rotation/   ← 8 product images for the rotating showcase
└── docs/
    └── CHANGELOG.md
```

**Why no framework?**  
GSAP's `ScrollTrigger` pin system works best with predictable DOM. React's virtual DOM reconciliation can fight with GSAP's direct DOM manipulation. Pure HTML = full control = zero surprises.

---

## PART 2 — CSS DESIGN SYSTEM

### Color System (in `:root`)

```css
--jolo-black:   #0A0A0A   /* Pure background */
--jolo-crimson: #B00000   /* Danger accent */
--jolo-fire:    #FF1A1A   /* Primary UI red */
--jolo-ember:   #FF4500   /* Warm glow */
--jolo-charcoal:#1A1A1A   /* Card backgrounds */
--jolo-bone:    #F5F0E8   /* Off-white text */
```

### Typography

```css
--font-headline: 'Bebas Neue'    /* Impact display */
--font-body:     'Inter'         /* Clean readable */
--font-horror:   'Creepster'     /* Accent horror */
```

All loaded from Google Fonts with `preconnect` for speed.

### Spacing Grid

8px base unit system:
```css
--space-1: 8px   --space-2: 16px  --space-3: 24px
--space-4: 32px  --space-6: 48px  --space-8: 64px
```

### Breakpoints

```
Desktop     : default (no query)
Tablet      : @media (max-width: 1024px)
Mobile      : @media (max-width: 768px)
Small Mobile: @media (max-width: 480px)
Tiny        : @media (max-width: 360px)
```

---

## PART 3 — SECTION BY SECTION ENGINEERING

### 3.1 — NAVBAR

**Design**: Starts invisible (`opacity: 0, y: -20`). Fades in after 1.5s so the hero makes its first impression undisturbed. Adds `scrolled` class at 80px scroll for background fill.

```js
gsap.to("#navbar", {
    opacity: 1, y: 0,
    duration: 1.2, ease: "power2.out",
    delay: 1.5
});
```

**Mobile**: Full-screen overlay with `hamburger` button. Body scroll locked when open (`document.body.style.overflow = 'hidden'`).

---

### 3.2 — HERO SECTION: Frame Sequence Animation

**The concept**: 207 JPG frames extracted from a video using ezgif.com. As user scrolls, GSAP changes which frame is drawn on a `<canvas>` element. This creates the illusion of a video playing.

**The Canvas Setup**:
```js
const ctx = canvas.getContext("2d", {
    alpha: false,          // Black bg baked in, no alpha calc
    desynchronized: true   // GPU composited separately from main thread
});
```

**The Render Function**:
```js
const renderIndex = (idx) => {
    if (idx === currentRenderIndex) return; // No overdraw
    const img = imageCache[idx];
    if (!img || !img.complete) return;     // Wait for load

    const scale = Math.max(
        canvas.width / img.naturalWidth,
        canvas.height / img.naturalHeight
    );
    // Cover-fill: always fills the canvas, no letterboxing
    ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
};
```

**The Loading Strategy** (final, after many iterations):
```js
// Fire ALL image requests immediately — browser handles concurrency (6 per origin)
const preloadAllFrames = () => {
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        imageCache[i] = img;
        img.onload = () => {
            if (Math.round(seq.frame) === i) renderIndex(i);
        };
        img.src = currentFrameURL(i);
    }
};
```

**The RAF Catch-Up Loop** — the key fix for stuck frames:
```js
const catchUpLoop = () => {
    render();
    requestAnimationFrame(catchUpLoop);
};
```
When user scrolls faster than images load, `onUpdate` fires but `renderIndex` returns early. This loop polls every RAF frame and retries until the image is ready.

**The GSAP Scroll Scrub**:
```js
gsap.to(seq, {
    frame: frameCount,
    ease: "none",
    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "+=250%",    // Hero occupies 350vh of scroll distance
        scrub: 1,         // CRITICAL: matches Lenis lerp. scrub:0 fights it.
        pin: true,
        pinSpacing: true,
    }
});
```

**Key Learnings**:
- `scrub: 0` = instant sync = fights Lenis inertia = frames freeze
- `scrub: 1` = 1s lag = works WITH Lenis lerp = buttery smooth
- `snap: "frame"` was removed — it caused jumpy scroll feel
- Boot on `window.load` not `DOMContentLoaded` — GSAP needs accurate layout dimensions

**Frame Extraction**:
1. Record or find the product video
2. Upload to [ezgif.com/video-to-gif](https://ezgif.com/video-to-gif)
3. Extract frames as JPG (not PNG — smaller files)
4. Name sequentially: `frame-001.jpg`, `frame-002.jpg`...
5. Put in `hero-frames/` folder

---

### 3.3 — PRODUCT FOCUS: Scroll-Synced Rotation

8 product images crossfade as user scrolls. Warning labels slide in from left. Ingredient cards slide in from right. All synced to a single GSAP Master Timeline.

```js
const masterTL = gsap.timeline({
    scrollTrigger: {
        trigger: "#product-focus",
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1,
    }
});

// Crossfade images every 2 timeline units
for (let i = 1; i < stackImgs.length; i++) {
    const t = i * 2;
    masterTL.to(stackImgs[i], { opacity: 1, duration: 2 }, t);
    masterTL.to(stackImgs[i - 1], { opacity: 0, duration: 2 }, t);
}
```

**Mobile Layout** (768px and below):
- Desktop: warnings LEFT, product CENTER, cards RIGHT
- Mobile: product TOP (absolute, 50vh height), warnings BOTTOM-LEFT (55% width), cards BOTTOM-RIGHT (42% width)
- Nothing overlaps the product on mobile

---

### 3.4 — HEAT METER: The Reactor Core

**The SVG Gauge**:
```html
<circle class="gauge-fill" cx="200" cy="200" r="180" />
```
Animated via `stroke-dashoffset`. Full circumference = `2πr = 1131`. GSAP animates from `1131 → 0` (fully drawn).

**Scroll-synced content** (5 phases):
```js
const PHASES = [
    { threshold: 0,    label: 'PHASE 01 — IGNITION',      text: '...' },
    { threshold: 0.2,  label: 'PHASE 02 — SURGE',         text: '...' },
    { threshold: 0.45, label: 'PHASE 03 — DANGER ZONE',   text: '...' },
    { threshold: 0.65, label: 'PHASE 04 — CRITICAL MASS', text: '...' },
    { threshold: 0.85, label: 'PHASE 05 — MELTDOWN',      text: '...' },
];
```

On each phase change, text fades out, swaps, fades in. Only triggers on phase boundary crossing to avoid DOM spam.

**The Counter**:
```js
tl.to(counter, {
    val: 2200000,
    ease: "circ.in",           // Slow start, violent end
    onUpdate() {
        counterEl.textContent = Math.round(counter.val).toLocaleString('en-IN');
    }
}, 0);
```

**Milestones** slam in and slam out:
```js
tl.to('#milestone-1m', { opacity: 1, x: 0, duration: 0.5, ease: "power4.out" }, 4);
tl.to('#milestone-1m', { opacity: 0, x: 100, duration: 0.5 }, 5);
```

**Screen Cracks**: SVG paths with `stroke-dasharray: 2000; stroke-dashoffset: 2000`. GSAP animates dashoffset to 0, drawing the crack line.

---

### 3.5 — LENIS SMOOTH SCROLL

```js
lenis = new Lenis({
    lerp: 0.055,            // Ultra-premium feel (0.04–0.06 sweet spot)
    smoothWheel: true,
    touchMultiplier: 1.5,
    syncTouch: true,
});

// Critical: Must proxy GSAP to read Lenis position
ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value) {
        return lenis ? lenis.scroll : window.scrollY;
    },
    getBoundingClientRect() {
        return { top: 0, left: 0, width: innerWidth, height: innerHeight };
    },
    pinType: 'transform'    // CSS transform pinning (works with Lenis)
});

// Single animation loop — GSAP ticker drives Lenis RAF
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0); // Prevent jumps after tab-switch pauses
lenis.on('scroll', () => { ScrollTrigger.update(); });
```

---

### 3.6 — EMBER PARTICLES (Canvas)

Separate `<canvas id="ember-canvas">` behind the hero. 25 particles, each with random position/velocity/opacity. Runs on GSAP ticker, paused when hero leaves viewport.

```js
particles.forEach(p => {
    p.y -= p.vy;      // Float up
    p.x += p.vx;      // Slight horizontal drift
    p.alpha -= 0.004; // Slowly fade
    if (p.y < 0 || p.alpha <= 0) resetParticle(p); // Respawn at bottom
});
```

---

## PART 4 — RESPONSIVENESS STRATEGY

### Rule #1: GSAP sections stay absolute-positioned
Pinned sections (Hero, Product Focus, Heat Meter) use `pin: true`. These cannot be stacked vertically — GSAP's scroll math breaks. Instead we:
- **Scale them down** for tablet (`.product-container { height: 45vh }`)
- **Reposition their children** for mobile (warnings move to bottom-left, cards to bottom-right)

### Rule #2: `clamp()` everywhere for type
```css
font-size: clamp(38px, 10vw, 80px);
/* min size · fluid scale · max size */
```

### Rule #3: Grid sections stack naturally
Origin story, Brand story, CTA — use `grid-template-columns: 1fr 1fr` on desktop, `grid-template-columns: 1fr` on mobile.

### Testing Checklist
- [ ] Chrome DevTools → 375px (iPhone SE)
- [ ] Chrome DevTools → 768px (iPad)
- [ ] Chrome DevTools → 1024px (small laptop)
- [ ] Physical Android device (touch scroll feel)
- [ ] Physical iPhone (Safari rendering differences)

---

## PART 5 — DEPLOYMENT: GitHub → Vercel

```bash
# 1. Initialize git
git init
git add .
git commit -m "feat: initial Jolo Chocolate site"

# 2. Create GitHub repo
# Go to github.com → New Repository → jolo-chocolate

# 3. Push
git remote add origin https://github.com/YOUR_USERNAME/jolo-chocolate.git
git branch -M main
git push -u origin main

# 4. Vercel
# Go to vercel.com → Import Project → Select GitHub repo
# Framework Preset: Other
# Root Directory: ./
# Deploy!
```

**Vercel auto-deploys on every `git push`.** Your LinkedIn link stays permanent.

---

## PART 6 — PERFORMANCE NOTES

| Optimization | Technique |
|---|---|
| Frame preloading | Fire all 207 requests simultaneously (browser throttles to 6 concurrent) |
| Canvas rendering | `alpha: false`, `desynchronized: true`, `will-change: opacity` |
| Scroll perf | Lenis `syncTouch: true`, GSAP `lagSmoothing(0)` |
| Font loading | `preconnect` to Google Fonts + `display=swap` |
| Image format | JPG for frames (smaller than PNG), WebP for product shots |
| Noise overlay | CSS `filter: url(#noiseFilter)` — GPU composited, zero CPU cost |

---

## PART 7 — LESSONS FROM THE ITERATIONS

> These were real bugs that burned hours. Know them before you start.

1. **`scrub: 0` vs `scrub: 1`** — When using Lenis, always set scrub ≥ 0.5. Zero scrub fights the inertia lerp.

2. **`window.load` vs `DOMContentLoaded`** — Always boot GSAP on `window.load`. GSAP's pin calculations need the full layout including images.

3. **Sequential frame preloading (await per frame)** — Kills performance. 207 frames × network await = 207 serial waits. Fire all requests at once.

4. **`pinSpacing: true` on adjacent pins** — Each pinned section adds spacer div = correct. Don't override this in CSS or sections will overlap.

5. **GSAP + CSS transform conflict** — Never set `transform` on GSAP-animated elements via CSS at the same breakpoint. Use `gsap.set()` for initial states, let GSAP own the property.

6. **`rotateX`/`rotateY` reset warnings** — These appear when `quickTo` tries to reset 3D properties that weren't originally set. Fix: Add `pointer: coarse` guard to disable tilt on touch devices.

---

## CHANGELOG HIGHLIGHTS

See `docs/CHANGELOG.md` for full session-by-session log.

Major milestones:
- v0.1 — Basic HTML structure + CSS design system
- v0.2 — Hero canvas frame sequence working
- v0.3 — GSAP ScrollTrigger on all sections
- v0.4 — Lenis integration + proxy setup
- v0.5 — Product rotation + ingredient cards
- v0.6 — Skull icon redesign + warning labels (Lucide icons)
- v0.7 — Heat meter reactor core + particle firestorm
- v0.8 — Origin story bento grid + brand story
- v0.9 — Dome gallery testimonials
- v1.0 — Full responsiveness across all breakpoints
- v1.1 — Hero frame stuck fix (scrub:1 + RAF catch-up loop)
- v1.2 — Heat meter scroll-synced text panels
