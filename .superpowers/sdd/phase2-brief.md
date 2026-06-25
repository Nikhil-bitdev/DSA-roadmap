# Phase 2: Dashboard Redesign

Replace `src/pages/Dashboard.tsx` with a premium, multi-section dashboard.

**Available imports:**
- `useDSAStore` from `../store/dsaStore` — `getSectionStats(sectionId)` returns `{total, solved, easy, medium, hard, easySolved, mediumSolved, hardSolved}`
- `useRoadmapStore` from `../store/roadmapStore` — `getProgress(techId)` returns `{status, hoursSpent, confidence, ...}`
- `usePlannerStore` from `../store/plannerStore` — `tasks` array with `{date, category, startTime, endTime, status, ...}`
- `allSections` from `../data/dsa`
- `roadmapTechs` from `../data/roadmap`
- `ProgressBar` from `../components/ProgressBar`
- `framer-motion` installed — use `motion` for animations
- `recharts` installed — not needed on dashboard, just stats page

## Layout Structure

```
<div className="space-y-6">
  <HeroSection />                          // Full width
  <QuickStatsGrid />                       // 2 rows of stat cards
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="lg:col-span-2 space-y-6">
      <TodayTimeline />                    // Planner timeline
      <ContinueLearning />                  // Learning cards
      <UpcomingRevisions />                 // Revisions
    </div>
    <div className="space-y-6">
      <WeeklyHeatmap />                    // Contribution mini heatmap
      <RecentAchievements />               // Badges
      <PomodoroWidget />                   // Circular timer
      <QuickNotesWidget />                 // Sticky note
      <RecentActivity />                   // Activity feed
    </div>
  </div>
</div>
```

## Components to Build (all inline in Dashboard.tsx)

### 1. HeroSection
- Time-based greeting "Good Morning/Afternoon/Evening, Nikhil 👋" (hardcode "Nikhil" or use a variable)
- "Current Goal: Become a Full Stack Software Engineer" subtitle
- Today's progress bar: "68% — 3 of 5 Tasks Completed"
- Current Streak 🔥 with flame emoji, Study Time Today display
- Quote of the Day (from existing quotes array)
- "Continue Learning" button linking to /dsa-tracker
- Motion: `motion.div` with `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}` staggered children

