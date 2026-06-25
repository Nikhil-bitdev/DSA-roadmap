# Phase 1: Design Foundation

Install framer-motion and recharts, then update the visual foundation.

## Step 1: Install dependencies

```bash
cd /Users/nikhil/Desktop/Roadmaps/placement-os && npm install framer-motion recharts
```

## Step 2: Update tailwind.config.js

Replace the entire file:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        heading: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        premium: {
          bg: '#09090B',
          surface: '#111827',
          card: '#18181B',
          primary: '#6366F1',
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
          muted: '#94A3B8',
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'fade-in-up': 'fadeInUp 0.4s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'count-up': 'countUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.1)' },
          '50%': { boxShadow: '0 0 30px rgba(99, 102, 241, 0.3)' },
        },
      },
    },
  },
  plugins: [],
}
```

## Step 3: Update index.css

Replace with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

:root {
  --accent: #6366F1;
  --accent-light: #818CF8;
  --accent-dark: #4F46E5;
}

body {
  font-family: 'Inter', system-ui, sans-serif;
  @apply bg-stone-50 text-stone-900 dark:bg-[#09090B] dark:text-gray-100 transition-colors duration-300;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Inter', system-ui, sans-serif;
  @apply font-semibold tracking-tight;
}

code, .font-mono, .mono-numbers {
  font-family: 'JetBrains Mono', monospace;
}

@layer components {
  .card-premium {
    @apply bg-white/90 dark:bg-[#18181B]/90 backdrop-blur-xl rounded-2xl border border-stone-200/50 dark:border-[#ffffff08] shadow-sm dark:shadow-[#00000040] transition-all duration-300;
  }
  .card-premium:hover {
    @apply dark:border-[#ffffff12] shadow-md dark:shadow-[#00000060];
  }
  .card-glass {
    @apply bg-white/70 dark:bg-[#18181B]/70 backdrop-blur-2xl rounded-2xl border border-white/40 dark:border-[#ffffff08] shadow-sm dark:shadow-[#00000030];
  }
  .sidebar-item {
    @apply flex items-center gap-3 px-3 py-2 mx-2 rounded-xl text-sm font-medium transition-all duration-200;
  }
  .sidebar-item-active {
    @apply bg-indigo-500/10 text-indigo-400;
  }
  .sidebar-item-inactive {
    @apply text-zinc-500 hover:text-zinc-300 hover:bg-white/5;
  }
  .btn-primary {
    @apply px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 active:scale-[0.98] transition-all duration-150;
  }
  .btn-ghost {
    @apply px-3 py-1.5 rounded-xl text-sm text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-all duration-150;
  }
  .progress-ring {
    @apply rounded-full;
  }
  .stat-value {
    @apply text-2xl font-bold font-mono tracking-tight;
  }
  .section-title {
    @apply text-lg font-semibold text-stone-900 dark:text-white tracking-tight;
  }
  .section-subtitle {
    @apply text-sm text-stone-500 dark:text-zinc-400;
  }
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 4px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  @apply bg-zinc-700 rounded-full;
}
::-webkit-scrollbar-thumb:hover {
  @apply bg-zinc-600;
}

/* Focus */
*:focus-visible {
  @apply outline-none ring-2 ring-indigo-500 ring-offset-2 ring-offset-stone-50 dark:ring-offset-[#09090B];
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Shimmer */
@layer utilities {
  .shimmer {
    @apply relative overflow-hidden;
  }
  .shimmer::after {
    content: '';
    @apply absolute inset-0 -translate-x-full;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
    animation: shimmer 2s infinite;
  }
  @keyframes shimmer {
    100% { transform: translateX(100%); }
  }
}
```

## Step 4: Update Layout.tsx

```tsx
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useUIStore } from '../store/uiStore'

export default function Layout() {
  const { sidebarOpen } = useUIStore()

  return (
    <div className="min-h-dvh bg-stone-50 dark:bg-[#09090B]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-indigo-500 focus:text-white focus:rounded-lg">
        Skip to main content
      </a>
      <Sidebar />
      <div role="banner" className="sr-only">Placement OS</div>
      <main id="main-content" className={`transition-all duration-300 min-h-dvh ${sidebarOpen ? 'ml-60' : 'ml-16'}`}>
        <div className="p-6 lg:p-8 max-w-7xl mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
```

## Step 5: Update Sidebar.tsx

New sidebar with:
- **Logo section** at top with gradient "Placement OS" text
- **Grouped navigation**: 
  - Primary: Dashboard, Planner, Calendar
  - Learning: DSA Tracker, Roadmap, LeetCode, Core Subjects
  - Projects: Projects
  - Management: Revision, Notes, Habits
  - Analytics: Statistics, Achievements, Contests
  - System: Settings
