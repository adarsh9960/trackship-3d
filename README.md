# Trackship Logistics — Premium Website Demo

**Stack:** Next.js 14 + TypeScript + Tailwind + Framer Motion + GSAP + React Three Fiber  
**Workflow:** Premium Website Workflow (ui-ux-pro-max + gsd-core + VengeanceUI)

---

## 🎯 Three-Pillar Architecture

| Pillar | Source | Purpose |
|--------|--------|---------|
| Design Intelligence | [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 192 palettes, 74 font pairings, 98 UX guidelines |
| Spec-Driven Dev | [gsd-core](https://github.com/open-gsd/gsd-core) | CONTEXT.md predicates, drift-guard CI |
| Animated Components | [VengeanceUI](https://github.com/Ashutoshx7/VengeanceUI) | 50+ production-ready animated components |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Initialize design intelligence (run from project root)
npx uipro init --ai claude --project-type premium-website

# Generate CONTEXT.md index (drift guard)
npx gsd-core gen-context-index --write

# Query design intelligence for this project type
python .claude/skills/ui-ux-pro-max/scripts/search.py "logistics dark premium cinematic" --domain style --json
python .claude/skills/ui-ux-pro-max/scripts/search.py "hero navbar feature" --domain component --json
python .claude/skills/ui-ux-pro-max/scripts/search.py "premium dark scroll" --domain anti-pattern --json

# Start development
npm run dev
```

---

## 📋 Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint check |
| `npm run drift-guard` | Validate CONTEXT.md predicates |
| `npm run validate:design-tokens` | Check design token compliance |
| `npm run lint:anti-patterns` | Check for UI/UX anti-patterns |
| `npm run perf:budget` | Validate performance budgets |
| `npm run a11y:test` | Run accessibility tests |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run analyze` | Bundle analysis |

---

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles + CSS variables
├── components/
│   ├── vengeance/          # VengeanceUI components
│   │   ├── Hero/HeroContent.tsx
│   │   ├── Navbar/Navbar.tsx
│   │   ├── FeatureGrid/FeatureGrid.tsx
│   │   ├── TestimonialCarousel/TestimonialCarousel.tsx
│   │   ├── Stats/Stats.tsx
│   │   └── Footer/Footer.tsx
│   ├── custom-3d/          # Three.js/R3F components
│   │   └── TruckCanvas.tsx # Procedural 3D truck + scroll sync
│   └── layout/             # Layout components
│       └── SectionContainer.tsx
├── lib/
│   ├── design-tokens.ts    # Design tokens (colors, fonts, spacing)
│   ├── gsap-utils.ts       # GSAP + Lenis utilities
│   ├── three-utils.ts      # Three.js/R3F utilities + truck
│   └── utils.ts            # cn() helper
└── scripts/                # Validation scripts
    ├── validate-design-tokens.js
    ├── lint-anti-patterns.js
    └── perf-budget.js
```

---

## ✅ Quality Gates (All Must Pass)

1. **Drift Guard** — CONTEXT.md predicates match implementation
2. **Design Tokens** — No hardcoded colors/fonts
3. **Anti-Patterns** — No ui-ux-pro-max violations
4. **TypeScript** — Strict mode, no `any`
5. **ESLint** — Code quality
6. **Unit Tests** — Component logic
7. **E2E Tests** — Critical user flows
8. **Accessibility** — WCAG AA compliance
9. **Performance** — LCP < 2.5s, CLS < 0.1

---

## 🎨 Design System

- **Colors:** Defined in `src/lib/design-tokens.ts` (from ui-ux-pro-max palette)
- **Fonts:** Display (Space Grotesk) + Body (DM Sans) pairings
- **Animations:** Framer Motion (UI) + GSAP (Scroll) + Three.js (3D)
- **Components:** VengeanceUI base + Custom 3D layer

### Brand Colors (Trackship Logistics)
- **Primary:** `#1e3a8a` (Deep blue - trust, logistics)
- **Secondary:** `#0ea5e9` (Sky blue - technology, tracking)
- **Accent:** `#f59e0b` (Amber - energy, movement)
- **Background:** `#0f172a` (Dark navy - premium dark mode)
- **Surface:** `#1e293b` (Slate - cards, surfaces)

---

## 🌐 3D Truck Hero Section (Cindy Zhu's Scroll Cinematic)

The hero section implements **Cindy Zhu's 7-step scroll cinematic framework**:

1. **Procedural 3D Truck** — Cab, trailer, 6 wheels, lights, Trackship logo
2. **Scroll-Driven Path** — Truck follows waypoints based on scroll progress
3. **Camera Follow** — Smooth lerp between section camera positions
4. **Wheel Rotation** — Distance-based rotation animation
5. **Parallax Layers** — Ground, road, street lights with depth
5. **Frame Merging** — Cross-dissolve + displacement shaders (ready)
6. **Mobile Fallback** — Static SVG on screens < 768px
7. **Reduced Motion** — Full accessibility support

### Truck Path Waypoints
```typescript
const truckPath = [
  { x: -20, y: 0.5, z: 0, rotation: 0 },      // Start (off-screen)
  { x: -10, y: 0.5, z: 0, rotation: 0 },      // Enter hero
  { x: 0, y: 0.5, z: 0, rotation: 0 },        // Center hero
  { x: 5, y: 0.5, z: -3, rotation: -0.3 },    // Turn toward services
  { x: 10, y: 0.5, z: -8, rotation: -0.5 },   // Services section
  { x: 15, y: 0.5, z: -15, rotation: -0.4 },  // About section
  { x: 12, y: 0.5, z: -22, rotation: 0.2 },   // Stats section
  { x: 0, y: 0.5, z: -30, rotation: 0 },      // CTA section
]
```

---

## 🌐 Deployment

- **Platform:** Vercel (preview + production)
- **CI/CD:** GitHub Actions (`.github/workflows/ci.yml`)
- **Preview:** Auto-deploy on PR
- **Production:** Auto-deploy on main branch push

---

## 📚 References

- [Premium Website Workflow Skill](.claude/skills/premium-website-workflow/)
- [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [gsd-core](https://github.com/open-gsd/gsd-core)
- [VengeanceUI](https://github.com/Ashutoshx7/VengeanceUI)
- [Trackship Logistics Source](https://trackshiplogistics.com)
- [Cindy Zhu's Scroll Effect](https://www.instagram.com/p/DasLm6opzIO/)

---

## 📄 License

MIT License — Built for Trackship Logistics demo