# Task 1: Scaffold Vite + React + TypeScript + Tailwind Project

**This is the first task of the Placement OS project.** It sets up the entire project foundation.

**Working directory:** `/Users/nikhil/Desktop/Roadmaps`
**Project directory:** Create `placement-os/` inside the working directory.

## Files to Create

- `placement-os/package.json` — exact package.json from the plan (React 18, Vite 5, React Router 6, Zustand 4, Tailwind 3)
- `placement-os/vite.config.ts`
- `placement-os/tsconfig.json`
- `placement-os/tsconfig.node.json`
- `placement-os/tailwind.config.js`
- `placement-os/postcss.config.js`
- `placement-os/index.html`
- `placement-os/src/main.tsx`
- `placement-os/src/index.css`
- `placement-os/src/App.tsx`
- `placement-os/public/favicon.svg`

## Steps

1. Create directories: `mkdir -p placement-os/src placement-os/public`
2. Write all files with exact content from the plan
3. Run `cd placement-os && npm install && npm run dev -- --open`
4. Verify dev server starts
5. Run `git init && git add -A && git commit -m "feat: scaffold Vite + React + TypeScript + Tailwind project"` inside placement-os/

Important: The App.tsx references `./components/Layout` — that component doesn't exist yet (it's built in Task 7). The dev server will show an error because of the missing import. **This is expected.** The placeholder component approach accounts for this. Just make sure the dev server runs.

## Exact File Contents

### placement-os/package.json
```json
{
  "name": "placement-os",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "zustand": "^4.5.4"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.6",
    "typescript": "^5.5.3",
    "vite": "^5.3.4"
  }
}
```

### placement-os/vite.config.ts
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### placement-os/tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"]
}
```

### placement-os/tsconfig.node.json
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["vite.config.ts"]
}
```

### placement-os/tailwind.config.js
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### placement-os/postcss.config.js
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### placement-os/index.html
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Placement OS</title>
  </head>
  <body class="antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### placement-os/src/main.tsx
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
```

### placement-os/src/index.css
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
```

### placement-os/src/App.tsx
```tsx
import { Routes, Route, Navigate } from 'react-router-dom'
// Layout will be built in Task 7 — for now the import will error
// This is expected and will be resolved in a later task

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-full">
    <p className="text-gray-400 text-lg">{title} — Coming Soon</p>
  </div>
)

export default function App() {
  return (
    <Routes>
      <Route element={<Placeholder title="App Shell" />}>
        <Route index element={<Navigate to="/dsa-tracker" replace />} />
        <Route path="/dsa-tracker" element={<Placeholder title="DSA Tracker" />} />
        <Route path="/roadmap" element={<Placeholder title="Full Stack Roadmap" />} />
        <Route path="/dashboard" element={<Placeholder title="Dashboard" />} />
        <Route path="/planner" element={<Placeholder title="Today's Planner" />} />
        <Route path="/calendar" element={<Placeholder title="Study Calendar" />} />
        <Route path="/projects" element={<Placeholder title="Projects" />} />
        <Route path="/subjects" element={<Placeholder title="Core Subjects" />} />
        <Route path="/leetcode" element={<Placeholder title="LeetCode" />} />
        <Route path="/contests" element={<Placeholder title="Contests" />} />
        <Route path="/revision" element={<Placeholder title="Revision" />} />
        <Route path="/notes" element={<Placeholder title="Notes" />} />
        <Route path="/habits" element={<Placeholder title="Habits" />} />
        <Route path="/statistics" element={<Placeholder title="Statistics" />} />
        <Route path="/achievements" element={<Placeholder title="Achievements" />} />
        <Route path="/settings" element={<Placeholder title="Settings" />} />
      </Route>
    </Routes>
  )
}
```

### placement-os/public/favicon.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#6366f1"/>
  <text x="50" y="68" font-size="50" font-weight="bold" fill="white" text-anchor="middle" font-family="system-ui">P</text>
</svg>
```

## Deliverable

After completing all steps, report back:
- Status: DONE, DONE_WITH_CONCERNS, NEEDS_CONTEXT, or BLOCKED
- Git log of the commit(s) made
- Whether npm install and npm run dev succeeded
