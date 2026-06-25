# Task 3: Seed DSA Data (Section 1 — Basics)

**Project:** `/Users/nikhil/Desktop/Roadmaps/placement-os`

Create the first DSA section seed data file and an index aggregator.

## Files to Create

1. `placement-os/src/data/dsa/01-basics.ts`
2. `placement-os/src/data/dsa/index.ts`

First create the data directory: `mkdir -p placement-os/src/data/dsa`

## File 1: src/data/dsa/01-basics.ts

```ts
import type { DSASection } from '../../types'

const basics: DSASection = {
  id: '01-basics',
  title: 'Learn the Basics',
  order: 1,
  problems: [
    {
      id: 'basics-01',
      name: 'Count Digits',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/program-count-digits-integer-3-different-methods/',
      companyTags: [],
    },
    {
      id: 'basics-02',
      name: 'Reverse a Number',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/write-a-program-to-reverse-digits-of-a-number/',
      companyTags: [],
    },
    {
      id: 'basics-03',
      name: 'Palindrome Number',
      difficulty: 'easy',
      platform: 'LeetCode',
      solutionUrl: 'https://leetcode.com/problems/palindrome-number/',
      companyTags: ['Amazon', 'Microsoft'],
    },
    {
      id: 'basics-04',
      name: 'Armstrong Number',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/program-for-armstrong-numbers/',
      companyTags: [],
    },
    {
      id: 'basics-05',
      name: 'Print all Divisors',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/find-all-divisors-of-a-natural-number/',
      companyTags: [],
    },
    {
      id: 'basics-06',
      name: 'Check for Prime',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/prime-numbers/',
      companyTags: [],
    },
    {
      id: 'basics-07',
      name: 'LCM and GCD',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/program-to-find-lcm-of-two-numbers/',
      companyTags: [],
    },
    {
      id: 'basics-08',
      name: 'Sieve of Eratosthenes',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/sieve-of-eratosthenes/',
      companyTags: ['Adobe', 'Amazon'],
    },
    {
      id: 'basics-09',
      name: 'Find all factorial numbers less than or equal to n',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/find-all-factorial-numbers-less-than-or-equal-to-n/',
      companyTags: [],
    },
    {
      id: 'basics-10',
      name: 'Patterns (15+ problems)',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/printing-patterns-in-c/',
      companyTags: [],
    },
    {
      id: 'basics-11',
      name: 'Basic Recursion: Print name N times',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/recursion/',
      companyTags: [],
    },
    {
      id: 'basics-12',
      name: 'Basic Recursion: Print 1 to N',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/recursion/',
      companyTags: [],
    },
    {
      id: 'basics-13',
      name: 'Basic Recursion: Sum of first N numbers',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/sum-of-first-n-natural-numbers/',
      companyTags: [],
    },
    {
      id: 'basics-14',
      name: 'Basic Recursion: Factorial of N',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/program-for-factorial-of-a-number/',
      companyTags: [],
    },
    {
      id: 'basics-15',
      name: 'Basic Recursion: Reverse an array',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/',
      companyTags: [],
    },
    {
      id: 'basics-16',
      name: 'Basic Recursion: Check palindrome string',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/c-program-check-given-string-palindrome/',
      companyTags: [],
    },
    {
      id: 'basics-17',
      name: 'Basic Recursion: Fibonacci number',
      difficulty: 'easy',
      platform: 'LeetCode',
      solutionUrl: 'https://leetcode.com/problems/fibonacci-number/',
      companyTags: ['Adobe', 'Amazon'],
    },
    {
      id: 'basics-18',
      name: 'Hashing: Count frequencies',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/counting-frequencies-of-array-elements/',
      companyTags: [],
    },
    {
      id: 'basics-19',
      name: 'Hashing: Highest/Lowest frequency element',
      difficulty: 'easy',
      platform: 'GFG',
      solutionUrl: 'https://www.geeksforgeeks.org/find-the-highest-and-lowest-frequency-element-in-an-array/',
      companyTags: [],
    },
  ],
}

export default basics
```

## File 2: src/data/dsa/index.ts

```ts
import type { DSASection } from '../../types'
import basics from './01-basics'

const allSections: DSASection[] = [
  basics,
].sort((a, b) => a.order - b.order)

export default allSections
```

## Steps

1. Create directory: `mkdir -p placement-os/src/data/dsa`
2. Write both files
3. Verify with tsc: `cd placement-os && npx tsc --noEmit`
4. Commit: `git add src/data/dsa/ && git commit -m "feat: add DSA seed data (section 1 — basics)"`

## Deliverable

Report: DONE, commit hash, tsc result.
