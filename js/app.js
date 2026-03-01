// ============================================================
// CONFIGURATION
// Change these values when you swap assets!
// ============================================================
window.JOLO_CONFIG = {
    heroFrameCount: 207, // Just change this when you get new frames!
    heroFramePrefix: "hero-frames/ezgif-frame-",
    heroFrameExt: ".jpg"
};


// ============================================================
// LENIS — Butter-smooth scroll, synced to GSAP ScrollTrigger
// Installed locally: js/vendor/lenis.min.js
// ============================================================
let lenis = null;

const setupLenis = () => {
    if (typeof Lenis === 'undefined') {
        console.warn('Lenis not loaded — falling back to native scroll.');
        return;
    }

    lenis = new Lenis({
        // Lerp dictates the "bounciness" / trail effect of the scroll. Lower number = more slide/lag.
        // 0.04 to 0.06 is the sweet spot for that ultra-premium Awwwards site feel.
        lerp: 0.055,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
        syncTouch: true,
        syncTouchLerp: 0.055, // Match lerp for touch swipe continuation
        infinite: false,
        autoResize: true,
    });

    // Expose globally so Dome Gallery can pause/resume on open/close
    window.lenis = lenis;

    // ── GSAP ScrollTrigger proxy ──────────────────────────────
    // This is critical: GSAP must read Lenis scroll position, not native
    // Without this, ScrollTrigger fires at wrong offsets
    ScrollTrigger.scrollerProxy(document.documentElement, {
        scrollTop(value) {
            if (arguments.length && lenis) {
                lenis.scrollTo(value, { immediate: true });
            }
            return lenis ? lenis.scroll : window.scrollY;
        },
        getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        pinType: 'transform'
    });

    // Wire Lenis RAF to GSAP ticker — single source of truth for animation frame
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    // Zero lag smoothing: don't compensate for tab-switch pauses (causes jumps)
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger in sync with every Lenis scroll event
    lenis.on('scroll', () => { ScrollTrigger.update(); });

    // ── Smooth anchor link scrolling ─────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) lenis.scrollTo(target, { offset: 0, duration: 1.6, easing: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t) });
        });
    });

    // ── HERO: Extra-smooth parallax layers ───────────────────
    // The hero is pinned during the frame sequence scroll.
    // We add depth: visual elements drift at different rates = 3D parallax feel.

    // 1. Ember canvas drifts UP slightly as user scrolls (floats away)
    gsap.to('#ember-canvas', {
        y: '-8%',
        ease: 'none',
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: '+=150%',
            scrub: 2.5,           // Higher scrub = more lag = smoother feel
            invalidateOnRefresh: true,
        }
    });

    // 2. Headline drifts at a FASTER rate than the page = closer depth plane
    gsap.to('.headline', {
        y: '-5%',
        ease: 'none',
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: '+=100%',
            scrub: 1.8,
            invalidateOnRefresh: true,
        }
    });

    // 3. Hero tagline drifts at SLOWEST rate = feels farthest away
    gsap.to('.hero-tagline', {
        y: '-2%',
        ease: 'none',
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: '+=100%',
            scrub: 3,
            invalidateOnRefresh: true,
        }
    });

    // 4. Vignette overlay darkens progressively as you scroll into the sequence
    gsap.to('.vignette', {
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: '+=120%',
            scrub: 2,
            invalidateOnRefresh: true,
        }
    });

    // ── SECTION PARALLAX: background elements ────────────────
    // Each section's decorative/bg elements drift slower than the scroll
    // creating a layered depth effect across the entire page

    // Product section: glow orb drifts up
    gsap.to('.glow-orb', {
        y: '-30px',
        ease: 'none',
        scrollTrigger: {
            trigger: '#product-focus',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
        }
    });

    // Brand story glow drifts up
    gsap.to('.brand-glow-bg', {
        y: '-40px',
        ease: 'none',
        scrollTrigger: {
            trigger: '#brand-story',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
        }
    });

    // Fallen section bg text drifts at parallax rate
    gsap.to('.fallen-bg-text', {
        y: '-60px',
        ease: 'none',
        scrollTrigger: {
            trigger: '#reactions',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
        }
    });
};

gsap.registerPlugin(ScrollTrigger);


