# Placement OS — Design Specification

**Date:** 2026-06-26
**Status:** Draft
**Stack:** React + Vite + TypeScript + Tailwind CSS + React Router + Zustand

## Scope (Cycle 1)

Two features fully functional:
- DSA Tracker (Striver's A2Z Sheet)
- Full Stack Development Roadmap

With the layout shell, sidebar, and routing ready to receive all other features
(Dashboard, Planner, Calendar, Notes, Habits, LeetCode, Revision, Statistics,
Achievements, Settings) in subsequent cycles without changing existing code.

---

## 1. Architecture

### 1.1 Project Structure

```
placement-os/
├── src/
│   ├── components/       # Shared UI components
│   │   ├── Layout.tsx       # Sidebar + Outlet shell
│   │   ├── Sidebar.tsx      # Collapsible nav
│   │   ├── SectionCard.tsx  # Reusable collapsible section
│   │   ├── ProblemRow.tsx   # Single problem row
│   │   ├── ProgressBar.tsx  # Animated progress bar
│   │   └── TechCard.tsx     # Roadmap technology card
│   ├── pages/
│   │   ├── DSATracker.tsx   # /dsa-tracker
│   │   └── Roadmap.tsx      # /roadmap
│   ├── store/
│   │   ├── dsaStore.ts      # DSA progress (persisted)
│   │   ├── roadmapStore.ts  # Roadmap progress (persisted)
│   │   └── uiStore.ts       # Theme, sidebar state, animations
│   ├── data/
│   │   └── dsa/
│   │       ├── index.ts     # Aggregates all 23 sections
│   │       ├── 01-basics.ts
│   │       ├── 02-sorting.ts
│   │       ├── 03-arrays.ts
│   │       ├── 04-binary-search.ts
│   │       ├── 05-strings.ts
│   │       ├── 06-linked-list.ts
│   │       ├── 07-recursion.ts
│   │       ├── 08-bit-manipulation.ts
│   │       ├── 09-stack-queue.ts
│   │       ├── 10-sliding-window.ts
│   │       ├── 11-heap.ts
│   │       ├── 12-greedy.ts
│   │       ├── 13-binary-trees.ts
│   │       ├── 14-bst.ts
│   │       ├── 15-graphs.ts
│   │       ├── 16-dp.ts
│   │       ├── 17-tries.ts
│   │       ├── 18-advanced-graphs.ts
│   │       ├── 19-segment-trees.ts
│   │       ├── 20-dsu.ts
│   │       ├── 21-lca.ts
│   │       ├── 22-advanced-dp.ts
│   │       └── 23-interview.ts
│   │   └── roadmap.ts      # All roadmap techs with resources
│   ├── hooks/
│   │   └── useLocalStorage.ts
│   ├── utils/
│   │   └── helpers.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json
```

### 1.2 Data Flow

```
Static seed data (src/data/)
        │
        ▼
Zustand stores (initialized with seed data)
        │
        ▼
persist middleware ──► LocalStorage
        │
        ▼
React components (subscribe to store slices)
```

User progress is written to a separate key in LocalStorage than the seed data.
When seed data is updated (new problems added), existing progress is merged —
user progress is never overwritten.

### 1.3 Component Tree

```
<App>
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/dsa-tracker" />} />
        <Route path="/dsa-tracker" element={<DSATracker />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <!-- Future routes added here without changing existing -->
      </Route>
    </Routes>
  </BrowserRouter>
</App>

<Layout>
  <Sidebar />          ← Collapsible, shows all nav items
  <main>
    <Outlet />         ← Current page renders here
  </main>
</Layout>

<DSATracker>
  <SectionCard>        ← Collapsible, shows progress bar + stats
    <ProblemRow />     ← One per problem
    <ProblemRow />
    ...
  </SectionCard>
  <SectionCard>
    ...
  </SectionCard>
  ... (×23)
</DSATracker>

<Roadmap>
  <TechCard />         ← One per technology, shows status + progress
  <TechCard />
  ...
</Roadmap>
```

### 1.4 State Management

Three Zustand stores (kept separate to avoid unnecessary re-renders):

**dsaStore:**
- `progress: Record<string, DSAProblemProgress>` — keyed by problemId
- `getSectionStats(sectionId): SectionStats` — derived
- `markSolved(problemId): void`
- `updateNotes(problemId, text): void`

**roadmapStore:**
- `techProgress: Record<string, TechProgress>` — keyed by techId
- `updateHours(techId, hours): void`
- `markComplete(techId): void`

**uiStore:**
- `sidebarOpen: boolean`
- `theme: 'light' | 'dark'`
- `animationsEnabled: boolean`
- `toggleSidebar(): void`
- `toggleTheme(): void`

---

## 2. DSA Tracker

### 2.1 Data Model

```ts
interface DSASection {
  id: string
  title: string
  order: number
  problems: DSAProblem[]
}

interface DSAProblem {
  id: string                // e.g. "arrays-01"
  name: string              // "Two Sum"
  difficulty: 'easy' | 'medium' | 'hard'
  platform: 'LeetCode' | 'GFG' | 'CodeStudio' | 'Other'
  solutionUrl: string
  companyTags: string[]
}

interface DSAProblemProgress {
  solved: boolean
  attempts: number
  favorite: boolean
  revisionStatus: 'new' | 'learning' | 'reviewing' | 'mastered'
  notes: string
  timeTaken: number         // minutes
  completedAt: string | null
}
```

### 2.2 UI Behavior

- Sections are collapsible accordions — multiple can be open simultaneously
- Each section header shows: title, progress bar, solved/total count, E/M/H breakdown
- Each problem row shows: checkbox (solved status), name, difficulty badge (color-coded), platform, favorite star, revision status icon
- Clicking a problem row expands inline to show: notes field, time taken, solution link button, company tags, mark complete button
- Search bar at top filters all problems across all sections by name

### 2.3 Pre-populated Content

All ~450 problems from Striver's A2Z DSA Sheet in the exact learning order specified, with name, difficulty, platform, and solution URLs pre-filled. Company tags included where known.

---

## 3. Full Stack Roadmap

### 3.1 Data Model

```ts
interface RoadmapTech {
  id: string
  name: string
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'tooling'
  order: number
  prerequisites: string[]
  isCheckpoint: boolean
  resources: {
    officialDocs: string
    bestVideo: string
  }
}

interface TechProgress {
  status: 'not-started' | 'learning' | 'completed'
  hoursSpent: number
  notes: string
  miniProjects: string[]
  mainProject: string
  revisionCount: number
  confidence: 1 | 2 | 3 | 4 | 5
  completionDate: string | null
  estimatedRemainingHours: number
}
```

### 3.2 Learning Path Order

1. HTML
2. CSS
3. JavaScript
4. **Checkpoint: Static Websites**
5. **Checkpoint: Interactive Websites**
6. npm
7. Git
8. GitHub
9. React
10. Tailwind CSS
11. **Checkpoint: Frontend Projects**
12. Node.js
13. **Checkpoint: CLI Apps**
14. PostgreSQL
15. **Checkpoint: CRUD Applications**
16. REST APIs
17. JWT Authentication
18. Redis
19. **Checkpoint: Complete Full Stack Applications**

### 3.3 UI Behavior

- Vertical timeline/graph layout
- Completed techs green, current/in-progress highlighted, locked (prerequisites not met) gray with lock icon
- Each TechCard shows: name, status badge, progress bar, hours spent, confidence rating, expandable notes + resources
- Clicking a checkpoint shows guidance on what to build at that stage

### 3.4 Pre-populated Resources

Every technology has official documentation URL and a curated best video tutorial link pre-filled.

---

## 4. UI / UX

### 4.1 Layout

- Collapsible sidebar (240px → ~60px on collapse, icons-only)
- Sidebar shows ALL nav items for all features (future ones are disabled/grayed)
- Active page highlighted with accent color + subtle background
- Sticky sidebar, scrollable main content area
- Top header area: page title, theme toggle, optional breadcrumb

### 4.2 Theme

- Tailwind `darkMode: 'class'` strategy
- Default light, toggle adds `dark` class to `<html>`
- CSS custom properties for accent color (default `indigo-500`)
- Glassmorphism cards: `bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-gray-700/20`
- Subtle gradients on active elements, progress bars, badges
- Smooth `transition-all duration-300` on interactive elements

### 4.3 Responsiveness

- Desktop: sidebar + content side by side
- Tablet: sidebar collapsed by default, expands on hamburger
- Mobile: sidebar slides in as overlay, full-width content

---

## 5. Future Features (Not in Scope for Cycle 1)

The architecture supports adding these without modifying cycle 1 code:

- Dashboard (overview cards, stats, daily quote)
- Today's Planner (scheduling, pomodoro timer)
- Interactive Calendar (monthly, color-coded)
- Core Subjects (CN, DBMS, OS, OOP)
- LeetCode Tracker (heatmap, charts, contest rating)
- Revision Tracker (spaced repetition)
- Notes (rich text, categories, search)
- Habit Tracker (daily habits, GitHub heatmap)
- Statistics (charts)
- Achievements (XP, levels, badges, confetti)
- Settings (theme, export/import, reset)

---

## 6. Non-Functional Requirements

- **Performance:** All 450+ problems rendered efficiently (virtualization if needed, or collapsible sections naturally limit visible DOM)
- **Persistence:** All user progress saved to LocalStorage on every change (Zustand persist middleware handles this)
- **Offline:** Works fully offline (no backend, no CDN deps beyond initial load)
- **Keyboard shortcuts:** (future) Cmd+K for search, arrow keys for navigation
- **Accessibility:** Semantic HTML, ARIA labels on interactive elements, focus management for sidebar
