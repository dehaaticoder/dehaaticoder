export const greedyProblems = {
  'finish-maximum-jobs': {
    slug: 'finish-maximum-jobs',
    title: 'Finish Maximum Jobs (Activity Selection)',
    lcNum: null,
    lcLink: null,
    difficulty: 'Medium',
    topic: 'greedy',
    companies: ['Google', 'Amazon', 'Flipkart', 'Microsoft'],
    patterns: ['Greedy', 'Sort by End Time', 'Activity Selection'],
    priority: 'mustDo',
    description: `There are N jobs to be done. Each job has a start time A[i] and finish time B[i]. You can work on only one job at a time. Find the maximum number of jobs you can complete. Two jobs can be scheduled one after another if the second job starts at or after the first finishes (start >= end is allowed).`,
    constraints: [
      '1 <= N <= 10^5',
      '1 <= A[i] < B[i] <= 10^9',
    ],
    examples: [
      { input: 'A = [1,5,7,1], B = [7,8,8,8]', output: '2  (take job [1,7] then [7,8])' },
      { input: 'A = [1,2,3], B = [2,3,4]',      output: '3  (all non-overlapping)' },
    ],
    gaonKiBaat: 'Jaldi khatam hone wali activity pehle lo — woh sabse jaldi slot khaali karti hai aur aage ke liye zyada jagah deti hai. Classic greedy: end time se sort karo, aur jo pehle khatam ho usse pehle lo.',
    hints: [
      'We want to maximize the NUMBER of jobs — not profit. So pick jobs that end earliest first.',
      'Sort by finish time (B). Greedily take the first job. For each next job: if it starts >= last finish time, take it.',
      'Why end time sort works: taking the job that ends earliest leaves maximum time for future jobs.',
    ],
    intuition: `Classic Activity Selection (Interval Scheduling Maximization). Sort by finish time. Always pick the job that ends earliest. This frees up the most time for future jobs — the greedy choice is provably optimal. If you skip a job for a "better" future one, you may miss more jobs later.`,
    approaches: [
      {
        label: 'Brute Force — Try All Subsets',
        idea: 'Generate all subsets of non-overlapping jobs, find max size subset.',
        tc: 'O(2^N)',
        sc: 'O(N)',
        code: `// Exponential — just for understanding
// Not feasible for N > 20`,
        pros: [],
        cons: ['Exponential'],
      },
      {
        label: 'Optimal — Sort by End Time (Greedy)',
        idea: 'Sort jobs by finish time. Greedily select job if it starts >= last selected job\'s end time.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `public int solve(int A, int[] start, int[] finish) {
    int n = start.length;
    int[][] jobs = new int[n][2];
    for (int i = 0; i < n; i++) {
        jobs[i][0] = start[i];
        jobs[i][1] = finish[i];
    }
    Arrays.sort(jobs, (a, b) -> a[1] - b[1]);  // sort by finish time ASC

    int count = 1;
    int lastEnd = jobs[0][1];

    for (int i = 1; i < n; i++) {
        if (jobs[i][0] >= lastEnd) {  // can schedule after last selected
            count++;
            lastEnd = jobs[i][1];
        }
    }
    return count;
}`,
        pros: ['O(N log N) — optimal', 'Simple greedy — sort + one scan'],
        cons: [],
      },
    ],
    dryRun: `A=[1,5,7,1], B=[7,8,8,8]
Jobs: [(1,7),(5,8),(7,8),(1,8)] → sorted by end: [(1,7),(5,8),(7,8),(1,8)]
Hmm, all end at 7 or 8. After sort by end:
[(1,7), (1,8), (5,8), (7,8)] or similar

Take (1,7): count=1, lastEnd=7
Next (1,8): start=1 < lastEnd=7 → skip
Next (5,8): start=5 < lastEnd=7 → skip
Next (7,8): start=7 >= lastEnd=7 → TAKE, count=2, lastEnd=8

Answer = 2 ✓`,
    mistakes: [
      { text: 'Sorting by START time instead of END time — sorting by start does not work. A short job starting late may be better than a long job starting early.', quote: 'Start se sort galat hai — end se sort karo. Jaldi khatam hone wala pehle lo.' },
      { text: 'Using start > lastEnd (strict greater) instead of start >= lastEnd — if job B starts exactly when job A ends, they DON\'T overlap and both can be taken.', quote: 'Theek waqt pe shuru hone wala kaam le sakte hain — >= use karo, sirf > nahi.' },
    ],
    relatedProblems: ['flipkarts-challenge-inventory', 'distribute-candy'],
    revisionLevel: 1,
  },

  'distribute-candy': {
    slug: 'distribute-candy',
    title: 'Distribute Candy',
    lcNum: 135,
    lcLink: 'https://leetcode.com/problems/candy/',
    difficulty: 'Hard',
    topic: 'greedy',
    companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg'],
    patterns: ['Greedy', 'Two-Pass', 'Array'],
    priority: 'mustDo',
    description: `N children stand in a row with ratings R[i]. You must give candies such that:
1. Each child gets at least 1 candy.
2. A child with a HIGHER rating than its immediate neighbor must get MORE candy than that neighbor.
Find the minimum number of candies needed.`,
    constraints: [
      '1 <= N <= 2 × 10^4',
      '0 <= ratings[i] <= 2 × 10^4',
    ],
    examples: [
      { input: 'ratings = [1,0,2]', output: '5  (give [2,1,2] candies)' },
      { input: 'ratings = [1,2,2]', output: '4  (give [1,2,1] candies)' },
    ],
    gaonKiBaat: 'Ek baar left se right dekho — agar rating badhi toh pichle se ek zyada dedo. Phir right se left — same logic. Dono se jo zyada ho woh do. Yahi final answer hai.',
    hints: [
      'Start with 1 candy for each child.',
      'Left pass: for each child from left to right — if ratings[i] > ratings[i-1], candies[i] = candies[i-1] + 1.',
      'Right pass: for each child from right to left — if ratings[i] > ratings[i+1], candies[i] = max(candies[i], candies[i+1] + 1).',
      'Sum of candies array = answer.',
    ],
    intuition: `Two-pass greedy handles both constraints independently. Left pass: ensures each child with higher rating than LEFT neighbor has more candy. Right pass: ensures each child with higher rating than RIGHT neighbor has more candy. Taking the max at each position satisfies BOTH constraints simultaneously. Minimum because we give exactly what is needed — no more.`,
    approaches: [
      {
        label: 'Brute Force — Repeat Until Stable',
        idea: 'Initialize all to 1. Repeat: if any violation exists, fix it. Continue until no violations.',
        tc: 'O(N²)',
        sc: 'O(N)',
        code: `// Keep fixing violations until stable — O(N²) in worst case
// Not efficient but shows the correctness of the two-pass approach`,
        pros: [],
        cons: ['O(N²) — repeating scans is expensive'],
      },
      {
        label: 'Optimal — Two-Pass Greedy',
        idea: 'Left pass: enforce left-neighbor constraint. Right pass: enforce right-neighbor constraint. Answer = sum.',
        tc: 'O(N)',
        sc: 'O(N)',
        code: `public int solve(int[] A) {
    int n = A.length;
    int[] candy = new int[n];
    Arrays.fill(candy, 1);  // each child gets at least 1

    // Left pass: if rating[i] > rating[i-1], give one more than left neighbor
    for (int i = 1; i < n; i++) {
        if (A[i] > A[i - 1]) candy[i] = candy[i - 1] + 1;
    }

    // Right pass: if rating[i] > rating[i+1], ensure one more than right neighbor
    for (int i = n - 2; i >= 0; i--) {
        if (A[i] > A[i + 1]) candy[i] = Math.max(candy[i], candy[i + 1] + 1);
    }

    int sum = 0;
    for (int c : candy) sum += c;
    return sum;
}`,
        pros: ['O(N) — optimal', 'Two independent passes are easier to reason about than one complex pass'],
        cons: ['Requires O(N) extra space for candy array'],
      },
    ],
    dryRun: `ratings = [1, 0, 2]
Initial candy = [1, 1, 1]

Left pass:
i=1: 0 > 1? No → candy[1]=1
i=2: 2 > 0? Yes → candy[2]=candy[1]+1=2
candy = [1, 1, 2]

Right pass:
i=1: 0 > 2? No → candy[1]=1
i=0: 1 > 0? Yes → candy[0]=max(1, candy[1]+1)=max(1,2)=2
candy = [2, 1, 2]

Sum = 2+1+2 = 5 ✓`,
    mistakes: [
      { text: 'Doing only ONE pass (left to right) and assigning candy[i] = max(left+1, right+1) simultaneously — this doesn\'t work because right neighbor\'s candy hasn\'t been computed yet.', quote: 'Ek pass mein dono directions nahi dekh sakte — do alag pass karo.' },
      { text: 'Right pass: using candy[i] = candy[i+1] + 1 instead of candy[i] = max(candy[i], candy[i+1]+1) — right pass might override a valid left-pass value.', quote: 'Right pass mein max lo — left pass ki mehnat kharab mat karo.' },
      { text: 'Equal ratings: a child with EQUAL rating as neighbor does NOT need more candy. Only strictly GREATER rating triggers the increment.', quote: 'Barabar rating pe kuch nahi karna — sirf strictly zyada pe increment karo.' },
    ],
    realInterviews: [
      { company: 'Amazon', round: 'R1', date: '', note: 'Classic two-pass greedy — often asked with follow-up: can you do it in O(1) space?' },
      { company: 'Bloomberg', round: 'Phone Screen', date: '', note: 'Asked as "minimum resource allocation with neighbor constraints"' },
    ],
    relatedProblems: ['finish-maximum-jobs', 'assign-mice-to-holes'],
    revisionLevel: 1,
  },

  'seats': {
    slug: 'seats',
    title: 'Seats (Minimum Moves to Group Together)',
    lcNum: null,
    lcLink: null,
    difficulty: 'Medium',
    topic: 'greedy',
    companies: ['Scaler', 'InterviewBit', 'Amazon'],
    patterns: ['Greedy', 'Median', 'Minimum Sum of Absolute Deviations'],
    priority: 'good',
    description: `Given a string representing a row of seats where '#' is a person and '.' is an empty seat. In one move, a person can shift to an adjacent empty seat. Find the minimum number of moves to group all people together (into consecutive seats).`,
    constraints: [
      '1 <= length of string <= 10^6',
      'At least one \'#\' in the string',
    ],
    examples: [
      { input: 'S = "....X..XX...X.."', output: '5' },
      { input: 'S = "X.X"',              output: '1  (move middle person — 1 move either way)' },
    ],
    gaonKiBaat: 'Sabhi X ki position lo. i-th X ko position i pe laao (compact mein sab saath). Optimal meeting point = median X ki position. Sum of |pos[i] - median| se kuch zyada nahi — actually pos[i]-i ka median lo.',
    hints: [
      'Find positions of all \'#\' (or \'X\') marks: positions[] array.',
      'People should occupy k consecutive seats [x, x+1, ..., x+k-1]. Cost = sum |positions[i] - (x+i)|.',
      'Rewrite: let q[i] = positions[i] - i. Cost = sum |q[i] - x|.',
      'Minimum sum of absolute deviations = choose x = median of q[]. Min cost = sum |q[i] - median|.',
    ],
    intuition: `Classic optimal meeting point. If k people are at positions p[0] < p[1] < ... < p[k-1] and must be in k consecutive slots, person i goes to position x+i. Cost for person i = |p[i] - (x+i)| = |(p[i]-i) - x|. Set q[i] = p[i]-i (the gap-normalized position). Now: total cost = sum |q[i] - x|, minimized at x = median(q). This is the "minimum sum of absolute deviations" result.`,
    approaches: [
      {
        label: 'Brute Force — Try All Starting Positions',
        idea: 'For each possible starting position x, compute total moves. Return minimum.',
        tc: 'O(N × k) where k = number of people',
        sc: 'O(k)',
        code: `int solve(String s) {
    List<Integer> pos = new ArrayList<>();
    for (int i = 0; i < s.length(); i++)
        if (s.charAt(i) == 'X') pos.add(i);
    int k = pos.size();
    int minMoves = Integer.MAX_VALUE;
    for (int start = 0; start + k - 1 < s.length(); start++) {
        int moves = 0;
        for (int i = 0; i < k; i++) moves += Math.abs(pos.get(i) - (start + i));
        minMoves = Math.min(minMoves, moves);
    }
    return minMoves;
}`,
        pros: ['Easy to understand'],
        cons: ['O(N × k) — too slow for large inputs'],
      },
      {
        label: 'Optimal — Median of Normalized Positions',
        idea: 'Compute q[i] = pos[i] - i. Median of q gives optimal meeting x. Total cost = sum |q[i] - median|.',
        tc: 'O(N)',
        sc: 'O(k)',
        code: `public int solve(String A) {
    List<Integer> pos = new ArrayList<>();
    for (int i = 0; i < A.length(); i++)
        if (A.charAt(i) == 'X') pos.add(i);

    int k = pos.size();
    if (k == 0) return 0;

    // Normalize: q[i] = pos[i] - i
    List<Integer> q = new ArrayList<>();
    for (int i = 0; i < k; i++) q.add(pos.get(i) - i);

    // Median of q
    int median = q.get(k / 2);

    // Total cost = sum |q[i] - median|
    int totalMoves = 0;
    for (int qi : q) totalMoves += Math.abs(qi - median);
    return totalMoves;
}`,
        pros: ['O(N) after positions are found', 'Elegant: reduces to 1D median problem'],
        cons: ['The normalization step (why q[i]=pos[i]-i) needs careful justification'],
      },
    ],
    dryRun: `S = "X.X" → positions = [0, 2]
k = 2
q = [0-0, 2-1] = [0, 1]
median = q[2/2] = q[1] = 1
totalMoves = |0-1| + |1-1| = 1 + 0 = 1 ✓`,
    mistakes: [
      { text: 'Using median of raw positions (not normalized) — that minimizes meeting at a point, not in consecutive slots. Normalize with q[i]=pos[i]-i first.', quote: 'Raw position ka median galat — q[i] = pos[i]-i banao pehle, phir median lo.' },
      { text: 'Off-by-one on median index: for k people, median index = k/2 (integer division). For even k, either middle works.', quote: 'k/2 index pe median hai — koi bhi middle wala chalega even k mein.' },
    ],
    relatedProblems: ['assign-mice-to-holes', 'distribute-candy'],
    revisionLevel: 1,
  },

  'assign-mice-to-holes': {
    slug: 'assign-mice-to-holes',
    title: 'Assign Mice to Holes',
    lcNum: null,
    lcLink: null,
    difficulty: 'Easy',
    topic: 'greedy',
    companies: ['Scaler', 'InterviewBit', 'Amazon'],
    patterns: ['Greedy', 'Sort and Pair', 'Two Arrays'],
    priority: 'good',
    description: `There are N mice and N holes arranged on a straight line. Mouse i is at position A[i] and hole i is at position B[i]. Each mouse must go to exactly one hole, and each hole can hold exactly one mouse. The time for a mouse to reach a hole is |mouse_position - hole_position|. Find the minimum time for all mice to be in holes (minimize the MAXIMUM time).`,
    constraints: [
      '1 <= N <= 10^5',
      '-10^9 <= A[i], B[i] <= 10^9',
    ],
    examples: [
      { input: 'A = [-4, 2, 3], B = [0, -2, 4]', output: '2  (mouse -4→-2: 2, mouse 2→0: 2, mouse 3→4: 1 → max=2)' },
      { input: 'A = [1], B = [5]',                output: '4' },
    ],
    gaonKiBaat: 'Dono arrays sort karo aur ek-to-ek pair karo. Sabse chhoti mouse ko sabse chhote wale hole mein bhejo. Yahi optimal hai — crossing lines kabhi better nahi hoti.',
    hints: [
      'Sort both arrays independently.',
      'Pair i-th mouse (sorted) with i-th hole (sorted).',
      'Answer = max of |A[i] - B[i]| over all i.',
      'Why? Exchange argument: if any two assignments cross, swapping them never increases the maximum time.',
    ],
    intuition: `Exchange argument proof: Suppose mouse at position m1 < m2 goes to holes h1 > h2 (crossing). The two times are |m1-h1| and |m2-h2|. The uncrossed version gives |m1-h2| and |m2-h1|. It can be shown that max(uncrossed) ≤ max(crossed). Therefore, optimal assignment has no crossings — sort both and pair i-th with i-th.`,
    approaches: [
      {
        label: 'Brute Force — Try All Permutations',
        idea: 'Try all N! assignments of mice to holes. Find the one with minimum max distance.',
        tc: 'O(N! × N)',
        sc: 'O(N)',
        code: `// Not feasible — N! permutations for N > 10 is impractical`,
        pros: [],
        cons: ['Factorial time — only for N ≤ 8'],
      },
      {
        label: 'Optimal — Sort Both + Pair i-th',
        idea: 'Sort A and B independently. Pair A[i] with B[i]. Max of |A[i]-B[i]| = answer.',
        tc: 'O(N log N)',
        sc: 'O(1)',
        code: `public int solve(int[] A, int[] B) {
    Arrays.sort(A);
    Arrays.sort(B);

    int maxTime = 0;
    for (int i = 0; i < A.length; i++) {
        maxTime = Math.max(maxTime, Math.abs(A[i] - B[i]));
    }
    return maxTime;
}`,
        pros: ['O(N log N) — sorting dominates', 'Very simple after sorting'],
        cons: [],
      },
    ],
    dryRun: `A = [-4, 2, 3], B = [0, -2, 4]
Sorted A = [-4, 2, 3]
Sorted B = [-2, 0, 4]

Pairs: (-4,-2): |−4−(−2)|=2, (2,0): |2−0|=2, (3,4): |3−4|=1
Max = 2 ✓`,
    mistakes: [
      { text: 'Sorting one array but not the other — if A is sorted but B is not, we may still get crossings, which can increase the max time.', quote: 'Dono sort karo — sirf ek sort karna kaafi nahi hai.' },
      { text: 'Using the GREEDY CLOSEST approach (TreeSet with floor/ceiling) — that finds closest hole per mouse but is NOT optimal for minimizing the maximum. Only sort+pair works.', quote: 'Closest first greedy galat hai — sort+pair hi sahi hai. Closest wala MAXIMUM minimize nahi karta.' },
    ],
    relatedProblems: ['seats', 'finish-maximum-jobs'],
    revisionLevel: 1,
  },

  'max-array-sum-b-negations': {
    slug: 'max-array-sum-b-negations',
    title: 'Maximum Array Sum After B Negations',
    lcNum: 1005,
    lcLink: 'https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/',
    difficulty: 'Easy',
    topic: 'greedy',
    companies: ['Google', 'Amazon', 'Scaler'],
    patterns: ['Greedy', 'Sort', 'Negation'],
    priority: 'good',
    description: `Given an array A and B operations. In each operation, pick any element and negate it (multiply by -1). After exactly B operations, maximize the sum of the array.`,
    constraints: [
      '1 <= N <= 10^4',
      '1 <= B <= 10^4',
      '-100 <= A[i] <= 100',
    ],
    examples: [
      { input: 'A = [4,2,3], B = 1',       output: '5  (negate 2 → [-4,2,3] wait, negate smallest: [4,2,-3]? No: maximize sum → negate -ve if any. All positive → negate smallest: [4,-2,3] = 5)' },
      { input: 'A = [-8,3,-5,-3,-6], B = 3', output: '22  (negate -8→8, -5→5, -6→6 → [8,3,5,-3,6] = sum 19? Let me recalc: B=3, negate 3 negatives: 8+3+5-3+6=19... hmm. Actually: -8,-6,-5,-3,3 sorted. Negate -8(→8), -6(→6), -5(→5). Remaining B=0. Sum=8+6+5-3+3=19)' },
    ],
    gaonKiBaat: 'Pehle negative elements ko positive karo — chhote se shuru karo (sabse bada negative sabse zyada gain deta hai). Agar B bacha toh:  B even → kuch nahi karna. B odd → minimum absolute value wale ko ek baar negate karo (minimum loss).',
    hints: [
      'Sort array ascending.',
      'Use B operations to negate negatives from left (most negative first). This gains the most sum.',
      'If B operations remain after all negatives are negated:',
      '  - B even → no net change (double negation = same). Do nothing.',
      '  - B odd → negate the element with MINIMUM absolute value (to minimize the loss in sum).',
    ],
    intuition: `Greedy: First, negate the most negative numbers (they convert to the largest positive gains). After exhausting negatives, if B is odd we must negate one more. We pick the element with the smallest absolute value (closest to 0) to minimize the sum penalty. Sort, negate negatives left-to-right, then handle remaining B.`,
    approaches: [
      {
        label: 'Optimal — Sort + Greedy Negation',
        idea: 'Sort array. Negate negative elements from left using B ops. If B remaining and odd, sort again and negate minimum abs value element. Sum = answer.',
        tc: 'O(N log N)',
        sc: 'O(1)',
        code: `public int solve(int[] A, int B) {
    Arrays.sort(A);  // ascending

    // Step 1: Negate negatives from smallest (most negative) first
    int i = 0;
    while (i < A.length && B > 0 && A[i] < 0) {
        A[i] = -A[i];
        i++;
        B--;
    }

    // Step 2: If B remaining, negate minimum absolute value element
    if (B % 2 == 1) {
        Arrays.sort(A);     // re-sort to find min abs value
        A[0] = -A[0];       // smallest is now at index 0 (all positive after step 1)
    }

    int sum = 0;
    for (int x : A) sum += x;
    return sum;
}`,
        pros: ['O(N log N)', 'Simple two-step greedy'],
        cons: ['Need to re-sort after step 1 to find minimum absolute value'],
      },
    ],
    dryRun: `A = [2,-3,1], B = 2
Sort: [-3,1,2]

Step 1: i=0, A[0]=-3 < 0, B=2 → negate: A=[3,1,2], B=1
        i=1, A[1]=1 ≥ 0 → stop

Step 2: B%2 == 1 (odd) → sort A=[1,2,3] → negate A[0]: A=[-1,2,3]

Sum = -1+2+3 = 4 ✓`,
    mistakes: [
      { text: 'If B remains after negating all negatives, negating ANY element when B is even — double negation = no change. Only act when B is ODD.', quote: 'B even toh kuch nahi karna — sirf odd pe ek baar aur negate karo.' },
      { text: 'Negating the LARGEST element when B is odd — that causes maximum loss. Always negate the element with MINIMUM absolute value.', quote: 'Minimum loss ke liye minimum absolute value wala negate karo.' },
    ],
    relatedProblems: ['product-of-3', 'assign-mice-to-holes'],
    revisionLevel: 1,
  },

  'another-coin-problem': {
    slug: 'another-coin-problem',
    title: 'Another Coin Problem (Minimum Coins)',
    lcNum: null,
    lcLink: null,
    difficulty: 'Easy',
    topic: 'greedy',
    companies: ['Scaler'],
    patterns: ['Greedy', 'Coin Change', 'Sort Descending'],
    priority: 'good',
    description: `Given a target amount N and denominations [1, 2, 5, 10, 20, 50, 100, 500, 2000] (similar to Indian currency), find the minimum number of coins/notes needed to make amount N. Greedy works for these standard denominations: always pick the largest denomination that fits.`,
    constraints: [
      '1 <= N <= 10^6',
    ],
    examples: [
      { input: 'N = 70', output: '2  (50 + 20 = 70, 2 coins)' },
      { input: 'N = 121', output: '3  (100 + 20 + 1 = 121, 3 coins)' },
    ],
    gaonKiBaat: 'Jitna bada note le sako, utna pehle lo. Bachi hui rakam pe phir try karo. Indian denomination mein yahi greedy kaam karti hai — denominations kaafi "canonical" hain. DP ki zarurat nahi yahan.',
    hints: [
      'Sort denominations in descending order.',
      'For each denomination: use as many as possible (coins += amount / denomination; amount %= denomination).',
      'Important: greedy works ONLY for canonical coin systems like Indian currency. For arbitrary denominations, DP is needed.',
    ],
    intuition: `Greedy Coin Change: sort denominations descending. For each denomination d (largest first): take floor(remaining/d) coins of denomination d, subtract from remaining. This works because Indian denominations form a "canonical" system where the greedy choice is always optimal. Contrast with denominations like [1, 3, 4] for amount 6 — greedy gives 4+1+1=3 but optimal is 3+3=2.`,
    approaches: [
      {
        label: 'Brute Force — DP (works for all denomination sets)',
        idea: 'dp[i] = min coins to make amount i. Build up from 0 to N.',
        tc: 'O(N × D) where D = number of denominations',
        sc: 'O(N)',
        code: `int minCoins(int N) {
    int[] denominations = {1,2,5,10,20,50,100,500,2000};
    int[] dp = new int[N + 1];
    Arrays.fill(dp, Integer.MAX_VALUE);
    dp[0] = 0;
    for (int i = 1; i <= N; i++) {
        for (int d : denominations) {
            if (d <= i && dp[i - d] != Integer.MAX_VALUE) {
                dp[i] = Math.min(dp[i], dp[i - d] + 1);
            }
        }
    }
    return dp[N];
}`,
        pros: ['Works for any denomination set', 'Always correct'],
        cons: ['O(N × D) — may be slow for large N'],
      },
      {
        label: 'Optimal — Greedy (for canonical denominations)',
        idea: 'Sort denominations descending. Take as many of the largest as possible, then move to next.',
        tc: 'O(D) where D = number of denominations',
        sc: 'O(1)',
        code: `public int solve(int N) {
    int[] denominations = {2000, 500, 100, 50, 20, 10, 5, 2, 1};  // descending
    int count = 0;

    for (int d : denominations) {
        count += N / d;   // take as many of this denomination as possible
        N %= d;           // remaining amount
        if (N == 0) break;
    }
    return count;
}`,
        pros: ['O(D) — extremely fast', 'Simple and elegant for standard denominations'],
        cons: ['ONLY correct for canonical denomination sets. Fails for arbitrary sets like [1,3,4].'],
      },
    ],
    dryRun: `N = 121, denominations = [2000,500,100,50,20,10,5,2,1]

d=2000: 121/2000=0, N=121
d=500:  121/500=0,  N=121
d=100:  121/100=1,  N=21,  count=1
d=50:   21/50=0,    N=21
d=20:   21/20=1,    N=1,   count=2
d=10:   1/10=0,     N=1
d=5:    1/5=0,      N=1
d=2:    1/2=0,      N=1
d=1:    1/1=1,      N=0,   count=3

Answer = 3 ✓ (100+20+1)`,
    mistakes: [
      { text: 'Using greedy for arbitrary denominations like [1,3,4] — greedy fails. For amount=6: greedy takes 4+1+1=3 coins but optimal is 3+3=2. Always verify denomination type before using greedy.', quote: 'Greedy sabke liye nahi chalti — sirf canonical denominations mein sahi hai.' },
      { text: 'Sorting denominations ascending instead of descending — always start with the LARGEST denomination to minimize coin count.', quote: 'Bade note pehle lo — descending order mein sort karo.' },
    ],
    relatedProblems: ['max-array-sum-b-negations', 'product-of-3'],
    revisionLevel: 1,
  },

  'product-of-3': {
    slug: 'product-of-3',
    title: 'Maximum Product of Three Numbers',
    lcNum: 628,
    lcLink: 'https://leetcode.com/problems/maximum-product-of-three-numbers/',
    difficulty: 'Easy',
    topic: 'greedy',
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft'],
    patterns: ['Greedy', 'Sort', 'Two Cases'],
    priority: 'good',
    description: `Given an integer array A, find the maximum product of any three elements in the array.`,
    constraints: [
      '3 <= A.length <= 10^4',
      '-1000 <= A[i] <= 1000',
    ],
    examples: [
      { input: 'A = [1, 2, 3]',      output: '6  (1×2×3)' },
      { input: 'A = [-10,-10,5,2]',  output: '500  (-10×-10×5 = 500)' },
    ],
    gaonKiBaat: 'Sort karo. Do hi cases hain: teen sabse bade ka product, ya do sabse chhote (negative) aur sabse bade ka product. In dono ka max lo.',
    hints: [
      'Sort the array.',
      'Case 1: Last 3 elements (3 largest) — A[n-1] × A[n-2] × A[n-3].',
      'Case 2: First 2 elements (possibly 2 large negatives) × last element (largest) — A[0] × A[1] × A[n-1].',
      'Answer = max(Case1, Case2). Why only 2 cases? The third case (A[0]×A[1]×A[2]) is never optimal when A has more elements.',
    ],
    intuition: `After sorting, the maximum product of 3 elements can come from exactly two cases: (1) the 3 largest numbers, or (2) the 2 smallest numbers (if both negative, their product is positive) multiplied by the largest number. All other combinations are dominated by one of these two.`,
    approaches: [
      {
        label: 'Brute Force — Check All Triples',
        idea: 'Three nested loops — try every combination of 3 elements.',
        tc: 'O(N³)',
        sc: 'O(1)',
        code: `int maxProductBrute(int[] A) {
    int max = Integer.MIN_VALUE;
    for (int i = 0; i < A.length; i++)
        for (int j = i+1; j < A.length; j++)
            for (int k = j+1; k < A.length; k++)
                max = Math.max(max, A[i]*A[j]*A[k]);
    return max;
}`,
        pros: ['Simple'],
        cons: ['O(N³) — way too slow for N=10^4'],
      },
      {
        label: 'Optimal — Sort + Two Cases',
        idea: 'Sort array. Answer = max(last3 product, first2 × last).',
        tc: 'O(N log N)',
        sc: 'O(1)',
        code: `public int solve(int[] A) {
    Arrays.sort(A);
    int n = A.length;

    // Case 1: 3 largest numbers
    long opt1 = (long) A[n-1] * A[n-2] * A[n-3];

    // Case 2: 2 smallest (possibly negative) × largest
    long opt2 = (long) A[0] * A[1] * A[n-1];

    return (int) Math.max(opt1, opt2);
}`,
        pros: ['O(N log N) — sorting', 'Simple two-case analysis'],
        cons: [],
      },
    ],
    dryRun: `A = [-10, -10, 5, 2]
Sort: [-10, -10, 2, 5]

opt1 = A[3]*A[2]*A[1] = 5*2*(-10) = -100
opt2 = A[0]*A[1]*A[3] = (-10)*(-10)*5 = 500

max(-100, 500) = 500 ✓`,
    mistakes: [
      { text: 'Using int multiplication without casting to long — A[i] up to 1000 → product up to 10^9 which FITS in int (2^31-1≈2.1×10^9). But safer to use long especially for negative cases.', quote: 'Product int mein fit hota hai, par long lena safe hai — overflow se bacho.' },
      { text: 'Thinking only of "3 largest" — missing the case where 2 negatives × positive gives a larger result.', quote: 'Do negative × positive = positive aur bada ho sakta hai. Dono cases check karo.' },
    ],
    realInterviews: [
      { company: 'Amazon', round: 'Phone Screen', date: '', note: 'Very common — often extended to "product of K elements"' },
    ],
    relatedProblems: ['max-array-sum-b-negations', 'assign-mice-to-holes'],
    revisionLevel: 1,
  },
}
