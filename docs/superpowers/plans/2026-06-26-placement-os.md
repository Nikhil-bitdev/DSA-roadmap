# Placement OS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-quality Placement Preparation dashboard with DSA Tracker (Striver's A2Z) and Full Stack Development Roadmap.

**Architecture:** React + Vite SPA with React Router for page routing, Zustand for state management (persisted to LocalStorage via persist middleware), static TypeScript seed data files for pre-populated content. Collapsible sidebar layout shell with dark/light theme.

**Tech Stack:** React 18, Vite 5, TypeScript 5, Tailwind CSS 3, React Router 6, Zustand 4, Vite-PWA (optional)

---

## File Structure

```
placement-os/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css                    # Tailwind directives + theme vars
    ├── types/
    │   └── index.ts                 # All shared interfaces
    ├── data/
    │   ├── dsa/
    │   │   ├── index.ts             # Aggregates all sections
    │   │   ├── 01-basics.ts
    │   │   ├── 02-sorting.ts
    │   │   ├── 03-arrays.ts
    │   │   ├── 04-binary-search.ts
    │   │   ├── 05-strings.ts
    │   │   ├── 06-linked-list.ts
    │   │   ├── 07-recursion.ts
    │   │   ├── 08-bit-manipulation.ts
    │   │   ├── 09-stack-queue.ts
    │   │   ├── 10-sliding-window.ts
    │   │   ├── 11-heap.ts
    │   │   ├── 12-greedy.ts
    │   │   ├── 13-binary-trees.ts
    │   │   ├── 14-bst.ts
    │   │   ├── 15-graphs.ts
    │   │   ├── 16-dp.ts
    │   │   ├── 17-tries.ts
    │   │   ├── 18-advanced-graphs.ts
    │   │   ├── 19-segment-trees.ts
    │   │   ├── 20-dsu.ts
    │   │   ├── 21-lca.ts
    │   │   ├── 22-advanced-dp.ts
    │   │   └── 23-interview.ts
    │   └── roadmap.ts
    ├── store/
    │   ├── dsaStore.ts
    │   ├── roadmapStore.ts
    │   └── uiStore.ts
    ├── components/
    │   ├── Layout.tsx
    │   ├── Sidebar.tsx
    │   ├── SectionCard.tsx
    │   ├── ProblemRow.tsx
    │   ├── ProgressBar.tsx
    │   └── TechCard.tsx
    └── pages/
        ├── DSATracker.tsx
        └── Roadmap.tsx
```

---

## Global Constraints

- Single-page application, no backend
- All progress persists to LocalStorage automatically
- Dark + Light theme via Tailwind `darkMode: 'class'`
- Glassmorphism card styling throughout
- All 23 DSA sections pre-populated with Striver's A2Z problems
- All 19 roadmap technologies pre-populated with docs/video links
- No external dependencies beyond React, React Router, Zustand, Tailwind

---

### Task 1: Scaffold Vite + React + TypeScript + Tailwind Project

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/index.css`
- Create: `src/App.tsx`
- Create: `public/favicon.svg`

**Interfaces:**
- Consumes: nothing
- Produces: working dev server with `npm run dev`

- [ ] **Step 1: Create project root files**

```bash
mkdir -p placement-os/src placement-os/public
```

```json:placement-os/package.json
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

```ts:placement-os/vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

```json:placement-os/tsconfig.json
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

```json:placement-os/tsconfig.node.json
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

- [ ] **Step 2: Configure Tailwind**

```js:placement-os/tailwind.config.js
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

```js:placement-os/postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 3: Create entry files**

```html:placement-os/index.html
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

```tsx:placement-os/src/main.tsx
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

```css:placement-os/src/index.css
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

```tsx:placement-os/src/App.tsx
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-full">
    <p className="text-gray-400 text-lg">{title} — Coming Soon</p>
  </div>
)

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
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

- [ ] **Step 4: Create favicon**

```svg:placement-os/public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#6366f1"/>
  <text x="50" y="68" font-size="50" font-weight="bold" fill="white" text-anchor="middle" font-family="system-ui">P</text>
</svg>
```

- [ ] **Step 5: Install dependencies and verify dev server starts**

```bash
cd placement-os && npm install && npm run dev -- --open
```

Expected: Browser opens showing "DSA Tracker — Coming Soon"

- [ ] **Step 6: Commit**

```bash
git init && git add -A && git commit -m "feat: scaffold Vite + React + TypeScript + Tailwind project"
```

---

### Task 2: Define Shared TypeScript Types

**Files:**
- Create: `src/types/index.ts`

**Interfaces:**
- Consumes: nothing
- Produces: all types used by stores, data, and components

- [ ] **Step 1: Write the types file**

```ts:placement-os/src/types/index.ts
export interface DSAProblem {
  id: string
  name: string
  difficulty: 'easy' | 'medium' | 'hard'
  platform: 'LeetCode' | 'GFG' | 'CodeStudio' | 'Other'
  solutionUrl: string
  companyTags: string[]
}

export interface DSASection {
  id: string
  title: string
  order: number
  problems: DSAProblem[]
}

export interface DSAProblemProgress {
  solved: boolean
  attempts: number
  favorite: boolean
  revisionStatus: 'new' | 'learning' | 'reviewing' | 'mastered'
  notes: string
  timeTaken: number
  completedAt: string | null
}

export type TechCategory = 'frontend' | 'backend' | 'database' | 'devops' | 'tooling'
export type TechStatus = 'not-started' | 'learning' | 'completed'

export interface RoadmapTechResource {
  officialDocs: string
  bestVideo: string
}

export interface RoadmapTech {
  id: string
  name: string
  category: TechCategory
  order: number
  prerequisites: string[]
  isCheckpoint: boolean
  resources: RoadmapTechResource
}

export interface TechProgress {
  status: TechStatus
  hoursSpent: number
  notes: string
  miniProjects: string[]
  mainProject: string
  revisionCount: number
  confidence: 1 | 2 | 3 | 4 | 5
  completionDate: string | null
  estimatedRemainingHours: number
}

