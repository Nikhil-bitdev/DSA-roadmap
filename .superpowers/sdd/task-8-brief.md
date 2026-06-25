# Task 8: Build Shared UI Components

**Project:** `/Users/nikhil/Desktop/Roadmaps/placement-os`

Create four reusable UI components. These will be used by the DSA Tracker and Roadmap pages.

**Important notes:**
- The project uses `zustand` for state, `react-router-dom` for routing, and Tailwind CSS
- All imports use relative paths
- Types are imported from `../types`
- Stores from `../store/...`

## Files to Create

### 1. `placement-os/src/components/ProgressBar.tsx`

Simple animated progress bar. Takes a `value` prop (0-100) and optional `className` and `animated` props.

```tsx
interface ProgressBarProps {
  value: number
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

### 2. `placement-os/src/components/SectionCard.tsx`

Collapsible accordion card for DSA sections. Shows section title, solved/total, E/M/H breakdown, and progress bar in the header. Contents (children) shown when expanded.

```tsx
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
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-lg overflow-hidden transition-all duration-300 animate-fade-in">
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

### 3. `placement-os/src/components/ProblemRow.tsx`

A row for each problem in a DSA section. Shows checkbox, name, difficulty badge, platform, favorite star. Clicking expands to show company tags, solution link, attempts counter, time taken input, and notes textarea.

```tsx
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
        <div className="px-5 pb-4 pt-1 ml-8 space-y-3 animate-fade-in">
          {problem.companyTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {problem.companyTags.map((tag) => (
                <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500">
                  {tag}
                </span>
              ))}
            </div>
          )}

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
              onClick={(e) => { e.stopPropagation(); onIncrementAttempts() }}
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
                onClick={(e) => e.stopPropagation()}
              />
              min
            </label>
          </div>

          <textarea
            value={progress.notes}
            onChange={(e) => onUpdateNotes(e.target.value)}
            placeholder="Personal notes..."
            className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs resize-none h-20 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}
```

### 4. `placement-os/src/components/TechCard.tsx`

Card for each technology in the roadmap. Shows tech name, status badge, expandable details with resources, status selector, hours, confidence, notes.

```tsx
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

export default function TechCard({ tech, progress, onUpdateStatus, onUpdateHours, onUpdateNotes, onToggleComplete, onUpdateConfidence, onUpdateEstimatedHours }: TechCardProps) {
  const [expanded, setExpanded] = useState(false)
  const isCheckpoint = tech.isCheckpoint

  const statusColors = {
    'not-started': 'bg-gray-100 dark:bg-gray-800 text-gray-400',
    'learning': 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
    'completed': 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  }

  return (
    <div className={`bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border shadow-lg overflow-hidden transition-all duration-300 animate-fade-in ${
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
              <span className="capitalize">{tech.category}</span>
              <span>{progress.hoursSpent}h spent</span>
              <span>Confidence: {progress.confidence}/5</span>
            </div>
          )}
        </div>
        {!isCheckpoint && (
          <span className={`px-3 py-1 rounded-lg text-xs font-medium ${statusColors[progress.status]}`}>
            {progress.status === 'completed' ? '✓ Completed' : progress.status === 'learning' ? 'Learning' : 'Not Started'}
          </span>
        )}
      </button>

      {!isCheckpoint && expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-gray-100 dark:border-gray-800 pt-4 animate-fade-in">
          <div className="flex items-center gap-3">
            {tech.resources.officialDocs && (
              <a href={tech.resources.officialDocs} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-500 hover:underline">
                Official Docs →
              </a>
            )}
            {tech.resources.bestVideo && (
              <a href={tech.resources.bestVideo} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-500 hover:underline">
                Best Video →
              </a>
            )}
            <div className="flex items-center gap-1 ml-auto">
              <span className="text-xs text-gray-400 mr-1">Status:</span>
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
                onChange={(e) => onUpdateEstimatedHours(parseInt(e.target.value) || 0)}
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
                  onClick={(e) => { e.stopPropagation(); onUpdateConfidence(n as TechProgress['confidence']) }}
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

          <div>
            <label className="text-xs text-gray-400 block mb-1">Notes</label>
            <textarea
              value={progress.notes}
              onChange={(e) => onUpdateNotes(e.target.value)}
              placeholder="Learning notes, key concepts, etc."
              className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs resize-none h-20 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
      )}

      {isCheckpoint && (
        <div className="px-5 pb-5 text-sm text-gray-500 dark:text-gray-400 animate-fade-in">
          Build projects to solidify your skills before moving forward.
        </div>
      )}
    </div>
  )
}
```

## Steps

1. Write all four component files to `placement-os/src/components/`
2. Run `cd placement-os && npx tsc --noEmit` to verify
3. Run `cd placement-os && npx vite build 2>&1` to verify the build
4. Commit: `git add src/components/ && git commit -m "feat: add shared UI components (ProgressBar, SectionCard, ProblemRow, TechCard)"`

## Deliverable

Report: DONE, commit hash, tsc result, build result.