const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const init = () => {
    if (prefersReducedMotion) {
        console.warn("Reduced motion: disabling scroll animations for accessibility.");
        gsap.set(".headline span", { opacity: 1, y: 0, rotateX: 0 });
        gsap.set(".hero-tagline", { opacity: 1 });
        gsap.set(".danger-stamp", { opacity: 1, x: 0 });
        gsap.set(".card", { opacity: 1, x: 0 });
        gsap.set(".rot-frame.active", { opacity: 1 });
        return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    setupLenis(); // Must run BEFORE any ScrollTrigger setup

    setupNav();
    setupHeroCanvas();
    setupHeroText();
    setupCursorGravity();   // Cursor tilts the product canvas with magnetic mass
    setupEmberParticles();  // Background ember particles floating upward
    setupProductRotation();
    setupHeatMeter();
    setupOriginStory();
    setupBrandStory();
    // Dome Gallery Testimonials — standalone component (js/testimonials.js)
    if (typeof window.initDomeGallery === 'function') {
        window.initDomeGallery();
    }
    setupFallenCounter();
    setupDarkCTA();
    setupContactForm();
    setupMobileNav();

    ScrollTrigger.refresh();
};


// ============================================================
// NAVBAR — starts invisible, fades in once user scrolls
// (Awwwards design pattern: don't pollute the first impression)
// ============================================================
const setupNav = () => {
    // Navbar starts completely hidden on page load (opacity:0, y:-20)
    gsap.set("#navbar", { opacity: 0, y: -20 });

    // After 1.5s (enough for the hero frame to be seen), fade it in
    gsap.to("#navbar", {
        opacity: 1, y: 0,
        duration: 1.2, ease: "power2.out",
        delay: 1.5
    });

    // Background fills on scroll (existing scrolled class logic)
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: { className: 'scrolled', targets: '#navbar' },
        invalidateOnRefresh: true
    });
};


// ============================================================
// HERO CANVAS — GPU Accelerated Rendering & Preloading
// ============================================================
const setupHeroCanvas = () => {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });

    const frameCount = window.JOLO_CONFIG.heroFrameCount;
    const currentFrameURL = (i) => `${window.JOLO_CONFIG.heroFramePrefix}${String(i).padStart(3, '0')}${window.JOLO_CONFIG.heroFrameExt}`;

    const imageCache = [];
    let currentRenderIndex = -1;
    const seq = { frame: 1 };

    const setCanvasSize = () => {
        canvas.width = window.innerWidth * window.devicePixelRatio;
        canvas.height = window.innerHeight * window.devicePixelRatio;
        canvas.style.width = window.innerWidth + 'px';
        canvas.style.height = window.innerHeight + 'px';
    };

    const renderIndex = (idx) => {
        if (idx === currentRenderIndex) return; // Prevent over-drawing
        const img = imageCache[idx];
        if (!img || !img.complete || img.naturalWidth === 0) return; // Wait if frame isn't loaded

        currentRenderIndex = idx;
        const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
        const x = (canvas.width - img.naturalWidth * scale) / 2;
        const y = (canvas.height - img.naturalHeight * scale) / 2;

        ctx.fillRect(0, 0, canvas.width, canvas.height); // Blank base
        ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
    };

    const render = () => {
        const idx = Math.round(seq.frame) || 1;
        renderIndex(idx);
    };

    // ── Non-blocking full-parallel preload ─────────────────────
    // Fire ALL image requests immediately — browser handles concurrency (6 per origin).
    // No async/await = zero blocking = frames arrive as fast as network allows.
    const preloadAllFrames = () => {
        for (let i = 1; i <= frameCount; i++) {
            if (imageCache[i]) continue;
            const img = new Image();
            imageCache[i] = img;
            img.onload = () => {
                if (Math.round(seq.frame) === i) renderIndex(i);
            };
            img.src = currentFrameURL(i);
        }
    };

    // ── RAF catch-up loop ───────────────────────────────────────
    // When user scrolls faster than images load, onUpdate fires but renderIndex
    // returns early (image not ready). This loop retries every rAF so the canvas
    // catches up the moment the frame lands in cache — no more stuck frames.
    const catchUpLoop = () => {
        render();
        requestAnimationFrame(catchUpLoop);
    };

    // 1. Size canvas immediately — no blank flash on load
    setCanvasSize();

    // 2. GSAP Scrub — scrub:1 gives 1s catch-up lag that works WITH Lenis inertia.
    //    scrub:0 was instant and fought Lenis lerp, causing frame freezes & section jumps.
    gsap.to(seq, {
        frame: frameCount,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "+=250%",
            scrub: 1,
            pin: true,
            pinSpacing: true,
            invalidateOnRefresh: true,
            onUpdate: render
        }
    });

    // 3. Kick off full parallel preload
    preloadAllFrames();

    // 4. Start the self-healing catch-up RAF loop
    catchUpLoop();

    // 5. Resize handler
    window.addEventListener("resize", () => {
        setCanvasSize();
        currentRenderIndex = -1;
        render();
    }, { passive: true });
};

// ============================================================
// HERO TEXT — staggered entry from below + scroll fade-out
// ============================================================
const setupHeroText = () => {
    // Simple cinematic stagger: each word rises from below with a slight rotateX
    // Bottom-left placement is intentional — keeps the video frame visible and immersive
    gsap.from(".headline span", {
        y: 80,
        opacity: 0,
        rotateX: 60,
        stagger: 0.12,
        duration: 1.1,
        ease: "power4.out",
        delay: 0.3
    });

    // Tagline slides in from the right after headline lands
    gsap.from(".hero-tagline", {
        opacity: 0, x: 30,
        duration: 1.2, ease: "power3.out",
        delay: 1.0
    });

    // Tagline fades out as user scrolls into the frame sequence
    gsap.to(".hero-tagline", {
        opacity: 0, x: 20,
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "+=80%",
            scrub: 1,
            invalidateOnRefresh: true
        }
    });

    // Headline fades out near the end of the pin sequence (clean transition out)
    gsap.to(".headline", {
        opacity: 0,
        scrollTrigger: {
            trigger: "#hero",
            start: "+=120%",
            end: "+=220%",
            scrub: 1,
            invalidateOnRefresh: true
        }
    });
};


