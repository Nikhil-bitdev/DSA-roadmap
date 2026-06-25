# Placement OS — Layout & Theme Redesign

## Changes

### 1. Default to Dark Mode
- `uiStore.ts`: change `theme` default from `'light'` to `'dark'`
- `main.tsx` or init: apply `dark` class on `<html>` on load

### 2. Light Mode → Soft Neutral Tones
- Replace all `gray-*` background/border colors with `stone-*` (warm neutral) in light mode
- Body bg: `stone-50` instead of `gray-50`
- Card bg: `stone-100/80` instead of `gray-100/80`  
- Borders: `stone-200/50` instead of `gray-200/50`
- Text: `stone-900` instead of `gray-900`, `stone-500` instead of `gray-500`
- Dark mode stays with the custom dark palette (`#050506`, `#0a0a0c`)

### 3. Layout Improvements
- Sidebar: solid dark background (no glass) to contrast with content, subtle bottom border glow on active items
- Content area: add a subtle radial gradient background in dark mode (`radial-gradient(ellipse at top, #0a0a0c, #050506)`)
- Increase section gap from `space-y-6` to `space-y-8` on main pages
- Cards: increase padding from `p-6` to `p-8` on dashboard
- Dashboard: make the greeting and countdown cards span different widths (greeting 2/3, countdown 1/3 on desktop)

## Files to Modify

1. `src/store/uiStore.ts`
2. `src/index.css`
3. `src/main.tsx`
4. `src/components/Layout.tsx`
5. `src/components/Sidebar.tsx`
6. `src/pages/Dashboard.tsx`
7. `src/pages/DSATracker.tsx`
8. `src/pages/Roadmap.tsx`
9. `src/pages/Planner.tsx`

## Implementation Details

### uiStore.ts
```ts
import { create } from 'zustand'

interface UIState {
  sidebarOpen: boolean
  theme: 'light' | 'dark'
  toggleSidebar: () => void
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  theme: 'dark',                  // ← changed from 'light' to 'dark'
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleTheme: () =>
    set((s) => {
      const next = s.theme === 'light' ? 'dark' : 'light'
      document.documentElement.classList.toggle('dark', next === 'dark')
      return { theme: next }
    }),
  setTheme: (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    set({ theme })
  },
}))
```

### main.tsx — apply dark class on init
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// Apply dark mode by default
document.documentElement.classList.add('dark')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
```

### index.css — complete replacement

Replace the entire file. The key changes:
- Light mode uses `stone-50` bg, `stone-100/80` glass cards, `stone-200` borders
- Body gets `stone-900` text in light mode
- Dark mode gets a radial gradient body bg instead of flat
- Sidebar uses solid dark bg, no glass

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --accent: #6366f1;
  --accent-light: #818cf8;
  --accent-dark: #4f46e5;
}

body {
  font-family: 'Fira Sans', system-ui, sans-serif;
  @apply bg-stone-50 text-stone-900 dark:text-gray-100 transition-colors duration-300;
}

.dark body {
  background: radial-gradient(ellipse at 50% 0%, #0a0a0c, #050506);
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Fira Code', monospace;
}

@layer components {
  .glass {
    @apply bg-stone-100/80 dark:bg-[#0a0a0c]/90 backdrop-blur-xl border border-stone-200/50 dark:border-[#ffffff14] shadow-lg dark:shadow-[#00000080];
  }
  .glass-hover {
    @apply hover:bg-stone-200/80 dark:hover:bg-[#0a0a0c] transition-colors duration-200;
  }
  .sidebar-glass {
    @apply bg-stone-100 dark:bg-[#030304] border-r border-stone-200/50 dark:border-[#ffffff08];
  }
  .card-stats {
    @apply text-2xl font-bold font-mono;
  }
}

@layer utilities {
  .scrollbar-thin {
    scrollbar-width: thin;
    scrollbar-color: theme('colors.stone.300') transparent;
  }
  .dark .scrollbar-thin {
    scrollbar-color: theme('colors.gray.700') transparent;
  }
}

*:focus-visible {
  @apply outline-none ring-2 ring-indigo-500 ring-offset-2 ring-offset-stone-50 dark:ring-offset-[#050506];
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  @apply bg-stone-300 dark:bg-gray-700 rounded-full;
}
::-webkit-scrollbar-thumb:hover {
  @apply bg-stone-400 dark:bg-gray-600;
}

@layer utilities {
  .shimmer {
    @apply relative overflow-hidden;
  }
  .shimmer::after {
    content: '';
    @apply absolute inset-0 -translate-x-full;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
    animation: shimmer 2s infinite;
  }
  @keyframes shimmer {
    100% { transform: translateX(100%); }
  }
}
```

### Layout.tsx
Add the radial gradient body bg, improve spacing:
```tsx
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useUIStore } from '../store/uiStore'

export default function Layout() {
  const { sidebarOpen } = useUIStore()

  return (
    <div className="min-h-dvh dark:bg-[#050506] transition-colors duration-300">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-indigo-500 focus:text-white focus:rounded-lg">
        Skip to main content
      </a>
      <Sidebar />
      <div role="banner" className="sr-only">Placement OS</div>
      <main id="main-content" className={`transition-all duration-300 min-h-dvh ${sidebarOpen ? 'ml-60' : 'ml-16'}`}>
        <div className="p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
```

### Sidebar.tsx
Use `sidebar-glass` class instead of glass. Stronger active indicator.

### Dashboard.tsx
- Greeting card: `lg:col-span-2` (2/3 width), countdown: `lg:col-span-1` (1/3 width)
- Change grid from `lg:grid-cols-2` to `lg:grid-cols-3` for the top row
- Update `text-gray-*` to `text-stone-*` in light mode. Keep `dark:text-gray-*` unchanged.

### DSATracker.tsx
- Increase section gap from `space-y-3` to `space-y-4`
- Update text colors from `gray-*` to `stone-*`

### Roadmap.tsx
- Increase section gap from `space-y-3` to `space-y-4`
- Update text colors from `gray-*` to `stone-*`

### Planner.tsx
- Update text colors to use stone palette in light mode
- Keep form inputs consistent

## Steps

1. Make ALL changes to ALL files listed above
2. Run `cd placement-os && npx tsc --noEmit`
3. Run `cd placement-os && npx vite build 2>&1`
4. Commit: `git add -A && git commit -m "ui: default dark mode, stone palette for light mode, layout improvements"`

Write report to `.superpowers/sdd/layout-redesign-report.md`. Return DONE, commit hash, tsc, build.
