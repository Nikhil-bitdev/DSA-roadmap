# Batch A: Dashboard + Planner Implementation

**Project:** `/Users/nikhil/Desktop/Roadmaps/placement-os`

Existing stores available: `useDSAStore` (from `../store/dsaStore`), `useRoadmapStore` (from `../store/roadmapStore`), `useUIStore` (from `../store/uiStore`)

Types from `src/types/index.ts`: DSAProblem, DSASection, DSAProblemProgress, RoadmapTech, TechProgress, etc.

## Task A1: Dashboard Page

Create `src/pages/Dashboard.tsx`.

The Dashboard shows:
1. **Greeting + Quote** — Time-based greeting ("Good morning/afternoon/evening") + random quote from a hardcoded array of 20 coding quotes.
2. **Countdown** — Editable date picker stored in localStorage under key `placement-os-countdown`. Default: 1 year from today. Shows "X days until Placement Season".
3. **DSA Progress Card** — Glass card showing total solved/total problems, progress bar, easy/medium/hard counts. Read from `useDSAStore`.
4. **Roadmap Progress Card** — Glass card showing completed/total technologies, progress bar. Read from `useRoadmapStore`.
5. **Placeholder Cards** — 5 grayed-out glass cards: Today's Progress, Weekly Goal, Monthly Goal, XP/Level, Total Study Hours. Each shows a lock icon or "Coming Soon" text.

Layout: 2-column grid on desktop, 1 column on mobile. First row: greeting + countdown (full width). Second row: DSA card + Roadmap card (side by side). Third row: 5 placeholder cards in a grid.

Export as default function `Dashboard`.

## Task A2: Planner Store

Create `src/store/plannerStore.ts`.

```ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type PlannerCategory =
  | 'DSA' | 'Development' | 'Core Subjects' | 'Revision'
  | 'Projects' | 'Mock Interview' | 'Aptitude' | 'Behavioral'

export interface PlannerTask {
  id: string
  date: string      // DD-MM-YYYY
  category: PlannerCategory
  startTime: string  // "09:00"
  endTime: string    // "10:30"
  status: 'pending' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  notes: string
  completedAt: string | null
}

// Store ID: placement-os-planner

interface PlannerState {
  tasks: PlannerTask[]
  addTask: (task: Omit<PlannerTask, 'id' | 'completedAt'>) => void
  updateTask: (id: string, updates: Partial<PlannerTask>) => void
  deleteTask: (id: string) => void
  getTasksForDate: (date: string) => PlannerTask[]
  toggleStatus: (id: string) => void
}
```

Persist to localStorage key `placement-os-planner`.

## Task A3: Planner Page

Create `src/pages/Planner.tsx`.

Features:
- Date navigation (today button, prev/next day arrows). Selected date shown in DD-MM-YYYY format.
- Quick-add form at top: category dropdown, start time, end time, priority dropdown, add button
- Timeline view: tasks listed in startTime order
- Each task shows: colored category badge, time range, status toggle (checkbox), priority indicator (color dot), expandable notes, delete button
- Empty state: "No tasks scheduled for this day"

Category colors: DSA=indigo, Development=emerald, Core Subjects=amber, Revision=purple, Projects=blue, Mock Interview=rose, Aptitude=cyan, Behavioral=pink

## Task A4: Pomodoro Timer

Create `src/components/Pomodoro.tsx`.

Floating panel component:
- Shows 25:00 countdown by default
- Start/Pause/Reset buttons
- When timer hits 0, show a simple alert and reset
- Can be toggled open/closed with a floating action button
- Simple CSS animation on the progress ring (circular border trick is fine, or just a number display)

## Task A5: Update Routes and Sidebar

Modify `src/App.tsx`:
- Add imports for Dashboard, Planner
- Add routes for `/dashboard` and `/planner`

Modify `src/components/Sidebar.tsx`:
- Add `'/dashboard'` and `'/planner'` to the `activePages` array

## Steps for ALL tasks

Use the working directory `/Users/nikhil/Desktop/Roadmaps`.

After each component, run `cd placement-os && npx tsc --noEmit` and `cd placement-os && npx vite build 2>&1` to verify.

Commit after each task with a descriptive message.
