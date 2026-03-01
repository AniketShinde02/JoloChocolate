/**
 * ============================================================
 * JOLO DARK — Dome Gallery Testimonials
 * Vanilla JS port of ReactBits DomeGallery-JS-TW
 * Source reference: https://reactbits.dev/r/DomeGallery-JS-TW
 *
 * Directory structure:
 *   images/testimonials/victim-01.jpg  ← replace files by filename
 *   images/testimonials/victim-02.jpg
 *   … up to victim-08.jpg
 *
 * To update a review: edit TESTIMONIAL_DATA below.
 * To swap an image: replace the file in images/testimonials/
 * ============================================================
 */

// ──────────────────────────────────────────────────────────────
// DATA — Edit names, images, and review text here.
// Images are loaded from: images/testimonials/<filename>
// ──────────────────────────────────────────────────────────────
const TESTIMONIAL_DATA = [
    { name: 'Priya @NeonReaper', location: 'Delhi', severity: 'CRITICAL', review: '"I lost feeling in my face for 45 minutes limit testing."', fallback: '' },
    { name: 'Rahul @SunsetBurn', location: 'Mumbai', severity: 'EXTREME', review: '"Had to drink a gallon of milk. Still staring at the sun to forget the pain."', fallback: '' },
    { name: 'Vikram @IndieSpicer', location: 'Bangalore', severity: 'LETHAL', review: '"I thought I was cool picking this up at a vinyl shop. I was wrong."', fallback: '' },
    { name: 'Neha @SleekHeat', location: 'Pune', severity: 'NUCLEAR', review: '"My makeup survived, but my soul definitely left my body."', fallback: '' },
    { name: 'Aarav @LumberPain', location: 'Hyderabad', severity: 'CRITICAL', review: '"I chop wood for fun but this chip chopped my tongue in half."', fallback: '' },
    { name: 'Anjali @ArcadeFire', location: 'Chennai', severity: 'EXTREME', review: '"The neon on my face could not outshine the burning in my stomach."', fallback: '' },
    { name: 'Arjun @TacticalTears', location: 'Kolkata', severity: 'LETHAL', review: '"Lost the dare and my dignity simultaneously. Body armor did not help."', fallback: '' },
    { name: 'Aisha @ArtGalleryBurn', location: 'Jaipur', severity: 'NUCLEAR', review: '"I tried to stay elegant while chewing. I ended up crying in the gallery bathroom."', fallback: '' },
    { name: 'Rohan @VarsityFlame', location: 'Surat', severity: 'CRITICAL', review: '"Coach told me to bring the heat. I brought too much."', fallback: '' },
    { name: 'Kavya @GlamourGasp', location: 'Lucknow', severity: 'EXTREME', review: '"I ordered a cocktail just to put out my mouth. It didn\'t work."', fallback: '' },
    { name: 'Riya @ForestFire', location: 'Kanpur', severity: 'NUCLEAR', review: '"Took this on a hike. Had to call mountain rescue for my tastebuds."', fallback: '' },
    { name: 'Samir @CarpentryCries', location: 'Bhopal', severity: 'LETHAL', review: '"The sawdust in my shop tastes better than the ash in my mouth right now."', fallback: '' },
    { name: 'Zara @CyberBurn', location: 'Nagpur', severity: 'CRITICAL', review: '"My hardware overheated. System failure. Delicious system failure."', fallback: '' },
    { name: 'Rishabh @BookwormBlaze', location: 'Indore', severity: 'EXTREME', review: '"I read the warning level. I chose to ignore it. A critical error in judgment."', fallback: '' },
    { name: 'Meera @MarketMeltdown', location: 'Visakhapatnam', severity: 'LETHAL', review: '"Bought flowers to distract from the pain. It did not help."', fallback: '' },
    { name: 'Aryan @SubwaySinge', location: 'Agra', severity: 'NUCLEAR', review: '"Had to pull my mask down to gasp for air on the train."', fallback: '' },
    { name: 'Tara @TennisTorch', location: 'Thane', severity: 'CRITICAL', review: '"I thought a quick chip before the match was a good idea. Forfeited immediately."', fallback: '' },
    { name: 'Shreya @RetroRoast', location: 'Varanasi', severity: 'EXTREME', review: '"I needed three milkshakes to fix what Jolo broke."', fallback: '' },
    { name: 'Aditya @PoolsidePanic', location: 'Srinagar', severity: 'LETHAL', review: '"I jumped into the pool fully clothed just to feel cold again."', fallback: '' },
    { name: 'Isha @CorporateChar', location: 'Amritsar', severity: 'NUCLEAR', review: '"Had an out-of-body experience in the lobby of my office building."', fallback: '' },
    { name: 'Siddharth @GamerGrief', location: 'Allahabad', severity: 'CRITICAL', review: '"Rage quit real life for 20 minutes cause of the spice."', fallback: '' },
    { name: 'Pooja @SpaDaySizzle', location: 'Ranchi', severity: 'EXTREME', review: '"Nothing relaxing about this. The bathrobe absorbed my nervous sweat."', fallback: '' },
    { name: 'Nikhil @BikerBurn', location: 'Howrah', severity: 'LETHAL', review: '"I ride fast, but this chip hit me faster. Needed a pit stop."', fallback: '' },
    { name: 'Kabir @CoffeeShopCry', location: 'Coimbatore', severity: 'NUCLEAR', review: '"Staring out the window contemplating my life choices after one bite."', fallback: '' },
    { name: 'Ritu @StudioScorch', location: 'Jabalpur', severity: 'CRITICAL', review: '"Tried to keep it professional for the shoot. Failed miserably."', fallback: '' },
    { name: 'Varun @BonfireBlaze', location: 'Gwalior', severity: 'EXTREME', review: '"The bonfire behind me was colder than the fire in my mouth."', fallback: '' },
    { name: 'Sahil @NeonNightmare', location: 'Vijayawada', severity: 'LETHAL', review: '"Walking the streets of Bangkok trying to find an ice cream vendor."', fallback: '' },
    { name: 'Sanya @AcousticAgony', location: 'Jodhpur', severity: 'NUCLEAR', review: '"Tried to write a song about the pain. It was just screaming."', fallback: '' },
    { name: 'Rohit @TerminalTears', location: 'Madurai', severity: 'CRITICAL', review: '"Delayed flight, burning mouth. Worst travel day ever."', fallback: '' },
    { name: 'Maya @VintageVolcano', location: 'Raipur', severity: 'EXTREME', review: '"The movie was a drama, but the real drama was on my tongue."', fallback: '' },
    { name: 'Nidhi @RainGasp', location: 'Kota', severity: 'LETHAL', review: '"Stood in the rain waiting for my mouth to cool off. Still waiting."', fallback: '' },
    { name: 'Vishal @BalconyBurn', location: 'Guwahati', severity: 'NUCLEAR', review: '"Looking at the ocean, wishing I was submerged in it."', fallback: '' },
    { name: 'Karan @CrosswalkCrisp', location: 'Chandigarh', severity: 'CRITICAL', review: '"Almost got hit by a taxi because I was blinded by tears."', fallback: '' },
    { name: 'Aditi @SkateparkSinge', location: 'Mysore', severity: 'EXTREME', review: '"Bailed on my trick. Bailed on the chip. Everything hurts."', fallback: '' },
    { name: 'Kiran @GreenhouseGrief', location: 'Bhubaneswar', severity: 'NUCLEAR', review: '"Surrounded by plants but feeling like I consumed pure lava."' }
].map((item, idx) => {
    item.src = `images/testimonials/${idx + 1}.webp`;
    item.rating = item.severity === 'NUCLEAR' ? 5 : (item.severity === 'LETHAL' ? 5 : 4);
    item.alt = `Victim #${idx + 1}`;
    return item;
});