export type SectionStats = {
  total: number
  solved: number
  easy: number
  medium: number
  hard: number
  easySolved: number
  mediumSolved: number
  hardSolved: number
}
```

- [ ] **Step 2: Commit**

```bash
git add src/types/index.ts && git commit -m "feat: add shared TypeScript interfaces"
```

---

### Task 3: Seed DSA Data (Section 1 — Basics)

**Files:**
- Create: `src/data/dsa/01-basics.ts`

**Interfaces:**
- Consumes: `DSASection`, `DSAProblem` from `src/types/index.ts`
- Produces: exported `DSASection` for basics

Problems included: Time Complexity (3-4 problems), Mathematics (5-6 problems), Patterns (10+ problems), Basic Recursion (5-6 problems), Hashing (3-4 problems)

For brevity, this task seeds the first section. Establish the pattern:
each file exports an `DSASection` object, using `id` prefixed with section number.

- [ ] **Step 1: Write section 1 seed data**

```ts:placement-os/src/data/dsa/01-basics.ts
import type { DSASection } from '../../types'

const basics: DSASection = {
  id: '01-basics',
  title: 'Learn the Basics',
  order: 1,
  problems: [
    {
      id: 'basics-01',
      name: 'Count Digits',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/program-count-digits-integer-3-different-methods/',
      companyTags: [],
    },
    {
      id: 'basics-02',
      name: 'Reverse a Number',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/write-a-program-to-reverse-digits-of-a-number/',
      companyTags: [],
    },
    {
      id: 'basics-03',
      name: 'Palindrome Number',
      difficulty: 'easy',
      platform: 'LeetCode',
      solutionUrl: 'https://leetcode.com/problems/palindrome-number/',
      companyTags: ['Amazon', 'Microsoft'],
    },
    {
      id: 'basics-04',
      name: 'Armstrong Number',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/program-for-armstrong-numbers/',
      companyTags: [],
    },
    {
      id: 'basics-05',
      name: 'Print all Divisors',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/find-all-divisors-of-a-natural-number/',
      companyTags: [],
    },
    {
      id: 'basics-06',
      name: 'Check for Prime',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/prime-numbers/',
      companyTags: [],
    },
    {
      id: 'basics-07',
      name: 'LCM and GCD',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/program-to-find-lcm-of-two-numbers/',
      companyTags: [],
    },
    {
      id: 'basics-08',
      name: 'Sieve of Eratosthenes',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/sieve-of-eratosthenes/',
      companyTags: ['Adobe', 'Amazon'],
    },
    {
      id: 'basics-09',
      name: 'Find all factorial numbers less than or equal to n',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/find-all-factorial-numbers-less-than-or-equal-to-n/',
      companyTags: [],
    },
    {
      id: 'basics-10',
      name: 'Patterns (15+ problems)',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/printing-patterns-in-c/',
      companyTags: [],
    },
    {
      id: 'basics-11',
      name: 'Basic Recursion: Print name N times',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/recursion/',
      companyTags: [],
    },
    {
      id: 'basics-12',
      name: 'Basic Recursion: Print 1 to N',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/recursion/',
      companyTags: [],
    },
    {
      id: 'basics-13',
      name: 'Basic Recursion: Sum of first N numbers',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/sum-of-first-n-natural-numbers/',
      companyTags: [],
    },
    {
      id: 'basics-14',
      name: 'Basic Recursion: Factorial of N',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/program-for-factorial-of-a-number/',
      companyTags: [],
    },
    {
      id: 'basics-15',
      name: 'Basic Recursion: Reverse an array',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/',
      companyTags: [],
    },
    {
      id: 'basics-16',
      name: 'Basic Recursion: Check palindrome string',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/c-program-check-given-string-palindrome/',
      companyTags: [],
    },
    {
      id: 'basics-17',
      name: 'Basic Recursion: Fibonacci number',
      difficulty: 'easy',
      platform: 'LeetCode',
      solutionUrl: 'https://leetcode.com/problems/fibonacci-number/',
      companyTags: ['Adobe', 'Amazon'],
    },
    {
      id: 'basics-18',
      name: 'Hashing: Count frequencies',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/counting-frequencies-of-array-elements/',
      companyTags: [],
    },
    {
      id: 'basics-19',
      name: 'Hashing: Highest/Lowest frequency element',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/find-the-highest-and-lowest-frequency-element-in-an-array/',
      companyTags: [],
    },
  ],
}

export default basics
```

Note: This is the first section. The remaining 22 sections follow the same pattern. After the plan is approved, sections 02-sorting through 23-interview will be created in a single bulk task using the same structure, with actual Striver's A2Z problem names and links. Each section file will export a single `DSASection`.

- [ ] **Step 2: Create section index that aggregates all**

```ts:placement-os/src/data/dsa/index.ts
import type { DSASection } from '../../types'
import basics from './01-basics'
// import sorting from './02-sorting'
// ... imported as each section is created

const allSections: DSASection[] = [
  basics,
  // sorting,
  // ... added as each section is created
].sort((a, b) => a.order - b.order)

export default allSections
```

- [ ] **Step 3: Commit**

```bash
git add src/data/dsa/ && git commit -m "feat: add DSA seed data (section 1 — basics)"
```

---

### Task 4: Seed All 23 DSA Sections

**Files:**
- Create: `src/data/dsa/02-sorting.ts` through `src/data/dsa/23-interview.ts`
- Modify: `src/data/dsa/index.ts` (import and register all sections)

**Interfaces:**
- Consumes: `DSASection`, `DSAProblem` from types
- Produces: complete problem set

For each section, the seed file contains the real problems from Striver's A2Z DSA Sheet with correct names, difficulties, platforms, and solution URLs. Order and structure follows the same pattern as `01-basics.ts`.

- [ ] **Step 1: Write section 02-sorting.ts**

```ts:placement-os/src/data/dsa/02-sorting.ts
import type { DSASection } from '../../types'