- Each group has a small uppercase label
- Active item has an animated left border indicator (2px solid indigo-500)
- Hover effects on all items
- Theme toggle at bottom
- Collapse/expand button

```tsx
import { NavLink, useLocation } from 'react-router-dom'
import { useUIStore } from '../store/uiStore'
import { motion } from 'framer-motion'

const navGroups = [
  {
    label: 'Main',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
      { to: '/planner', label: "Today's Planner", icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
      { to: '/calendar', label: 'Calendar', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    ],
  },
  {
    label: 'Learning',
    items: [
      { to: '/dsa-tracker', label: 'DSA Tracker', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
      { to: '/roadmap', label: 'Full Stack', icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7' },
      { to: '/leetcode', label: 'LeetCode', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
      { to: '/subjects', label: 'Core Subjects', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    ],
  },
  {
    label: 'Work',
    items: [
      { to: '/projects', label: 'Projects', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z' },
    ],
  },
  {
    label: 'Management',
    items: [
      { to: '/revision', label: 'Revision', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
      { to: '/notes', label: 'Notes', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
      { to: '/habits', label: 'Habits', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { to: '/statistics', label: 'Statistics', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
      { to: '/achievements', label: 'Achievements', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' },
      { to: '/contests', label: 'Contests', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
    ],
  },
]

const activePages = ['/dashboard', '/planner', '/calendar', '/dsa-tracker', '/roadmap', '/projects', '/leetcode', '/subjects', '/revision', '/notes', '/habits', '/statistics', '/achievements', '/contests', '/settings']

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar, theme, toggleTheme } = useUIStore()
  const location = useLocation()

  return (
    <aside className={`fixed top-0 left-0 h-full z-40 flex flex-col bg-white dark:bg-[#09090B] border-r border-stone-200/50 dark:border-[#ffffff08] transition-all duration-300 ${sidebarOpen ? 'w-60' : 'w-16'}`}>
      {/* Logo */}
      <div className="flex items-center justify-between px-4 h-14 border-b border-stone-200/50 dark:border-[#ffffff08]">
        {sidebarOpen && (
          <span className="font-bold text-base bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent tracking-tight">
            Placement OS
          </span>
        )}
        <button onClick={toggleSidebar} className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-white/5 transition-colors" aria-label={sidebarOpen ? 'Collapse' : 'Expand'}>
          <svg className="w-4 h-4 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {sidebarOpen ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 scrollbar-thin">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-3">
            {sidebarOpen && (
              <p className="px-5 text-[10px] font-semibold uppercase tracking-widest text-zinc-400 mb-1.5">{group.label}</p>
            )}
            {group.items.map((item) => {
              const isActive = activePages.includes(item.to) && location.pathname === item.to
              const isDisabled = !activePages.includes(item.to)
              return (
                <NavLink
                  key={item.to}
                  to={isDisabled ? '#' : item.to}
                  onClick={(e) => isDisabled && e.preventDefault()}
                  className={`sidebar-item relative ${isActive ? 'sidebar-item-active' : isDisabled ? 'text-zinc-600 cursor-not-allowed' : 'sidebar-item-inactive'}`}
                >
                  {isActive && (
                    <motion.div layoutId="sidebar-indicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-indigo-500 rounded-full" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                  )}
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.icon} />
                  </svg>
                  {sidebarOpen && <span className="truncate text-sm">{item.label}</span>}
                  {sidebarOpen && isDisabled && <span className="text-[9px] px-1 py-0.5 rounded bg-zinc-800 text-zinc-500 ml-auto uppercase">Soon</span>}
                </NavLink>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Theme toggle */}
      <div className="px-3 py-3 border-t border-stone-200/50 dark:border-[#ffffff08]">
        <button onClick={toggleTheme} className="sidebar-item-inactive w-full sidebar-item" aria-label={theme === 'light' ? 'Dark mode' : 'Light mode'}>
          {theme === 'light' ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
          {sidebarOpen && <span className="text-sm">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>}
        </button>
      </div>
    </aside>
  )
}
```

## Step 6: Also add Inter font import to index.html

Add the Google Fonts link for Inter + JetBrains Mono into index.html <head>:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
```

## Step 7: Update main.tsx to include framer-motion

Keep the existing content but ensure dark class is applied:
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

document.documentElement.classList.add('dark')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
```

## Steps

1. Install deps
2. Update ALL files listed
3. Run `cd placement-os && npx tsc --noEmit`
4. Run `cd placement-os && npx vite build 2>&1`
5. Commit: `git add -A && git commit -m "redesign: foundation — dark palette, Inter font, grouped sidebar with animated indicator, framer-motion + recharts"`

Write report to `.superpowers/sdd/phase1-report.md`. Return DONE, commit hash, tsc, build.