// ──────────────────────────────────────────────────────────────
// DOME CONFIG — match ReactBits defaults
// ──────────────────────────────────────────────────────────────
const DOME_CFG = {
    segments: 35,
    maxVerticalRotationDeg: 5,
    dragSensitivity: 20,
    enlargeTransitionMs: 340,
    dragDampening: 2,
    // 3:4 portrait ratio — width x height
    openedImageWidth: '270px',
    openedImageHeight: '360px',
    imageBorderRadius: '18px',
    openedImageBorderRadius: '18px',
    // Match site background: var(--jolo-black) = #0a0a0a
    overlayBlurColor: '#0a0a0a',
    // false = natural colors. A soft cinematic filter is applied via CSS instead.
    grayscale: false
};

// ──────────────────────────────────────────────────────────────
// MATH HELPERS (ported 1:1 from ReactBits source)
// ──────────────────────────────────────────────────────────────
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const normalizeAngle = d => ((d % 360) + 360) % 360;
const wrapAngleSigned = deg => {
    const a = (((deg + 180) % 360) + 360) % 360;
    return a - 180;
};
const getDataNumber = (el, name, fallback) => {
    const attr = el.dataset[name] ?? el.getAttribute(`data-${name}`);
    const n = attr == null ? NaN : parseFloat(attr);
    return Number.isFinite(n) ? n : fallback;
};

// ──────────────────────────────────────────────────────────────
// BUILD TILE GRID — identical to ReactBits buildItems()
// ──────────────────────────────────────────────────────────────
function buildItems(pool, seg) {
    const xCols = Array.from({ length: seg }, (_, i) => -37 + i * 2);
    const evenYs = [-4, -2, 0, 2, 4];
    const oddYs = [-3, -1, 1, 3, 5];

    const coords = xCols.flatMap((x, c) => {
        const ys = c % 2 === 0 ? evenYs : oddYs;
        return ys.map(y => ({ x, y, sizeX: 2, sizeY: 2 }));
    });

    const totalSlots = coords.length;
    if (pool.length === 0) return coords.map(c => ({ ...c, src: '', alt: '', index: 0 }));

    // Tile pool using modulo so images repeat to fill all slots
    const usedImages = Array.from({ length: totalSlots }, (_, i) => pool[i % pool.length]);

    // Prevent two identical images side by side
    for (let i = 1; i < usedImages.length; i++) {
        if (usedImages[i].src === usedImages[i - 1].src) {
            for (let j = i + 1; j < usedImages.length; j++) {
                if (usedImages[j].src !== usedImages[i].src) {
                    const tmp = usedImages[i]; usedImages[i] = usedImages[j]; usedImages[j] = tmp;
                    break;
                }
            }
        }
    }

    return coords.map((c, i) => ({
        ...c,
        src: usedImages[i].src,
        fallback: usedImages[i].fallback,
        alt: usedImages[i].alt,
        index: i % pool.length   // keeps track of which TESTIMONIAL_DATA entry this tile maps to
    }));
}

