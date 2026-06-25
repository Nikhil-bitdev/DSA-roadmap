# Phase 3: DSA Tracker → Roadmap Flow View

Replace `src/pages/DSATracker.tsx` with a visual roadmap flow view inspired by roadmap.sh.

**Available imports:**
- `useDSAStore` from `../store/dsaStore` — `{ progress, getSectionStats(sectionId), toggleProblem(sectionId, problemId), setSectionExpanded(sectionId, expanded), expandedSections }`
- `allSections` from `../data/dsa` — array of `{ id, title, description, problems }` where `problems` is `{ id, name, platform, difficulty, url }`
- `framer-motion` for animations
- `NavLink` from `react-router-dom`

## Visual Design

```
[ Legend Bar ]                     // full width
  🟢 Easy (x/y)  🟡 Medium (x/y)  🔴 Hard (x/y)

[ Roadmap Flow ]                   // vertical connected flow
  ┌─────────────────────────────────┐
  │ 1. Learn Basics                 │  ← section card with ring
  │ 🔵 [74/95] ████████░░ 78%      │  ← progress ring + bar
  │ ⚡ 5 easy · 8 medium · 1 hard   │  ← breakdown
  │     [Click to expand ▼]         │  ← expandable
  │     ┌─ 2Sum (Easy) 🟢 ✅      │  ← problem rows
  │     └─ 3Sum (Medium) 🟡        │
  └──────┬──────────────────────────┘
         │ connecting line
  ┌──────▼──────────────────────────┐
  │ 2. Basic Maths                  │
  └─────────────────────────────────┘
```

## Components (all inline in DSATracker.tsx)

### 1. LegendBar
- Shows total counts: Easy 🟢, Medium 🟡, Hard 🔴 with counts
- Summary: "Solving the path to product companies"
- Use the total stats from DSA store

### 2. SectionFlowCard
Each section in the DSA roadmap is displayed as a connected node.

