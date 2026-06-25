# Layout & Theme Redesign — Report

## Summary

- **Status**: DONE
- **Commit**: `66c52e7`
- **TypeScript**: `npx tsc --noEmit` — passed (no errors)
- **Build**: `npx vite build` — passed (88 modules, 657ms)

## Changes Made

| # | File | Change |
|---|------|--------|
| 1 | `src/store/uiStore.ts` | Default theme changed from `'light'` to `'dark'` |
| 2 | `src/main.tsx` | `document.documentElement.classList.add('dark')` on init |
| 3 | `src/index.css` | Replaced `gray-*` with `stone-*` palette; radial gradient body in dark mode; added `sidebar-glass` component class; adjusted focus ring offset for stone bg |
| 4 | `src/components/Layout.tsx` | Padding `p-6` → `p-8`; removed `bg-gray-50` (now handled by body) |
| 5 | `src/components/Sidebar.tsx` | Uses `sidebar-glass` class; stronger active state with bottom border glow and shadow; migrated button/label colors to stone |
| 6 | `src/pages/Dashboard.tsx` | Top grid changed to `lg:grid-cols-3`; greeting card `lg:col-span-2`; countdown card `lg:col-span-1`; all cards `p-8`; `text-gray-*` → `text-stone-*`; section gap `space-y-6` → `space-y-8` |
| 7 | `src/pages/DSATracker.tsx` | `text-gray-*` → `text-stone-*`; borders `border-gray-200` → `border-stone-200`; section gap `space-y-3` → `space-y-4` |
| 8 | `src/pages/Roadmap.tsx` | `text-gray-*` → `text-stone-*`; connector line `bg-gray-200` → `bg-stone-200`; overlay bg `white/40` → `stone-50/40`; section gap `space-y-3` → `space-y-4` |
| 9 | `src/pages/Planner.tsx` | All `text-gray-*`/`bg-gray-*`/`border-gray-*` references in light mode changed to `text-stone-*`/`bg-stone-*`/`border-stone-*` |
