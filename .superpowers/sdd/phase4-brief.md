# Phase 4: Full Stack Roadmap → Connected Nodes

Replace `src/pages/Roadmap.tsx` with a visual connected-node graph layout like roadmap.sh.

**Available imports:**
- `useRoadmapStore` from `../store/roadmapStore` — `{ techProgress, getProgress(techId): { status, hoursSpent, confidence, startedAt, completedAt }, setTechStatus(techId, status), setHoursSpent(techId, hours), setConfidence(techId, confidence) }`
- `roadmapTechs` from `../data/roadmap` — array of `{ id, name, category, description, isCheckpoint, docs, video, projects }`
- `framer-motion`
- `NavLink` from `react-router-dom`

## Visual Design

```
┌─────────────────────────────────────────────────┐
│  Full Stack Roadmap                             │
│  Track your journey to becoming a full-stack    │
│  engineer                                       │
│  [● ● ● ● ● ● ● ● ● ● ● ●]                    │
│  Legend: 🟢 Completed  🟡 In Progress  ⚪ Not Started │
│  Progress: 3/17 completed                       │
└─────────────────────────────────────────────────┘

     ┌──────────┐
     │  Basics  │  ← Checkpoint node (different style)
     └────┬─────┘
          │
     ┌────▼─────┐
     │  HTML    │─────────────┐  ← Category group header
     └────┬─────┘             │
          │              ┌────▼─────┐
     ┌────▼─────┐        │   CSS    │
     │  JS      │        └────┬─────┘
     └────┬─────┘             │
          │                   │
     ┌────▼──────────────┐    │
     │  Frontend Frameworks│   │  ← Another category
     └────┬──────────────┘    │
          │                   │
     ┌────▼─────┐       ┌────▼─────┐
     │  React   │       │  Vue     │  ← Individual tech cards
     └──────────┘       └──────────┘
```

Each tech is a card with:
- Name + icon (from `category`)
- Progress ring or checkmark
- Click to expand for details (docs, video, hours, confidence)
- Status indicator color: green = completed, yellow = learning, gray = not started
- Connecting lines between nodes following prerequisites

## Implementation Approach

Since roadmap.sh uses a complex DAG layout that's hard to replicate in pure CSS, we'll use a **simplified vertical category flow**:

### Layout Structure

```
<div className="space-y-8">
  {/* Header with overall progress */}
  <HeaderSection />

  {/* Legend */}
  <LegendBar />

  {/* Categories rendered as horizontal rows */}
  {categories.map(category => (
    <div key={category}>
      <h2>{category}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {techsInCategory.map(tech => (
          <TechNodeCard key={tech.id} tech={tech} />
        ))}
      </div>
    </div>
  ))}
</div>
```

### 1. HeaderSection
- Large page title: "Full Stack Roadmap"
- Stats: total completed, in-progress, not started
- Overall progress ring (large)

### 2. LegendBar
- 🟢 Completed, 🟡 In Progress, ⚪ Not Started, 🔵 Checkpoint

### 3. TechNodeCard

