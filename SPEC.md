# SPEC.md — Trackship Logistics Premium Website Specification

**Generated from:** CONTEXT.md predicates  
**Project:** Trackship Logistics Premium Website  
**Type:** premium-website  
**Timeline:** 2 weeks (demo)

---

## 1. DESIGN SYSTEM

### Color Palette (from ui-ux-pro-max)
```css
:root {
  --brand-primary: #1e3a8a;
  --brand-secondary: #0ea5e9;
  --brand-accent: #f59e0b;
  --brand-background: #0f172a;
  --brand-surface: #1e293b;
  --brand-text-primary: #f8fafc;
  --brand-text-secondary: #94a3b8;
}
```

### Typography (from ui-ux-pro-max)
```css
:root {
  --font-display: 'Space Grotesk', sans-serif;
  --font-body: 'DM Sans', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

### Design Mode
- **Mode:** dark
- **Animation Level:** cinematic

---

## 2. TECH STACK (from ui-ux-pro-max)

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14+ (App Router) |
| Styling | Tailwind CSS |
| UI Animation | Framer Motion |
| Scroll Animation | GSAP ScrollTrigger + Lenis |
| 3D/WebGL | React Three Fiber + Drei |
| Shaders | Custom GLSL for frame-merging |
| Hosting | Vercel |

---

## 3. PAGE ARCHITECTURE

### Single Page with Scroll Sections
| Section | ID | Key Components | 3D Features |
|---------|-----|----------------|-------------|
| Hero | #home | HeroContent, Navbar, TruckCanvas | Procedural 3D truck, parallax, frame-merging |
| Services | #services | FeatureGrid | Scroll-triggered animations |
| About | #about | FeatureGrid, Partner Marquee | Scroll camera transitions |
| Stats | #stats | Stats (counter animation) | Pinned section |
| Testimonials | #testimonials | TestimonialCarousel | Auto-play carousel |
| Contact/CTA | #contact | HeroContent, Footer | Frame-merge transition |

---

## 4. COMPONENT SPECIFICATIONS

### VengeanceUI Components (Base Layer)
| Component | Variant | Sections | Customizations |
|-----------|---------|----------|----------------|
| HeroContent | cinematic | Hero | Brand colors, Trackship copy, trust indicators |
| Navbar | Animated | All | Brand colors, logo, WhatsApp CTA |
| FeatureGrid | Staggered | Services | 3 columns, Trackship services |
| TestimonialCarousel | Auto-play | Testimonials | 3 testimonials, 5-star ratings |
| Stats | Count-up | Stats | 4 stats with animated values |
| Footer | Full | Footer | Contact info, social, links |

### Custom 3D Components (Premium Layer)
| Component | Purpose | Technical Details |
|-----------|---------|-------------------|
| TruckCanvas | Procedural 3D truck + scene | R3F + Drei, procedural geometry, GSAP scroll sync |
| ScrollCamera | Camera follows truck path | Smooth lerp, section-based positions |
| ScrollProgressTracker | Tracks scroll for 3D sync | ScrollTrigger proxy, 0-1 progress |
| TruckModel | Procedural truck geometry | Cab, trailer, wheels, lights, logo |

---

## 5. ANIMATION SPECIFICATIONS

### UI Animations (Framer Motion)
- **Entrance:** fadeUp, staggerContainer (0.1s stagger)
- **Hover:** lift, glow, scale (0.2s)
- **Tap:** scale(0.95)
- **Loading:** skeleton, spinner

### Scroll Animations (GSAP + Lenis)
- **Smooth Scroll:** Lenis (lerp: 0.1, duration: 1.2)
- **Trigger:** ScrollTrigger (scrub: 1)
- **Parallax:** 0.3x - 0.5x speed
- **Pin:** Section pinning for stats counters
- **Stagger:** 0.1s stagger for feature grids

### 3D Animations (R3F + Custom Shaders)
- **Truck Drive:** Follows path waypoints based on scroll
- **Wheel Rotation:** Distance-based rotation
- **Camera Follow:** Smooth lerp to section positions
- **Frame Merging:** Cross-dissolve + displacement (shader ready)
- **Scene Transitions:** 800ms, cubic-bezier(0.25, 0.1, 0.25, 1)

### Reduced Motion
- All animations respect `prefers-reduced-motion: reduce`
- Fallback: instant state changes, no parallax, static truck image

---

## 6. PERFORMANCE BUDGET

| Metric | Budget | Measurement |
|--------|--------|-------------|
| LCP | < 2500ms | Web Vitals |
| CLS | < 0.1 | Web Vitals |
| FID | < 100ms | Web Vitals |
| TBT | < 200ms | Lighthouse |
| JS Bundle | < 170kb | webpack-bundle-analyzer |
| CSS Bundle | < 50kb | webpack-bundle-analyzer |
| 3D Bundle | < 500kb | Lazy loaded, gzipped |

---

## 7. 3D / WEBGL SPECIFICATIONS

| Feature | Enabled | Details |
|---------|---------|---------|
| Procedural Truck | true | Cab, trailer, 6 wheels, lights, logo |
| Frame Merging | true | Cross-dissolve + displacement (shader ready) |
| Scene Transitions | true | Camera lerp between section positions |
| Scroll Canvas | true | Truck follows path, camera follows truck |
| Mobile Fallback | static-image | Static SVG on mobile < 768px |
| Shader Complexity | medium | Frame-merge shaders ready |
| Instanced Mesh | false | Procedural geometry only |
| Draco Compression | false | No external models |

---

## 8. ACCESSIBILITY REQUIREMENTS

| Requirement | Standard | Implementation |
|-------------|----------|----------------|
| WCAG Level | AA | Semantic HTML, ARIA labels |
| Reduced Motion | true | CSS media query + JS detection |
| Focus Visible | true | :focus-visible styles on all interactive |
| ARIA Labels | true | All interactive elements labeled |
| Semantic HTML | true | Proper landmarks (nav, main, section, footer) |
| Color Contrast | 4.5:1 | Brand colors tested |

---

## 9. CI / QUALITY GATES

```yaml
stages:
  - drift-guard: "gsd-core gen-context-index --check"
  - design-tokens: "node scripts/validate-design-tokens.js"
  - anti-patterns: "node scripts/lint-anti-patterns.js"
  - performance: "node scripts/perf-budget.js"
  - accessibility: "playwright test --grep=accessibility"
  - e2e: "playwright test"
  - build: "next build"
```

---

## 10. DEPLOYMENT & MAINTENANCE

- **Platform:** Vercel
- **Preview Deployments:** true
- **Edge Functions:** true
- **Support Period:** 30 days
- **Retainer:** none

---

## APPENDIX: TRACEABILITY MATRIX

| Feature | CONTEXT.md Predicate | SPEC.md Section | Component | Test |
|---------|---------------------|-----------------|-----------|------|
| Dark Mode | DESIGN.MODE = "dark" | 1, 4 | All | Visual regression |
| Brand Colors | BRAND.PRIMARY_COLOR | 1, 4 | All | Design token validation |
| Procedural Truck | THREE.FRAME_MERGING | 7 | TruckCanvas | E2E |
| Scroll Sync | ANIMATION.SCROLL_LIBRARY | 5 | GSAP + Lenis | E2E |
| Performance | PERFORMANCE.BUDGET.* | 6 | All | Lighthouse CI |
| Accessibility | A11Y.* | 8 | All | axe-core |

---

**Approval:** This SPEC.md is the single source of truth. All implementation must trace to predicates in CONTEXT.md.