// ============================================================
// CURSOR GRAVITY — Product tilts toward cursor with mass/inertia
//
// Physics model:
//   cursor position → normalized -1..+1 on each axis
//   rotateY = x-axis cursor → horizontal tilt (stronger, ±8deg)
//   rotateX = y-axis cursor → vertical tilt (weaker, ±5deg)
//   ease: power3.out with 0.8s duration = "heavy object catching up"
//   Only active when hero is in viewport (ScrollTrigger position guard)
// ============================================================
const setupCursorGravity = () => {
    // Disable on touch devices to prevent GSAP orientation bugs during swiping
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const tiltWrapper = document.getElementById('hero-tilt-wrapper');
    if (!tiltWrapper) return;

    // gsap.quickTo pre-compiles the animation setter for maximum perf
    // (avoids creating new tweens on every mousemove)
    const setRotateX = gsap.quickTo(tiltWrapper, "rotateX", { duration: 0.8, ease: "power3.out" });
    const setRotateY = gsap.quickTo(tiltWrapper, "rotateY", { duration: 0.8, ease: "power3.out" });

    // Track if hero ScrollTrigger is active (only tilt when hero is visible)
    let heroIsVisible = true;
    ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        onEnter: () => { heroIsVisible = true; },
        onLeave: () => {
            heroIsVisible = false;
            // Return to neutral when leaving
            setRotateX(0);
            setRotateY(0);
        },
        onEnterBack: () => { heroIsVisible = true; },
        invalidateOnRefresh: true
    });

    const onMouseMove = ({ clientX, clientY }) => {
        if (!heroIsVisible) return;

        // Map cursor to -1..+1 range centred at 0
        const xNorm = (clientX / window.innerWidth - 0.5) * 2;  // -1 (left) to +1 (right)
        const yNorm = (clientY / window.innerHeight - 0.5) * 2;  // -1 (top)  to +1 (bottom)

        // rotateY responds to horizontal cursor (tilt left/right)
        // rotateX responds to vertical cursor (tilt up/down) — INVERTED (negative = natural feel)
        setRotateY(xNorm * 8);
        setRotateX(yNorm * -5);
    };

    // Return to perfectly flat on mouse leave (neutral resting state)
    const onMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave, { passive: true });
};

// ============================================================
// EMBER PARTICLES — Canvas-2D floating particles behind the hero frame
//
// Design goals:
//   - Feeling of heat rising from below (fire embers floating up)
//   - Entirely on a separate canvas behind the frame sequence
//   - < 30 particles, lightweight, no DOM nodes
//   - Particles drift, fade, and reset in a continuous loop
// ============================================================
const setupEmberParticles = () => {
    const canvas = document.getElementById('ember-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    // Resize handler: keep canvas in sync with viewport
    window.addEventListener('resize', () => {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }, { passive: true });

    const PARTICLE_COUNT = 28; // Enough for atmosphere, low enough for perf

    // Create a particle with randomised starting state
    const makeParticle = () => ({
        x: Math.random() * W,
        y: H + Math.random() * 80,        // Start just below screen
        vx: (Math.random() - 0.5) * 0.6,  // Gentle horizontal drift
        vy: -(0.4 + Math.random() * 0.8), // Upward velocity (negative Y)
        size: 1 + Math.random() * 2.5,       // Smal: 1-3.5px
        opacity: 0,                              // Fades in as it rises
        maxOpacity: 0.15 + Math.random() * 0.25, // Each particle has a unique max
        life: 0,                              // 0..1 normalized lifespan
        speed: 0.002 + Math.random() * 0.003  // Life increment rate per frame
    });

    const particles = Array.from({ length: PARTICLE_COUNT }, makeParticle);

    // Stop rendering when hero is not visible to save GPU cycles
    let heroVisible = true;
    ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        onEnter: () => { heroVisible = true; },
        onLeave: () => { heroVisible = false; },
        onEnterBack: () => { heroVisible = true; },
        invalidateOnRefresh: true
    });

    let rafId = null;
    const tick = () => {
        rafId = requestAnimationFrame(tick);
        if (!heroVisible) return; // Skip render, save GPU

        ctx.clearRect(0, 0, W, H);

        particles.forEach((p) => {
            p.life += p.speed;

            // Reset particle when it exits the top of screen or completes its life
            if (p.y < -20 || p.life >= 1) {
                Object.assign(p, makeParticle());
                return;
            }

            // Move
            p.x += p.vx;
            p.y += p.vy;

            // Fade curve: rises to maxOpacity at 30% life, fades out at 80%+
            if (p.life < 0.3) {
                p.opacity = (p.life / 0.3) * p.maxOpacity;
            } else if (p.life > 0.8) {
                p.opacity = ((1 - p.life) / 0.2) * p.maxOpacity;
            } else {
                p.opacity = p.maxOpacity;
            }

            // Draw: a soft crimson/ember glow circle
            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            // Warm ember gradient: bright core to transparent edge
            const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
            gradient.addColorStop(0, 'rgba(255, 100, 30, 1)');
            gradient.addColorStop(0.5, 'rgba(255, 40, 10, 0.4)');
            gradient.addColorStop(1, 'rgba(180, 10, 0, 0)');
            ctx.fillStyle = gradient;
            ctx.fill();
            ctx.restore();
        });
    };

    tick(); // Start the loop
};