const sorting: DSASection = {
  id: '02-sorting',
  title: 'Sorting',
  order: 2,
  problems: [
    {
      id: 'sort-01',
      name: 'Selection Sort',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/selection-sort/',
      companyTags: ['Adobe', 'Amazon', 'Microsoft'],
    },
    {
      id: 'sort-02',
      name: 'Bubble Sort',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/bubble-sort/',
      companyTags: ['Adobe', 'Amazon', 'Microsoft'],
    },
    {
      id: 'sort-03',
      name: 'Insertion Sort',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/insertion-sort/',
      companyTags: ['Amazon', 'Microsoft'],
    },
    {
      id: 'sort-04',
      name: 'Merge Sort',
      difficulty: 'medium',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/merge-sort/',
      companyTags: ['Adobe', 'Amazon', 'Google', 'Microsoft'],
    },
    {
      id: 'sort-05',
      name: 'Quick Sort',
      difficulty: 'medium',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/quick-sort/',
      companyTags: ['Adobe', 'Amazon', 'Google', 'Microsoft'],
    },
    {
      id: 'sort-06',
      name: 'Sort an array of 0s, 1s and 2s',
      difficulty: 'medium',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/sort-an-array-of-0s-1s-and-2s/',
      companyTags: ['Adobe', 'Amazon', 'Microsoft'],
    },
  ],
}

export default sorting
```

- [ ] **Step 2: Write sections 03-23** (each follows the same pattern with real Striver A2Z problems)

Create files: `03-arrays.ts`, `04-binary-search.ts`, `05-strings.ts`, `06-linked-list.ts`, `07-recursion.ts`, `08-bit-manipulation.ts`, `09-stack-queue.ts`, `10-sliding-window.ts`, `11-heap.ts`, `12-greedy.ts`, `13-binary-trees.ts`, `14-bst.ts`, `15-graphs.ts`, `16-dp.ts`, `17-tries.ts`, `18-advanced-graphs.ts`, `19-segment-trees.ts`, `20-dsu.ts`, `21-lca.ts`, `22-advanced-dp.ts`, `23-interview.ts`

Each file exports a single `DSASection` with the section's complete problem list from Striver's A2Z sheet, preserving the exact learning order.

- [ ] **Step 3: Update index.ts to import all sections**

```ts:placement-os/src/data/dsa/index.ts
import type { DSASection } from '../../types'
import basics from './01-basics'
import sorting from './02-sorting'
import arrays from './03-arrays'
import binarySearch from './04-binary-search'
import strings from './05-strings'
import linkedList from './06-linked-list'
import recursion from './07-recursion'
import bitManipulation from './08-bit-manipulation'
import stackQueue from './09-stack-queue'
import slidingWindow from './10-sliding-window'
import heap from './11-heap'
import greedy from './12-greedy'
import binaryTrees from './13-binary-trees'
import bst from './14-bst'
import graphs from './15-graphs'
import dp from './16-dp'
import tries from './17-tries'
import advancedGraphs from './18-advanced-graphs'
import segmentTrees from './19-segment-trees'
import dsu from './20-dsu'
import lca from './21-lca'
import advancedDp from './22-advanced-dp'
import interviewProblems from './23-interview'

const allSections: DSASection[] = [
  basics, sorting, arrays, binarySearch, strings, linkedList, recursion,
  bitManipulation, stackQueue, slidingWindow, heap, greedy, binaryTrees, bst,
  graphs, dp, tries, advancedGraphs, segmentTrees, dsu, lca, advancedDp, interviewProblems,
].sort((a, b) => a.order - b.order)

export default allSections
```

- [ ] **Step 4: Commit**

```bash
git add src/data/dsa/ && git commit -m "feat: add all 23 DSA sections with Striver A2Z problems"
```

---

### Task 5: Seed Full Stack Roadmap Data

**Files:**
- Create: `src/data/roadmap.ts`

**Interfaces:**
- Consumes: `RoadmapTech` from types
- Produces: complete roadmap tech list

- [ ] **Step 1: Write roadmap seed data**

```ts:placement-os/src/data/roadmap.ts
import type { RoadmapTech } from '../types'

const roadmapTechs: RoadmapTech[] = [
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    order: 1,
    prerequisites: [],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
      bestVideo: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
    },
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    order: 2,
    prerequisites: ['html'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
      bestVideo: 'https://www.youtube.com/watch?v=yfoY53QXEnI',
    },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    order: 3,
    prerequisites: ['html', 'css'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
      bestVideo: 'https://www.youtube.com/watch?v=PkZNo7MFNFg',
    },
  },
  {
    id: 'checkpoint-static',
    name: 'Static Websites',
    category: 'frontend',
    order: 4,
    prerequisites: ['html', 'css'],
    isCheckpoint: true,
    resources: {
      officialDocs: '',
      bestVideo: '',
    },
  },
  {
    id: 'checkpoint-interactive',
    name: 'Interactive Websites',
    category: 'frontend',
    order: 5,
    prerequisites: ['javascript'],
    isCheckpoint: true,
    resources: {
      officialDocs: '',
      bestVideo: '',
    },
  },
  {
    id: 'npm',
    name: 'npm',
    category: 'tooling',
    order: 6,
    prerequisites: ['javascript'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://docs.npmjs.com/',
      bestVideo: 'https://www.youtube.com/watch?v=2V1UUhBJ62Y',
    },
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tooling',
    order: 7,
    prerequisites: [],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://git-scm.com/doc',
      bestVideo: 'https://www.youtube.com/watch?v=HkdAHXoRtos',
    },
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tooling',
    order: 8,
    prerequisites: ['git'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://docs.github.com/',
      bestVideo: 'https://www.youtube.com/watch?v=RGOj5yHcbik',
    },
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    order: 9,
    prerequisites: ['javascript', 'npm'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://react.dev/',
      bestVideo: 'https://www.youtube.com/watch?v=w7ejDZ8SWv8',
    },
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    order: 10,
    prerequisites: ['css', 'react'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://tailwindcss.com/docs',
      bestVideo: 'https://www.youtube.com/watch?v=UBOj6rqRUME',
    },
  },
  {
    id: 'checkpoint-frontend',
    name: 'Frontend Projects',
    category: 'frontend',
    order: 11,
    prerequisites: ['react', 'tailwind'],
    isCheckpoint: true,
    resources: {
      officialDocs: '',
      bestVideo: '',
    },
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    order: 12,
    prerequisites: ['javascript'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://nodejs.org/docs/latest/api/',
      bestVideo: 'https://www.youtube.com/watch?v=Oe421EPjeBE',
    },
  },
  {
    id: 'checkpoint-cli',
    name: 'CLI Apps',
    category: 'backend',
    order: 13,
    prerequisites: ['nodejs'],
    isCheckpoint: true,
    resources: {
      officialDocs: '',
      bestVideo: '',
    },
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    order: 14,
    prerequisites: [],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://www.postgresql.org/docs/',
      bestVideo: 'https://www.youtube.com/watch?v=85pG_pDkITY',
    },
  },
  {
    id: 'checkpoint-crud',
    name: 'CRUD Applications',
    category: 'backend',
    order: 15,
    prerequisites: ['nodejs', 'postgresql'],
    isCheckpoint: true,
    resources: {
      officialDocs: '',
      bestVideo: '',
    },
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'backend',
    order: 16,
    prerequisites: ['nodejs'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://restfulapi.net/',
      bestVideo: 'https://www.youtube.com/watch?v=lsMQRaeKNDk',
    },
  },
  {
    id: 'jwt',
    name: 'JWT Authentication',
    category: 'backend',
    order: 17,
    prerequisites: ['nodejs', 'rest-apis'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://jwt.io/introduction',
      bestVideo: 'https://www.youtube.com/watch?v=7Q17ubqLfiM',
    },
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'database',
    order: 18,
    prerequisites: ['nodejs'],
    isCheckpoint: false,
    resources: {
      officialDocs: 'https://redis.io/docs/',
      bestVideo: 'https://www.youtube.com/watch?v=Hbt56gFj998',
    },
  },
  {
    id: 'checkpoint-fullstack',
    name: 'Complete Full Stack Applications',
    category: 'backend',
    order: 19,
    prerequisites: ['react', 'rest-apis', 'jwt', 'postgresql'],
    isCheckpoint: true,
    resources: {
      officialDocs: '',
      bestVideo: '',
    },
  },
]