```tsx
function SectionFlowCard({ section, index, total }: { section: SectionData; index: number; total: number }) {
  const { getSectionStats, toggleProblem, setSectionExpanded, expandedSections } = useDSAStore()
  const stats = getSectionStats(section.id)
  const isExpanded = expandedSections[section.id] ?? false
  const progress = stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0
  const isComplete = stats.solved === stats.total && stats.total > 0

  // Count by difficulty
  const counts = useMemo(() => {
    const easy = { total: 0, solved: 0 }
    const medium = { total: 0, solved: 0 }
    const hard = { total: 0, solved: 0 }
    for (const p of section.problems) {
      if (p.difficulty === 'easy') { easy.total++; if (progress[p.id]?.solved) easy.solved++ }
      else if (p.difficulty === 'medium') { medium.total++; if (progress[p.id]?.solved) medium.solved++ }
      else if (p.difficulty === 'hard') { hard.total++; if (progress[p.id]?.solved) hard.solved++ }
    }
    return { easy, medium, hard }
  }, [section, progress])

  const ringColor = isComplete ? '#22c55e' : progress > 50 ? '#6366f1' : progress > 0 ? '#f59e0b' : '#27272a'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="relative"
    >
      {/* Connecting line (skip for last) */}
      {index < total - 1 && (
        <div className="absolute left-8 top-full w-0.5 h-6 bg-gradient-to-b from-indigo-500/40 to-transparent z-0" />
      )}

      {/* Section card */}
      <div className={`relative z-10 card-premium p-5 ${isComplete ? 'ring-1 ring-green-500/30 glow-green' : ''} ${isExpanded ? 'ring-1 ring-indigo-500/30' : ''}`}>
        <div className="flex items-start gap-5">
          {/* Progress circle */}
          <div className="relative w-14 h-14 flex-shrink-0">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="24" fill="none" stroke="#27272a" strokeWidth="3" />
              <circle cx="28" cy="28" r="24" fill="none" stroke={ringColor} strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 24}`}
                strokeDashoffset={`${2 * Math.PI * 24 * (1 - progress / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-mono font-bold text-white">{isComplete ? '✓' : `${progress}%`}</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <span className="text-xs text-indigo-400 font-mono">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="text-base font-semibold text-stone-800 dark:text-white">{section.title}</h3>
            </div>
            <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{section.description}</p>

            {/* Stats row */}
            <div className="flex items-center gap-4 mt-2">
              <span className="text-xs text-zinc-500">Solved: <span className="text-white font-mono">{stats.solved}/{stats.total}</span></span>
              <span className="text-[10px] text-green-400">{counts.easy.solved}/{counts.easy.total} Easy</span>
              <span className="text-[10px] text-yellow-400">{counts.medium.solved}/{counts.medium.total} Medium</span>
              <span className="text-[10px] text-red-400">{counts.hard.solved}/{counts.hard.total} Hard</span>
              <span className="text-[10px] text-zinc-500">• {section.problems.length} problems</span>
            </div>

            {/* Progress bar */}
            <div className="mt-3 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000"
                style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Expand toggle */}
          <button
            onClick={() => setSectionExpanded(section.id, !isExpanded)}
            className="text-xs text-zinc-400 hover:text-white transition-colors p-1"
            aria-label={isExpanded ? 'Collapse section' : 'Expand section'}
          >
            <motion.span animate={{ rotate: isExpanded ? 180 : 0 }} className="block">
              ▼
            </motion.span>
          </button>
        </div>

        {/* Problem rows (expandable) */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-zinc-800/50 space-y-1">
                {section.problems.map((problem) => {
                  const isSolved = !!progress[problem.id]?.solved
                  return (
                    <a
                      key={problem.id}
                      href={problem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 px-3 py-2 rounded-lg text-sm transition-all ${
                        isSolved ? 'opacity-60' : 'hover:bg-zinc-800/30'
                      }`}
                    >
                      <span className={`text-xs font-mono w-4 ${isSolved ? 'text-green-400' : 'text-zinc-600'}`}>
                        {isSolved ? '✓' : '○'}
                      </span>
                      <span className={`flex-1 ${isSolved ? 'line-through text-zinc-500' : 'text-zinc-300'}`}>
                        {problem.name}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500">{problem.platform}</span>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        problem.difficulty === 'easy' ? 'text-green-400 bg-green-500/10' :
                        problem.difficulty === 'medium' ? 'text-yellow-400 bg-yellow-500/10' :
                        'text-red-400 bg-red-500/10'
                      }`}>
                        {problem.difficulty}
                      </span>
                      <button
                        onClick={e => { e.preventDefault(); e.stopPropagation(); toggleProblem(section.id, problem.id) }}
                        className={`text-[10px] px-2 py-1 rounded ${
                          isSolved ? 'bg-zinc-800 text-zinc-400' : 'bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30'
                        }`}
                      >
                        {isSolved ? 'Undo' : 'Done'}
                      </button>
                    </a>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
```

### 3. Overall Progress Header
Above the flow, show overall progress:
- Total solved / total problems across all sections
- Large progress ring
- "x problems solved"

### 4. Search/Filter
Keep the search bar at the top that filters sections by name.

## Page Layout

```
<div className="space-y-6">
  {/* Header */}
  <motion.div className="card-premium p-6">
    <div className="flex items-center gap-6">
      <div>/* Large progress ring */</div>
      <div>/* Title, subtitle, total stats */</div>
    </div>
  </motion.div>

  {/* Legend */}
  <div className="card-premium p-4 flex items-center gap-6">
    <span>🟢 Easy (x/y)</span>
    <span>🟡 Medium (x/y)</span>
    <span>🔴 Hard (x/y)</span>
  </div>

  {/* Search */}
  <input placeholder="Search sections..." className="w-full card-premium px-4 py-3 text-sm" />

  {/* Flow */}
  <div className="space-y-6">
    {filteredSections.map((section, i) => (
      <SectionFlowCard key={section.id} section={section} index={i} total={filteredSections.length} />
    ))}
  </div>
</div>
```

## Requirements
1. Read the current `src/pages/DSATracker.tsx` first
2. Also read `src/store/dsaStore.ts` to understand the API
3. Also read `src/types/index.ts` if types are referenced
4. Replace the entire file
5. Run `cd placement-os && npx tsc --noEmit`
6. Fix type errors
7. Run `cd placement-os && npx vite build 2>&1`
8. Commit: `git add -A && git commit -m "redesign: dsa tracker → roadmap flow view with progress rings and expandable sections"`

Write report to `.superpowers/sdd/phase3-report.md`. Return DONE, commit hash, tsc result, build result.