// ============================================================
// PRODUCT ROTATION — synchronized storytelling
//
// Design logic (Christopher Nolan narrative scroll):
//   There are 8 images (7 transitions x 2 units each = 14 units).
//   Each transition also reveals a new piece of info on screen.
//   The 5 warnings appear one-by-one tied to image transitions 1-4.
//   The 3 ingredient cards appear tied to transitions 4-6 (late reveal).
//   Everything finishes simultaneously at the end → payoff.
//
// Total Timeline: 14 time units (img transitions) + 2 lead-in = 16.
// Scrub: 1 (smooth catch-up lag for butter feel)
// ============================================================
const setupProductRotation = () => {
    const stackImgs = gsap.utils.toArray(".rot-frame");
    const stamps = gsap.utils.toArray(".danger-stamp");
    const cards = gsap.utils.toArray(".card");

    if (stackImgs.length === 0) return;

    // ── Pre-setup: stamps prepared for slide-in, glow orb starts subtle
    gsap.set(".glow-orb", { opacity: 0.15, scale: 0.9 });
    // Removed clipPath set to prevent massive GPU paint spikes during scroll
    // gsap.set(stamps, { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" });

    // One single master Timeline that owns the pin — no separate ScrollTriggers for this section
    const masterTL = gsap.timeline({
        scrollTrigger: {
            trigger: "#product-focus",
            start: "top top",
            end: "+=300%",           // 300vh worth of scroll for the whole sequence
            pin: true,
            pinSpacing: true,        // CRITICAL: lets scroll pass through after pin ends
            scrub: 1,
            invalidateOnRefresh: true
        }
    });

    // ── Lead-in: background text subtle zoom (ambient, starts at t=0)
    masterTL.to(".massive-bg-text", {
        scale: 1.08, opacity: 0.055,
        duration: 16, ease: "none"
    }, 0);

    // ── Glow orb breathes in over the full sequence
    masterTL.to(".glow-orb", {
        scale: 1.4, opacity: 0.45,
        duration: 16, ease: "power1.inOut"
    }, 0);

    // ── Image crossfades: each transition at t=i*2, overlapping for silkiness
    for (let i = 1; i < stackImgs.length; i++) {
        const t = i * 2;  // stagger start by 2 units per frame
        // Fade IN next frame
        masterTL.to(stackImgs[i], { opacity: 1, duration: 2, ease: "power1.inOut" }, t);
        // Fade OUT previous frame simultaneously
        masterTL.to(stackImgs[i - 1], { opacity: 0, duration: 2, ease: "power1.inOut" }, t);
    }

    // ── Warning stamps: Fast slide-in from left (attached to transitions 1-5)
    stamps.forEach((stamp, i) => {
        const t = (i + 1) * 2; // t=2, 4, 6, 8, 10
        masterTL.to(stamp, {
            opacity: 1,
            x: 0,
            duration: 2,
            ease: "power3.out"
        }, t);
    });

    // ── Ingredient cards: synchronized with stamps for a cohesive "tagda" effect
    cards.forEach((card, i) => {
        const t = (i * 4) + 2; // t=2, 6, 10
        masterTL.to(card, { opacity: 1, x: 0, duration: 2, ease: "power2.out" }, t);
    });
};

