---
trigger: always_on
glob:
description: 

1. Always use semantic HTML5 elements (section, article, nav, header, main, footer).
2. Use an 8px spacing grid system for all padding, margin, gap values.
3. All GSAP animations MUST respect prefers-reduced-motion via matchMedia.
4. Use CSS custom properties (variables) for ALL colors, font sizes, and spacing tokens.
5. Use will-change: transform on all GSAP-animated elements; remove after animation completes.
6. Never use setTimeout for animation delays — use GSAP delay parameter only.
7. All images must have width, height, and loading="lazy" (except above-the-fold).
8. Use GSAP ScrollSmoother for all scroll behavior — no CSS scroll-snap.
9. Use Lenis smooth scroll as fallback if ScrollSmoother is unavailable.
10. Never use jQuery. Vanilla JS only.
11. Frame sequence images must be preloaded via JavaScript before scroll animation starts.
12. All sections must be GPU-composited using transform3d and backface-visibility: hidden.
---

