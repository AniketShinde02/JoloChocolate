# 🎨 THE AI-POWERED SITE BUILDING PLAYBOOK
### From Idea → Visuals → Code → Deployed — A Complete System

> **Credit**: Built from insights across multiple creators and resources  
> **Covers**: Google Whisk, AutoWhisk, VisualFlow, Meta AI, Grok, Midjourney, Antigravity AI coding  
> **For**: Anyone who wants to build premium-looking product/brand sites without a large team  
> **Philosophy**: AI handles the 80%. Your gut, taste, and iteration handles the winning 20%.

---

## THE CORE INSIGHT

Most people use AI to generate a logo or write a caption. That's nothing.

**The real unlock** is understanding that AI tools form a **visual production pipeline**:

```
Your Idea
    ↓
Reference Gathering (Pinterest, Dribbble, real brand sites)
    ↓
Visual Generation (Whisk / Meta AI / Grok / Midjourney)
    ↓
Video / Animation (VisualFlow / Kling / Runway)
    ↓
Frame Extraction (ezgif.com)
    ↓
Site Assembly (Antigravity AI / Cursor / v0)
    ↓
Polish & Deploy (GitHub → Vercel)
```

None of these steps alone makes a great site. The pipeline does.

---

## STEP 1 — DEFINE THE BRAND BEFORE TOUCHING ANY TOOL

**The biggest mistake**: Opening AI tools before you know what you're making.

Write these down first (physical paper or Notion):

```
Brand Name      : _______________
Product/Service : _______________
Emotion I want  : _______________  (dangerous / luxury / playful / clinical?)
Target person   : _______________  (who is this for?)
3 competitor sites I like: ___, ___, ___
3 things that make me different: ___, ___, ___
```

Example for Jolo Chocolate:
```
Brand Name      : Jolo Chocolate
Product         : 2.2M SHU Chocolate Bar
Emotion         : Dangerous. Exclusive. Rebellious.
Target person   : Gen Z challenge culture + spice enthusiasts
Competitors     : Heatonist, Paqui, One Chip Challenge
Difference      : Indian brand. Cinematic site. Scroll experience, not product page.
```

This brief goes into EVERY prompt you write. It's your north star.

---

## STEP 2 — VISUAL GENERATION PIPELINE

### 2A — Google Whisk (Free, in Google Labs)
**URL**: labs.google/fx/tools/whisk  
**Best for**: Combining reference images into new product shots

**How it works**:
1. Upload 1–3 reference images (subject, scene, style)
2. Write a prompt describing what you want
3. Whisk blends your references into new images

**Prompt formula that works**:
```
[Subject] + [Action/State] + [Lighting] + [Camera Style] + [Mood/Color Palette]
```

**Example (food/product photography)**:
```
Subject: A dark chocolate bar with red chili flakes and gold foil wrapping
Action: Exploding outward in a high-speed freeze moment
Lighting: Single dramatic side light, deep shadows, crimson accent glow
Camera Style: Extreme macro, commercial food photography
Mood: Dangerous, premium, cinematic dark palette
```

**AutoWhisk**: Select a subject + style reference → Whisk automatically generates 4 variations. Great for rapid iteration when you're not sure what direction to go.

---

### 2B — Meta AI Image Generation (Free via WhatsApp/Instagram/meta.ai)
**Best for**: Quick lifestyle shots, people, scenes

**Meta AI Prompt Template**:
```
/imagine [Shot description]. Shot on [Camera style]. [Lighting setup]. [Color grade]. 
Mood: [emotion]. Style reference: [brand name or visual style].
```

**Example**:
```
/imagine A person's hand holding a small dark chocolate bar with smoke rising from it. 
Shot on Sony A7IV. Harsh dramatic backlight with red rim light. 
Desaturated shadows, deep crimson highlights.
Mood: Dangerous, cinematic. Style reference: Apple product photography.
```

**Tip**: Meta AI is surprisingly good at following lighting setups. Use photography terminology — it understands "three-point lighting", "Rembrandt lighting", "anamorphic lens flare".

---

### 2C — Grok (Free via X/Twitter, xAI)
**Best for**: Thinking through concepts, getting creative direction, generating variations

**The "Free Video Thinking" trick with Grok**:  
Grok's extended thinking mode lets you iterate on creative concepts without burning credits. Use it to:
1. Generate 10 different visual directions for a section
2. Write detailed Whisk/Midjourney prompts from a rough idea
3. Critique your design decisions

