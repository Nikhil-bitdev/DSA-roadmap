# Placement OS Batch A — Implementation Plan

**Goal:** Add Dashboard and Today's Planner features.

**Architecture:** New pages read from existing stores (Dashboard) and a new plannerStore. Sidebar active pages get toggled on.

## File Structure Additions

```
src/
├── pages/
│   ├── Dashboard.tsx
│   └── Planner.tsx
├── store/
│   └── plannerStore.ts
└── components/
    └── Pomodoro.tsx
```

---

### Task A1: Create Dashboard Page

**Files:**
- Create: `src/pages/Dashboard.tsx`
- Modify: `src/App.tsx` (import, add route)
- Modify: `src/components/Sidebar.tsx` (mark `/dashboard` active)

Dashboard shows:
- Greeting + random daily quote (array of 20 coding quotes)
- Editable countdown date (saved to localStorage, default 1 year from today)
- DSA stats card (solved/total, progress bar, E/M/H breakdown)
- Roadmap stats card (completed/total, progress bar)
- Placeholder cards for: Today's Progress, Weekly Goal, Monthly Goal, XP/Level, Total Study Hours
- All data read from existing useDSAStore and useRoadmapStore

### Task A2: Create Planner Store

**Files:**
- Create: `src/store/plannerStore.ts`

Store interface:
```ts
interface PlannerTask {
  id: string
  date: string           // DD-MM-YYYY
  category: PlannerCategory
  startTime: string      // "09:00"
  endTime: string        // "10:30"
  status: 'pending' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  notes: string
  completedAt: string | null
}

type PlannerCategory = 
  | 'DSA' | 'Development' | 'Core Subjects' | 'Revision'
  | 'Projects' | 'Mock Interview' | 'Aptitude' | 'Behavioral'
```

Store actions: addTask, updateTask, deleteTask, getTasksForDate, toggleStatus

### Task A3: Create Planner Page + Pomodoro

**Files:**
- Create: `src/pages/Planner.tsx`
- Create: `src/components/Pomodoro.tsx`

Planner page:
- Date selector (today by default, can navigate prev/next day)
- Quick-add form (category dropdown, start/end time, priority)
- Timeline view of tasks for selected date, grouped by time
- Each task row: category badge, time range, status toggle, priority indicator, notes expandable, Pomodoro button
- Pomodoro button opens a floating panel with 25min countdown

### Task A4: Update Routes and Sidebar

Modify `App.tsx` to import and route to Dashboard and Planner.
Modify `Sidebar.tsx` to mark `/dashboard` and `/planner` as active pages.