// ============================================================
// HEAT METER — THE REACTOR CORE
//
// Nuclear reactor gauge with SVG rings, screen cracks,
// canvas particle firestorm, milestone flashes, heartbeat
// acceleration, and a final white-flash meltdown.
//
// Narrative arc:
//   0-20%   : "INITIALIZING" — calm, slow heartbeat, dim gauge
//   20-45%  : "CAPSAICIN DETECTED" — first milestone, particles appear
//   45-65%  : "DANGER ZONE" — gauge turns orange, cracks begin
//   65-85%  : "CRITICAL MASS" — firestorm intensifies, violent shake
//   85-100% : "MELTDOWN" — white flash, everything explodes
// ============================================================
const setupHeatMeter = () => {
    const CIRCUMFERENCE = 2 * Math.PI * 180; // ≈ 1131
    const gaugeFill = document.querySelector('.gauge-fill');
    const gaugePulse = document.querySelector('.gauge-pulse');
    const gaugeGlow = document.querySelector('.gauge-glow');
    const counterEl = document.getElementById('shu-counter');
    const labelEl = document.getElementById('reactor-label');
    const heartbeatRing = document.querySelector('.heartbeat-ring');
    const statusFill = document.getElementById('reactor-status-fill');
    const reactorNumber = document.getElementById('reactor-number');
    const crackLines = document.querySelectorAll('.crack-line');

    // ── Left panel dynamic text refs
    const hmPhaseLabel = document.getElementById('hm-phase-label');
    const hmPhaseText = document.getElementById('hm-phase-text');
    const hmPhaseBarFill = document.getElementById('hm-phase-bar-fill');

    if (!gaugeFill || !counterEl) return;

    // ── Phase data — scroll-synced copy that tells the heat story
    const PHASES = [
        {
            threshold: 0,
            label: 'PHASE 01 — IGNITION',
            text: 'Capsaicin is binding to your TRPV1 pain receptors. A warm tingle spreads across your tongue. Your body has no idea what\'s coming.'
        },
        {
            threshold: 0.2,
            label: 'PHASE 02 — SURGE',
            text: 'Past the Habanero. Your brain is releasing endorphins trying to cope. Sweat glands preparing for evacuation. There\'s still a long way to go.'
        },
        {
            threshold: 0.45,
            label: 'PHASE 03 — DANGER ZONE',
            text: 'Ghost pepper territory. Your sinuses are surrendering. Throat is on fire. This is where most challengers find out who they really are.'
        },
        {
            threshold: 0.65,
            label: 'PHASE 04 — CRITICAL MASS',
            text: 'Carolina Reaper levels. The world record holder. Pain receptors are in full overload. Your tear ducts have made a unilateral decision.'
        },
        {
            threshold: 0.85,
            label: 'PHASE 05 — MELTDOWN',
            text: '2.2 MILLION SHU. This is Jolo. Beyond human tolerance. Nothing should taste this dangerous. And yet — here we are.'
        }
    ];

    let lastPhaseIdx = -1;

    // ── Master Timeline
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#heat-meter",
            start: "top top",
            end: "+=300%",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                const p = self.progress; // 0..1

                // Dynamic reactor label updates at thresholds
                if (p < 0.2) { labelEl.textContent = "INITIALIZING"; }
                else if (p < 0.45) { labelEl.textContent = "CAPSAICIN DETECTED"; }
                else if (p < 0.65) { labelEl.textContent = "DANGER ZONE"; }
                else if (p < 0.85) { labelEl.textContent = "CRITICAL MASS"; }
                else { labelEl.textContent = "MELTDOWN IMMINENT"; }

                // ── Phase bar fill tracks exact scroll progress
                if (hmPhaseBarFill) {
                    hmPhaseBarFill.style.width = (p * 100) + '%';
                }

                // ── Left panel phase text swap (only update DOM on phase change)
                let currentPhaseIdx = 0;
                for (let i = PHASES.length - 1; i >= 0; i--) {
                    if (p >= PHASES[i].threshold) { currentPhaseIdx = i; break; }
                }
                if (currentPhaseIdx !== lastPhaseIdx && hmPhaseLabel && hmPhaseText) {
                    lastPhaseIdx = currentPhaseIdx;
                    const phase = PHASES[currentPhaseIdx];
                    // Fade out → swap text → fade in
                    hmPhaseText.style.opacity = '0';
                    setTimeout(() => {
                        hmPhaseLabel.textContent = phase.label;
                        hmPhaseText.textContent = phase.text;
                        hmPhaseText.style.opacity = '1';
                    }, 180);
                }

                // Heartbeat acceleration: 2s → 0.3s as heat rises
                const beatSpeed = (2 - p * 1.7).toFixed(2) + 's';
                heartbeatRing.style.setProperty('--beat-speed', beatSpeed);

                // Status bar fill
                statusFill.style.width = (p * 100) + '%';

                // ── Scoville scale bar + cursor sync ──
                const scaleFillEl = document.getElementById('scale-fill');
                const scaleCursorEl = document.getElementById('scale-cursor');
                if (scaleFillEl) scaleFillEl.style.width = (p * 100) + '%';
                if (scaleCursorEl) scaleCursorEl.style.left = (p * 100) + '%';

                // Gauge stroke color shift: red → orange → white
                if (p < 0.5) {
                    gaugeFill.style.stroke = '#FF1A1A';
                } else if (p < 0.75) {
                    gaugeFill.style.stroke = '#FF6600';
                } else {
                    gaugeFill.style.stroke = '#FFFFFF';
                }
            }
        }
    });


    // 1. SVG gauge ring fills clockwise (stroke-dashoffset: 1131 → 0)
    tl.to(gaugeFill, {
        attr: { 'stroke-dashoffset': 0 },
        duration: 10, ease: "circ.in"
    }, 0);

    // 2. Pulse ring scales rhythmically
    tl.to(gaugePulse, {
        attr: { 'stroke-width': 3 },
        scale: 1.1,
        duration: 10, ease: "power2.in"
    }, 0);

    // 3. Inner glow intensifies
    tl.to(gaugeGlow, {
        attr: { 'stroke-width': 60 },
        opacity: 0.3,
        duration: 10, ease: "power3.in"
    }, 0);

    // 4. SHU Counter — circ.in easing (slow then violent)
    const counter = { val: 0 };
    tl.to(counter, {
        val: 2200000,
        duration: 10,
        ease: "circ.in",
        onUpdate() {
            counterEl.textContent = Math.round(counter.val).toLocaleString('en-IN');
        }
    }, 0);

    // 5. Counter text glow intensifies
    tl.to('.reactor-number', {
        textShadow: "0 0 80px rgba(255, 26, 26, 1), 0 0 200px rgba(255, 26, 26, 0.5)",
        duration: 10, ease: "power3.in"
    }, 0);

    // 6. Milestone flash warnings slam in at thresholds
    tl.to('#milestone-500k', { opacity: 1, x: 0, duration: 0.5, ease: "power4.out" }, 2);
    tl.to('#milestone-500k', { opacity: 0, x: 100, duration: 0.5 }, 3);

    tl.to('#milestone-1m', { opacity: 1, x: 0, duration: 0.5, ease: "power4.out" }, 4);
    tl.to('#milestone-1m', { opacity: 0, x: 100, duration: 0.5 }, 5);

    tl.to('#milestone-1-5m', { opacity: 1, x: 0, duration: 0.5, ease: "power4.out" }, 6);
    tl.to('#milestone-1-5m', { opacity: 0, x: 100, duration: 0.5 }, 7);

    tl.to('#milestone-2m', { opacity: 1, x: 0, duration: 0.5, ease: "power4.out" }, 8);
    tl.to('#milestone-2m', { opacity: 0, x: 100, duration: 0.5 }, 9);

    // 7. Screen cracks reveal at 70%+ heat (stroke-dashoffset: 2000 → 0)
    crackLines.forEach((line, i) => {
        tl.to(line, {
            strokeDashoffset: 0,
            duration: 3,
            ease: "power2.in"
        }, 7 + i * 0.3);
    });

    // 8. Violent shake at peak
    tl.to('.reactor-core', {
        x: "random(-15, 15, 2)",
        y: "random(-10, 10, 2)",
        repeat: 25, yoyo: true,
        duration: 0.12, ease: "none"
    }, 9.4);

    // 9. White flash bang at 2.2M SHU
    tl.to('.white-flash-bang', { opacity: 0.95, duration: 0.04, ease: "none" }, 9.96);
    tl.to('.white-flash-bang', { opacity: 0, duration: 0.5, ease: "power2.out" }, 10.0);

    // ── REACTOR PARTICLE FIRESTORM (Canvas)
    setupReactorParticles();
};

