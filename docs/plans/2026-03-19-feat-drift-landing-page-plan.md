---
title: "feat: Drift marketing landing page (Vite + React + Tailwind + TS)"
type: feat
status: active
date: 2026-03-19
plan_depth: Standard
---

# Drift landing page — implementation plan

## Overview

Build a single-page marketing site for **Drift**, an AI writing assistant for creative professionals, in the **repository root** (no nested app folder). Stack: **Vite**, **React 18**, **TypeScript**, **Tailwind CSS**. Editorial dark-mode aesthetic (Every.to–inspired): monochrome base, one or two accent colors (avoid purple/blue AI clichés), distinctive typography (serif headlines + clean sans body — **not** Inter, Arial, Roboto, or generic system UI fonts). Content is real marketing copy (no lorem ipsum); visuals use **CSS**, **SVG patterns/line art**, and **icons** only (no raster placeholders).

## Problem Statement / Motivation

The workspace is empty aside from git; the deliverable is a runnable static landing that passes `npm install`, `npm run dev`, and `npm run build`, meets accessibility basics, and implements six required sections with responsive layout and subtle motion.

## Proposed Solution

1. **Scaffold** Vite `react-ts`–equivalent config in root: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `postcss.config.js`, `tailwind.config.js`.
2. **Tailwind** theme: dark background tokens, zinc/stone neutrals, accent (e.g. warm amber or muted coral — single family), `fontFamily` for Google fonts: e.g. **Fraunces** or **Libre Baskerville** (headlines) + **Source Sans 3** or **IBM Plex Sans** (body) — verify none are banned list.
3. **Global styles** (`src/index.css`): `@tailwind` directives, `html { scroll-behavior: smooth; }`, base body styles, focus-visible rings for a11y.
4. **Component structure** (all under `src/`):
   - `App.tsx` — composes sections, skip link, `<main>`, footer.
   - `components/Header.tsx` — logo wordmark, nav anchors, optional theme is static dark (no toggle required by spec — dark mode as default design).
   - `components/Hero.tsx` — H1, subhead, primary CTA, **typography-led or SVG line** decorative block (not gradient blob).
   - `components/HowItWorks.tsx` — 3 steps with inline SVG icons.
   - `components/Features.tsx` — 3–4 cards, benefit copy, icons.
   - `components/SocialProof.tsx` — 3 fictional testimonials (name, role, quote).
   - `components/Pricing.tsx` — Free, Pro, Studio tiers; feature lists; **Pro** visually highlighted as recommended.
   - `components/FinalCta.tsx` — closing copy + CTA.
   - `components/ui/` optional small primitives if it reduces duplication (e.g. `Section`, `Container`).
5. **Motion**: CSS transitions on buttons/links; **Intersection Observer** hook `useInView` for subtle `opacity`/`translate` on section entrance (no heavy libraries).
6. **Accessibility**: semantic landmarks (`header`, `main`, `section`, `footer`), single H1, descending headings, `aria-label` on icon-only controls if any, keyboard-focusable CTAs/links.

## Technical Considerations

- **Vite + React + TS**: strict TS, no `any` in public props.
- **Tailwind v3**: content paths `./index.html`, `./src/**/*.{ts,tsx}`.
- **Fonts**: load via `index.html` Google Fonts link or `@import` in CSS (one request path only).
- **Files in root**: user runs commands from repo root; no `drift-app/` subfolder.

## System-Wide Impact

- **Interaction graph**: Static site only; no API, auth, or persistence.
- **Error propagation**: N/A beyond build-time TypeScript.
- **State lifecycle**: Client-only optional observer state; no side effects on unload.
- **Integration tests**: Manual/browser verification per workflow step `test-browser`.

## SpecFlow / user journey (validation)

| Area | Flow |
|------|------|
| Landing | User arrives → scans hero → scrolls sections → reads pricing → clicks CTA (hash or `#` placeholder). |
| Responsive | Nav stacks or simplifies on mobile; grids collapse to single column; touch targets ≥ 44px where applicable. |
| a11y | Screen reader: logical heading order; focus order matches visual order. |

## Acceptance Criteria

- [x] `package.json` scripts: `dev`, `build`, `preview` (optional), `lint` optional.
- [x] `npm install` then `npm run dev` serves the page; `npm run build` exits 0.
- [x] All six sections present: Hero, How it works (3 steps), Features (3–4), Social proof (testimonials), Pricing (2–3 tiers, recommended tier), Final CTA.
- [x] Dark editorial aesthetic; no Inter/Arial/Roboto; no purple/blue gradient hero trope; no placeholder images or lorem ipsum.
- [x] Responsive breakpoints for mobile, tablet, desktop; generous whitespace.
- [x] Subtle hover/focus on interactive elements; smooth scroll; scroll-reveal animations (subtle).
- [x] Semantic HTML and heading hierarchy; basic a11y (labels, focus states).

## Success Metrics

- Production build succeeds without TypeScript errors.
- Lighthouse-style sanity: headings and contrast reasonable on dark background (manual check in browser step).

## Dependencies & Risks

- **Risk**: Font loading FOUC — mitigate with `font-display: swap` and fallbacks that are non-system but acceptable, or preload critical font.
- **Risk**: Over-animation — keep transforms ≤ ~12px and opacity only.

## Implementation sequence (ce:work)

1. Add config files and dependencies.
2. `src/main.tsx`, `src/App.tsx`, `src/index.css`.
3. Implement sections bottom-up or top-down; wire header anchor links.
4. Run `npm run build` and fix TS/Tailwind issues.
5. Run review and browser test workflows.

## Verification

```bash
cd /path/to/repo
npm install
npm run build
npm run dev
```

## Sources & References

- Product copy and structure: user specification (Drift — creative AI writing assistant).
- Vite React TS template conventions: https://vitejs.dev/guide/