**Grok prompt for creative direction**:
```
I'm building a landing page for [brand]. The vibe is [adjectives]. 
Generate 5 completely different visual concepts for the hero section. 
For each concept describe: setting, lighting, color palette, key visual element, emotion.
Then recommend which one would have the most impact on social media.
```

---

### 2D — Midjourney (Paid, but most powerful for product shots)
**Best for**: Photorealistic product shots, brand identity, hero visuals

**The Product Fidelity Method** (from the reference docs):
```
Use the uploaded image as the primary and only reference. 
Recreate the exact same [product name] with maximum fidelity and realism. 
Preserve the original design: identical shape, proportions, label layout, 
typography, colors, and branding. 
Background: [describe background].
Lighting: [describe lighting].
--ar 16:9 --style raw --v 6.1
```

**For exploding/dynamic shots** (Nano Banana / Jolo style):
```
Subject: A dynamic textured explosion of [ingredients] frozen in time.
Composition: Extreme macro, high-speed commercial food photography.
A seamless edge-to-edge composition of [dominant color].
Key Elements: [ingredient 1] bursting outward, [ingredient 2] suspended mid-air,
[ingredient 3] in sharp focus center frame.
Lighting: Bright, even commercial product lighting, no harsh shadows.
Mood: Energy, freshness, premium quality.
--ar 1:1 --style raw --v 6.1
```

---

### 2E — VisualFlow / Kling / Runway (Video Generation)
**Best for**: Creating the scroll animation video that becomes frame sequences

**VisualFlow** (referenced in the design rocket resources):
- Input: Product image or Midjourney output
- Output: 5–10 second cinematic video
- Settings: Slow motion, 24fps, cinematic color grade