// ────────────────────────────────────────────────────────────
// REACTOR PARTICLES — Canvas firestorm that intensifies with scroll
// ────────────────────────────────────────────────────────────
const setupReactorParticles = () => {
    const canvas = document.getElementById('reactor-particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }, { passive: true });

    // Intensity controlled by scroll progress (0..1)
    let intensity = 0;

    ScrollTrigger.create({
        trigger: "#heat-meter",
        start: "top top",
        end: "+=300%",
        onUpdate: (self) => { intensity = self.progress; },
        invalidateOnRefresh: true
    });

    const MAX_PARTICLES = 120;
    const particles = [];

    const makeParticle = () => ({
        x: Math.random() * W,
        y: H + Math.random() * 40,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -(1 + Math.random() * 3),
        size: 1 + Math.random() * 3,
        opacity: 0,
        maxOpacity: 0.2 + Math.random() * 0.5,
        life: 0,
        speed: 0.005 + Math.random() * 0.01,
        hue: Math.random() > 0.5 ? 0 : 30 // Red or orange
    });

    // Start with a small pool
    for (let i = 0; i < 15; i++) particles.push(makeParticle());

    let sectionVisible = false;
    ScrollTrigger.create({
        trigger: "#heat-meter",
        start: "top bottom",
        end: "bottom top",
        onEnter: () => { sectionVisible = true; },
        onLeave: () => { sectionVisible = false; },
        onEnterBack: () => { sectionVisible = true; },
        invalidateOnRefresh: true
    });

    const tick = () => {
        requestAnimationFrame(tick);
        if (!sectionVisible) return;

        ctx.clearRect(0, 0, W, H);

        // Dynamically add more particles as intensity rises
        const targetCount = Math.floor(15 + intensity * (MAX_PARTICLES - 15));
        while (particles.length < targetCount) particles.push(makeParticle());
        // Remove excess if scrolling back
        while (particles.length > targetCount + 5) particles.pop();

        particles.forEach((p) => {
            p.life += p.speed;

            if (p.y < -30 || p.life >= 1) {
                Object.assign(p, makeParticle());
                return;
            }

            // Speed scales with intensity
            p.x += p.vx * (0.5 + intensity * 2);
            p.y += p.vy * (0.3 + intensity * 1.5);

            // Fade curve
            if (p.life < 0.25) {
                p.opacity = (p.life / 0.25) * p.maxOpacity;
            } else if (p.life > 0.75) {
                p.opacity = ((1 - p.life) / 0.25) * p.maxOpacity;
            } else {
                p.opacity = p.maxOpacity;
            }

            // Intensity scales opacity too
            const finalOpacity = p.opacity * (0.3 + intensity * 0.7);

            ctx.save();
            ctx.globalAlpha = finalOpacity;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * (0.5 + intensity), 0, Math.PI * 2);
            const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
            gradient.addColorStop(0, `hsla(${p.hue}, 100%, 60%, 1)`);
            gradient.addColorStop(0.5, `hsla(${p.hue}, 100%, 40%, 0.4)`);
            gradient.addColorStop(1, `hsla(${p.hue}, 100%, 20%, 0)`);
            ctx.fillStyle = gradient;
            ctx.fill();
            ctx.restore();
        });
    };

    tick();
};