// ──────────────────────────────────────────────────────────────
// ROTATION MATH — compute tile base rotation for enlarging
// ──────────────────────────────────────────────────────────────
function computeItemBaseRotation(offsetX, offsetY, sizeX, sizeY, segments) {
    const unit = 360 / segments / 2;
    const rotateY = unit * (offsetX + (sizeX - 1) / 2);
    const rotateX = unit * (offsetY - (sizeY - 1) / 2);
    return { rotateX, rotateY };
}

// ──────────────────────────────────────────────────────────────
// SEVERITY MAP — converts tag to JOLO color
// ──────────────────────────────────────────────────────────────
const SEVERITY_COLOR = {
    CRITICAL: '#FF4500',
    EXTREME: '#FF1A1A',
    LETHAL: '#CC0000',
    NUCLEAR: '#FFFFFF'
};

// ──────────────────────────────────────────────────────────────
// TESTIMONIAL OVERLAY — shown below enlarged image on click
// ──────────────────────────────────────────────────────────────
function buildTestimonialPanel(data) {
    const panel = document.createElement('div');
    panel.className = 'dome-testimonial-panel';

    const stars = '☠️'.repeat(data.rating);
    const sevColor = SEVERITY_COLOR[data.severity] || '#FF1A1A';

    panel.innerHTML = `
        <div class="dtp-severity" style="color:${sevColor}">${data.severity}</div>
        <blockquote class="dtp-review">${data.review}</blockquote>
        <div class="dtp-meta">
            <span class="dtp-name">${data.name}</span>
            <span class="dtp-loc">${data.location}</span>
            <span class="dtp-stars">${stars}</span>
        </div>
    `;
    return panel;
}

