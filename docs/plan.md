# Local Project Assessment & Roadmap — Prompt Consultants (GKC-inspired)

This document assesses the current local repo state and provides a detailed, phased roadmap to turn the project into a world-class premium website following the guidance in `gkc.md` and `prompt.md`.

Location: `E:\sid\aaaaaa\gkc-clone`

---

## Quick summary of current status (local scan)

- Framework: Next.js (package.json lists `next: 15.2.4`) and React (package.json `react: "^19"`).
- Development install: dependencies were installed locally with `--legacy-peer-deps` (peer conflicts resolved temporarily).
- TypeScript & lint settings: `next.config.mjs` currently disables build-time TypeScript and ESLint checks (`ignoreBuildErrors: true`, `ignoreDuringBuilds: true`) — this reduces safety.
- Image config: `next.config.mjs` sets `images.unoptimized: true` (image optimization disabled).
- Styling: Tailwind is present (Tailwind v4 in devDependencies) and `globals.css` uses CSS variables and Tailwind layers; many components use utility classes.
- UI: A rich `components/ui/*` set exists, with many primitives and shared components. There are also parallax helpers (`parallax-image`, `parallax-text`, `parallax-section`) and `scroll-reveal` present — animations exist but appear component-specific rather than a unified GSAP/ScrollTrigger setup.
- 3D: No Three.js / 3D boiler viewer present in the repo yet.
- Assets: `app/page.tsx` references many raw image files in `/public` (project images). Image naming indicates placeholder stock photography.
- Accessibility & performance: Not yet audited. Global CSS includes custom color variables in OKLCH; there are no explicit accessibility helpers in `next.config.mjs` or build pipeline.

Key risks discovered:
- React 19 + `vaul@0.9.9` peer mismatch (vaul expects react ^16/17/18); currently resolved via `--legacy-peer-deps` but it's fragile.
- Next/Image optimization disabled — performance and Lighthouse scores will suffer.
- TypeScript and ESLint silenced during builds — hides type and lint errors.
- Large or unoptimized image assets may be committed (no clear image optimization pipeline).

---

## What needs to change (high-level list)

1. Dependency & build hygiene
   - Resolve React/vaul compatibility: pin React to 18 or upgrade/remove `vaul` to a React-19-compatible version.
   - Re-enable TypeScript and ESLint checks in CI/local builds; fix errors rather than suppressing them.
   - Lock package versions and use a single package manager runner (pnpm/npm) consistently.

2. Performance & image pipeline
   - Re-enable Next Image optimization (remove `unoptimized: true`) or add a local image optimization pipeline.
   - Convert images to WebP/AVIF; generate responsive `srcset` and use lazy-loading below the fold.
   - Add code splitting / dynamic imports for heavy features (3D viewer, carousel, map).

3. Design system & components
   - Formalize design tokens: colors, spacing scale (8px grid), typography, radii, elevation.
   - Consolidate `components/ui/*` into a documented component library with Storybook or example pages.
   - Replace placeholder imagery with curated, optimized assets.

4. Motion system & flagship UX
   - Choose a single motion approach: GSAP + ScrollTrigger (recommended) and integrate with existing parallax components or replace them.
   - Add consistent motion utilities and reduced-motion support.
   - Implement marquee, counters, reveal patterns, and sticky/pinned sections with performance budgets.

5. 3D Boiler Explorer
   - Add a Three.js/React-Three-Fiber viewer or vanilla Three.js widget, lazy loaded and gated by device/network.
   - Provide mobile fallback (image sequence or simplified UI) and LODs for large models.

6. Accessibility, testing & CI
   - Run automated accessibility checks (axe) and fix critical issues.
   - Add unit tests for components and optional visual regression tests for critical pages.
   - Enforce a CI pipeline: lint, type-check, test, Lighthouse (or at least performance snapshot).

7. Content & SEO
   - Add meta templates, structured data (schema.org) for projects/services, social/Open Graph tags, and sitemap/robots.

---

## Detailed phased roadmap (tasks, rationale, estimates)

Assumptions: one designer + 1–2 frontend devs working locally. Estimates in work-days.

Phase 0 — Prep & local safety checks (1–2 days)
- Tasks:
  - Recreate a local branch for work and add `.env.example`, `.gitignore` rules for large assets — 0.25d
  - Run `npm ci` or `pnpm install` locally and capture errors; prefer resolving peer deps rather than using `--legacy-peer-deps` — 0.5–1d
  - Turn off `ignoreBuildErrors` and `ignoreDuringBuilds` locally, run `next build` and see TypeScript/ESLint failures — 0.25d
- Acceptance:
  - Clean `npm install` locally (or documented exception) and a plan to resolve build errors.