```tsx
function TechNodeCard({ tech }: { tech: TechType }) {
  const { getProgress, setTechStatus, setHoursSpent, setConfidence } = useRoadmapStore()
  const progress = getProgress(tech.id)
  const isCheckpoint = tech.isCheckpoint
  const [expanded, setExpanded] = useState(false)

  const statusColors = {
    'not-started': 'border-zinc-800 bg-zinc-900/50',
    'learning': 'border-yellow-500/30 bg-yellow-500/5 glow-yellow',
    'completed': 'border-green-500/30 bg-green-500/5 glow-green',
  }

  const categoryColors: Record<string, string> = {
    'Frontend': 'from-blue-500 to-cyan-500',
    'Backend': 'from-green-500 to-emerald-500',
    'Database': 'from-purple-500 to-pink-500',
    'DevOps': 'from-orange-500 to-red-500',
    'Basics': 'from-gray-500 to-zinc-500',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
      className={`relative card-premium p-4 border ${statusColors[progress.status]} ${
        isCheckpoint ? 'border-dashed' : ''
      } transition-all duration-300`}
    >
      {/* Category accent line */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${
        categoryColors[tech.category] || 'from-indigo-500 to-purple-500'
      } rounded-t-xl`} />

      <div className="flex items-center gap-3">
        {/* Status dot */}
        <div className={`w-3 h-3 rounded-full ${
          progress.status === 'completed' ? 'bg-green-500' :
          progress.status === 'learning' ? 'bg-yellow-500' :
          'bg-zinc-600'
        }`} />

        {/* Name */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-stone-800 dark:text-white">
            {tech.name}
            {isCheckpoint && <span className="text-[10px] text-indigo-400 ml-2">Checkpoint</span>}
          </p>
          {!isCheckpoint && (
            <p className="text-[10px] text-zinc-500 mt-0.5">{tech.category}</p>
          )}
        </div>

        {/* Expand */}
        {!isCheckpoint && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-zinc-400 hover:text-white"
          >
            <motion.span animate={{ rotate: expanded ? 180 : 0 }}>▼</motion.span>
          </button>
        )}
      </div>

      {/* Progress info for non-checkpoints */}
      {!isCheckpoint && (
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-700 ${
              progress.status === 'completed' ? 'bg-green-500' :
              progress.status === 'learning' ? 'bg-yellow-500' :
              'bg-zinc-700'
            }`} style={{ width: `${Math.min(100, progress.hoursSpent * 5)}%` }} />
          </div>
          <span className="text-[10px] font-mono text-zinc-500">{progress.hoursSpent}h</span>
        </div>
      )}

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && !isCheckpoint && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-zinc-800/50 space-y-3">
              {/* Status selector */}
              <div className="flex gap-2">
                {(['not-started', 'learning', 'completed'] as const).map(status => (
                  <button
                    key={status}
                    onClick={() => setTechStatus(tech.id, status)}
                    className={`text-[10px] px-2 py-1 rounded-full ${
                      progress.status === status
                        ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                        : 'bg-zinc-800/50 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {status === 'not-started' ? 'Not Started' :
                     status === 'learning' ? 'Learning' : 'Completed'}
                  </button>
                ))}
              </div>

              {/* Hours spent */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-500">Hours:</span>
                <input
                  type="number"
                  value={progress.hoursSpent}
                  onChange={e => setHoursSpent(tech.id, Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-16 px-2 py-1 text-xs font-mono bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-white"
                  min="0"
                />
              </div>

              {/* Confidence */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-500">Confidence:</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={progress.confidence}
                  onChange={e => setConfidence(tech.id, parseInt(e.target.value))}
                  className="flex-1 accent-indigo-500"
                />
                <span className="text-[10px] font-mono text-indigo-400 w-4">{progress.confidence}/10</span>
              </div>

              {/* Resources */}
              <div className="flex gap-2">
                {tech.docs && (
                  <a href={tech.docs} target="_blank" rel="noopener noreferrer"
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 underline">
                    Docs →
                  </a>
                )}
                {tech.video && (
                  <a href={tech.video} target="_blank" rel="noopener noreferrer"
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 underline">
                    Video →
                  </a>
                )}
              </div>

              {/* Projects */}
              {tech.projects && tech.projects.length > 0 && (
                <div>
                  <p className="text-[10px] text-zinc-500 mb-1">Projects:</p>
                  <ul className="text-[10px] text-zinc-400 space-y-0.5 list-disc list-inside">
                    {tech.projects.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
```

### 4. Category Section
Each category is a section with a header badge and grid of tech cards.

```tsx
function CategorySection({ title, techs }: { title: string; techs: TechType[] }) {
  const categoryOrder = ['Basics', 'Frontend', 'Backend', 'Database', 'DevOps']
  const categoryColors: Record<string, string> = {
    'Frontend': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'Backend': 'bg-green-500/10 text-green-400 border-green-500/20',
    'Database': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    'DevOps': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    'Basics': 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
          categoryColors[title] || 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
        }`}>
          {title}
        </span>
        <div className="flex-1 h-px bg-zinc-800/50" />
        <span className="text-xs text-zinc-500">
          {techs.filter(t => getProgress(t.id).status === 'completed').length}/{techs.length}
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {techs.map(tech => (
          <TechNodeCard key={tech.id} tech={tech} />
        ))}
      </div>
    </motion.div>
  )
}
```

## Page Layout

```tsx
export default function Roadmap() {
  const { getProgress } = useRoadmapStore()

  const { completed, learning, notStarted } = useMemo(() => {
    const nonCheckpoints = roadmapTechs.filter(t => !t.isCheckpoint)
    return {
      completed: nonCheckpoints.filter(t => getProgress(t.id).status === 'completed').length,
      learning: nonCheckpoints.filter(t => getProgress(t.id).status === 'learning').length,
      notStarted: nonCheckpoints.filter(t => getProgress(t.id).status === 'not-started').length,
      total: nonCheckpoints.length,
    }
  }, [getProgress])

  const categories = useMemo(() => {
    const cats = new Map<string, TechType[]>()
    for (const tech of roadmapTechs) {
      if (!cats.has(tech.category)) cats.set(tech.category, [])
      cats.get(tech.category)!.push(tech)
    }
    return Array.from(cats.entries())
  }, [])

  const sortedCategories = useMemo(() => {
    const order = ['Basics', 'Frontend', 'Backend', 'Database', 'DevOps']
    return [...categories].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
  }, [categories])

  return (
    <div className="space-y-6">
      <HeaderSection completed={completed} learning={learning} notStarted={notStarted} total={total} />
      <LegendBar />
      {sortedCategories.map(([category, techs]) => (
        <CategorySection key={category} title={category} techs={techs} />
      ))}
    </div>
  )
}
```

## Steps
1. Read current `src/pages/Roadmap.tsx` and `src/data/roadmap.ts` and `src/store/roadmapStore.ts`
2. Replace the entire file
3. Run `cd placement-os && npx tsc --noEmit`
4. Fix type errors
5. Run `cd placement-os && npx vite build 2>&1`
6. Commit: `git add -A && git commit -m "redesign: full stack roadmap → connected node cards with category grid, progress tracking, and expandable details"`

Write report to `.superpowers/sdd/phase4-report.md`. Return DONE, commit hash, tsc result, build result.