import { useState, useEffect } from "react";

const DSA_DATA = [
  {
    id: "arrays",
    pattern: "Arrays & Hashing",
    week: "Week 1–2",
    intuition: "Use when you need to count, group, or look up elements in O(1). A HashMap trades space for time — if brute force is O(n²), hashing likely gives O(n).",
    signals: ["'Find pair/triplet that sums to X'", "'Count frequency'", "'Find duplicate'", "'Group anagrams'", "'Two Sum' style phrasing"],
    problems: [
      { name: "Two Sum", diff: "Easy", lc: true, must: true },
      { name: "Contains Duplicate", diff: "Easy", lc: true, must: true },
      { name: "Valid Anagram", diff: "Easy", lc: true, must: true },
      { name: "Group Anagrams", diff: "Medium", lc: true, must: true },
      { name: "Top K Frequent Elements", diff: "Medium", lc: true, must: true },
      { name: "Product of Array Except Self", diff: "Medium", lc: true, must: false },
      { name: "Longest Consecutive Sequence", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "two-pointers",
    pattern: "Two Pointers",
    week: "Week 2–3",
    intuition: "Use on sorted arrays or linked lists when you need to compare or sum elements from both ends. Eliminates one nested loop.",
    signals: ["Sorted array", "'Find pair with sum'", "'Remove duplicates in-place'", "'Palindrome check'", "'Container with most water'"],
    problems: [
      { name: "Valid Palindrome", diff: "Easy", lc: true, must: true },
      { name: "Two Sum II (Sorted Input)", diff: "Medium", lc: true, must: true },
      { name: "3Sum", diff: "Medium", lc: true, must: true },
      { name: "Container With Most Water", diff: "Medium", lc: true, must: true },
      { name: "Trapping Rain Water", diff: "Hard", lc: true, must: true },
      { name: "Remove Duplicates from Sorted Array", diff: "Easy", lc: true, must: false },
      { name: "Sort Colors (Dutch National Flag)", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "sliding-window",
    pattern: "Sliding Window",
    week: "Week 3",
    intuition: "Use when you need max/min/count of a contiguous subarray of size k or a variable-size window satisfying a condition. Avoid recomputing from scratch each step.",
    signals: ["'Subarray/substring of size k'", "'Longest subarray with condition'", "'Minimum window'", "'At most k distinct'"],
    problems: [
      { name: "Best Time to Buy and Sell Stock", diff: "Easy", lc: true, must: true },
      { name: "Longest Substring Without Repeating Characters", diff: "Medium", lc: true, must: true },
      { name: "Longest Repeating Character Replacement", diff: "Medium", lc: true, must: true },
      { name: "Minimum Window Substring", diff: "Hard", lc: true, must: true },
      { name: "Permutation in String", diff: "Medium", lc: true, must: true },
      { name: "Sliding Window Maximum", diff: "Hard", lc: true, must: false },
      { name: "Fruit Into Baskets", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "stack",
    pattern: "Stack & Monotonic Stack",
    week: "Week 4",
    intuition: "Use stack for matching/balancing problems. Use monotonic stack when you need the 'next greater/smaller element' — maintain a decreasing or increasing order.",
    signals: ["'Valid parentheses'", "'Next greater element'", "'Daily temperatures'", "'Largest rectangle'", "Nested structure evaluation"],
    problems: [
      { name: "Valid Parentheses", diff: "Easy", lc: true, must: true },
      { name: "Min Stack", diff: "Medium", lc: true, must: true },
      { name: "Daily Temperatures", diff: "Medium", lc: true, must: true },
      { name: "Largest Rectangle in Histogram", diff: "Hard", lc: true, must: true },
      { name: "Car Fleet", diff: "Medium", lc: true, must: true },
      { name: "Evaluate Reverse Polish Notation", diff: "Medium", lc: true, must: false },
      { name: "Asteroid Collision", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "binary-search",
    pattern: "Binary Search",
    week: "Week 4–5",
    intuition: "Whenever the search space is sorted or monotonic (answer has a clear 'feasible/not feasible' property), binary search can reduce O(n) to O(log n).",
    signals: ["Sorted array", "'Find minimum/maximum satisfying condition'", "'Search in rotated'", "'Kth smallest'", "Answer lies in a range"],
    problems: [
      { name: "Binary Search", diff: "Easy", lc: true, must: true },
      { name: "Find Minimum in Rotated Sorted Array", diff: "Medium", lc: true, must: true },
      { name: "Search in Rotated Sorted Array", diff: "Medium", lc: true, must: true },
      { name: "Koko Eating Bananas", diff: "Medium", lc: true, must: true },
      { name: "Median of Two Sorted Arrays", diff: "Hard", lc: true, must: true },
      { name: "Time Based Key-Value Store", diff: "Medium", lc: true, must: false },
      { name: "Search a 2D Matrix", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "linked-list",
    pattern: "Linked List",
    week: "Week 5",
    intuition: "Master fast/slow pointers (Floyd's cycle detection) and dummy node technique for elegant insertion/deletion. Reversal is a core building block.",
    signals: ["'Detect cycle'", "'Find middle'", "'Merge two lists'", "'Reverse'", "'Nth node from end'"],
    problems: [
      { name: "Reverse Linked List", diff: "Easy", lc: true, must: true },
      { name: "Merge Two Sorted Lists", diff: "Easy", lc: true, must: true },
      { name: "Linked List Cycle", diff: "Easy", lc: true, must: true },
      { name: "Find the Duplicate Number", diff: "Medium", lc: true, must: true },
      { name: "LRU Cache", diff: "Medium", lc: true, must: true },
      { name: "Merge K Sorted Lists", diff: "Hard", lc: true, must: false },
      { name: "Reverse Nodes in K-Group", diff: "Hard", lc: true, must: false },
    ],
  },
  {
    id: "trees",
    pattern: "Trees (DFS/BFS on Trees)",
    week: "Week 6–7",
    intuition: "Most tree problems = DFS (recursion). Ask: what does this function return for a subtree? Think bottom-up. BFS (level-order) when you need level-by-level info.",
    signals: ["'Height/depth'", "'Diameter'", "'Path sum'", "'Lowest common ancestor'", "'Level order'", "'Symmetric/balanced'"],
    problems: [
      { name: "Invert Binary Tree", diff: "Easy", lc: true, must: true },
      { name: "Maximum Depth of Binary Tree", diff: "Easy", lc: true, must: true },
      { name: "Diameter of Binary Tree", diff: "Easy", lc: true, must: true },
      { name: "Lowest Common Ancestor of BST", diff: "Medium", lc: true, must: true },
      { name: "Binary Tree Level Order Traversal", diff: "Medium", lc: true, must: true },
      { name: "Binary Tree Maximum Path Sum", diff: "Hard", lc: true, must: true },
      { name: "Serialize and Deserialize Binary Tree", diff: "Hard", lc: true, must: false },
      { name: "Construct Binary Tree from Preorder and Inorder", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "heap",
    pattern: "Heap / Priority Queue",
    week: "Week 7",
    intuition: "Use when you repeatedly need the min or max of a dynamic set. Think 'k largest/smallest/frequent' — min-heap of size k is the trick.",
    signals: ["'K largest/smallest'", "'K most frequent'", "'Median from stream'", "'Task scheduling'", "'Merge k sorted'"],
    problems: [
      { name: "Kth Largest Element in Array", diff: "Medium", lc: true, must: true },
      { name: "Top K Frequent Elements", diff: "Medium", lc: true, must: true },
      { name: "Find Median from Data Stream", diff: "Hard", lc: true, must: true },
      { name: "Task Scheduler", diff: "Medium", lc: true, must: true },
      { name: "K Closest Points to Origin", diff: "Medium", lc: true, must: true },
      { name: "Design Twitter (Feed)", diff: "Medium", lc: true, must: false },
      { name: "IPO", diff: "Hard", lc: true, must: false },
    ],
  },
  {
    id: "backtracking",
    pattern: "Backtracking",
    week: "Week 8",
    intuition: "Explore all possibilities by building a solution step-by-step and undoing (backtracking) bad choices. Used for permutations, combinations, and constraint satisfaction.",
    signals: ["'All possible subsets/permutations/combinations'", "'Generate all valid...'", "'N-Queens'", "'Sudoku'"],
    problems: [
      { name: "Subsets", diff: "Medium", lc: true, must: true },
      { name: "Combination Sum", diff: "Medium", lc: true, must: true },
      { name: "Permutations", diff: "Medium", lc: true, must: true },
      { name: "Word Search", diff: "Medium", lc: true, must: true },
      { name: "N-Queens", diff: "Hard", lc: true, must: true },
      { name: "Palindrome Partitioning", diff: "Medium", lc: true, must: false },
      { name: "Letter Combinations of a Phone Number", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "graphs",
    pattern: "Graphs (BFS / DFS)",
    week: "Week 8–9",
    intuition: "Model the problem as a graph. BFS = shortest path in unweighted graphs. DFS = connectivity, cycle detection, topological sort. Most 2D grid problems are implicit graphs.",
    signals: ["'Number of islands'", "'Shortest path'", "'Connected components'", "'Course prerequisites'", "2D grid traversal"],
    problems: [
      { name: "Number of Islands", diff: "Medium", lc: true, must: true },
      { name: "Clone Graph", diff: "Medium", lc: true, must: true },
      { name: "Max Area of Island", diff: "Medium", lc: true, must: true },
      { name: "Pacific Atlantic Water Flow", diff: "Medium", lc: true, must: true },
      { name: "Course Schedule (Cycle Detection)", diff: "Medium", lc: true, must: true },
      { name: "Rotting Oranges", diff: "Medium", lc: true, must: false },
      { name: "Word Ladder", diff: "Hard", lc: true, must: false },
    ],
  },
  {
    id: "dp-1d",
    pattern: "Dynamic Programming — 1D",
    week: "Week 9–10",
    intuition: "When a problem has overlapping subproblems and optimal substructure. Start with recursion + memoization, then convert to tabulation. 1D DP = state depends on previous 1–2 values.",
    signals: ["'Max/min to reach end'", "'Number of ways'", "'Climb stairs'", "'Rob houses'", "Choices at each index"],
    problems: [
      { name: "Climbing Stairs", diff: "Easy", lc: true, must: true },
      { name: "House Robber", diff: "Medium", lc: true, must: true },
      { name: "House Robber II", diff: "Medium", lc: true, must: true },
      { name: "Longest Increasing Subsequence", diff: "Medium", lc: true, must: true },
      { name: "Word Break", diff: "Medium", lc: true, must: true },
      { name: "Coin Change", diff: "Medium", lc: true, must: true },
      { name: "Decode Ways", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "dp-2d",
    pattern: "Dynamic Programming — 2D",
    week: "Week 10",
    intuition: "State depends on two sequences or a 2D grid. Think dp[i][j] as 'answer using first i of A and first j of B'. Common in string matching problems.",
    signals: ["Two strings/arrays", "'Edit distance'", "'LCS'", "'Unique paths on grid'", "'Regex matching'"],
    problems: [
      { name: "Unique Paths", diff: "Medium", lc: true, must: true },
      { name: "Longest Common Subsequence", diff: "Medium", lc: true, must: true },
      { name: "Edit Distance", diff: "Medium", lc: true, must: true },
      { name: "Distinct Subsequences", diff: "Hard", lc: true, must: true },
      { name: "Interleaving String", diff: "Medium", lc: true, must: true },
      { name: "Regular Expression Matching", diff: "Hard", lc: true, must: false },
      { name: "Maximal Square", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "dp-knapsack",
    pattern: "DP — Knapsack (0/1 & Unbounded)",
    week: "Week 11",
    intuition: "Classic 'pick or skip' decision per item. 0/1 Knapsack: each item used once. Unbounded: items reusable. Partition/subset sum problems are disguised knapsack.",
    signals: ["'Subset with sum X'", "'Partition into equal subsets'", "'Max value within capacity'", "'Minimum coins'", "'Target sum'"],
    problems: [
      { name: "Partition Equal Subset Sum", diff: "Medium", lc: true, must: true },
      { name: "Coin Change", diff: "Medium", lc: true, must: true },
      { name: "Coin Change II (Count Ways)", diff: "Medium", lc: true, must: true },
      { name: "Target Sum", diff: "Medium", lc: true, must: true },
      { name: "Last Stone Weight II", diff: "Medium", lc: true, must: true },
      { name: "Ones and Zeroes", diff: "Medium", lc: true, must: false },
      { name: "Maximum Profit in Job Scheduling", diff: "Hard", lc: true, must: false },
    ],
  },
  {
    id: "greedy",
    pattern: "Greedy",
    week: "Week 11",
    intuition: "Make the locally optimal choice at each step. Works when the problem has the 'greedy choice property' — local best = global best. Prove correctness by exchange argument.",
    signals: ["'Minimum number of...'", "'Maximum meetings/intervals'", "'Jump game'", "Scheduling problems", "'Always pick the largest/smallest first'"],
    problems: [
      { name: "Jump Game", diff: "Medium", lc: true, must: true },
      { name: "Jump Game II", diff: "Medium", lc: true, must: true },
      { name: "Gas Station", diff: "Medium", lc: true, must: true },
      { name: "Hand of Straights", diff: "Medium", lc: true, must: true },
      { name: "Merge Intervals", diff: "Medium", lc: true, must: true },
      { name: "Non-overlapping Intervals", diff: "Medium", lc: true, must: false },
      { name: "Partition Labels", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "tries",
    pattern: "Tries",
    week: "Week 12",
    intuition: "Prefix tree for efficient string prefix search. Use when you need to store and query a large dictionary of words with common prefixes. O(L) per operation where L = word length.",
    signals: ["'Search word with prefix'", "'Autocomplete'", "'Word dictionary with wildcard'", "Multiple prefix queries on same dataset"],
    problems: [
      { name: "Implement Trie (Prefix Tree)", diff: "Medium", lc: true, must: true },
      { name: "Design Add and Search Words", diff: "Medium", lc: true, must: true },
      { name: "Word Search II", diff: "Hard", lc: true, must: true },
      { name: "Longest Word in Dictionary", diff: "Medium", lc: true, must: true },
      { name: "Replace Words", diff: "Medium", lc: true, must: false },
      { name: "Maximum XOR of Two Numbers (Bit Trie)", diff: "Medium", lc: true, must: false },
    ],
  },
  {
    id: "advanced-graphs",
    pattern: "Advanced Graphs",
    week: "Week 12",
    intuition: "Dijkstra for weighted shortest paths. Union-Find for dynamic connectivity. Topological sort for dependency ordering. These are the 3 pillars of advanced graph interviews.",
    signals: ["'Shortest path with weights'", "'Minimum spanning tree'", "'Detect cycle in undirected graph'", "'Course schedule ordering'", "'Network delay time'"],
    problems: [
      { name: "Network Delay Time (Dijkstra)", diff: "Medium", lc: true, must: true },
      { name: "Cheapest Flights Within K Stops (Bellman-Ford)", diff: "Medium", lc: true, must: true },
      { name: "Course Schedule II (Topological Sort)", diff: "Medium", lc: true, must: true },
      { name: "Redundant Connection (Union-Find)", diff: "Medium", lc: true, must: true },
      { name: "Min Cost to Connect All Points (Prim/Kruskal)", diff: "Medium", lc: true, must: true },
      { name: "Swim in Rising Water", diff: "Hard", lc: true, must: false },
      { name: "Alien Dictionary", diff: "Hard", lc: true, must: false },
    ],
  },
];

const TIMELINE = [
  { month: "Month 1", label: "Foundations", weeks: "Weeks 1–4", patterns: "Arrays & Hashing, Two Pointers, Sliding Window, Stack", goal: "Build pattern recognition. Solve all must-dos. No rushing." },
  { month: "Month 2", label: "Core DSA", weeks: "Weeks 5–8", patterns: "Binary Search, Linked List, Trees, Heap, Backtracking", goal: "This is the interview density zone. Trees alone = 30% of interviews. Spend extra time here." },
  { month: "Month 3", label: "Advanced", weeks: "Weeks 9–12", patterns: "Graphs, DP (1D→2D→Knapsack), Greedy, Tries, Advanced Graphs", goal: "Consolidate DP with Aditya Verma's playlist. Revise all patterns in final 2 weeks." },
];

const DIFF_STYLE = {
  Easy: "diff-easy",
  Medium: "diff-med",
  Hard: "diff-hard",
};

export default function DSASheet() {
  const [checked, setChecked] = useState({});
  const [activePattern, setActivePattern] = useState("arrays");
  const [activeTab, setActiveTab] = useState("sheet");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("dsa-progress") || "{}");
      setChecked(saved);
    } catch {}
  }, []);

  const toggle = (key) => {
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    try { localStorage.setItem("dsa-progress", JSON.stringify(next)); } catch {}
  };

  const totalProblems = DSA_DATA.reduce((a, p) => a + p.problems.length, 0);
  const solvedCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((solvedCount / totalProblems) * 100);

  const active = DSA_DATA.find(d => d.id === activePattern);

  const filteredProblems = active ? active.problems.filter(p => {
    if (filter === "must") return p.must;
    if (filter === "unsolved") return !checked[`${active.id}-${p.name}`];
    return true;
  }) : [];

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0a0a0f;
          --surface: #111118;
          --card: #16161f;
          --border: #1e1e2e;
          --accent: #7c6bff;
          --accent2: #ff6b6b;
          --accent3: #6bffb8;
          --text: #e8e8f0;
          --muted: #6b6b85;
          --easy: #6bffb8;
          --med: #ffd76b;
          --hard: #ff6b6b;
        }

        body { background: var(--bg); }

        .app {
          font-family: 'Syne', sans-serif;
          background: var(--bg);
          color: var(--text);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .header {
          padding: 24px 28px 16px;
          border-bottom: 1px solid var(--border);
          background: linear-gradient(135deg, #0d0d18 0%, #111118 100%);
        }

        .header-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .title-block h1 {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.5px;
          background: linear-gradient(90deg, #fff 0%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .title-block p {
          font-size: 12px;
          color: var(--muted);
          font-family: 'JetBrains Mono', monospace;
          margin-top: 2px;
        }

        .progress-block {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
        }

        .progress-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--muted);
        }

        .progress-nums {
          font-size: 14px;
          font-weight: 700;
          color: var(--accent3);
        }

        .progress-bar-wrap {
          width: 140px;
          height: 4px;
          background: var(--border);
          border-radius: 99px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--accent3));
          border-radius: 99px;
          transition: width 0.4s ease;
        }

  .tabs {
          display: flex;
          gap: 4px;
          padding: 12px 28px 0;
          border-bottom: 1px solid var(--border);
        }

        .tab-btn {
          background: none;
          border: none;
          color: var(--muted);
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 600;
          padding: 8px 14px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }

        .tab-btn.active {
          color: var(--accent);
          border-bottom-color: var(--accent);
        }

        .tab-btn:hover:not(.active) { color: var(--text); }

        .body {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        /* SIDEBAR */
        .sidebar {
          width: 220px;
          min-width: 220px;
          border-right: 1px solid var(--border);
          overflow-y: auto;
          padding: 12px 8px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .sidebar::-webkit-scrollbar { width: 3px; }
        .sidebar::-webkit-scrollbar-track { background: transparent; }
        .sidebar::-webkit-scrollbar-thumb { background: var(--border); border-radius: 99px; }

        .sidebar-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 10px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.15s;
          gap: 8px;
        }

        .sidebar-item:hover { background: var(--card); }
        .sidebar-item.active { background: var(--border); }

        .sidebar-item-left {
          display: flex;
          flex-direction: column;
          gap: 1px;
          flex: 1;
          min-width: 0;
        }

        .sidebar-name {
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sidebar-week {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: var(--muted);
        }

        .sidebar-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 99px;
          background: var(--border);
          color: var(--muted);
          white-space: nowrap;
        }

        .sidebar-badge.complete { background: rgba(107,255,184,0.15); color: var(--accent3); }

        /* MAIN */
        .main {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
        }

        .main::-webkit-scrollbar { width: 4px; }
        .main::-webkit-scrollbar-track { background: transparent; }
        .main::-webkit-scrollbar-thumb { background: var(--border); border-radius: 99px; }

        .pattern-header {
          margin-bottom: 18px;
        }

        .pattern-title {
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.3px;
          margin-bottom: 14px;
        }

        .info-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 18px;
        }

        .info-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px 14px;
        }

        .info-card-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 6px;
        }

        .info-card-text {
          font-size: 12px;
          color: var(--text);
          line-height: 1.5;
        }

        .signal-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .signal-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          padding: 3px 8px;
          border-radius: 5px;
          background: rgba(124,107,255,0.12);
          color: var(--accent);
          border: 1px solid rgba(124,107,255,0.2);
        }

        /* FILTERS */
        .filters {
          display: flex;
          gap: 6px;
          margin-bottom: 14px;
        }

        .filter-btn {
          font-family: 'Syne', sans-serif;
          font-size: 11px;
          font-weight: 600;
          padding: 5px 10px;
          border-radius: 6px;
          border: 1px solid var(--border);
          background: none;
          color: var(--muted);
          cursor: pointer;
          transition: all 0.15s;
        }

        .filter-btn.active, .filter-btn:hover {
          background: var(--border);
          color: var(--text);
        }

        /* TABLE */
        .problems-table {
          width: 100%;
          border-collapse: collapse;
        }

        .problems-table th {
          text-align: left;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--muted);
          padding: 8px 12px;
          border-bottom: 1px solid var(--border);
        }

        .problems-table td {
          padding: 10px 12px;
          border-bottom: 1px solid rgba(30,30,46,0.6);
          font-size: 13px;
          vertical-align: middle;
        }

        .problem-row {
          transition: background 0.12s;
          cursor: pointer;
        }

        .problem-row:hover { background: rgba(22,22,31,0.8); }
        .problem-row.solved { opacity: 0.5; }

        .check-cell { width: 36px; }

        .checkbox {
          width: 18px;
          height: 18px;
          border: 2px solid var(--border);
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s;
          flex-shrink: 0;
        }

        .checkbox.checked {
          background: var(--accent3);
          border-color: var(--accent3);
        }

        .checkmark { font-size: 11px; color: #000; font-weight: 900; }

        .problem-name {
          font-weight: 600;
          font-size: 13px;
        }

        .lc-link {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: var(--accent);
          text-decoration: none;
          padding: 2px 6px;
          background: rgba(124,107,255,0.1);
          border-radius: 4px;
          border: 1px solid rgba(124,107,255,0.2);
        }

        .lc-link:hover { background: rgba(124,107,255,0.2); }

        .diff-easy { color: var(--easy); font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 500; }
        .diff-med { color: var(--med); font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 500; }
        .diff-hard { color: var(--hard); font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 500; }

        .must-star { color: #ffd76b; font-size: 14px; }
        .must-check { color: var(--accent3); font-size: 13px; }

        /* TIMELINE TAB */
        .timeline {
          max-width: 680px;
          padding: 4px 0;
        }

        .timeline-header {
          margin-bottom: 24px;
        }

        .timeline-header h2 {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .timeline-header p {
          font-size: 12px;
          color: var(--muted);
        }

        .month-card {
          display: flex;
          gap: 16px;
          margin-bottom: 16px;
        }

        .month-spine {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
        }

        .month-dot {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .month-dot.m1 { background: rgba(124,107,255,0.2); color: var(--accent); border: 2px solid var(--accent); }
        .month-dot.m2 { background: rgba(255,215,107,0.15); color: var(--med); border: 2px solid var(--med); }
        .month-dot.m3 { background: rgba(107,255,184,0.15); color: var(--accent3); border: 2px solid var(--accent3); }

        .month-line {
          width: 2px;
          flex: 1;
          background: var(--border);
          margin: 4px 0;
          min-height: 30px;
        }

        .month-content {
          flex: 1;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 14px 16px;
          margin-bottom: 16px;
        }

        .month-title {
          font-size: 15px;
          font-weight: 800;
          margin-bottom: 2px;
        }

        .month-weeks {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: var(--muted);
          margin-bottom: 8px;
        }

        .month-patterns {
          font-size: 12px;
          color: var(--accent);
          font-weight: 600;
          margin-bottom: 6px;
        }

        .month-goal {
          font-size: 12px;
          color: #9999b8;
          line-height: 1.5;
        }

        .daily-schedule {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 16px;
          margin-top: 8px;
        }

        .daily-schedule h3 {
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 12px;
          color: var(--text);
        }

        .schedule-row {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          margin-bottom: 8px;
        }

        .schedule-time {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--accent);
          white-space: nowrap;
          min-width: 80px;
        }

        .schedule-task {
          font-size: 12px;
          color: var(--text);
          line-height: 1.4;
        }

        /* OVERVIEW */
        .overview-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 10px;
          padding: 4px 0;
        }

        .overview-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px 14px;
          cursor: pointer;
          transition: border-color 0.15s;
        }

        .overview-card:hover { border-color: var(--accent); }

        .ov-pattern {
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 6px;
          line-height: 1.3;
        }

        .ov-week {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: var(--muted);
          margin-bottom: 8px;
        }

        .ov-bar-wrap {
          height: 3px;
          background: var(--border);
          border-radius: 99px;
          overflow: hidden;
          margin-bottom: 4px;
        }

        .ov-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--accent3));
          border-radius: 99px;
          transition: width 0.4s;
        }

        .ov-count {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: var(--muted);
        }

        @media (max-width: 600px) {
          .body { flex-direction: column; }
          .sidebar { width: 100%; min-width: unset; border-right: none; border-bottom: 1px solid var(--border); flex-direction: row; overflow-x: auto; overflow-y: hidden; padding: 8px; flex-wrap: nowrap; height: auto; }
          .sidebar-item { flex-direction: row; padding: 6px 10px; min-width: fit-content; }
          .info-cards { grid-template-columns: 1fr; }
          .sidebar-week { display: none; }
        }
      `}</style>

      <div className="header">
        <div className="header-top">
          <div className="title-block">
            <h1>DSA Pattern Sheet</h1>
            <p>// placement prep · pattern-first approach</p>
          </div>
          <div className="progress-block">
            <div className="progress-label">OVERALL PROGRESS</div>
            <div className="progress-nums">{solvedCount} / {totalProblems} solved</div>
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="tabs">
        {["sheet", "overview", "timeline"].map(t => (
          <button key={t} className={`tab-btn${activeTab === t ? " active" : ""}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === "sheet" && (
        <div className="body">
          <div className="sidebar">
            {DSA_DATA.map(p => {
              const solved = p.problems.filter(q => checked[`${p.id}-${q.name}`]).length;
              const total = p.problems.length;
              const complete = solved === total;
              return (
                <div key={p.id} className={`sidebar-item${activePattern === p.id ? " active" : ""}`} onClick={() => setActivePattern(p.id)}>
                  <div className="sidebar-item-left">
                    <span className="sidebar-name">{p.pattern}</span>
                    <span className="sidebar-week">{p.week}</span>
                  </div>
                  <span className={`sidebar-badge${complete ? " complete" : ""}`}>{solved}/{total}</span>
                </div>
              );
            })}
          </div>

          <div className="main">
            {active && (
              <>
                <div className="pattern-header">
                  <div className="pattern-title">{active.pattern}</div>
                  <div className="info-cards">
                    <div className="info-card">
                      <div className="info-card-label">🧠 Core Intuition</div>
                      <div className="info-card-text">{active.intuition}</div>
                    </div>
                    <div className="info-card">
                      <div className="info-card-label">⚠️ Key Signals</div>
                      <div className="signal-tags">
                        {active.signals.map(s => <span key={s} className="signal-tag">{s}</span>)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="filters">
                  {["all", "must", "unsolved"].map(f => (
                    <button key={f} className={`filter-btn${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>
                      {f === "all" ? "All" : f === "must" ? "⭐ Must-Do" : "Unsolved"}
                    </button>
                  ))}
                </div>

                <table className="problems-table">
                  <thead>
                    <tr>
                      <th className="check-cell"></th>
                      <th>Problem</th>
                      <th>Diff</th>
                      <th>Link</th>
                      <th>Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProblems.map(p => {
                      const key = `${active.id}-${p.name}`;
                      const solved = !!checked[key];
                      const slug = p.name.toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, "-");
                      return (
                        <tr key={p.name} className={`problem-row${solved ? " solved" : ""}`} onClick={() => toggle(key)}>
                          <td className="check-cell">
                            <div className={`checkbox${solved ? " checked" : ""}`}>
                              {solved && <span className="checkmark">✓</span>}
                            </div>
                          </td>
                          <td><span className="problem-name">{p.name}</span></td>
                          <td><span className={DIFF_STYLE[p.diff]}>{p.diff}</span></td>
                          <td>
                            {p.lc && (
                              <a className="lc-link" href={`https://leetcode.com/problems/${slug}/`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>
                                LC →
                              </a>
                            )}
                          </td>
                          <td>{p.must ? <span className="must-star">⭐</span> : <span className="must-check" style={{color:"var(--muted)"}}>○</span>}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === "overview" && (
        <div className="main">
          <div style={{marginBottom: 16}}>
            <div style={{fontSize:18, fontWeight:800, marginBottom:4}}>All Patterns at a Glance</div>
            <div style={{fontSize:12, color:"var(--muted)"}}>Click any card to open that pattern</div>
          </div>
          <div className="overview-grid">
            {DSA_DATA.map(p => {
              const solved = p.problems.filter(q => checked[`${p.id}-${q.name}`]).length;
              const pct = Math.round((solved / p.problems.length) * 100);
              return (
                <div key={p.id} className="overview-card" onClick={() => { setActivePattern(p.id); setActiveTab("sheet"); }}>
                  <div className="ov-pattern">{p.pattern}</div>
                  <div className="ov-week">{p.week}</div>
                  <div className="ov-bar-wrap">
                    <div className="ov-bar" style={{width:`${pct}%`}} />
                  </div>
                  <div className="ov-count">{solved}/{p.problems.length} • {pct}%</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "timeline" && (
        <div className="main">
          <div className="timeline">
            <div className="timeline-header">
              <h2>3-Month Roadmap</h2>
              <p>1.5–2 hours/day · pattern-first · consistency over speed</p>
            </div>

            {TIMELINE.map((m, i) => (
              <div key={m.month} className="month-card">
                <div className="month-spine">
                  <div className={`month-dot m${i+1}`}>{i+1}</div>
                  {i < TIMELINE.length - 1 && <div className="month-line" />}
                </div>
                <div className="month-content">
                  <div className="month-title">{m.month} — {m.label}</div>
                  <div className="month-weeks">{m.weeks}</div>
                  <div className="month-patterns">{m.patterns}</div>
                  <div className="month-goal">{m.goal}</div>
                </div>
              </div>
            ))}

            <div className="daily-schedule">
              <h3>📅 Daily Study Template (1.5–2 hrs)</h3>
              <div className="schedule-row">
                <span className="schedule-time">0–20 min</span>
                <span className="schedule-task">Read pattern intuition, watch 1 Striver/Neetcode concept video</span>
              </div>
              <div className="schedule-row">
                <span className="schedule-time">20–70 min</span>
                <span className="schedule-task">Solve 1–2 must-do problems. Think before coding (5 min pen-paper)</span>
              </div>
              <div className="schedule-row">
                <span className="schedule-time">70–90 min</span>
                <span className="schedule-task">Review solution, check editorial if stuck, and note pattern takeaways</span>
              </div>
              <div className="schedule-row">
                <span className="schedule-time">Weekend</span>
                <span className="schedule-task">Revise week's problems. Attempt 1 stretch problem. Mock interview 1 problem under time pressure</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}