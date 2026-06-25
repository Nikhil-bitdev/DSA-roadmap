# Task 11: Polish Theme System and Styling

**Project:** `/Users/nikhil/Desktop/Roadmaps/placement-os`

Update the CSS and Tailwind config with glassmorphism utility classes, custom scrollbar styling, animations, and theme extensions.

## Files to Modify

### 1. `placement-os/src/index.css`

Replace the content with:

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
  @apply bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors duration-300;
}

@layer components {
  .glass {
    @apply bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-lg;
  }
  .glass-hover {
    @apply hover:bg-white/90 dark:hover:bg-gray-900/90 transition-colors duration-200;
  }
}

@layer utilities {
  .scrollbar-thin {
    scrollbar-width: thin;
    scrollbar-color: theme('colors.gray.300') transparent;
  }
  .dark .scrollbar-thin {
    scrollbar-color: theme('colors.gray.700') transparent;
  }
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  @apply bg-gray-300 dark:bg-gray-700 rounded-full;
}
::-webkit-scrollbar-thumb:hover {
  @apply bg-gray-400 dark:bg-gray-600;
}
```

### 2. `placement-os/tailwind.config.js`

Replace the content with:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#6366f1',
          light: '#818cf8',
          dark: '#4f46e5',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
```

## Steps

1. Update `placement-os/src/index.css`
2. Update `placement-os/tailwind.config.js`
3. Run `cd placement-os && npx tsc --noEmit` to verify
4. Run `cd placement-os && npx vite build 2>&1` to verify the build
5. Commit: `git add src/index.css tailwind.config.js && git commit -m "style: add glassmorphism utilities, custom scrollbar, fade-in animation"`

## Deliverable

Report: DONE, commit hash, tsc result, build result.
