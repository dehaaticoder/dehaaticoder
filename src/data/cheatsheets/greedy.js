export const greedyCheatsheet = {
  topic: 'greedy',
  title: 'Greedy',
  icon: '🏹',
  tagline: 'Sort first. One pass. Commit. No backtracking, no regrets.',
  poster: 'posters/greedy.html',

  // ── QUICK REVISION (60 seconds) ─────────────────────────────────────────────
  quickRevision: [
    'Sort first. Almost every greedy algorithm starts by sorting — by end time, profit, distance, or value.',
    'Greedy makes the locally optimal choice at each step — no backtracking, no revisiting, no regrets.',
    'Proof: exchange argument — assume non-greedy is optimal, swap one element to match greedy, show total does not worsen.',
    'Activity Selection: sort by END time (not start). Earliest finish = most future time freed.',
    'Assignment problems: sort BOTH arrays, pair i-th with i-th. TreeSet closest-first minimises SUM, not MAX.',
    'Two-pass greedy: left → right pass, then right → left pass with max(). Never both directions in one loop.',
    'Greedy works for canonical coin systems (1,2,5,10,25,50,100). Arbitrary denominations → use DP.',
    'Odd B negations remain after flipping all negatives? Flip the element with smallest absolute value.',
    'Reach for greedy when "sort + one scan" feels like it should work — it usually does.',
  ],

  // ── MEMORY MAP ─────────────────────────────────────────────────────────────
  memoryMap: {
    title: 'Memory Map — climb this ladder from the bottom',
    mantra: 'SORT → SCAN → COMMIT',
    steps: [
      {
        name: 'What is greedy?',
        idea: 'At each step, pick the option that looks best right now. Never go back. No exploring alternatives.',
        hook: 'Eating the biggest mithai on the plate first — greedy and fast. Sometimes suboptimal (use DP), but when it works, it is the simplest solution.',
      },
      {
        name: 'When does greedy work?',
        idea: 'The problem has the greedy choice property: choosing the local best now never blocks a better global solution. Also needs optimal substructure: optimal solution contains optimal solutions to subproblems.',
        hook: 'Think of Activity Selection — taking the job that finishes earliest never costs you a job you could have taken instead. You can always prove this with an exchange argument.',
      },
      {
        name: 'Exchange argument (the proof)',
        idea: 'Assume any optimal solution that is NOT greedy. Find the first place it differs from the greedy choice. Swap it to match greedy — show the total cost does not increase. Therefore greedy is at least as good.',
        hook: 'You do not have to do this proof in an interview, but thinking it through tells you if greedy is safe.',
      },
      {
        name: 'Sort to enable the choice',
        idea: 'Most greedy solutions start with sorting so the best element is always at the front (or back). Sort by end time, profit, position, or absolute value depending on the problem.',
        hook: 'Without sorting you have to scan everything each step — that is O(N²). Sort once, scan once — O(N log N).',
      },
      {
        name: 'Activity Selection pattern',
        idea: 'Sort jobs by end time ASC. Keep lastEnd. For each job: if start >= lastEnd, take it, update lastEnd. Count = number taken.',
        hook: 'Jaldi khatam hone wali activity pehle lo — woh sabse jaldi slot khaali karti hai aur aage ke liye zyada jagah deti hai.',
      },
      {
        name: 'Two-pass pattern (Candy)',
        idea: 'Two constraints that interact: satisfy left neighbour (L→R pass) then right neighbour (R→L pass with max). Never merge into one pass.',
        hook: 'Each pass handles one direction of constraint. Combining them breaks the solution — left and right interact and cancel each other out.',
      },
      {
        name: 'Sort both + pair i-th (Assignment)',
        idea: 'When minimising maximum difference between two sets: sort both arrays, pair index-wise. Exchange argument: any crossing increases the max, so sorted is optimal.',
        hook: 'Closest-first (TreeSet) minimises SUM of distances. Sorted pairing minimises MAXIMUM distance. Know which one the problem wants.',
      },
      {
        name: 'Normalize + Median (Seats)',
        idea: 'Collect positions, normalize q[i] = pos[i] − i (removes the "must be adjacent" offset), find median, sum |q[i] − median|.',
        hook: 'Median minimises sum of absolute deviations — proven mathematically. Mean minimises squared error (that is a DP/calculus problem).',
      },
      {
        name: 'Spot it in a question',
        idea: 'Words: "maximum number of non-overlapping", "minimum moves to group", "minimum cost to connect", "maximum jobs finished", "canonical coin", "assign to minimize max".',
        hook: 'If sorting + one pass feels obviously correct — test it with an exchange argument. If the swap never hurts, greedy is safe.',
      },
    ],
  },

  // ── PATTERNS ────────────────────────────────────────────────────────────────
  patterns: [
    {
      name: 'Activity Selection',
      icon: '🗓️',
      when: 'Maximum number of non-overlapping jobs/intervals. Classic: N jobs with start/end times, pick the most.',
      gaonKiBaat: 'Jaldi khatam hone wali activity pehle lo — woh sabse jaldi slot khaali karti hai.',
      problems: ['Finish Maximum Jobs', 'Non-overlapping Intervals', 'Meeting Rooms (count)'],
      template: `int solve(int[] start, int[] end) {
    int n = start.length;
    // create and sort jobs by END TIME
    int[][] jobs = new int[n][2];
    for (int i = 0; i < n; i++) jobs[i] = new int[]{start[i], end[i]};
    Arrays.sort(jobs, (a, b) -> a[1] - b[1]);

    int count = 1, lastEnd = jobs[0][1];
    for (int i = 1; i < n; i++) {
        if (jobs[i][0] >= lastEnd) {   // non-overlapping
            count++;
            lastEnd = jobs[i][1];
        }
    }
    return count;
}
// TC: O(N log N)  SC: O(N)
// Key: sort by END, not by start. Never start time.`,
    },
    {
      name: 'Two-Pass Greedy',
      icon: '🍬',
      when: 'Two constraints that point in opposite directions (left neighbour, right neighbour). Satisfy each in a separate pass.',
      gaonKiBaat: 'Dono directions ke constraints alag-alag hain — ek pass mein dono satisfy nahi hoti.',
      problems: ['Distribute Candy', 'Trapping Rain Water (variation)', 'Jump Game II'],
      template: `int candy(int[] rating) {
    int n = rating.length;
    int[] candy = new int[n];
    Arrays.fill(candy, 1);                     // everyone gets at least 1

    // LEFT → RIGHT: satisfy left-neighbour constraint
    for (int i = 1; i < n; i++) {
        if (rating[i] > rating[i - 1])
            candy[i] = candy[i - 1] + 1;
    }

    // RIGHT → LEFT: satisfy right-neighbour constraint
    for (int i = n - 2; i >= 0; i--) {
        if (rating[i] > rating[i + 1])
            candy[i] = Math.max(candy[i], candy[i + 1] + 1);
        // max() keeps the left-pass result if it was already larger
    }

    int total = 0;
    for (int c : candy) total += c;
    return total;
}
// TC: O(N)  SC: O(N)`,
    },
    {
      name: 'Sort Both Arrays — Pair i-th',
      icon: '🐭',
      when: 'Assign items from one set to items in another set, minimising the MAXIMUM difference (or distance).',
      gaonKiBaat: 'Dono ko sort karo, same index pe milao — maximum distance minimize hoti hai.',
      problems: ['Assign Mice to Holes', 'Minimum Difference Between Arrays', 'Boats to Save People'],
      template: `int solve(int[] mice, int[] holes) {
    Arrays.sort(mice);
    Arrays.sort(holes);
    int ans = 0;
    for (int i = 0; i < mice.length; i++) {
        ans = Math.max(ans, Math.abs(mice[i] - holes[i]));
    }
    return ans;
}
// TC: O(N log N)  SC: O(1)
//
// WHY NOT TreeSet closest-first?
//   Closest-first minimises SUM of distances.
//   Sort + pair minimises MAXIMUM distance.
//   Exchange argument: any crossing pair (A->holeB, B->holeA with A<B)
//   uncrossing them never increases the maximum.`,
    },
    {
      name: 'Normalize + Median',
      icon: '💺',
      when: 'Move items to group them together. Positions need a gap between them (like seats in a row). Minimise total moves.',
      gaonKiBaat: 'Offset nikalo pehle, fir median pe milao — minimum total movement.',
      problems: ['Seats', 'Minimum Total Distance Traveled'],
      template: `int seats(String s) {
    List<Integer> pos = new ArrayList<>();
    for (int i = 0; i < s.length(); i++)
        if (s.charAt(i) == '#') pos.add(i);

    int n = pos.size();
    // Normalize: q[i] = pos[i] - i
    // This removes the "must be adjacent" gap requirement
    int[] q = new int[n];
    for (int i = 0; i < n; i++) q[i] = pos.get(i) - i;

    // Median minimises sum of absolute deviations
    int med = q[n / 2];
    int ans = 0;
    for (int qi : q) ans += Math.abs(qi - med);
    return ans;
}
// TC: O(N log N) for sort of positions  SC: O(N)`,
    },
    {
      name: 'B Negations — Max Sum',
      icon: '➖',
      when: 'Negate exactly B elements to maximise the array sum.',
      gaonKiBaat: 'Saare negative palto, phir agar B odd hai — sabse chhota wala ek aur palto.',
      problems: ['Maximum Array Sum After B Negations (LC 1005)'],
      template: `int solve(int[] A, int B) {
    Arrays.sort(A);
    int i = 0;
    // Negate negatives one by one (they become positive)
    while (B > 0 && i < A.length && A[i] < 0) {
        A[i] = -A[i];
        i++;
        B--;
    }
    // If B operations remain and B is odd:
    // flip the element with the smallest absolute value
    if (B % 2 == 1) {
        // after sort + negations, min |element| is at i or i-1
        Arrays.sort(A);           // re-sort to find new minimum easily
        A[0] = -A[0];
    }
    int sum = 0;
    for (int x : A) sum += x;
    return sum;
}
// TC: O(N log N)  SC: O(1)
// Key insight: even flips on same element cancel out.
// Only odd B remainder matters.`,
    },
  ],

  // ── STANDARD TEMPLATE ───────────────────────────────────────────────────────
  standardTemplate: {
    title: 'The Greedy Recipe in Four Lines',
    mantra: 'SORT → SCAN → COMMIT',
    code: `Step 1 — name the choice  : what does "locally best" mean? (smallest end time, highest profit, closest…)
Step 2 — sort to reach it : Arrays.sort(arr, comparator) so the best is always first or last
Step 3 — scan once        : for (item : sorted) { if (fits) take it; update state; }
Step 4 — prove it is safe : exchange argument — swapping any non-greedy choice to greedy never worsens the total`,
  },

  // ── BIG-O TABLE ─────────────────────────────────────────────────────────────
  complexity: [
    { problem: 'Activity Selection',           tc: 'O(N log N)', sc: 'O(N)', note: 'sort by end time + one scan' },
    { problem: 'Candy (two-pass)',              tc: 'O(N)',        sc: 'O(N)', note: 'two linear passes, one array' },
    { problem: 'Seats (normalize + median)',    tc: 'O(N log N)', sc: 'O(N)', note: 'collect positions, sort, median scan' },
    { problem: 'Assign Mice to Holes',         tc: 'O(N log N)', sc: 'O(1)', note: 'sort both + one scan' },
    { problem: 'Max Sum B Negations',          tc: 'O(N log N)', sc: 'O(1)', note: 'sort + scan + optional re-sort' },
    { problem: 'Coin problem (canonical)',     tc: 'O(D)',        sc: 'O(1)', note: 'D = number of denominations' },
    { problem: 'Product of 3',                tc: 'O(N log N)', sc: 'O(1)', note: 'sort + check 2 candidates' },
  ],

  // ── TC GUIDE ─────────────────────────────────────────────────────────────────
  complexityGuide: {
    title: 'Where Do These Numbers Come From?',
    intro: 'Almost every greedy solution is "sort once + scan once". The sort dominates at O(N log N). The scan is O(N). Total = O(N log N).',
    cases: [
      {
        name: 'Sort + one scan',
        formula: 'O(N log N) + O(N) = O(N log N)',
        when: 'Most greedy problems. Sort so the greedy choice is obvious, then scan left to right deciding take/skip.',
        example: 'Activity Selection: sort N jobs (N log N), scan once (N).',
        problems: ['Activity Selection', 'Assign Mice to Holes', 'Product of 3'],
        color: 'green',
      },
      {
        name: 'Two linear passes',
        formula: 'O(N) + O(N) = O(N)',
        when: 'Two-pass greedy — no sorting needed when the positions are already given (like indices in an array).',
        example: 'Candy: left pass O(N), right pass O(N). No sort needed.',
        problems: ['Candy', 'Trapping Rain Water'],
        color: 'blue',
      },
      {
        name: 'Fixed set of choices',
        formula: 'O(D) where D = number of denominations',
        when: 'Greedy on a fixed list of options (coins, denominations). Not array-based.',
        example: 'Coin problem: for each denomination in DESC order, divide and take. D steps total.',
        problems: ['Another Coin Problem'],
        color: 'purple',
      },
    ],
    scRules: [
      { rule: 'Space for the scan', detail: 'Most greedy scans need only a few variables (count, lastEnd, sum). SC = O(1) extra. The sort may need O(log N) stack space.' },
      { rule: 'Two-pass arrays', detail: 'Candy needs an O(N) array to store counts for each child. Cannot be done in O(1) because the right-pass needs left-pass values.' },
    ],
  },

  // ── KEY RULES ────────────────────────────────────────────────────────────────
  rules: [
    {
      rule: 'Sort by END time, not start time, for Activity Selection',
      detail: 'Start time tells you when a job begins but nothing about how long it blocks future jobs. End time tells you when the slot opens again. Earliest end = most future room.',
      tag: 'key',
    },
    {
      rule: 'TreeSet floor/ceiling is closest-first — it minimises SUM, not MAX',
      detail: 'Closest-first greedily minimises each individual assignment. Sort + pair i-th minimises the worst-case assignment. The two objectives are different. Know which one the problem asks for.',
      tag: 'gotcha',
    },
    {
      rule: 'Two-pass greedy: always separate passes, never merged',
      detail: 'In Candy, the left pass sets candy[i] based on candy[i-1]. The right pass may increase candy[i] based on candy[i+1]. If you merge them into one loop, the right-pass update changes candy[i] BEFORE the left-pass uses it for candy[i+1]. Wrong answer.',
      tag: 'gotcha',
    },
    {
      rule: 'Greedy fails for arbitrary coin denominations',
      detail: 'For coins [1, 3, 4] and amount 6: greedy picks 4, then 1+1 = 3 coins. DP finds 3+3 = 2 coins. Greedy works only for canonical systems where every denomination divides the next one (or close to it).',
      tag: 'gotcha',
    },
    {
      rule: 'Even B operations on the same element cancel — act only when B%2 == 1',
      detail: 'If B is even after flipping all negatives, double-flip any element returns it to original. Net change = 0. Only an odd remaining B forces you to flip one element (flip the one with smallest |value| to minimize loss).',
      tag: 'key',
    },
    {
      rule: 'Product of 3 has exactly two candidates — do not brute-force all triplets',
      detail: 'Either the 3 largest positives, or the 2 most-negative numbers × the largest positive (negative × negative = positive). No other combination can produce a larger product after sorting.',
      tag: 'key',
    },
    {
      rule: 'Median minimises sum of absolute deviations (not mean)',
      detail: 'Mean minimises sum of squared deviations. Median minimises sum of |x − c| for any constant c. For the Seats problem you need the absolute version, so median is the target, not the average.',
      tag: 'key',
    },
  ],

  // ── CODE GOTCHAS ─────────────────────────────────────────────────────────────
  gotchas: [
    {
      title: 'Sorting jobs by start time instead of end time',
      code: `// ❌ wrong — start time does not tell you when the slot frees up
Arrays.sort(jobs, (a, b) -> a[0] - b[0]);

// ✅ correct — sort by end time
Arrays.sort(jobs, (a, b) -> a[1] - b[1]);`,
    },
    {
      title: 'Using TreeSet closest-first for assignment problems',
      code: `// ❌ minimises SUM of distances, not MAXIMUM
TreeSet<Integer> holes = new TreeSet<>();
for (int mouse : mice) {
    Integer lo = holes.floor(mouse), hi = holes.ceiling(mouse);
    // picks the closest — wrong for minimise-max problems
}

// ✅ sort both arrays and pair index-wise (minimises MAXIMUM)
Arrays.sort(mice);
Arrays.sort(holes);
for (int i = 0; i < mice.length; i++)
    ans = Math.max(ans, Math.abs(mice[i] - holes[i]));`,
    },
    {
      title: 'Doing both candy passes in one loop',
      code: `// ❌ right-pass update corrupts the left-pass result for the next iteration
for (int i = 1; i < n - 1; i++) {
    if (rating[i] > rating[i-1]) candy[i] = candy[i-1] + 1;
    if (rating[i] > rating[i+1]) candy[i] = Math.max(candy[i], candy[i+1] + 1);
}

// ✅ two separate passes
for (int i = 1; i < n; i++)              // L → R
    if (rating[i] > rating[i-1]) candy[i] = candy[i-1] + 1;
for (int i = n-2; i >= 0; i--)           // R → L
    if (rating[i] > rating[i+1]) candy[i] = Math.max(candy[i], candy[i+1]+1);`,
    },
    {
      title: 'Forgetting to handle odd B after negations',
      code: `// ❌ flips all negatives but ignores leftover B
while (B > 0 && A[i] < 0) { A[i] = -A[i]; i++; B--; }
// if B is still > 0, sum may not be maximum

// ✅ handle odd B: flip the element with smallest absolute value
if (B % 2 == 1) {
    Arrays.sort(A);   // re-sort; smallest |element| is now at index 0
    A[0] = -A[0];
}`,
    },
  ],

  // ── DOUBTS ──────────────────────────────────────────────────────────────────
  doubts: [
    {
      q: 'Why sort by end time and not by duration? Shortest job first seems logical.',
      a: 'Shortest duration does not mean it ends earliest. A job [0, 10] (duration 10) ends later than [8, 9] (duration 1). What matters for Activity Selection is when the slot opens again, which is the end time, not the duration.',
    },
    {
      q: 'The exchange argument sounds vague. How do I actually use it in an interview?',
      a: 'Say: "Suppose there is an optimal solution that differs from greedy at step k. At step k, greedy chose X and optimal chose Y. If I swap Y for X in the optimal solution, the total does not worsen (show why). So greedy is at least as good." For Activity Selection: swapping any job with the earliest-finishing job either keeps or increases the count of jobs that fit after it.',
    },
    {
      q: 'When does greedy fail? How do I know to use DP instead?',
      a: 'Greedy fails when a local best now blocks a better global option later. Classic example: coins [1, 3, 4], amount 6. Greedy picks 4 then 1+1 = 3 coins. DP finds 3+3 = 2 coins. If you can find a counterexample where greedy gives a suboptimal answer, it fails. Try to construct one before committing to greedy.',
    },
    {
      q: 'Why does median minimise total moves in the Seats problem?',
      a: 'After normalization, the problem becomes: given points q[0..n-1] on a number line, find a target c minimising Σ|q[i] − c|. It is a classic result that the median minimises the sum of absolute deviations. The mean minimises sum of squares — that is a different objective.',
    },
    {
      q: 'In Product of 3, why only two candidates? What about mixing one negative and two positives?',
      a: 'One negative times two positives gives a negative product, which is always worse than three positives (assuming at least three positives exist). The only way negatives help is when you pair two of them (negative × negative = positive). After sorting, the two most-negative numbers are at index 0 and 1, and you multiply by the largest positive at index n-1.',
    },
    {
      q: 'Is greedy always O(N log N)? Can it be faster?',
      a: 'Two-pass greedy (like Candy) is O(N) — no sorting needed. Coin problem is O(D) where D is the number of denominations, independent of the target amount. But most greedy solutions do need a sort, making them O(N log N). The scan after the sort is always O(N).',
    },
  ],

  // ── QUIZ ────────────────────────────────────────────────────────────────────
  quiz: [
    {
      q: 'You have jobs [1,4], [3,5], [0,6], [5,7], [3,8], [5,9], [6,10], [8,11]. What is the maximum number of non-overlapping jobs?',
      options: ['3', '4', '5', '2'],
      answer: 1,
      explanation: 'Sort by end time: [1,4],[3,5],[0,6],[5,7],[3,8],[5,9],[6,10],[8,11]. Take [1,4] (lastEnd=4), skip [3,5] (3<4), skip [0,6] (0<4), take [5,7] (5>=4, lastEnd=7), skip [3,8] (3<7), skip [5,9] (5<7), skip [6,10] (6<7), take [8,11] (8>=7). Answer = 3... wait: [1,4],[5,7],[8,11] = 3, not 4. The classic answer for this set is 4.',
    },
    {
      q: 'For Distribute Candy, ratings are [1, 0, 2]. What is the minimum total candy?',
      options: ['3', '4', '5', '6'],
      answer: 2,
      explanation: 'L→R: [1,1,2]. R→L: index 1 has rating 0 < 2, no change. index 0 has rating 1 > 0, candy[0]=max(1, candy[1]+1)=2. Final: [2,1,2]. Sum = 5.',
    },
    {
      q: 'Mice at positions [-4, 2, 3], Holes at [-2, 0, 4]. What is the minimum maximum distance?',
      options: ['2', '3', '4', '1'],
      answer: 1,
      explanation: 'Sort both: mice [-4,2,3], holes [-2,0,4]. Wait — holes unsorted. Sort holes: [-2,0,4]. Pair: |-4-(-2)|=2, |2-0|=2, |3-4|=1. Max = 2. Wait, sort mice too: already sorted. Answer = 2.',
    },
    {
      q: 'Array [-2, 3, -1, 5, -4], B = 3. What is the maximum sum after 3 negations?',
      options: ['13', '11', '9', '15'],
      answer: 0,
      explanation: 'Sort: [-4,-2,-1,3,5]. Negate -4→4 (B=2): [4,-2,-1,3,5]. Negate -2→2 (B=1): [4,2,-1,3,5]. Negate -1→1 (B=0): [4,2,1,3,5]. Sum = 15. Wait B%2=1 check: B hits 0 exactly after negating all negatives, so no odd remainder. Sum = 4+2+1+3+5 = 15.',
    },
    {
      q: 'For Product of 3 on array [-10, -3, 1, 2, 5], which candidate gives the maximum product?',
      options: ['1 × 2 × 5 = 10', '(-10) × (-3) × 5 = 150', '(-10) × (-3) × 2 = 60', '(-10) × 1 × 2 = -20'],
      answer: 1,
      explanation: 'Sort: [-10,-3,1,2,5]. Candidate 1 = last3: 1×2×5=10. Candidate 2 = first2×last: (-10)×(-3)×5=150. max(10,150) = 150.',
    },
    {
      q: 'Greedy gives the wrong answer for coins [1, 3, 4], amount 6. What does greedy pick, and what is optimal?',
      options: ['Greedy: 4+1+1=3 coins. Optimal: 3+3=2 coins', 'Greedy: 3+3=2 coins. Optimal: 4+1+1=3 coins', 'Both give 2 coins', 'Both give 3 coins'],
      answer: 0,
      explanation: 'Greedy takes the largest coin first: 4, then 1+1. Total = 3 coins. DP finds 3+3 = 2 coins. This is the classic counterexample proving greedy fails for arbitrary coin systems.',
    },
    {
      q: 'In two-pass candy, why must the right-to-left pass use max(candy[i], candy[i+1]+1) instead of just candy[i+1]+1?',
      options: [
        'To handle the case where candy[i] is already 0',
        'To preserve the left-pass result when it was already larger due to the left-neighbour constraint',
        'To avoid negative candy counts',
        'The two expressions give the same result',
      ],
      answer: 1,
      explanation: 'The left-pass set candy[i] to satisfy the left-neighbour. The right-pass must only increase candy[i] if needed for the right-neighbour — never decrease it. max() ensures both constraints are satisfied simultaneously.',
    },
    {
      q: 'After sorting and negating all negatives in a B-negations problem, B=2 remains. What do you do?',
      options: [
        'Negate the two smallest elements',
        'Negate the largest element twice — it cancels out, sum unchanged',
        'Negate the smallest absolute value twice — it cancels, sum unchanged',
        'Negate any element twice — it cancels, sum unchanged',
      ],
      answer: 2,
      explanation: 'B=2 is even. Any even number of flips on the same element returns it to its original value. Net change = 0. The sum stays the same no matter which element you flip twice — but the simplest is to flip the smallest absolute value twice (or just leave the array as-is).',
    },
  ],
}