// ============================================================
// ORIGIN STORY — Sticky Scroll 2-Column Bento
// ============================================================
const setupOriginStory = () => {
    const section = document.getElementById('origin-story');
    if (!section) return;

    // LEFT: Sticky narrative animations
    gsap.from('.story-headline', {
        scrollTrigger: { trigger: section, start: 'top 70%' },
        y: 60, opacity: 0, scale: 0.9,
        duration: 1.2, ease: 'power3.out'
    });

    gsap.from('.origin-left .chapter-marker', {
        scrollTrigger: { trigger: section, start: 'top 75%' },
        opacity: 0, x: -30,
        duration: 0.8, ease: 'power2.out'
    });

    gsap.from('.story-body', {
        scrollTrigger: { trigger: section, start: 'top 60%' },
        y: 30, opacity: 0,
        duration: 1, ease: 'power2.out',
        delay: 0.2
    });

    gsap.from('.story-quote', {
        scrollTrigger: { trigger: section, start: 'top 50%' },
        x: -20, opacity: 0,
        duration: 1, ease: 'power2.out',
        delay: 0.4
    });

    // RIGHT: Bento grid cards stagger reveal
    const cards = section.querySelectorAll('.ing-card');
    if (cards.length > 0) {
        gsap.from(cards, {
            scrollTrigger: {
                trigger: '.bento-grid',
                start: 'top 70%'
            },
            y: 50,
            opacity: 0,
            duration: 1.2,
            stagger: 0.2, // Pop in one by one quickly
            ease: 'power3.out'
        });

        // Subtle image zoom effect on scroll for all cards
        cards.forEach(card => {
            const img = card.querySelector('.ing-img');
            if (img) {
                gsap.to(img, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 1
                    },
                    y: 15, // Subtle Parallax depth
                    ease: 'none'
                });
            }
        });
    }

};

// ============================================================
// BRAND STORY — The Creators & Mission
// ============================================================
const setupBrandStory = () => {
    const section = document.getElementById('brand-story');
    if (!section) return;

    // Mission/Vision text fade in
    gsap.from('.smv-col', {
        scrollTrigger: { trigger: '.story-mission-vision', start: 'top 80%' },
        opacity: 0, y: 50,
        stagger: 0.2, duration: 1, ease: 'power2.out'
    });

    // Skull product pop in
    gsap.from('.smv-product-showcase', {
        scrollTrigger: { trigger: '.story-mission-vision', start: 'top 70%' },
        opacity: 0, scale: 0.5, rotationX: 45,
        duration: 1.2, ease: 'elastic.out(1, 0.5)'
    });

    // Team groups stagger reveal
    const teamGroups = document.querySelectorAll('.team-group');
    teamGroups.forEach((group) => {
        gsap.from(group, {
            scrollTrigger: { trigger: group, start: 'top 85%' },
            opacity: 0, y: 40,
            duration: 0.8, ease: 'power2.out'
        });
    });

    // Background radial glow parallax
    gsap.to('.brand-glow-bg', {
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
        y: 300, ease: 'none'
    });
};

// ============================================================
// THE FALLEN — Masonry Bounce Cards with IntersectionObserver
// (CSS handles the bounce animation, IO just toggles .is-visible)
// ============================================================
const setupReactionsFloat = () => {
    const section = document.getElementById('reactions');
    if (!section) return;

    // Kill counter animation
    const killCount = { val: 0 };
    const killEl = document.getElementById('kill-count');
    if (killEl) {
        gsap.to(killCount, {
            val: 47832,
            duration: 2.5,
            ease: 'circ.out',
            scrollTrigger: { trigger: section, start: 'top 60%' },
            onUpdate() {
                killEl.textContent = Math.round(killCount.val).toLocaleString('en-IN');
            }
        });
    }

    // Header reveal
    gsap.from('.fallen-header', {
        scrollTrigger: { trigger: section, start: 'top 70%' },
        opacity: 0, y: 30,
        duration: 1, ease: 'power2.out'
    });

    // Background text subtle parallax
    gsap.to('.fallen-bg-text', {
        scrollTrigger: {
            trigger: section,
            start: 'top bottom', end: 'bottom top',
            scrub: 1
        },
        y: -100, ease: 'none'
    });

    // Bounce-in masonry cards via IntersectionObserver (no GSAP overhead for this)
    const cards = section.querySelectorAll('.testimony-card');
    if (cards.length === 0) return;

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target); // Animate once and stop
            }
        });
    }, { threshold: 0.15 });

    cards.forEach(card => io.observe(card));
};