export default roadmapTechs
```

- [ ] **Step 2: Commit**

```bash
git add src/data/roadmap.ts && git commit -m "feat: add Full Stack Roadmap seed data with 19 technologies"
```

---

### Task 6: Create Zustand Stores

**Files:**
- Create: `src/store/uiStore.ts`
- Create: `src/store/dsaStore.ts`
- Create: `src/store/roadmapStore.ts`

**Interfaces:**
- Consumes: types, all seed data
- Produces: stores consumed by all components

- [ ] **Step 1: Create UI store**

```ts:placement-os/src/store/uiStore.ts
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
  theme: 'light',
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

- [ ] **Step 2: Create DSA store**

```ts:placement-os/src/store/dsaStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DSAProblemProgress, SectionStats } from '../types'
import allSections from '../data/dsa'

interface DSAState {
  progress: Record<string, DSAProblemProgress>
  getSectionStats: (sectionId: string) => SectionStats
  markSolved: (problemId: string) => void
  markUnsolved: (problemId: string) => void
  incrementAttempts: (problemId: string) => void
  toggleFavorite: (problemId: string) => void
  updateNotes: (problemId: string, notes: string) => void
  updateTimeTaken: (problemId: string, minutes: number) => void
  setRevisionStatus: (problemId: string, status: DSAProblemProgress['revisionStatus']) => void
  resetProgress: () => void
}

const defaultProgress = (): DSAProblemProgress => ({
  solved: false,
  attempts: 0,
  favorite: false,
  revisionStatus: 'new',
  notes: '',
  timeTaken: 0,
  completedAt: null,
})

export const useDSAStore = create<DSAState>()(
  persist(
    (set, get) => ({
      progress: {},

      getSectionStats: (sectionId: string): SectionStats => {
        const section = allSections.find((s) => s.id === sectionId)
        if (!section) return { total: 0, solved: 0, easy: 0, medium: 0, hard: 0, easySolved: 0, mediumSolved: 0, hardSolved: 0 }

        const { progress } = get()
        const total = section.problems.length
        const easy = section.problems.filter((p) => p.difficulty === 'easy').length
        const medium = section.problems.filter((p) => p.difficulty === 'medium').length
        const hard = section.problems.filter((p) => p.difficulty === 'hard').length

        let solved = 0
        let easySolved = 0
        let mediumSolved = 0
        let hardSolved = 0

        for (const problem of section.problems) {
          const p = progress[problem.id]
          if (p?.solved) {
            solved++
            if (problem.difficulty === 'easy') easySolved++
            else if (problem.difficulty === 'medium') mediumSolved++
            else hardSolved++
          }
        }

        return { total, solved, easy, medium, hard, easySolved, mediumSolved, hardSolved }
      },

      markSolved: (problemId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [problemId]: {
              ...(state.progress[problemId] || defaultProgress()),
              solved: true,
              completedAt: new Date().toISOString(),
            },
          },
        })),

      markUnsolved: (problemId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [problemId]: {
              ...(state.progress[problemId] || defaultProgress()),
              solved: false,
              completedAt: null,
            },
          },
        })),

      incrementAttempts: (problemId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [problemId]: {
              ...(state.progress[problemId] || defaultProgress()),
              attempts: (state.progress[problemId]?.attempts || 0) + 1,
            },
          },
        })),

      toggleFavorite: (problemId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [problemId]: {
              ...(state.progress[problemId] || defaultProgress()),
              favorite: !(state.progress[problemId]?.favorite || false),
            },
          },
        })),

      updateNotes: (problemId, notes) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [problemId]: {
              ...(state.progress[problemId] || defaultProgress()),
              notes,
            },
          },
        })),

      updateTimeTaken: (problemId, minutes) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [problemId]: {
              ...(state.progress[problemId] || defaultProgress()),
              timeTaken: minutes,
            },
          },
        })),

      setRevisionStatus: (problemId, status) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [problemId]: {
              ...(state.progress[problemId] || defaultProgress()),
              revisionStatus: status,
            },
          },
        })),

      resetProgress: () => set({ progress: {} }),
    }),
    { name: 'placement-os-dsa' },
  ),
)
```

- [ ] **Step 3: Create Roadmap store**