Phase 1 — Design tokens & foundation (2–4 days)
- Tasks:
  - Create `design/tokens.json` and `styles/tokens.css` for colors, spacing (8px scale), radii, shadows and typography — 1d
  - Implement font loading strategy (preconnect, preload important fonts, `font-display: swap`) — 0.5d
  - Refactor `globals.css` to use tokens and a documented theme structure; keep dark mode support — 0.5–1d
- Acceptance:
  - All pages use tokens for spacing and color; CSS variables listed and documented.

Phase 2 — Component library & core pages (4–7 days)
- Tasks:
  - Convert frequently used fragments into documented components (`Header`, `Footer`, `Hero`, `Card`, `Button`, `Stats`, `Marquee`) — 2–3d
  - Add Storybook for local component browsing (optional but recommended) — 1–2d
  - Build page templates (Homepage, About, Services, Contact, Case Studies) using these components — 1–2d
- Acceptance:
  - Components documented and pages assembled from them.

Phase 3 — Motion system & UX polish (4–6 days)
- Tasks:
  - Integrate GSAP + ScrollTrigger and provide a scroller proxy if using Locomotive; add `motion/*` utilities — 1–2d
  - Rework existing parallax components to use the new motion utilities or add fallbacks — 1–2d
  - Add counters, reveals, marquee and small microinteractions across pages — 1–2d
- Acceptance:
  - Motion patterns consistent, reduced-motion honored and performance audited.

Phase 4 — 3D Boiler Explorer (8–12 days)
- Tasks:
  - Source/optimize GLB model(s), create LODs and texture atlases — 2–3d
  - Implement viewer (preferably `react-three-fiber` + `drei` if project uses React components) with stage navigation, labels, and info panel — 4–7d
  - Implement lazy load and mobile fallback — 1–2d
- Acceptance:
  - Viewer loads lazily, interactive on desktop, fallback on mobile, and within performance target.

Phase 5 — Performance, accessibility & QA (3–5 days)
- Tasks:
  - Image conversion to WebP/AVIF, build `srcset` and lazy-load below fold images — 1d
  - Lighthouse run, fix top issues, add caching headers in production config — 1–2d
  - Accessibility fixes from axe and keyboard testing — 1–2d
- Acceptance:
  - Lighthouse >= 90 desktop (goal), no critical accessibility issues.

Phase 6 — Handoff & docs (1–2 days)
- Tasks:
  - Prepare README, styleguide, and CMS/content editing instructions — 0.5–1d
  - Final sign-off run, small bug fixes — 0.5–1d

---

## Concrete technical requirements & checklist (developer-focused)

- Local environment
  - Node 18+ (use the same Node LTS the team picks);
  - Use `npm ci` or `pnpm install` for reproducible installs (document if `--legacy-peer-deps` is necessary temporarily).

- Dependency changes
  - Decide: downgrade React -> 18 or update/remove `vaul`. Document choice.
  - Fix/lock `@types/*` packages to match React/TS versions.

- Next.js configuration
  - Remove `images.unoptimized: true` and configure allowed image domains or local loader.
  - Re-enable Typescript/ESLint build checks and address errors.

- Build & CI
  - Add GitHub Actions (or local CI) with steps: install, build, lint, test, Lighthouse snapshot.

- Assets & images
  - Add `scripts/images` pipeline (sharp) for WebP/AVIF generation and responsive sizes.
  - Keep high-res 3D assets out of git; use `assets/3d` with `.gitignore` and document local placement.

- Motion & 3D
  - Install GSAP, ScrollTrigger and optionally Locomotive (or rely on component parallax); standardize on one approach.
  - Add `three` and `@react-three/fiber` (if using React renderer), or a vanilla Three.js viewer component.

- Accessibility
  - Add `eslint-plugin-jsx-a11y` and run `axe` locally as part of test suite.

- Tests
  - Add jest + react-testing-library for component unit tests; add Storybook + Chromatic or Percy for visual regression (optional).

---

## Immediate next actions (pick one to proceed locally)

1. I resolve the dependency / build hygiene issues locally (recommendation: pin React to 18 OR remove/upgrade `vaul`) and re-enable TypeScript checks. This will reveal real errors to fix — I can do this and report back. (1–2 days)
2. I implement Phase 1 (design tokens + global CSS refactor) and produce a shared token file and a `styles/tokens.css`. (2–3 days)
3. I scaffold the component library and Storybook so we can build pages from components (Phase 2). (3–5 days)

Tell me which immediate action you want me to take locally and I will proceed (I will not push anything remotely). I will continue producing progress updates and update the local `plan.md` as we go.