// ============================================================
// DARK CTA — Wormhole + Typewriter + Contact Form
// ============================================================
const setupDarkCTA = () => {
    const section = document.getElementById('dark-cta');
    if (!section) return;

    // Wormhole infinite spin
    const wormhole = section.querySelector('.wormhole-bg');
    if (wormhole) {
        gsap.to(wormhole, {
            rotation: 360, duration: 20,
            repeat: -1, ease: 'none'
        });
        gsap.to(wormhole, {
            scrollTrigger: { trigger: section, start: 'top center' },
            opacity: 1, duration: 3, ease: 'power2.inOut'
        });
    }

    // Typewriter for h2
    const h2 = section.querySelector('.typewriter-text');
    if (h2) {
        const textToType = h2.textContent;
        h2.innerHTML = '';
        const chars = textToType.split('').map(char => {
            if (char === ' ') return `<span style="display:inline-block;">&nbsp;</span>`;
            return `<span class="char-span" style="display:inline-block;">${char}</span>`;
        }).join('');
        h2.innerHTML = chars;

        const charEls = h2.querySelectorAll('.char-span');
        gsap.fromTo(charEls,
            { opacity: 0, filter: 'blur(5px)', scale: 1.2 },
            {
                scrollTrigger: { trigger: section, start: 'top 60%' },
                opacity: 1, filter: 'blur(0px)', scale: 1,
                stagger: 0.08, duration: 0.1, ease: 'power2.out'
            }
        );
    }

    // CTA left side reveal
    gsap.from('.cta-left', {
        scrollTrigger: { trigger: section, start: 'top 65%' },
        x: -50, opacity: 0,
        duration: 1, ease: 'power2.out'
    });

    // Form panel reveal
    gsap.from('.cta-right', {
        scrollTrigger: { trigger: section, start: 'top 60%' },
        x: 50, opacity: 0,
        duration: 1, ease: 'power2.out',
        delay: 0.2
    });
};

// ============================================================
// THE FALLEN COUNTER — dramatic count up on scroll
// ============================================================
const setupFallenCounter = () => {
    const counterEl = document.getElementById("kill-count");
    if (!counterEl) return;

    const targetCount = 2243109; // An arbitrary large "casualty" number
    const counterObj = { val: 0 };

    gsap.to(counterObj, {
        val: targetCount,
        duration: 3,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#reactions",
            start: "top 70%", // Start animating when the section is 30% into view
        },
        onUpdate: () => {
            // Format with commas: "2,243,109"
            counterEl.innerText = Math.floor(counterObj.val).toLocaleString('en-US');
        }
    });

    // Also fade in the header items
    gsap.from(".fallen-header > *", {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#reactions",
            start: "top 75%",
        }
    });
};

// ============================================================
// CONTACT FORM — Cheeky UI loading state (No backend yet)
// ============================================================
const setupContactForm = () => {
    const form = document.getElementById("contact-form");
    const submitBtn = form?.querySelector(".form-submit");

    if (!form || !submitBtn) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop page reload

        // Add loading state
        submitBtn.style.pointerEvents = "none";
        submitBtn.innerHTML = "SENDING... <div style='display:inline-block; animation:spin 1s linear infinite'>⏳</div>";
        submitBtn.style.opacity = "0.7";

        // Simulate a network delay, then show the funny message
        setTimeout(() => {
            submitBtn.innerHTML = "OUR SERVERS ARE AT FULL LOAD NOW 😅";
            submitBtn.style.backgroundColor = "transparent";
            submitBtn.style.color = "var(--jolo-red)";
            submitBtn.style.border = "1px solid var(--jolo-red)";
            submitBtn.style.opacity = "1";

            // Reset back to normal after a few seconds
            setTimeout(() => {
                submitBtn.innerHTML = "SEND IT 🔥";
                submitBtn.style.pointerEvents = "auto";
                submitBtn.style.backgroundColor = "";
                submitBtn.style.color = "";
                submitBtn.style.border = "";
                form.reset(); // Clear the form
            }, 4000);
        }, 1500);
    });
};

// ============================================================
// MOBILE NAV — Hamburger toggling with scroll lock
// ============================================================
const setupMobileNav = () => {
    const hamburger = document.getElementById('nav-hamburger');
    const overlay = document.getElementById('mobile-nav-overlay');
    const closeBtn = document.getElementById('mobile-nav-close');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (!hamburger || !overlay) return;

    const openNav = () => {
        overlay.classList.add('is-open');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Freeze scroll behind overlay
    };

    const closeNav = () => {
        overlay.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = ''; // Restore scroll
    };

    hamburger.addEventListener('click', openNav);
    closeBtn?.addEventListener('click', closeNav);

    // Auto-close when a link is tapped
    mobileLinks.forEach(link => link.addEventListener('click', closeNav));
};

// ============================================================
// Boot — window.load waits for all resources (fonts, images)
// so GSAP can calculate accurate layout dimensions.
// ============================================================
window.addEventListener('load', () => {
    init();
});