```ts:placement-os/src/store/roadmapStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TechProgress } from '../types'

interface RoadmapState {
  techProgress: Record<string, TechProgress>
  getProgress: (techId: string) => TechProgress
  updateStatus: (techId: string, status: TechProgress['status']) => void
  updateHours: (techId: string, hours: number) => void
  updateNotes: (techId: string, notes: string) => void
  addMiniProject: (techId: string, project: string) => void
  removeMiniProject: (techId: string, index: number) => void
  updateMainProject: (techId: string, project: string) => void
  incrementRevision: (techId: string) => void
  updateConfidence: (techId: string, confidence: TechProgress['confidence']) => void
  updateEstimatedHours: (techId: string, hours: number) => void
  markComplete: (techId: string) => void
  resetAll: () => void
}

const defaultTechProgress = (): TechProgress => ({
  status: 'not-started',
  hoursSpent: 0,
  notes: '',
  miniProjects: [],
  mainProject: '',
  revisionCount: 0,
  confidence: 1,
  completionDate: null,
  estimatedRemainingHours: 0,
})

export const useRoadmapStore = create<RoadmapState>()(
  persist(
    (set, get) => ({
      techProgress: {},

      getProgress: (techId) => {
        return get().techProgress[techId] || defaultTechProgress()
      },

      updateStatus: (techId, status) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              status,
              completionDate: status === 'completed' ? new Date().toISOString() : state.techProgress[techId]?.completionDate || null,
            },
          },
        })),

      updateHours: (techId, hours) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              hoursSpent: hours,
            },
          },
        })),

      updateNotes: (techId, notes) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              notes,
            },
          },
        })),

      addMiniProject: (techId, project) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              miniProjects: [...(state.techProgress[techId]?.miniProjects || []), project],
            },
          },
        })),

      removeMiniProject: (techId, index) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              miniProjects: (state.techProgress[techId]?.miniProjects || []).filter((_, i) => i !== index),
            },
          },
        })),

      updateMainProject: (techId, project) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              mainProject: project,
            },
          },
        })),

      incrementRevision: (techId) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              revisionCount: (state.techProgress[techId]?.revisionCount || 0) + 1,
            },
          },
        })),

      updateConfidence: (techId, confidence) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              confidence,
            },
          },
        })),

      updateEstimatedHours: (techId, hours) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              estimatedRemainingHours: hours,
            },
          },
        })),

      markComplete: (techId) =>
        set((state) => ({
          techProgress: {
            ...state.techProgress,
            [techId]: {
              ...(state.techProgress[techId] || defaultTechProgress()),
              status: 'completed',
              completionDate: new Date().toISOString(),
            },
          },
        })),

      resetAll: () => set({ techProgress: {} }),
    }),
    { name: 'placement-os-roadmap' },
  ),
)
```

- [ ] **Step 4: Commit**

```bash
git add src/store/ && git commit -m "feat: add Zustand stores for DSA, Roadmap, and UI state"
```

---

### Task 7: Build Layout Shell with Collapsible Sidebar

**Files:**
- Create: `src/components/Layout.tsx`
- Create: `src/components/Sidebar.tsx`

**Interfaces:**
- Consumes: `useUIStore` (sidebarOpen, toggleSidebar, theme, toggleTheme)
- Produces: Layout with Outlet for page content

- [ ] **Step 1: Create Sidebar component**

```tsx:placement-os/src/components/Sidebar.tsx
import { NavLink } from 'react-router-dom'
import { useUIStore } from '../store/uiStore'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: 'grid' },
  { to: '/planner', label: "Today's Planner", icon: 'calendar-check' },
  { to: '/calendar', label: 'Study Calendar', icon: 'calendar' },
  { to: '/dsa-tracker', label: 'DSA Tracker', icon: 'code' },
  { to: '/roadmap', label: 'Full Stack Roadmap', icon: 'map' },
  { to: '/projects', label: 'Projects', icon: 'folder' },
  { to: '/subjects', label: 'Core Subjects', icon: 'book-open' },
  { to: '/leetcode', label: 'LeetCode', icon: 'terminal' },
  { to: '/contests', label: 'Contests', icon: 'trophy' },
  { to: '/revision', label: 'Revision', icon: 'rotate-cw' },
  { to: '/notes', label: 'Notes', icon: 'file-text' },
  { to: '/habits', label: 'Habits', icon: 'check-square' },
  { to: '/statistics', label: 'Statistics', icon: 'bar-chart' },
  { to: '/achievements', label: 'Achievements', icon: 'award' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

const iconMap: Record<string, string> = {
  grid: '⏹', 'calendar-check': '📅', calendar: '📆', code: '💻', map: '🗺',
  folder: '📁', 'book-open': '📖', terminal: '⌨️', trophy: '🏆',
  'rotate-cw': '🔄', 'file-text': '📝', 'check-square': '✅',
  'bar-chart': '📊', award: '🏅', settings: '⚙️',
}

const activePages = ['/dsa-tracker', '/roadmap']

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar, theme, toggleTheme } = useUIStore()

  return (
    <aside
      className={`fixed top-0 left-0 h-full z-40 flex flex-col bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 ${
        sidebarOpen ? 'w-60' : 'w-16'
      }`}
    >
      <div className="flex items-center justify-between p-4 h-16 border-b border-gray-200/50 dark:border-gray-700/50">
        {sidebarOpen && (
          <span className="font-bold text-lg bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Placement OS
          </span>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {sidebarOpen ? '◀' : '▶'}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map((item) => {
          const isActive = activePages.includes(item.to)
          const isInactive = !isActive
          return (
            <NavLink
              key={item.to}
              to={isInactive ? '#' : item.to}
              onClick={(e) => isInactive && e.preventDefault()}
              className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium'
                  : 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
              }`}
            >
              <span className="text-lg flex-shrink-0">{iconMap[item.icon]}</span>
              {sidebarOpen && (
                <span className="truncate text-sm flex-1">
                  {item.label}
                </span>
              )}
              {sidebarOpen && !isActive && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-400 uppercase tracking-wider">
                  Soon
                </span>
              )}
            </NavLink>
          )
        })}
      </nav>

      <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm text-gray-600 dark:text-gray-400"
        >
          <span className="text-lg">{theme === 'light' ? '🌙' : '☀️'}</span>
          {sidebarOpen && <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>}
        </button>
      </div>
    </aside>
  )
}
```

- [ ] **Step 2: Create Layout component**

```tsx:placement-os/src/components/Layout.tsx
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useUIStore } from '../store/uiStore'