// ──────────────────────────────────────────────────────────────
// INJECT CSS — scoped styles so nothing bleeds into the rest of page
// ──────────────────────────────────────────────────────────────
function injectDomeStyles() {
    if (document.getElementById('dome-gallery-styles')) return;
    const style = document.createElement('style');
    style.id = 'dome-gallery-styles';
    style.textContent = `
        /* ── Sphere math vars ── */
        .sphere-root {
            --radius: 520px;
            --viewer-pad: 64px;
            --circ: calc(var(--radius) * 3.14159);
            --rot-y: calc(360deg / var(--seg-x) / 2);
            --rot-x: calc(360deg / var(--seg-y) / 2);
            --item-width:  calc(var(--circ) / var(--seg-x));
            --item-height: calc(var(--circ) / var(--seg-y));
        }
        .sphere-root * { box-sizing: border-box; }

        /* ── Stage (perspective container) ── */
        .dome-stage {
            width: 100%; height: 100%;
            display: grid; place-items: center;
            position: absolute; inset: 0;
            perspective: calc(var(--radius) * 2);
            perspective-origin: 50% 50%;
        }

        /* ── Sphere track ── */
        .dome-sphere {
            transform-style: preserve-3d;
            will-change: transform;
            position: absolute;
            transform: translateZ(calc(var(--radius) * -1));
        }

        /* ── Each tile ── */
        .sphere-item {
            transform-style: preserve-3d;
            will-change: transform;
            width:  calc(var(--item-width)  * var(--item-size-x));
            height: calc(var(--item-height) * var(--item-size-y));
            position: absolute;
            top: -999px; bottom: -999px; left: -999px; right: -999px;
            margin: auto;
            backface-visibility: hidden;
            transform-origin: 50% 50%;
            transition: transform 300ms;
            transform:
                rotateY(calc(var(--rot-y) * (var(--off-x) + ((var(--item-size-x) - 1) / 2)) + var(--rot-y-delta, 0deg)))
                rotateX(calc(var(--rot-x) * (var(--off-y) - ((var(--item-size-y) - 1) / 2)) + var(--rot-x-delta, 0deg)))
                translateZ(var(--radius));
        }

        /* ── Image face of each tile ── */
        .item__image {
            transform-style: preserve-3d;
            will-change: transform, filter; /* force GPU comp */
            position: absolute;
            inset: 10px;
            border-radius: var(--tile-radius, 18px);
            overflow: hidden;
            cursor: pointer;
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
            transition: transform 300ms, filter 400ms ease;
            pointer-events: auto;
        }
        .item__image img {
            width: 100%; height: 100%;
            object-fit: cover;
            pointer-events: none;
            user-select: none;
            /* Soft cinematic tone: dark + slight contrast, natural colors */
            filter: brightness(0.78) contrast(1.08) saturate(0.72);
            transition: filter 400ms ease;
            backface-visibility: hidden;
            display: block;
        }
        /* On hover: colours bloom slightly — ties into site energy */
        .item__image:hover img {
            filter: brightness(0.92) contrast(1.05) saturate(1.05);
        }
        .item__image--reference {
            position: absolute; inset: 10px;
            pointer-events: none; opacity: 0;
        }

        /* ── Vignette overlays (fade edges) ── */
        .dome-vignette-radial {
            position: absolute; inset: 0;
            z-index: 3; pointer-events: none;
            background: radial-gradient(
                circle,
                rgba(10, 10, 10, 0) 55%,
                var(--overlay-blur-color, #0A0A0A) 90%
            );
        }
        .dome-vignette-blur {
            position: absolute; inset: 0;
            z-index: 3; pointer-events: none;
            -webkit-mask-image: radial-gradient(circle, transparent 60%, var(--overlay-blur-color, #0A0A0A) 88%);
            mask-image: radial-gradient(circle, transparent 60%, var(--overlay-blur-color, #0A0A0A) 88%);
            backdrop-filter: blur(3px);
        }
        .dome-fade-top {
            position: absolute; left: 0; right: 0; top: 0;
            height: 120px; z-index: 5; pointer-events: none;
            background: linear-gradient(to top, transparent, var(--overlay-blur-color, #0A0A0A));
        }
        .dome-fade-bottom {
            position: absolute; left: 0; right: 0; bottom: 0;
            height: 120px; z-index: 5; pointer-events: none;
            background: linear-gradient(to bottom, transparent, var(--overlay-blur-color, #0A0A0A));
        }

        /* ── Scrim (backdrop when card is open) ── */
        /* Translucent backdrop — no hard black box, keeps dome visible */
        .dome-scrim {
            position: absolute; inset: 0;
            z-index: 10; pointer-events: none;
            opacity: 0;
            background: rgba(10, 10, 10, 0.6);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            transition: opacity 380ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .sphere-root[data-enlarging="true"] .dome-scrim {
            opacity: 1;
            pointer-events: all;
        }

        /* ── Viewer frame — sized to fit 3:4 portrait image ── */
        .dome-viewer {
            position: absolute; inset: 0;
            z-index: 20; pointer-events: none;
            display: flex; align-items: center; justify-content: center;
            flex-direction: column;
            gap: 0;
            padding: var(--viewer-pad, 48px);
        }
        /* Frame: drives where the image animates FROM and TO */
        .dome-viewer-frame {
            /* 3:4 portrait aspect ratio */
            aspect-ratio: 3 / 4;
            height: 75%;
            max-height: 400px;
            border-radius: var(--enlarge-radius, 18px);
            flex-shrink: 0;
        }

        /* ── Enlarged image overlay — NO black bg, seamless ── */
        .enlarge {
            position: absolute;
            z-index: 30;
            overflow: hidden;
            /* Subtle shadow — no harsh black box */
            box-shadow:
                0 24px 80px rgba(0, 0, 0, 0.7),
                0 0  50px rgba(0, 0, 0, 0.4),
                0 0  0 1px rgba(255,255,255,0.06);
            border-radius: var(--enlarge-radius, 18px);
            will-change: transform, opacity;
            transform-origin: top left;
            /* Transparent bg — image fills completely, no leaked color */
            background: transparent;
        }
        /* ── Enlarged image — full natural color, no heavy filter ── */
        .enlarge img {
            width: 100%; height: 100%;
            object-fit: cover;
            /* Slight brightness lift when fullscreen — feels premium */
            filter: brightness(0.95) contrast(1.04) saturate(1.1);
            display: block;
            image-rendering: -webkit-optimize-contrast;
            image-rendering: crisp-edges;
        }

        /* ── Closing animation clone ── */
        .enlarge-closing {
            position: absolute;
            overflow: hidden;
            pointer-events: none;
        }

        /* ── TESTIMONIAL PANEL — overlaid on bottom of expanded image ── */
        .dome-testimonial-panel {
            position: absolute;
            bottom: 0; left: 0; right: 0;
            z-index: 5;
            padding: 40px 20px 20px;
            /* Gradient from transparent top to dark bottom — image stays visible above */
            background: linear-gradient(
                to bottom,
                transparent 0%,
                rgba(0, 0, 0, 0.55) 30%,
                rgba(0, 0, 0, 0.88) 65%,
                rgba(10, 5, 5, 0.97) 100%
            );
            border-radius: 0 0 18px 18px;
            /* Slide up from below when image expands */
            opacity: 0;
            transform: translateY(12px);
            animation: panelSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.18s forwards;
        }
        @keyframes panelSlideIn {
            to { opacity: 1; transform: translateY(0); }
        }
        .dtp-severity {
            font-family: 'Inter', sans-serif;
            font-size: 9px;
            letter-spacing: 5px;
            font-weight: 700;
            text-transform: uppercase;
            margin-bottom: 8px;
        }
        .dtp-review {
            font-family: 'Space Mono', monospace;
            font-size: 0.78rem;
            color: rgba(245, 240, 232, 0.95);
            line-height: 1.6;
            margin: 0 0 12px;
            border: none;
            padding: 0;
        }
        .dtp-meta {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }
        .dtp-name {
            font-family: 'Inter', sans-serif;
            font-size: 0.72rem;
            font-weight: 700;
            color: #FF4040;
            letter-spacing: 1px;
        }
        .dtp-loc {
            font-family: 'Inter', sans-serif;
            font-size: 0.68rem;
            color: rgba(200, 200, 200, 0.75);
            letter-spacing: 0.5px;
        }
        .dtp-stars {
            margin-left: auto;
            font-size: 0.65rem;
            letter-spacing: 1px;

        /* ── Scroll lock ── */
        body.dg-scroll-lock {
            overflow: hidden !important;
            touch-action: none !important;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
            .dome-viewer-frame {
                /* Fix mobile clipping — ensure we constrain max height so bottom isn't lost */
                width: 90vw !important;
                height: 120vw !important; /* Forces a perfect 3:4 ratio on mobile */
                max-height: 85vh !important;
            }
            .enlarge img {
                object-fit: cover;
                object-position: top center; /* keep faces in frame */
            }
            .dome-testimonial-panel {
                padding: 30px 15px 15px;
            }
        }
    `;
    document.head.appendChild(style);
}

