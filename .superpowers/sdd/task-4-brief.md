# Task 4: Seed All 23 DSA Sections

**Project:** `/Users/nikhil/Desktop/Roadmaps/placement-os`

Create all remaining DSA section files (02-sorting through 23-interview) with actual Striver's A2Z DSA Sheet problems. Then update the index to import all.

## Context

- Section 01-basics.ts already exists at `placement-os/src/data/dsa/01-basics.ts`
- You already have `DSASection` and `DSAProblem` types defined in `src/types/index.ts`
- Every problem needs: id, name, difficulty (easy/medium/hard), platform (LeetCode/GFG/CodeStudio/Other), solutionUrl, companyTags

## Files to Create

Create each file in `placement-os/src/data/dsa/`:

1. `02-sorting.ts` — 6 problems (Selection, Bubble, Insertion, Merge, Quick Sort + Sort 0s1s2s)
2. `03-arrays.ts` — 20+ problems (Two Sum, Best Time to Buy/Sell Stock, Next Permutation, Kadane's Algorithm, Set Matrix Zeroes, Rotate Image, Spiral Matrix, Pascal's Triangle, etc.)
3. `04-binary-search.ts` — 12+ problems (Binary Search, Lower Bound, Upper Bound, Search in Rotated Sorted Array, etc.)
4. `05-strings.ts` — 10+ problems (Reverse String, Valid Anagram, Longest Substring Without Repeating, etc.)
5. `06-linked-list.ts` — 15+ problems (Reverse Linked List, Middle of LL, Merge Two Sorted Lists, Detect Cycle, etc.)
6. `07-recursion.ts` — 8+ problems (Subsets, Permutations, Combinations, Combination Sum, N-Queens, etc.)
7. `08-bit-manipulation.ts` — 8+ problems (Check if i-th bit is set, Power of Two, Count Set Bits, XOR problems, etc.)
8. `09-stack-queue.ts` — 10+ problems (Valid Parentheses, Min Stack, Next Greater Element, LRU Cache, etc.)
9. `10-sliding-window.ts` — 6+ problems (Maximum Subarray Sum, Longest Substring Without Repeating, Sliding Window Maximum, etc.)
10. `11-heap.ts` — 6+ problems (Kth Largest Element, Top K Frequent Elements, Merge K Sorted Lists, etc.)
11. `12-greedy.ts` — 8+ problems (N Meetings in One Room, Job Sequencing, Fractional Knapsack, etc.)
12. `13-binary-trees.ts` — 15+ problems (Inorder/Preorder/Postorder Traversal, Level Order, Max Depth, Diameter, LCA in BT, etc.)
13. `14-bst.ts` — 8+ problems (Search in BST, Insert in BST, Delete Node, Validate BST, Kth Smallest, etc.)
14. `15-graphs.ts` — 15+ problems (BFS, DFS, Detect Cycle, Topological Sort, Dijkstra, Prim's, etc.)
15. `16-dp.ts` — 20+ problems (Fibonacci, Climbing Stairs, Knapsack, LCS, LIS, Edit Distance, Matrix Chain, etc.)
16. `17-tries.ts` — 4+ problems (Implement Trie, Prefix Search, Word Break, etc.)
17. `18-advanced-graphs.ts` — 4+ problems (Bellman Ford, Floyd Warshall, Kosaraju, Tarjan, etc.)
18. `19-segment-trees.ts` — 3 problems (Build Segment Tree, Range Sum Query, Range Min Query)
19. `20-dsu.ts` — 3 problems (Union-Find implementation, Number of Provinces, Accounts Merge)
20. `21-lca.ts` — 3 problems (LCA in BST, LCA in BT, Min distance between two nodes)
21. `22-advanced-dp.ts` — 4+ problems (Count Palindromic Subsequences, Egg Dropping, etc.)
22. `23-interview.ts` — 6+ problems (Serialize Binary Tree, Median of Two Sorted Arrays, etc.)

## File Format (use this exact template for every section)

```ts
import type { DSASection } from '../../types'

const sectionName: DSASection = {
  id: 'XX-slug',
  title: 'Section Title',
  order: XX,
  problems: [
    {
      id: 'slug-01',
      name: 'Problem Name',
      difficulty: 'easy', // or 'medium' or 'hard'
      platform: 'LeetCode', // or 'GFG', 'CodeStudio', 'Other'
      solutionUrl: 'https://...',
      companyTags: ['Amazon', 'Google'],
    },
    // ... more problems
  ],
}

export default sectionName
```

## File ID and export name conventions

| Section | id | export name | file |
|---|---|---|---|
| Sorting | 02-sorting | sorting | 02-sorting.ts |
| Arrays | 03-arrays | arrays | 03-arrays.ts |
| Binary Search | 04-binary-search | binarySearch | 04-binary-search.ts |
| Strings | 05-strings | strings | 05-strings.ts |
| Linked List | 06-linked-list | linkedList | 06-linked-list.ts |
| Recursion & Backtracking | 07-recursion | recursion | 07-recursion.ts |
| Bit Manipulation | 08-bit-manipulation | bitManipulation | 08-bit-manipulation.ts |
| Stack & Queue | 09-stack-queue | stackQueue | 09-stack-queue.ts |
| Sliding Window & Two Pointer | 10-sliding-window | slidingWindow | 10-sliding-window.ts |
| Heap | 11-heap | heap | 11-heap.ts |
| Greedy | 12-greedy | greedy | 12-greedy.ts |
| Binary Trees | 13-binary-trees | binaryTrees | 13-binary-trees.ts |
| BST | 14-bst | bst | 14-bst.ts |
| Graphs | 15-graphs | graphs | 15-graphs.ts |
| Dynamic Programming | 16-dp | dp | 16-dp.ts |
| Tries | 17-tries | tries | 17-tries.ts |
| Advanced Graphs | 18-advanced-graphs | advancedGraphs | 18-advanced-graphs.ts |
| Segment Trees | 19-segment-trees | segmentTrees | 19-segment-trees.ts |
| Disjoint Set Union | 20-dsu | dsu | 20-dsu.ts |
| Lowest Common Ancestor | 21-lca | lca | 21-lca.ts |
| Advanced DP | 22-advanced-dp | advancedDp | 22-advanced-dp.ts |
| Interview Problems | 23-interview | interviewProblems | 23-interview.ts |

## Problem ID format

Use: `{slug}-{NN}` where NN is 01, 02, 03... for each section. E.g., `arrays-01`, `binary-trees-12`.

## Then update the index

Replace `placement-os/src/data/dsa/index.ts` with:

```ts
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

## Steps

1. Create all 22 section files (02-23) in `placement-os/src/data/dsa/`
2. Update `placement-os/src/data/dsa/index.ts`
3. Run `cd placement-os && npx tsc --noEmit` to verify
4. Commit: `git add src/data/dsa/ && git commit -m "feat: add all 23 DSA sections with Striver A2Z problems"`

## Important

- Each section should have real, well-known Striver's A2Z problems
- Use correct platforms (LeetCode for LeetCode link, GFG for GFG links)
- Use actual LeetCode/GFG problem URLs
- Include 1-3 relevant company tags per problem
- Make sure all problem IDs are unique across all sections
- The total should be roughly 400-500 problems across all sections

## Deliverable

Report: DONE, number of problems created, commit hash, tsc result.
