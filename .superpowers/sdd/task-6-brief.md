# Task 6: Create Zustand Stores

**Project:** `/Users/nikhil/Desktop/Roadmaps/placement-os`

Create three Zustand stores for state management: UI, DSA, and Roadmap.

## Files to Create

### 1. `placement-os/src/store/uiStore.ts`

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

### 2. `placement-os/src/store/dsaStore.ts`

```ts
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

        let solved = 0, easySolved = 0, mediumSolved = 0, hardSolved = 0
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

### 3. `placement-os/src/store/roadmapStore.ts`

```ts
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
  status: 'not-started' as const,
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
              completionDate: status === 'completed' ? new Date().toISOString() : (state.techProgress[techId]?.completionDate || null),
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

      resetAll: () => set({ progress: {} }),
    }),
    { name: 'placement-os-roadmap' },
  ),
)
```

Make sure `placement-os/src/store/` directory exists first.

## Steps

1. Create directory: `mkdir -p placement-os/src/store`
2. Write all three store files
3. Run `cd placement-os && npx tsc --noEmit` to verify
4. Commit: `git add src/store/ && git commit -m "feat: add Zustand stores for DSA, Roadmap, and UI state"`

## Deliverable

Report: DONE, commit hash, tsc result.