// ──────────────────────────────────────────────────────────────
// DOME GALLERY CLASS — instantiates on a container element
// ──────────────────────────────────────────────────────────────
class DomeGallery {
    constructor(rootEl, pool = TESTIMONIAL_DATA, cfg = DOME_CFG) {
        this.root = rootEl;
        this.pool = pool;
        this.cfg = cfg;

        // State refs (mirrors React refs from original)
        this.rotation = { x: 0, y: 0 };
        this.startRot = { x: 0, y: 0 };
        this.startPos = null;
        this.dragging = false;
        this.moved = false;
        this.cancelTap = false;
        this.inertiaRAF = null;
        this.pointerType = 'mouse';
        this.tapTarget = null;
        this.opening = false;
        this.openStartedAt = 0;
        this.lastDragEndAt = 0;
        this.focusedEl = null;
        this.originalTilePos = null;
        this.scrollLocked = false;
        this.lockedRadius = null;

        this._build();
    }

    // ── DOM Construction ──────────────────────────────────────
    _build() {
        const seg = this.cfg.segments;

        // Apply CSS variables
        this.root.style.setProperty('--seg-x', seg);
        this.root.style.setProperty('--seg-y', seg);
        this.root.style.setProperty('--overlay-blur-color', this.cfg.overlayBlurColor);
        this.root.style.setProperty('--tile-radius', this.cfg.imageBorderRadius);
        this.root.style.setProperty('--enlarge-radius', this.cfg.openedImageBorderRadius);
        this.root.style.setProperty('--image-filter', this.cfg.grayscale ? 'grayscale(1)' : 'none');
        this.root.classList.add('sphere-root');

        // Main drag surface
        this.main = document.createElement('main');
        this.main.className = 'absolute inset-0 select-none overflow-hidden bg-transparent';
        this.main.style.cssText = 'position:absolute;inset:0;overflow:hidden;user-select:none;touch-action:none;';

        // Stage + sphere
        const stage = document.createElement('div');
        stage.className = 'dome-stage';

        this.sphere = document.createElement('div');
        this.sphere.className = 'dome-sphere';

        // Build all tile items
        const items = buildItems(
            this.pool.map(d => ({ src: d.src, fallback: d.fallback, alt: d.alt })),
            seg
        );

        items.forEach((it, i) => {
            const item = document.createElement('div');
            item.className = 'sphere-item';
            item.dataset.offsetX = it.x;
            item.dataset.offsetY = it.y;
            item.dataset.sizeX = it.sizeX;
            item.dataset.sizeY = it.sizeY;
            item.dataset.src = it.src;
            item.dataset.fallback = it.fallback || '';
            item.dataset.alt = it.alt;
            // Key: which pool entry this tile represents
            item.dataset.poolIndex = i % this.pool.length;

            item.style.setProperty('--off-x', it.x);
            item.style.setProperty('--off-y', it.y);
            item.style.setProperty('--item-size-x', it.sizeX);
            item.style.setProperty('--item-size-y', it.sizeY);

            const face = document.createElement('div');
            face.className = 'item__image';
            face.setAttribute('role', 'button');
            face.setAttribute('tabindex', '0');
            face.setAttribute('aria-label', it.alt || 'Open testimonial');

            const img = document.createElement('img');
            img.src = it.src;
            img.alt = it.alt;
            img.draggable = false;

            // Fallback to Unsplash if local image fails to load
            img.onerror = () => {
                if (it.fallback && img.src !== it.fallback) img.src = it.fallback;
            };

            face.appendChild(img);
            item.appendChild(face);
            this.sphere.appendChild(item);
        });

        stage.appendChild(this.sphere);
        this.main.appendChild(stage);

        // Vignette layers
        const vig1 = document.createElement('div');
        vig1.className = 'dome-vignette-radial';
        const vig2 = document.createElement('div');
        vig2.className = 'dome-vignette-blur';
        const fadeT = document.createElement('div');
        fadeT.className = 'dome-fade-top';
        const fadeB = document.createElement('div');
        fadeB.className = 'dome-fade-bottom';

        this.main.appendChild(vig1);
        this.main.appendChild(vig2);
        this.main.appendChild(fadeT);
        this.main.appendChild(fadeB);

        // Viewer (scrim + frame)
        this.viewer = document.createElement('div');
        this.viewer.className = 'dome-viewer';

        this.scrim = document.createElement('div');
        this.scrim.className = 'dome-scrim';

        this.frame = document.createElement('div');
        this.frame.className = 'dome-viewer-frame';

        this.viewer.appendChild(this.scrim);
        this.viewer.appendChild(this.frame);
        this.main.appendChild(this.viewer);

        this.root.appendChild(this.main);

        // Events
        this._bindEvents();

        // Initial transform
        this._applyTransform(0, 0);

        // ResizeObserver for responsive radius
        this._ro = new ResizeObserver(entries => this._onResize(entries));
        this._ro.observe(this.root);
    }

    // ── Resize handler ───────────────────────────────────────
    _onResize(entries) {
        const cr = entries[0].contentRect;
        const w = Math.max(1, cr.width), h = Math.max(1, cr.height);
        const minDim = Math.min(w, h);

        // Fit = 0.5 (matches ReactBits default)
        let radius = w * 0.5;
        radius = Math.min(radius, h * 1.35);
        radius = Math.max(radius, 600);
        this.lockedRadius = Math.round(radius);

        const viewerPad = Math.max(8, Math.round(minDim * 0.25));
        this.root.style.setProperty('--radius', `${this.lockedRadius}px`);
        this.root.style.setProperty('--viewer-pad', `${viewerPad}px`);

        this._applyTransform(this.rotation.x, this.rotation.y);
    }

