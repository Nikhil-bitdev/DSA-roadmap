# Placement OS — UI/UX Polish Pass

Based on UI/UX Pro Max design intelligence, here's what we're improving:

## Issues Found

1. **🚫 Emoji as icons** in Sidebar and nav — violates "No Emoji as Structural Icons" rule
2. **Typography** — no Google Fonts imported, using system stack (Fira Code + Fira Sans recommended for dashboards)
3. **Animation timing** — no consistent easing curve, no stagger entrance, no reduced-motion support
4. **Dark mode palette** — uses gray-950 which is too close to black; need better layered surfaces
5. **Focus states** — no visible focus rings for keyboard navigation
6. **Spacing** — inconsistent gap/rhythm across pages (8dp standard)
7. **React performance** — no memo() on heavy components, no derived state optimization
8. **Accessibility** — no skip link, no aria-live regions, no heading hierarchy enforcement
9. **No SVG icons anywhere** — sidebar uses emoji
10. **No skeleton/loading states** on pages

## Improvements to Implement

### 1. Typography (HIGH visual impact)
- Import Fira Code (headings/mono) + Fira Sans (body) from Google Fonts
- Update tailwind.config.js with the font family
- Apply to body and heading elements

### 2. SVG Icons (HIGH visual impact)
- Replace all emoji in Sidebar.tsx with inline SVG icons (16 simple SVG path icons)
- Use a consistent 20×20px stroke-based icon style
- Remove ALL emoji usage from the codebase

### 3. Animation & Motion (MEDIUM)
- Replace all `transition-all duration-300` with `cubic-bezier(0.16,1,0.3,1)` easing
- Add `animate-fade-in` to cards on all pages
- Add `prefers-reduced-motion` support
- Stagger card entrance (30-50ms delay per item)

### 4. Dark Mode Palette (MEDIUM)
- Refine dark surfaces: bg-elevated `#0a0a0c` for cards, bg-base `#050506` for body, bg-deep `#020203` for sidebar
- Use subtle gradient backgrounds instead of flat gray-950

### 5. Accessibility (HIGH)
- Add visible focus rings (`focus-visible:ring-2 focus-visible:ring-indigo-500`)
- Add `aria-label` to icon buttons
- Add skip-to-content link at top of Layout
- Ensure heading hierarchy (h1 → h2 → h3)

### 6. Layout & Spacing (MEDIUM)
- Apply consistent `gap-4`, `gap-6`, `p-6` rhythm
- Ensure responsive breakpoints on all pages
- Add `min-h-dvh` instead of `min-h-screen`

### 7. React Performance (LOW-MEDIUM)
- Wrap SectionCard, ProblemRow, TechCard in React.memo()
- Memoize filteredSections in DSATracker
- Memoize roadmap calculations in Roadmap

### 8. Loading States (LOW)
- Add skeleton shimmer to Dashboard DSA/Roadmap cards

## Files to Modify

1. `placement-os/index.html` — add Google Fonts link
2. `placement-os/tailwind.config.js` — font families, custom easing
3. `placement-os/src/index.css` — dark mode palette, reduced-motion, focus rings
4. `placement-os/src/components/Sidebar.tsx` — SVG icons, aria-labels
5. `placement-os/src/components/Layout.tsx` — skip link, main landmark
6. `placement-os/src/components/SectionCard.tsx` — memo, fade-in, aria
7. `placement-os/src/components/ProblemRow.tsx` — memo, aria
8. `placement-os/src/components/TechCard.tsx` — memo, aria
9. `placement-os/src/components/ProgressBar.tsx` — memo
10. `placement-os/src/pages/DSATracker.tsx` — memo derived state
11. `placement-os/src/pages/Roadmap.tsx` — memo derived state
12. `placement-os/src/pages/Dashboard.tsx` — skeleton states
13. `placement-os/src/pages/Planner.tsx` — spacing polish