**Workflow**:
1. Generate final product image in Midjourney
2. Upload to VisualFlow/Kling
3. Prompt: "Slow cinematic pan around [product]. Dramatic lighting. Dark background. No camera shake."
4. Download at highest quality MP4
5. Upload to [ezgif.com/video-to-gif](https://ezgif.com/video-to-gif)
6. Set: "Extract frames every Nth frame" — use every 3rd frame for 30fps video = ~60 frames per second of animation
7. Download ZIP of JPG frames
8. Rename sequentially: `frame-001.jpg` through `frame-XXX.jpg`

---

## STEP 3 — SITE ARCHITECTURE

Before writing any code (or prompting any code AI), sketch this:

```
[ NAVBAR ] ← fixed, starts invisible
    ↓
[ HERO ] ← pinned, frame sequence OR video background
    ↓
[ PRODUCT FOCUS ] ← pinned, product rotation + key facts
    ↓
[ PROOF / STATS ] ← the SHU meter, the counter, the numbers
    ↓
[ ORIGIN STORY ] ← brand background, ingredients, authenticity
    ↓
[ SOCIAL PROOF ] ← reactions, testimonials, challenge videos
    ↓
[ BRAND ] ← who made this, why it matters
    ↓
[ CTA ] ← buy it, contact us, dare to try
    ↓
[ FOOTER ]
```

Each section needs ONE job. One emotion. One thing it tells you.

---

## STEP 4 — PROMPTING THE AI CODING ASSISTANT

### The System Prompt (give this context at the start)

```
I'm building a premium landing page for [Brand Name].
Stack: Pure HTML, Vanilla CSS, Vanilla JS, GSAP, Lenis smooth scroll.
No React. No Tailwind. No frameworks.

Design language:
- Dark premium aesthetic
- Color palette: [your colors]
- Fonts: [your fonts from Google Fonts]
- Feel: [your 3 adjectives]

Sections planned: [list your sections]

My standard: Production-ready, no placeholders. If something needs an image 
use a real placeholder service or tell me what image is needed.
```

### Prompting Sections (the pattern that works)

**Bad prompt** (too vague):
```
Make a hero section with an animation
```

**Good prompt** (specific, references design intent):
```
Build the hero section. It has 4 layers:
1. Canvas element for ember particle animation (background)
2. Canvas element for frame sequence scroll animation (207 JPG frames, ezgif-frame-001.jpg naming)
3. H1 headline with 3 spans for staggered GSAP entry animation
4. Bottom-left fixed text: scroll indicator dot + "DARE TO SCROLL" label

The GSAP setup:
- Hero is pinned for 250% scroll distance (scrub: 1)
- Frame index maps to scroll progress
- All 207 frame images preloaded non-blocking (fire all requests simultaneously)
- RAF catch-up loop so stuck frames self-heal

CSS: The canvas fills viewport 100vw × 100vh. Cover-fill mode (never letterbox).
Color: Black background (#0A0A0A). Text color: #F5F0E8.
```

### The Iteration Pattern

Never try to build the whole site in one prompt. Use this rhythm:

```
Prompt 1: HTML structure only (skeleton)
   ↓ Review + refine
Prompt 2: CSS design system (root vars, base styles)
   ↓ Review + refine
Prompt 3: Section CSS (one section at a time)
   ↓ Review + refine
Prompt 4: JavaScript / GSAP for that section
   ↓ Test in browser
Prompt 5: Fix whatever broke
   ↓
Repeat per section
```

---

## STEP 5 — THE ANIMATIONS TOOLKIT

### Essential GSAP Patterns

**1. Staggered text entry** (headlines, lists):
```js
gsap.from(".headline span", {
    y: 80,
    opacity: 0,
    rotateX: 60,
    stagger: 0.12,
    duration: 1.1,
    ease: "power4.out",
    delay: 0.3
});
```

**2. Scroll-triggered section reveal**:
```js
gsap.from(".section-element", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".section",
        start: "top 80%",
        toggleActions: "play none none reverse"
    }
});
```

**3. Pinned scroll storytelling**:
```js
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#section",
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
    }
});
// Add elements to tl in chronological order
tl.from(".el-1", { opacity: 0, x: -50 }, 0)
  .from(".el-2", { opacity: 0, x: 50 }, 2)
  .from(".el-3", { opacity: 0, scale: 0.8 }, 4);
```

**4. Counter animation** (the SHU counter pattern):
```js
const counter = { val: 0 };
tl.to(counter, {
    val: 2200000,
    ease: "circ.in",
    onUpdate() {
        el.textContent = Math.round(counter.val).toLocaleString();
    }
}, 0);
```

**5. Lenis smooth scroll setup**:
```js
const lenis = new Lenis({ lerp: 0.055, smoothWheel: true });
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.on('scroll', ScrollTrigger.update);
ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(v) { return lenis.scroll; },
    getBoundingClientRect() { return { top:0, left:0, width: innerWidth, height: innerHeight }; },
    pinType: 'transform'
});
```

---

## STEP 6 — RESPONSIVE DESIGN RULES FOR AI SITES

### The Golden Rules

**Rule 1: GSAP pinned sections → reposition children, don't stack**
```css
/* ❌ Don't do this — breaks GSAP pin math */
@media (max-width: 768px) {
    .warning-labels { position: static; }
}

/* ✅ Do this — keeps absolute positioning, changes coordinates */
@media (max-width: 768px) {
    .warning-labels {
        bottom: 12vh;
        left: 0;
        top: auto;
        transform: none;
    }
}
```

**Rule 2: Use clamp() for all type sizes**
```css
font-size: clamp(24px, 5vw, 72px);
/* min=24px, fluid between 24–72, max=72px */
```

**Rule 3: Grid sections use CSS Grid for natural stacking**
```css
.two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
}
@media (max-width: 768px) {
    .two-col { grid-template-columns: 1fr; }
}
```

**Rule 4: Disable heavy effects on touch devices**
```js
if (window.matchMedia("(pointer: coarse)").matches) {
    // Skip cursor-gravity, 3D tilt effects
    return;
}
```

---

## STEP 7 — DEPLOYMENT

### GitHub → Vercel (Free, instant)

```bash
git init && git add . && git commit -m "initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

On [vercel.com](https://vercel.com):
1. Import Project → GitHub
2. Framework: **Other** (plain HTML)
3. Root directory: `./`
4. Deploy

Auto-deploys on every push. Custom domain: Vercel Settings → Domains.

### GitHub → GitHub Pages (Also free)

```bash
# In GitHub repo settings → Pages → Source: main branch / root
# URL: https://USERNAME.github.io/REPO-NAME
```

---

## STEP 8 — THE PROMPT LIBRARY

### Hero Section Prompts

**Dark Premium Brand Hero**:
```
Build a full-viewport hero section. Canvas-based scroll animation.
[X] JPG frames in /[folder]/frame-001.jpg naming convention.
Layers (back to front):
1. Ember particle canvas — 25 scattered particles floating upward
2. Frame sequence canvas — cover-fills viewport, no letterboxing
3. Red vignette overlay div — opacity 0.3, pointer-events none
4. Text layer — GSAP staggered headline entry

Pinned for +=250% scroll. scrub:1. Non-blocking parallel frame preload.
RAF loop for frame catch-up.
```

**Clean SaaS Hero**:
```
Hero section: centered headline + sub + CTA button.
Background: subtle animated gradient (CSS @keyframes, 8s loop).
Headline: large, bold, with gradient text on key word.
Animation: Elements fade up on load (gsap.from, stagger 0.15s).
Mobile: Stack vertically, reduce font sizes with clamp().
```

### Product Section Prompts

**Scroll-synced product rotation**:
```
Product focus section with [N] product images that crossfade on scroll.
Layout: product CENTER, info LEFT, detail cards RIGHT.
Each image div: position absolute, opacity 0 (except first = opacity 1).
GSAP timeline pinned for +=300%, scrub 1.
Crossfade every 2 timeline units.
On mobile (768px): product top-center, info bottom-left, cards bottom-right. Nothing overlaps.
```

### Data Visualization Prompts

**Animated counter/gauge**:
```
SVG circular gauge that fills on scroll.
Full circle = [target number] SHU.
stroke-dasharray equals circumference (2πr).
GSAP animates stroke-dashoffset from circumference to 0.
Center: large number counter that counts up simultaneously.
Counter easing: circ.in (slow then violent).
Color shifts: red → orange → white at 50%, 75%, 100%.
```

---

## STEP 9 — THE MINDSET

### What AI Can Do

✅ Generate 20 visual options in 5 minutes  
✅ Write clean, production-ready HTML/CSS/JS  
✅ Fix bugs when given exact error messages  
✅ Implement complex GSAP animations from descriptions  
✅ Suggest responsive breakpoint strategies  
✅ Build micro-interactions and hover effects  

### What Only You Can Do

❌ Know that "dangerous" means THIS shade of red, not that one  
❌ Decide the scroll rhythm feels right at 250vh, not 300vh  
❌ Know your brand's story well enough to write it with soul  
❌ Trust the gut feeling that something looks off even if you can't explain why  
❌ Push through the 40th iteration when the 39th isn't quite there  

> "Jab tk perfection nahi raha, me kaam karta rehta hu."  
> But balance that. The site that ships beats the perfect site that doesn't.

### The Health Rule

Set build sessions:
- **90 min ON** → 20 min rest (no screen)
- Don't build past midnight if deadline isn't tomorrow
- Ship the MVP. Polish v2. The audience won't notice what you see.

---

## REFERENCE RESOURCES

| Resource | What it's for |
|---|---|
| [Google Whisk](https://labs.google/fx/tools/whisk) | Reference-blended image generation (free) |
| [Meta AI](https://meta.ai) | Quick free image generation via chat |
| [Grok](https://x.com/i/grok) | Free AI with extended thinking for visual ideation |
| [Midjourney](https://midjourney.com) | Best photorealism for products (paid) |
| [ezgif.com](https://ezgif.com/video-to-gif) | Video → frame sequence extraction |
| [DesignRocket](https://designrocket.io) | AI design systems learning platform |
| [GSAP](https://gsap.com) | Best scroll animation library, period |
| [Lenis](https://lenis.darkroom.engineering) | Smooth scroll that works with GSAP |
| [Vercel](https://vercel.com) | Free deploy, instant HTTPS, custom domains |
| [Google Fonts](https://fonts.google.com) | Free premium typography |

---

## SAMPLE PROJECT BRIEF TEMPLATE

Copy this and fill it in before starting any new site:

```markdown
# PROJECT BRIEF

## Brand
Name: 
Product/service: 
Tagline: 

## Vibe (pick 3 adjectives)
1. 
2. 
3. 

## Target user
Who: 
What they want: 
What they fear: 

## Competitor reference sites
1. 
2. 
3. 

## Visual direction
Color palette: [primary] [secondary] [accent] [background] [text]
Font pair: [display] + [body]
Hero visual: [describe]

## Sections
1. Hero → [one sentence on its job]
2. [Section] → [one sentence]
3. [Section] → [one sentence]

## Scroll feel
Pinned animations: YES / NO
Parallax: YES / NO
Smooth scroll (Lenis): YES / NO

## Timeline
MVP deadline: 
Launch: 
```

---

*Built with obsession. Deploy with confidence. Ship it.*