    // ── Apply rotational transform to sphere ─────────────────
    _applyTransform(x, y) {
        this.sphere.style.transform =
            `translateZ(calc(var(--radius) * -1)) rotateX(${x}deg) rotateY(${y}deg)`;
    }

    // ── Inertia scroll ───────────────────────────────────────
    _stopInertia() {
        if (this.inertiaRAF) { cancelAnimationFrame(this.inertiaRAF); this.inertiaRAF = null; }
    }

    _startInertia(vx, vy) {
        const MAX_V = 1.4;
        let vX = clamp(vx, -MAX_V, MAX_V) * 80;
        let vY = clamp(vy, -MAX_V, MAX_V) * 80;
        let frames = 0;
        const d = clamp(this.cfg.dragDampening ?? 0.6, 0, 1);
        const frictionMul = 0.94 + 0.055 * d;
        const stopThreshold = 0.015 - 0.01 * d;
        const maxFrames = Math.round(90 + 270 * d);

        const step = () => {
            vX *= frictionMul; vY *= frictionMul;
            if (Math.abs(vX) < stopThreshold && Math.abs(vY) < stopThreshold) { this.inertiaRAF = null; return; }
            if (++frames > maxFrames) { this.inertiaRAF = null; return; }

            const nextX = clamp(this.rotation.x - vY / 200, -this.cfg.maxVerticalRotationDeg, this.cfg.maxVerticalRotationDeg);
            const nextY = wrapAngleSigned(this.rotation.y + vX / 200);
            this.rotation = { x: nextX, y: nextY };
            this._applyTransform(nextX, nextY);
            this.inertiaRAF = requestAnimationFrame(step);
        };
        this._stopInertia();
        this.inertiaRAF = requestAnimationFrame(step);
    }

    // ── Scroll lock helpers ──────────────────────────────────
    _lockScroll() {
        if (this.scrollLocked) return;
        this.scrollLocked = true;
        document.body.classList.add('dg-scroll-lock');
        // Also pause Lenis if active (site-wide integration)
        if (window.lenis) window.lenis.stop();
    }
    _unlockScroll() {
        if (!this.scrollLocked) return;
        if (this.root.getAttribute('data-enlarging') === 'true') return;
        this.scrollLocked = false;
        document.body.classList.remove('dg-scroll-lock');
        if (window.lenis) window.lenis.start();
    }

    // ── Event binding (pointer events — works mouse + touch) ─
    _bindEvents() {
        const main = this.main;

        // Scrim click → close
        this.scrim.addEventListener('click', () => this._closeItem());
        window.addEventListener('keydown', e => { if (e.key === 'Escape') this._closeItem(); });

        // Pointer down
        main.addEventListener('pointerdown', e => {
            if (this.focusedEl) return;
            this._stopInertia();
            this.pointerType = e.pointerType || 'mouse';
            if (this.pointerType === 'touch') { e.preventDefault(); this._lockScroll(); }
            this.dragging = true;
            this.cancelTap = false;
            this.moved = false;
            this.startRot = { ...this.rotation };
            this.startPos = { x: e.clientX, y: e.clientY };
            this.tapTarget = e.target.closest?.('.item__image') || null;
            main.setPointerCapture(e.pointerId);
        }, { passive: false });

        // Pointer move
        main.addEventListener('pointermove', e => {
            if (!this.dragging || !this.startPos || this.focusedEl) return;
            if (this.pointerType === 'touch') e.preventDefault();

            const dx = e.clientX - this.startPos.x;
            const dy = e.clientY - this.startPos.y;
            if (!this.moved && dx * dx + dy * dy > 16) this.moved = true;

            const nextX = clamp(
                this.startRot.x - dy / this.cfg.dragSensitivity,
                -this.cfg.maxVerticalRotationDeg, this.cfg.maxVerticalRotationDeg
            );
            const nextY = this.startRot.y + dx / this.cfg.dragSensitivity;

            if (this.rotation.x !== nextX || this.rotation.y !== nextY) {
                this.rotation = { x: nextX, y: nextY };
                this._applyTransform(nextX, nextY);
            }
        }, { passive: false });

        // Pointer up
        main.addEventListener('pointerup', e => {
            if (!this.dragging) return;
            this.dragging = false;

            // Distinguish tap vs drag
            let isTap = false;
            if (this.startPos) {
                const dx = e.clientX - this.startPos.x;
                const dy = e.clientY - this.startPos.y;
                const TAP_PX = this.pointerType === 'touch' ? 10 : 6;
                isTap = (dx * dx + dy * dy) <= TAP_PX * TAP_PX;
            }

            // Simple velocity estimate from last move delta
            const vx = (this.rotation.y - this.startRot.y) / this.cfg.dragSensitivity * 0.05;
            const vy = (this.rotation.x - this.startRot.x) / this.cfg.dragSensitivity * 0.05;

            if (!isTap && (Math.abs(vx) > 0.005 || Math.abs(vy) > 0.005)) {
                this._startInertia(vx, vy);
            }

            this.startPos = null;
            this.cancelTap = !isTap;

            if (isTap && this.tapTarget && !this.focusedEl) {
                this._openItem(this.tapTarget);
            }
            this.tapTarget = null;

            if (this.cancelTap) setTimeout(() => (this.cancelTap = false), 120);
            if (this.moved) this.lastDragEndAt = performance.now();
            this.moved = false;
            if (this.pointerType === 'touch') this._unlockScroll();
        });

        // Click fallback (mouse)
        main.addEventListener('click', e => {
            if (this.cancelTap) return;
            if (performance.now() - this.lastDragEndAt < 80) return;
            if (this.opening) return;
            const face = e.target.closest('.item__image');
            if (face && !this.focusedEl) this._openItem(face);
        });
    }