```tsx
function HeroSection() {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  
  // Calculate today's tasks from planner store
  const today = (() => {
    const d = new Date()
    return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`
  })()
  const { tasks } = usePlannerStore()
  const todayTasks = tasks.filter(t => t.date === today)
  const completedTasks = todayTasks.filter(t => t.status === 'done')
  const todayProgress = todayTasks.length > 0 ? Math.round((completedTasks.length / todayTasks.length) * 100) : 0
  
  // Streak from localStorage (or 0)
  const streak = parseInt(localStorage.getItem('placement-os-streak') || '0')
  
  // Study time from roadmap store
  const { getProgress } = useRoadmapStore()
  const totalHours = roadmapTechs
    .filter(t => !t.isCheckpoint)
    .reduce((sum, t) => sum + getProgress(t.id).hoursSpent, 0)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card-premium p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-stone-900 dark:text-white tracking-tight">
              {greeting}, Nikhil 👋
            </h1>
            <p className="text-sm text-stone-500 dark:text-zinc-400 mt-1">
              Current Goal: Become a Full Stack Software Engineer
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-4 text-sm">
              <span className="text-stone-600 dark:text-zinc-300">Today's Progress</span>
              <span className="font-mono text-indigo-400 font-semibold">{todayProgress}%</span>
              <span className="text-stone-400">•</span>
              <span className="text-stone-500">{completedTasks.length} of {todayTasks.length} Tasks Completed</span>
            </div>
            <div className="w-full max-w-md h-2 bg-stone-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${todayProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <span className="text-stone-600 dark:text-zinc-300">Current Streak 🔥 {streak} days</span>
            <span className="text-stone-600 dark:text-zinc-300">Study Time Today • {totalHours}h total</span>
          </div>
        </div>
        <div className="space-y-2 text-right">
          <p className="text-xs text-stone-400 italic max-w-xs">"{quotes[Math.floor(Math.random() * quotes.length)]}"</p>
          <NavLink to="/dsa-tracker" className="btn-primary inline-block">Continue Learning →</NavLink>
        </div>
      </div>
    </motion.div>
  )
}
```

### 2. QuickStatsGrid
10 stat cards in a responsive grid (5 per row on desktop, 3 on tablet, 2 on mobile).

Each card shows: label, value (large number), progress bar or indicator, icon.

Stats to compute:
1. Overall Progress — avg of DSA + Roadmap percentages
2. DSA Progress — `useDSAStore` totalSolved/totalProblems
3. Development Progress — roadmap completed/total
4. Core Subjects Progress — placeholder (0%)
5. Study Hours — total from roadmap
6. XP — placeholder (0, gamification later)
7. Current Level — placeholder (1)
8. Problems Solved — from DSA store
9. Projects Completed — placeholder (0)
10. GitHub Streak — placeholder (0)

```tsx
function QuickStatsGrid() {
  // ... compute all stats
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="card-premium p-4 hover:border-indigo-500/20 transition-all duration-300"
        >
          <p className="text-xs text-zinc-400">{stat.label}</p>
          <p className="stat-value text-white mt-1">{stat.value}</p>
          {stat.progress !== undefined && (
            <div className="mt-2 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-indigo-500" style={{ width: `${stat.progress}%` }} />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}
```

### 3. TodayTimeline
Shows today's tasks from plannerStore in a timeline format.

```tsx
function TodayTimeline() {
  const today = /* DD-MM-YYYY */
  const { tasks } = usePlannerStore()
  const todayTasks = tasks.filter(t => t.date === today).sort((a, b) => a.startTime.localeCompare(b.startTime))

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card-premium p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Today's Planner</h2>
        <span className="text-xs text-zinc-400">{today}</span>
      </div>
      <div className="space-y-0">
        {todayTasks.length === 0 ? (
          <p className="text-sm text-zinc-500 py-4">No tasks scheduled for today</p>
        ) : (
          todayTasks.map((task, i) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-4 py-3 border-l-2 pl-4 -ml-[1px] ${
                task.status === 'done'
                  ? 'border-green-500/50 opacity-60'
                  : 'border-indigo-500/50'
              }`}
            >
              <span className="text-xs font-mono text-zinc-500 w-12">{task.startTime}</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400`}>
                {task.category}
              </span>
              <span className={`text-sm flex-1 ${task.status === 'done' ? 'line-through text-zinc-600' : 'text-stone-700 dark:text-zinc-300'}`}>
                {task.category} — {task.startTime}–{task.endTime}
              </span>
              {task.status === 'done' && <span className="text-green-400 text-xs">✓</span>}
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}
```

### 4. ContinueLearning
Cards for sections/technologies the user has started but not completed.

Read from DSA store: find sections with some progress but not 100%.
Read from roadmap: find technologies with 'learning' status.

```tsx
function ContinueLearning() {
  const { getSectionStats } = useDSAStore()
  const { getProgress } = useRoadmapStore()

  // Find in-progress DSA sections
  const inProgressDSASections = allSections
    .filter(s => {
      const stats = getSectionStats(s.id)
      return stats.solved > 0 && stats.solved < stats.total
    })
    .slice(0, 2)
    .map(s => {
      const stats = getSectionStats(s.id)
      return {
        title: s.title,
        type: 'DSA' as const,
        progress: stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0,
        link: '/dsa-tracker',
      }
    })

  // Find in-progress roadmap techs
  const inProgressTechs = roadmapTechs
    .filter(t => !t.isCheckpoint && getProgress(t.id).status === 'learning')
    .slice(0, 2)
    .map(t => ({
      title: t.name,
      type: 'Development' as const,
      progress: Math.min(100, Math.round((getProgress(t.id).hoursSpent / 40) * 100)),
      link: '/roadmap',
    }))

  const items = [...inProgressDSASections, ...inProgressTechs]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card-premium p-6">
      <h2 className="section-title mb-4">Continue Learning</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <NavLink key={item.title} to={item.link} className="p-4 rounded-xl bg-stone-100 dark:bg-zinc-800/50 hover:bg-stone-200 dark:hover:bg-zinc-800 transition-all duration-200 border border-transparent hover:border-indigo-500/20">
            <p className="text-xs text-zinc-400 uppercase tracking-wider">{item.type}</p>
            <p className="text-sm font-medium text-stone-800 dark:text-zinc-200 mt-1">{item.title}</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-zinc-700/50 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-indigo-500" style={{ width: `${item.progress}%` }} />
              </div>
              <span className="text-xs font-mono text-indigo-400">{item.progress}%</span>
            </div>
          </NavLink>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-zinc-500 col-span-2 py-4">Start learning to see progress here</p>
        )}
      </div>
    </motion.div>
  )
}
```

### 5. UpcomingRevisions
Show revisions due from a localStorage-based revision system (or just placeholder for now with real dates).

Simple hardcoded: "Arrays — Due tomorrow", "React Hooks — Due in 2 days", etc. Show as a list with date badges.

### 6. WeeklyHeatmap
A miniature GitHub-style contribution heatmap (7 columns × ~5 rows of small colored squares using the user's planner task completion data).

If no data, show a simplified "No activity yet" state.

### 7. RecentAchievements
Simple grid of achievement badges from localStorage or placeholder.

Show 4-6 badges: "First 10 Problems", "Completed Arrays", "7-Day Streak", etc.
Use emoji or simple SVG for icons. Locked ones are grayed out.

### 8. PomodoroWidget
Simple circular timer display inside the dashboard.
- Shows 25:00 as large centered text
- Start/Pause/Reset buttons below
- Circular progress ring (CSS conic-gradient or SVG circle)

```tsx
function PomodoroWidget() {
  const [minutes, setMinutes] = useState(25)
  const [seconds, setSeconds] = useState(0)
  const [isActive, setIsActive] = useState(false)
  // ... timer logic with useRef for interval

  const totalSeconds = 25 * 60
  const remaining = minutes * 60 + seconds
  const progress = ((totalSeconds - remaining) / totalSeconds) * 100

  return (
    <div className="card-premium p-6 text-center">
      <h2 className="section-title mb-4">Pomodoro</h2>
      <div className="relative w-32 h-32 mx-auto">
        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#27272a" strokeWidth="4" />
          <circle cx="60" cy="60" r="54" fill="none" stroke="#6366f1" strokeWidth="4"
            strokeDasharray={`${2 * Math.PI * 54}`}
            strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-mono font-bold text-white">{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
        </div>
      </div>
      <div className="flex gap-2 justify-center mt-4">
        <button onClick={() => setIsActive(!isActive)} className="btn-primary text-xs px-3 py-1.5">{isActive ? 'Pause' : 'Start'}</button>
        <button onClick={() => { setMinutes(25); setSeconds(0); setIsActive(false) }} className="btn-ghost text-xs">Reset</button>
      </div>
    </div>
  )
}
```

### 9. QuickNotesWidget
Simple textarea inside a card, saved to localStorage key `placement-os-quick-notes`.

```tsx
function QuickNotesWidget() {
  const [note, setNote] = useState(() => localStorage.getItem('placement-os-quick-notes') || '')
  useEffect(() => { localStorage.setItem('placement-os-quick-notes', note) }, [note])

  return (
    <div className="card-premium p-6">
      <h2 className="section-title mb-3">Quick Notes</h2>
      <textarea value={note} onChange={e => setNote(e.target.value)}
        placeholder="Type a quick note..."
        className="w-full h-24 px-3 py-2 rounded-xl bg-stone-100 dark:bg-zinc-800/50 border border-stone-200 dark:border-zinc-700/50 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-zinc-500"
      />
    </div>
  )
}
```

### 10. RecentActivity
Display recent completions: problems solved (from DSA store progress entries with `completedAt`), roadmap techs completed.

Show the 5 most recent. If none, show a helpful message.

## Full Page Integration

The Dashboard default export should compose all these sections. Use `useMemo` for expensive computations. Keep all data reads at the top level and pass down as props where possible. Use framer-motion's `AnimatePresence` for the timeline items.

## Steps

1. Replace `src/pages/Dashboard.tsx` with the full new implementation
2. Run `cd placement-os && npx tsc --noEmit`
3. Run `cd placement-os && npx vite build 2>&1`
4. Commit: `git add -A && git commit -m "redesign: dashboard — hero, stats grid, timeline, continue learning, pomodoro, quick notes, activity"`

Write report to `.superpowers/sdd/phase2-report.md`. Return DONE, commit hash, tsc, build.