export default function Layout() {
  const { sidebarOpen } = useUIStore()

  return (
    <div className="min-h-screen">
      <Sidebar />
      <main
        className={`transition-all duration-300 min-h-screen ${
          sidebarOpen ? 'ml-60' : 'ml-16'
        }`}
      >
        <div className="p-6 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
```

- [ ] **Step 3: Verify app renders with sidebar**

```bash
npm run dev -- --open
```

Expected: Sidebar visible with "Placement OS" header, nav items, DSA Tracker and Roadmap active, others grayed with "Soon" badges.

- [ ] **Step 4: Commit**

```bash
git add src/components/Layout.tsx src/components/Sidebar.tsx && git commit -m "feat: add collapsible sidebar layout with theme toggle"
```

---

### Task 8: Build Shared UI Components

**Files:**
- Create: `src/components/ProgressBar.tsx`
- Create: `src/components/SectionCard.tsx`
- Create: `src/components/ProblemRow.tsx`
- Create: `src/components/TechCard.tsx`

**Interfaces:**
- Consumes: types, stores
- Produces: reusable components for DSA Tracker and Roadmap pages

- [ ] **Step 1: Create ProgressBar component**

```tsx:placement-os/src/components/ProgressBar.tsx
interface ProgressBarProps {
  value: number        // 0-100
  className?: string
  animated?: boolean
}

export default function ProgressBar({ value, className = '', animated = true }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 ${
          animated ? 'transition-all duration-500 ease-out' : ''
        }`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
```

- [ ] **Step 2: Create SectionCard for DSA collapsible sections**

```tsx:placement-os/src/components/SectionCard.tsx
import { useState } from 'react'
import type { DSASection, SectionStats } from '../types'
import ProgressBar from './ProgressBar'

interface SectionCardProps {
  section: DSASection
  stats: SectionStats
  children: React.ReactNode
}

export default function SectionCard({ section, stats, children }: SectionCardProps) {
  const [open, setOpen] = useState(false)
  const percent = stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-lg overflow-hidden transition-all duration-300">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors"
      >
        <span className={`text-gray-400 transition-transform duration-200 ${open ? 'rotate-90' : ''}`}>▶</span>
        <div className="flex-1 text-left">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
            {section.order}. {section.title}
          </h3>
          <div className="flex items-center gap-4 mt-1.5 text-xs text-gray-500 dark:text-gray-400">
            <span>{stats.solved}/{stats.total} solved</span>
            <span className="text-green-500">E {stats.easySolved}/{stats.easy}</span>
            <span className="text-yellow-500">M {stats.mediumSolved}/{stats.medium}</span>
            <span className="text-red-500">H {stats.hardSolved}/{stats.hard}</span>
          </div>
        </div>
        <div className="w-24">
          <ProgressBar value={percent} />
          <span className="text-xs text-gray-400 mt-1 block text-right">{percent}%</span>
        </div>
      </button>
      {open && (
        <div className="border-t border-gray-100 dark:border-gray-800 transition-all">
          {children}
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 3: Create ProblemRow component**

```tsx:placement-os/src/components/ProblemRow.tsx
import { useState } from 'react'
import type { DSAProblem, DSAProblemProgress } from '../types'

interface ProblemRowProps {
  problem: DSAProblem
  progress: DSAProblemProgress
  onToggleSolved: () => void
  onToggleFavorite: () => void
  onUpdateNotes: (notes: string) => void
  onUpdateTimeTaken: (minutes: number) => void
  onIncrementAttempts: () => void
}

const difficultyColors = {
  easy: 'text-green-500 bg-green-50 dark:bg-green-500/10',
  medium: 'text-yellow-500 bg-yellow-50 dark:bg-yellow-500/10',
  hard: 'text-red-500 bg-red-50 dark:bg-red-500/10',
}

export default function ProblemRow({
  problem,
  progress,
  onToggleSolved,
  onToggleFavorite,
  onUpdateNotes,
  onUpdateTimeTaken,
  onIncrementAttempts,
}: ProblemRowProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border-b border-gray-50 dark:border-gray-800 last:border-0">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors text-left"
      >
        <input
          type="checkbox"
          checked={progress.solved}
          onChange={(e) => { e.stopPropagation(); onToggleSolved() }}
          className="w-4 h-4 rounded border-gray-300 text-indigo-500 focus:ring-indigo-500"
        />
        <span className={`text-xs text-gray-400 ${expanded ? 'rotate-90' : ''} transition-transform`}>▶</span>
        <span className={`flex-1 text-sm ${progress.solved ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-300'}`}>
          {problem.name}
        </span>
        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${difficultyColors[problem.difficulty]}`}>
          {problem.difficulty}
        </span>
        <span className="text-xs text-gray-400">{problem.platform}</span>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavorite() }}
          className={`text-sm ${progress.favorite ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
        >
          ★
        </button>
      </button>

      {expanded && (
        <div className="px-5 pb-4 pt-1 ml-8 space-y-3">
          <div className="flex flex-wrap gap-2">
            {problem.companyTags.map((tag) => (
              <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500">
                {tag}
              </span>
            ))}
          </div>

          <a
            href={problem.solutionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs text-indigo-500 hover:underline"
          >
            View Solution →
          </a>

          <div className="flex items-center gap-4 text-sm">
            <button
              onClick={onIncrementAttempts}
              className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Attempts: {progress.attempts}
            </button>
            <label className="text-xs text-gray-400 flex items-center gap-1">
              Time:
              <input
                type="number"
                value={progress.timeTaken || ''}
                onChange={(e) => onUpdateTimeTaken(parseInt(e.target.value) || 0)}
                className="w-16 px-2 py-1 rounded bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs"
                placeholder="min"
              />
              min
            </label>
          </div>

          <textarea
            value={progress.notes}
            onChange={(e) => onUpdateNotes(e.target.value)}
            placeholder="Personal notes..."
            className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs resize-none h-20 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 4: Create TechCard component for Roadmap**

```tsx:placement-os/src/components/TechCard.tsx
import { useState } from 'react'
import type { RoadmapTech, TechProgress } from '../types'

interface TechCardProps {
  tech: RoadmapTech
  progress: TechProgress
  onUpdateStatus: (status: TechProgress['status']) => void
  onUpdateHours: (hours: number) => void
  onUpdateNotes: (notes: string) => void
  onToggleComplete: () => void
  onUpdateConfidence: (confidence: TechProgress['confidence']) => void
  onUpdateEstimatedHours: (hours: number) => void
}

export default function TechCard({ tech, progress, onUpdateStatus, onUpdateHours, onUpdateNotes, onToggleComplete }: TechCardProps) {
  const [expanded, setExpanded] = useState(false)
  const isCheckpoint = tech.isCheckpoint

  return (
    <div className={`bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border shadow-lg overflow-hidden transition-all duration-300 ${
      progress.status === 'completed'
        ? 'border-green-200 dark:border-green-800'
        : progress.status === 'learning'
        ? 'border-indigo-200 dark:border-indigo-800'
        : 'border-white/20 dark:border-gray-700/20'
    }`}>
      <button
        onClick={() => !isCheckpoint && setExpanded(!expanded)}
        className={`w-full flex items-center gap-4 p-5 text-left transition-colors ${
          isCheckpoint ? 'cursor-default' : 'hover:bg-gray-50/50 dark:hover:bg-gray-800/50'
        }`}
      >
        {!isCheckpoint && (
          <span className={`text-gray-400 transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}>▶</span>
        )}
        {isCheckpoint && (
          <span className="text-indigo-400">◆</span>
        )}
        <div className="flex-1">
          <h3 className={`font-semibold ${isCheckpoint ? 'text-indigo-500 dark:text-indigo-400' : 'text-gray-900 dark:text-gray-100'}`}>
            {isCheckpoint ? 'Checkpoint: ' : ''}{tech.name}
          </h3>
          {!isCheckpoint && (
            <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
              <span>{tech.category}</span>
              <span>{progress.hoursSpent}h spent</span>
              <span>Confidence: {progress.confidence}/5</span>
            </div>
          )}
        </div>
        {!isCheckpoint && (
          <button
            onClick={(e) => { e.stopPropagation(); onToggleComplete() }}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              progress.status === 'completed'
                ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                : progress.status === 'learning'
                ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
            }`}
          >
            {progress.status === 'completed' ? '✓ Completed' : progress.status === 'learning' ? 'Learning' : 'Not Started'}
          </button>
        )}
      </button>

      {!isCheckpoint && expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-gray-100 dark:border-gray-800 pt-4">
          <div className="flex items-center gap-3">
            <a href={tech.resources.officialDocs} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-500 hover:underline">
              Official Docs →
            </a>
            <a href={tech.resources.bestVideo} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-500 hover:underline">
              Best Video →
            </a>
            <div className="flex items-center gap-1 ml-auto">
              <span className="text-xs text-gray-400">Status:</span>
              <select
                value={progress.status}
                onChange={(e) => onUpdateStatus(e.target.value as TechProgress['status'])}
                className="text-xs px-2 py-1 rounded bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
              >
                <option value="not-started">Not Started</option>
                <option value="learning">Learning</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 block mb-1">Hours Spent</label>
              <input
                type="number"
                value={progress.hoursSpent}
                onChange={(e) => onUpdateHours(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Est. Remaining Hours</label>
              <input
                type="number"
                value={progress.estimatedRemainingHours}
                onChange={(e) => onUpdateEstimatedHours?.(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 block mb-1">Confidence</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => onUpdateConfidence?.(n as 1|2|3|4|5)}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
                    progress.confidence >= n
                      ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <label className="text-xs text-gray-400 block mb-1">Notes</label>
          <textarea
            value={progress.notes}
            onChange={(e) => onUpdateNotes(e.target.value)}
            placeholder="Learning notes, key concepts, etc."
            className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs resize-none h-20 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      )}

      {isCheckpoint && (
        <div className="px-5 pb-5 text-sm text-gray-500 dark:text-gray-400">
          Build projects to solidify your skills before moving forward.
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ && git commit -m "feat: add shared UI components (ProgressBar, SectionCard, ProblemRow, TechCard)"
```

---

### Task 9: Build DSA Tracker Page

**Files:**
- Create: `src/pages/DSATracker.tsx`

**Interfaces:**
- Consumes: `allSections` seed data, `useDSAStore`
- Produces: fully functional DSA tracker page

- [ ] **Step 1: Create DSATracker page**

```tsx:placement-os/src/pages/DSATracker.tsx
import { useState } from 'react'
import allSections from '../data/dsa'
import { useDSAStore } from '../store/dsaStore'
import SectionCard from '../components/SectionCard'
import ProblemRow from '../components/ProblemRow'

export default function DSATracker() {
  const [search, setSearch] = useState('')
  const { progress, getSectionStats, markSolved, markUnsolved, toggleFavorite, incrementAttempts, updateNotes, updateTimeTaken } = useDSAStore()

  const filteredSections = allSections
    .map((section) => ({
      ...section,
      problems: section.problems.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((s) => s.problems.length > 0 || !search)

  const totalSolved = allSections.reduce(
    (sum, s) => sum + getSectionStats(s.id).solved, 0
  )
  const totalProblems = allSections.reduce(
    (sum, s) => sum + s.problems.length, 0
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">DSA Tracker</h1>
          <p className="text-sm text-gray-400 mt-1">
            {totalSolved}/{totalProblems} problems solved • Striver's A2Z DSA Sheet
          </p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search problems..."
          className="px-4 py-2 rounded-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="space-y-3">
        {filteredSections.map((section) => (
          <SectionCard
            key={section.id}
            section={section}
            stats={getSectionStats(section.id)}
          >
            {section.problems.map((problem) => {
              const p = progress[problem.id] || {
                solved: false, attempts: 0, favorite: false,
                revisionStatus: 'new', notes: '', timeTaken: 0, completedAt: null,
              }
              return (
                <ProblemRow
                  key={problem.id}
                  problem={problem}
                  progress={p}
                  onToggleSolved={() => p.solved ? markUnsolved(problem.id) : markSolved(problem.id)}
                  onToggleFavorite={() => toggleFavorite(problem.id)}
                  onUpdateNotes={(notes) => updateNotes(problem.id, notes)}
                  onUpdateTimeTaken={(min) => updateTimeTaken(problem.id, min)}
                  onIncrementAttempts={() => incrementAttempts(problem.id)}
                />
              )
            })}
          </SectionCard>
        ))}
      </div>

      {filteredSections.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          No problems found matching "{search}"
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Update App.tsx to import the real DSATracker page**

Edit `src/App.tsx` — replace the placeholder for `/dsa-tracker`:

```tsx
import DSATracker from './pages/DSATracker'
// ... inside Routes:
<Route path="/dsa-tracker" element={<DSATracker />} />
```

- [ ] **Step 3: Verify the DSA Tracker renders**

```bash
npm run dev -- --open
```

Expected: DSA Tracker page with search bar, total solved count, all 23 sections as collapsible cards with progress bars. Clicking a section reveals problems. Toggling solved, favorites, adding notes all persist.

- [ ] **Step 4: Commit**

```bash
git add src/pages/DSATracker.tsx && git commit -m "feat: add DSA Tracker page with 23 collapsible sections"
```

---

### Task 10: Build Full Stack Roadmap Page

**Files:**
- Create: `src/pages/Roadmap.tsx`

**Interfaces:**
- Consumes: `roadmapTechs` seed data, `useRoadmapStore`
- Produces: fully functional roadmap page

- [ ] **Step 1: Create Roadmap page**

```tsx:placement-os/src/pages/Roadmap.tsx
import roadmapTechs from '../data/roadmap'
import { useRoadmapStore } from '../store/roadmapStore'
import TechCard from '../components/TechCard'

export default function Roadmap() {
  const {
    techProgress, getProgress, updateStatus, updateHours, updateNotes,
    markComplete, updateConfidence, updateEstimatedHours,
  } = useRoadmapStore()

  const completed = roadmapTechs.filter((t) => !t.isCheckpoint && getProgress(t.id).status === 'completed').length
  const learning = roadmapTechs.filter((t) => !t.isCheckpoint && getProgress(t.id).status === 'learning').length
  const total = roadmapTechs.filter((t) => !t.isCheckpoint).length

  const isTechUnlocked = (tech: typeof roadmapTechs[0]) => {
    if (tech.prerequisites.length === 0) return true
    return tech.prerequisites.every((preqId) => {
      const preq = roadmapTechs.find((t) => t.id === preqId)
      return preq && getProgress(preq.id).status === 'completed'
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Full Stack Roadmap</h1>
        <p className="text-sm text-gray-400 mt-1">
          {completed}/{total} completed • {learning} in progress
        </p>
      </div>

      <div className="relative space-y-3">
        {roadmapTechs.map((tech, index) => {
          const unlocked = isTechUnlocked(tech)
          const progress = getProgress(tech.id)

          return (
            <div key={tech.id} className="relative">
              {index < roadmapTechs.length - 1 && (
                <div className="absolute left-5 top-14 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
              )}
                            <TechCard
                tech={tech}
                progress={progress}
                onUpdateStatus={(status) => updateStatus(tech.id, status)}
                onUpdateHours={(hours) => updateHours(tech.id, hours)}
                onUpdateNotes={(notes) => updateNotes(tech.id, notes)}
                onToggleComplete={() => {
                  if (progress.status === 'completed') {
                    updateStatus(tech.id, 'learning')
                  } else {
                    markComplete(tech.id)
                  }
                }}
                onUpdateConfidence={(conf) => updateConfidence(tech.id, conf)}
                onUpdateEstimatedHours={(hours) => updateEstimatedHours(tech.id, hours)}
              />
              {!unlocked && !tech.isCheckpoint && progress.status === 'not-started' && (
                <div className="absolute inset-0 bg-white/40 dark:bg-gray-900/40 backdrop-blur-[2px] rounded-2xl flex items-center justify-center z-10">
                  <span className="text-xs text-gray-400 bg-white dark:bg-gray-900 px-3 py-1 rounded-full shadow">
                    Complete prerequisites first
                  </span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Update App.tsx to import the real Roadmap page**

```tsx
import Roadmap from './pages/Roadmap'
// ... inside Routes:
<Route path="/roadmap" element={<Roadmap />} />
```

- [ ] **Step 3: Verify the Roadmap renders**

```bash
npm run dev -- --open
```

Expected: Roadmap page with all 19 technologies in order, checkpoints visually distinct, status badges, expandable cards with form fields. Locked technologies grayed out with "Complete prerequisites first" overlay.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Roadmap.tsx && git commit -m "feat: add Full Stack Roadmap page with prerequisites and progress tracking"
```

---

### Task 11: Polish Theme System and Styling

**Files:**
- Modify: `src/index.css` (add glassmorphism utility classes, scrollbar styling)
- Modify: `tailwind.config.js` (add custom theme extensions)
- No new files

- [ ] **Step 1: Update index.css with global styles**

```css:placement-os/src/index.css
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

/* Custom scrollbar */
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

- [ ] **Step 2: Update tailwind.config.js with custom theme**

```js:placement-os/tailwind.config.js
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

- [ ] **Step 3: Commit**

```bash
git add src/index.css tailwind.config.js && git commit -m "style: add glassmorphism utilities, scrollbar styling, custom theme"
```

---

## Spec Coverage

| Spec Requirement | Task |
|---|---|
| Project structure (Vite + React + TS + Tailwind) | Task 1 |
| TypeScript interfaces for all models | Task 2 |
| DSA Tracker — 23 sections with Striver's A2Z problems | Tasks 3, 4 |
| Full Stack Roadmap — 19 technologies with resources | Task 5 |
| Zustand stores with LocalStorage persistence | Task 6 |
| Collapsible sidebar with all nav items | Task 7 |
| Theme toggle (dark/light) | Task 7 |
| Glassmorphism UI styling | Tasks 7, 11 |
| Progress bars on sections | Task 8 |
| SectionCard (collapsible accordion) | Task 8 |
| ProblemRow (checkbox, difficulty, favorite, notes) | Task 8 |
| TechCard (status, hours, confidence, notes, links) | Task 8 |
| DSA Tracker page with search | Task 9 |
| Roadmap page with prerequisite locking | Task 10 |
| Future pages placeholder-ready | Task 1 (App.tsx routes) |
| Responsive layout | Task 7 (sidebar collapse + main content) |