    // ── Open item (enlarge tile + show testimonial) ──────────
    _openItem(el) {
        if (this.opening) return;
        this.opening = true;
        this.openStartedAt = performance.now();
        this._lockScroll();

        const parent = el.parentElement;        // .sphere-item
        this.focusedEl = el;

        const offsetX = getDataNumber(parent, 'offsetX', 0);
        const offsetY = getDataNumber(parent, 'offsetY', 0);
        const sizeX = getDataNumber(parent, 'sizeX', 2);
        const sizeY = getDataNumber(parent, 'sizeY', 2);
        const seg = this.cfg.segments;

        const baseRot = computeItemBaseRotation(offsetX, offsetY, sizeX, sizeY, seg);
        const parentY = normalizeAngle(baseRot.rotateY);
        const globalY = normalizeAngle(this.rotation.y);
        let rotY = -(parentY + globalY) % 360;
        if (rotY < -180) rotY += 360;
        const rotX = -baseRot.rotateX - this.rotation.x;

        parent.style.setProperty('--rot-y-delta', `${rotY}deg`);
        parent.style.setProperty('--rot-x-delta', `${rotX}deg`);

        // Reference div to measure real-world tile position
        const refDiv = document.createElement('div');
        refDiv.className = 'item__image item__image--reference';
        refDiv.style.transform = `rotateX(${-baseRot.rotateX}deg) rotateY(${-baseRot.rotateY}deg)`;
        parent.appendChild(refDiv);

        // Force layout
        void refDiv.offsetHeight;

        const tileR = refDiv.getBoundingClientRect();
        const mainR = this.main.getBoundingClientRect();
        const frameR = this.frame.getBoundingClientRect();

        if (!mainR || !frameR || tileR.width <= 0) {
            this.opening = false; this.focusedEl = null;
            parent.removeChild(refDiv); this._unlockScroll();
            return;
        }

        this.originalTilePos = { left: tileR.left, top: tileR.top, width: tileR.width, height: tileR.height };

        el.style.visibility = 'hidden';
        el.style.zIndex = '0';

        // ── Animated enlarged image overlay ──
        // Target final size: exact 3:4 from config
        const CFG_W = parseFloat(this.cfg.openedImageWidth) || 270;
        const CFG_H = parseFloat(this.cfg.openedImageHeight) || 360;

        const overlay = document.createElement('div');
        overlay.className = 'enlarge';

        // Start at tile position (scale trick → smooth origin animation)
        const tileRelL = tileR.left - mainR.left;
        const tileRelT = tileR.top - mainR.top;

        // Final centered position in the viewer
        const finalLeft = (mainR.width - CFG_W) / 2;
        const finalTop = (mainR.height - CFG_H) / 2 - 32; // nudge up slightly for panel

        const easing = `cubic-bezier(0.22, 1, 0.36, 1)`;
        const dur = this.cfg.enlargeTransitionMs;

        overlay.style.cssText = `
            position: absolute;
            left: ${tileRelL}px;
            top:  ${tileRelT}px;
            width:  ${tileR.width}px;
            height: ${tileR.height}px;
            opacity: 0;
            z-index: 30;
            border-radius: ${this.cfg.openedImageBorderRadius};
            overflow: hidden;
            background: transparent;
            will-change: left, top, width, height, opacity;
            transition:
                left    ${dur}ms ${easing},
                top     ${dur}ms ${easing},
                width   ${dur}ms ${easing},
                height  ${dur}ms ${easing},
                opacity ${Math.round(dur * 0.6)}ms ease;
        `;

        const rawSrc = parent.dataset.src || el.querySelector('img')?.src || '';
        const rawAlt = parent.dataset.alt || el.querySelector('img')?.alt || '';
        const img = document.createElement('img');
        img.src = rawSrc;
        img.alt = rawAlt;
        img.onerror = () => {
            const fb = parent.dataset.fallback;
            if (fb && img.src !== fb) img.src = fb;
        };
        img.style.cssText = `
            width: 100%; height: 100%;
            object-fit: cover;
            filter: brightness(0.95) contrast(1.04) saturate(1.1);
            display: block;
        `;
        overlay.appendChild(img);
        this.viewer.appendChild(overlay);

        // Force paint, then animate to final size + position in one shot
        void overlay.getBoundingClientRect();

        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            overlay.style.left = `${finalLeft}px`;
            overlay.style.top = `${finalTop}px`;
            overlay.style.width = `${CFG_W}px`;
            overlay.style.height = `${CFG_H}px`;
            this.root.setAttribute('data-enlarging', 'true');
            // Pause Lenis so gallery open doesn't fight page scroll
            if (window.lenis) window.lenis.stop();
        });

        // After expand animation → attach testimonial panel flush below image
        const onExpanded = (ev) => {
            // Only act on the final geometry transition
            if (ev.propertyName !== 'height' && ev.propertyName !== 'top') return;
            overlay.removeEventListener('transitionend', onExpanded);

            // Current actual position after animation
            const oRect = overlay.getBoundingClientRect();
            const oRelLeft = oRect.left - mainR.left;
            const oRelTop = oRect.top - mainR.top;

            const poolIdx = parseInt(parent.dataset.poolIndex ?? '0', 10);
            const data = this.pool[poolIdx] || this.pool[0];
            const panel = buildTestimonialPanel(data);

            // Panel overlaid INSIDE the image at the bottom — no separate card
            panel.style.cssText = `
                position: absolute;
                bottom: 0; left: 0; right: 0;
                z-index: 5;
            `;

            // Append INSIDE the overlay so it clips with the image border-radius
            overlay.appendChild(panel);
            this._panel = panel;
        };
        overlay.addEventListener('transitionend', onExpanded);
    }

    // ── Close item ───────────────────────────────────────────
    _closeItem() {
        if (performance.now() - this.openStartedAt < 250) return;
        const el = this.focusedEl;
        if (!el) return;

        const parent = el.parentElement;
        const overlay = this.viewer.querySelector('.enlarge');
        if (!overlay) return;

        // Remove testimonial panel
        if (this._panel) { this._panel.remove(); this._panel = null; }

        const refDiv = parent.querySelector('.item__image--reference');
        const origPos = this.originalTilePos;

        if (!origPos) {
            overlay.remove();
            if (refDiv) refDiv.remove();
            parent.style.removeProperty('--rot-y-delta');
            parent.style.removeProperty('--rot-x-delta');
            el.style.visibility = '';
            el.style.zIndex = '0';
            this.focusedEl = null;
            this.root.removeAttribute('data-enlarging');
            this.opening = false;
            return;
        }

        const currentRect = overlay.getBoundingClientRect();
        const rootRect = this.root.getBoundingClientRect();

        // Closing animation clone
        const closing = document.createElement('div');
        closing.className = 'enlarge-closing';
        closing.style.cssText = `
            position: absolute;
            left: ${currentRect.left - rootRect.left}px;
            top:  ${currentRect.top - rootRect.top}px;
            width:  ${currentRect.width}px;
            height: ${currentRect.height}px;
            z-index: 9999;
            border-radius: ${this.cfg.openedImageBorderRadius};
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,.35);
            transition: all ${this.cfg.enlargeTransitionMs}ms ease-out;
            pointer-events: none;
            filter: ${this.cfg.grayscale ? 'grayscale(1)' : 'none'};
        `;
        const closeImg = overlay.querySelector('img');
        if (closeImg) {
            const ci = closeImg.cloneNode();
            ci.style.cssText = 'width:100%;height:100%;object-fit:cover;';
            closing.appendChild(ci);
        }
        overlay.remove();
        this.root.appendChild(closing);

        void closing.getBoundingClientRect();

        const origRelRoot = {
            left: origPos.left - rootRect.left,
            top: origPos.top - rootRect.top,
            width: origPos.width,
            height: origPos.height
        };

        requestAnimationFrame(() => {
            closing.style.left = `${origRelRoot.left}px`;
            closing.style.top = `${origRelRoot.top}px`;
            closing.style.width = `${origRelRoot.width}px`;
            closing.style.height = `${origRelRoot.height}px`;
            closing.style.opacity = '0';
        });

        const cleanup = () => {
            closing.remove();
            this.originalTilePos = null;
            if (refDiv) refDiv.remove();

            parent.style.transition = 'none';
            el.style.transition = 'none';
            parent.style.removeProperty('--rot-y-delta');
            parent.style.removeProperty('--rot-x-delta');

            requestAnimationFrame(() => {
                el.style.visibility = '';
                el.style.opacity = '0';
                el.style.zIndex = '0';
                this.focusedEl = null;
                this.root.removeAttribute('data-enlarging');
                // Resume Lenis scroll after gallery closes
                if (window.lenis) window.lenis.start();

                requestAnimationFrame(() => {
                    parent.style.transition = '';
                    el.style.transition = 'opacity 300ms ease-out';

                    requestAnimationFrame(() => {
                        el.style.opacity = '1';
                        setTimeout(() => {
                            el.style.transition = '';
                            el.style.opacity = '';
                            this.opening = false;
                            if (!this.dragging) this._unlockScroll();
                        }, 300);
                    });
                });
            });
        };
        closing.addEventListener('transitionend', cleanup, { once: true });
    }

    // ── Public: destroy instance ─────────────────────────────
    destroy() {
        this._ro.disconnect();
        this._stopInertia();
        document.body.classList.remove('dg-scroll-lock');
        this.root.innerHTML = '';
    }
}

// ──────────────────────────────────────────────────────────────
// INIT EXPORT — called from app.js
// ──────────────────────────────────────────────────────────────
function initDomeGallery() {
    injectDomeStyles();

    const container = document.getElementById('dome-gallery-root');
    if (!container) {
        console.warn('[DomeGallery] #dome-gallery-root not found in DOM.');
        return null;
    }

    return new DomeGallery(container, TESTIMONIAL_DATA, DOME_CFG);
}

// Expose on window so app.js can call it
window.initDomeGallery = initDomeGallery;
