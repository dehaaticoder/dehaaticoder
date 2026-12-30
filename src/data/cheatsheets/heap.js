export const heapCheatsheet = {
  topic: 'heap',
  title: 'Heap',
  icon: '⛰️',
  tagline: 'Smallest always on top. New one climbs up. Replaced one sinks down.',
  poster: 'posters/heap.html',

  // ── QUICK REVISION (60 seconds) ─────────────────────────────────────────────
  quickRevision: [
    'A heap is just an ARRAY. The tree is only a picture in your head.',
    'Two rules: SHAPE (complete binary tree, filled left to right) and ORDER (parent ≤ children in a min heap).',
    'Index maths: left = 2i + 1, right = 2i + 2, parent = (i − 1) / 2.',
    'The minimum is always at index 0. Nothing else is guaranteed — a heap is NOT sorted.',
    'Insert: put at the END, then climb UP (swap with parent while smaller). O(log N).',
    'Extract min: swap root with the LAST element, remove it, then sink DOWN (swap with the SMALLER child). O(log N).',
    'Build heap from any array: sink down from index n/2 − 1 back to 0. O(N), not O(N log N).',
    'Extract again and again → elements come out sorted. That is heap sort: O(N log N).',
    'Reach for a heap when the question keeps asking "who is the smallest / largest right now?"',
  ],

  // ── MEMORY MAP (basics → advanced, one step builds on the previous) ─────────
  memoryMap: {
    title: 'Memory Map — climb this ladder from the bottom',
    mantra: 'SHAPE → ORDER → UP → DOWN',
    steps: [
      {
        name: 'Why do we need it?',
        idea: 'Some problems ask for the smallest item again and again while new items keep arriving. Sorting every time is too slow.',
        hook: 'Connecting ropes: always join the two shortest ropes. Sort every round = O(N² log N). Heap = O(N log N).',
      },
      {
        name: 'Shape rule',
        idea: 'Complete binary tree: every level full, last level filled from the left. No holes.',
        hook: 'People sitting in a cinema hall row by row, left to right. No empty seat in the middle.',
      },
      {
        name: 'Order rule',
        idea: 'Min heap: every parent ≤ its children. Max heap: every parent ≥ its children.',
        hook: 'Walk up from any node: values only get smaller. So the top must be the smallest.',
      },
      {
        name: 'It lives in an array',
        idea: 'Because there are no holes, write the tree level by level into an array. left = 2i+1, right = 2i+2, parent = (i−1)/2.',
        hook: 'No node objects, no pointers. Just index maths.',
      },
      {
        name: 'Insert = climb UP',
        idea: 'Add at the end (shape stays fine). Compare with the parent; if smaller, swap and repeat.',
        hook: 'A new, sharper employee joins at the bottom and gets promoted until the boss above is better.',
      },
      {
        name: 'Extract min = sink DOWN',
        idea: 'Swap root with the last element, remove the last. The new root is in the wrong place — swap it with its SMALLER child until it fits.',
        hook: 'The boss leaves. The newest intern sits in the big chair and is pushed down to where he belongs.',
      },
      {
        name: 'Build heap in O(N)',
        idea: 'Start from the last parent (n/2 − 1) and sink down each node, going back to index 0.',
        hook: 'Half the nodes are leaves and need zero work. The few nodes that travel far are very few.',
      },
      {
        name: 'Heap sort falls out for free',
        idea: 'Extract min N times → values come out in sorted order. O(N log N), and it can be done inside the same array.',
        hook: 'Keep calling the next smallest name from the top of the list.',
      },
      {
        name: 'Spot it in a question',
        idea: 'Words like "k-th largest", "top k", "smallest right now", "merge k sorted", "running median", "always pick the two smallest".',
        hook: 'If you feel like sorting inside a loop, you want a heap.',
      },
    ],
  },

  // ── PATTERNS ────────────────────────────────────────────────────────────────
  patterns: [
    {
      name: 'Heap by hand (array + up + down)',
      icon: '🛠️',
      when: 'The interviewer says "implement a min heap". Two helpers do everything: climb up and sink down.',
      gaonKiBaat: 'Naya aadmi neeche se chadhta hai, kursi par baitha galat aadmi upar se utarta hai. Bas itna hi heap hai.',
      problems: ['Implement Min Heap', 'Implement Max Heap', 'Heap Sort'],
      template: `List<Integer> heap = new ArrayList<>();

void insert(int x) {
    heap.add(x);                       // 1. put at the END
    int i = heap.size() - 1;
    while (i > 0) {                    // 2. climb UP
        int p = (i - 1) / 2;
        if (heap.get(p) <= heap.get(i)) break;
        Collections.swap(heap, p, i);
        i = p;
    }
}

int extractMin() {
    int min = heap.get(0);
    int last = heap.size() - 1;
    Collections.swap(heap, 0, last);   // 1. root <-> LAST
    heap.remove(last);                 // 2. remove last (it was the min)
    sinkDown(0);                       // 3. fix the new root
    return min;
}

void sinkDown(int i) {
    int n = heap.size();
    while (2 * i + 1 < n) {            // while a left child exists
        int l = 2 * i + 1, r = 2 * i + 2;
        int small = l;                 // pick the SMALLER child
        if (r < n && heap.get(r) < heap.get(l)) small = r;
        if (heap.get(i) <= heap.get(small)) break;
        Collections.swap(heap, i, small);
        i = small;
    }
}`,
    },
    {
      name: 'Build heap from an array',
      icon: '🏗️',
      when: 'You are handed a plain array (NOT a heap yet) and need a heap out of it.',
      gaonKiBaat: 'Patte waale (leaf) pehle se sahi hain. Sirf jinke bachche hain, unhe neeche se upar tak theek karo.',
      problems: ['Build Heap', 'Heap Sort'],
      template: `// last parent = parent of the last element = (n - 1 - 1) / 2 = n/2 - 1
for (int i = n / 2 - 1; i >= 0; i--) {
    sinkDown(i);
}
// Total work is O(N):
//   N/2 nodes move 0 levels, N/4 move 1, N/8 move 2 ...
//   N/2 * (1/2 + 2/4 + 3/8 + ...) = N/2 * 2 = N`,
    },
    {
      name: 'PriorityQueue (what you really type)',
      icon: '⌨️',
      when: 'Any interview problem that needs a heap. Do not hand-write one unless asked.',
      problems: ['Connect Ropes', 'Kth Largest Element', 'Top K Frequent', 'Merge K Sorted Lists'],
      template: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();                       // smallest on top
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder()); // largest on top

pq.add(x);     // insert        O(log N)
pq.peek();     // look at top   O(1)
pq.poll();     // remove top    O(log N)
pq.size();

// objects: say what "smaller" means
PriorityQueue<int[]> byCost = new PriorityQueue<>((a, b) -> Integer.compare(a[1], b[1]));`,
    },
    {
      name: 'Keep taking the two smallest',
      icon: '🪢',
      when: 'Each step: remove the smallest items, combine them, put the result back.',
      gaonKiBaat: 'Jo rassi pehle judti hai, uski lambai baad ke har jod mein dobara ginti hai. Isliye chhoti pehle, badi aakhir mein.',
      problems: ['Connect Ropes (min cost)', 'Last Stone Weight (max heap)', 'Huffman style merging'],
      template: `long minCost(int[] ropes) {
    PriorityQueue<Long> pq = new PriorityQueue<>();
    for (int r : ropes) pq.add((long) r);

    long cost = 0;
    while (pq.size() > 1) {            // N ropes -> exactly N - 1 joins
        long a = pq.poll();
        long b = pq.poll();
        cost += a + b;
        pq.add(a + b);                 // 2 go out, 1 comes back
    }
    return cost;
}
// [2, 5, 2, 6, 3] -> 4 + 7 + 11 + 18 = 40`,
    },
    {
      name: 'Top K with a small heap',
      icon: '🏆',
      when: '"K-th largest" or "top K". Keep a MIN heap of size K — the top is the answer.',
      gaonKiBaat: 'Kabaddi team mein sirf K khiladi. Naya aaye aur sabse kamzor se achha ho, to kamzor bahar.',
      problems: ['Kth Largest Element', 'Top K Frequent Elements', 'K Closest Points'],
      template: `int kthLargest(int[] nums, int k) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();   // MIN heap of size k
    for (int x : nums) {
        pq.add(x);
        if (pq.size() > k) pq.poll();   // throw out the smallest
    }
    return pq.peek();                   // smallest of the k largest
}
// O(N log K) time, O(K) space  (better than sorting when K is small)`,
    },
  ],

  // ── STANDARD TEMPLATE ───────────────────────────────────────────────────────
  standardTemplate: {
    title: 'The Whole Heap in Six Lines',
    mantra: 'SHAPE → ORDER → UP → DOWN',
    code: `left(i)   = 2*i + 1          right(i) = 2*i + 2          parent(i) = (i - 1) / 2

getMin    : return a[0]                                          O(1)
insert    : add at END      -> climb UP   (swap with parent)     O(log N)
extractMin: root <-> LAST   -> sink DOWN  (swap with SMALLER child)  O(log N)
build     : for i = n/2 - 1 down to 0 -> sink DOWN               O(N)
heap sort : build, then extract N times                          O(N log N)`,
  },

  // ── BIG-O TABLE ─────────────────────────────────────────────────────────────
  complexity: [
    { problem: 'getMin / getMax',            tc: 'O(1)',        sc: 'O(1)', note: 'always index 0' },
    { problem: 'insert',                     tc: 'O(log N)',    sc: 'O(1)', note: 'climb up one path = height' },
    { problem: 'extractMin / extractMax',    tc: 'O(log N)',    sc: 'O(1)', note: 'sink down one path = height' },
    { problem: 'build heap from array',      tc: 'O(N)',        sc: 'O(1)', note: 'not N log N — most nodes are near the bottom' },
    { problem: 'heap sort',                  tc: 'O(N log N)',  sc: 'O(1)', note: 'in place, but NOT stable' },
    { problem: 'search for any value',       tc: 'O(N)',        sc: 'O(1)', note: 'heap only knows the top' },
    { problem: 'Connect Ropes',              tc: 'O(N log N)',  sc: 'O(N)', note: 'N − 1 joins × 3 heap operations' },
    { problem: 'Kth Largest (size-K heap)',  tc: 'O(N log K)',  sc: 'O(K)', note: 'min heap of size K' },
  ],

  // ── TC GUIDE ─────────────────────────────────────────────────────────────────
  complexityGuide: {
    title: 'Where Do These Numbers Come From?',
    intro: 'Every heap cost is "how far does one element travel?" Answer that and you never need to memorise the table.',
    cases: [
      {
        name: 'One path only',
        formula: 'insert / extract = height = log₂ N',
        when: 'Climbing up or sinking down touches one node per level. A complete tree with N nodes has about log₂ N levels.',
        example: 'N = 1,000,000 → about 20 swaps at most',
        problems: ['insert', 'extractMin', 'Kth Largest'],
        color: 'blue',
      },
      {
        name: 'Loop × heap operation',
        formula: '(number of rounds) × log N',
        when: 'A loop that does a fixed number of heap operations per round.',
        example: 'Connect N ropes → N − 1 rounds × (2 poll + 1 add) = O(N log N)',
        problems: ['Connect Ropes', 'Heap Sort', 'Merge K Sorted Lists'],
        color: 'green',
      },
      {
        name: 'Build heap is special',
        formula: 'N/2·0 + N/4·1 + N/8·2 + … = N',
        when: 'Sinking down every parent from the bottom. Many nodes do almost no work; very few do a lot.',
        example: 'Half the nodes are leaves: zero swaps for them',
        problems: ['Build Heap'],
        color: 'purple',
      },
    ],
    scRules: [
      { rule: 'The heap itself', detail: 'A heap of everything is O(N). A heap you keep trimmed to K items is O(K).' },
      { rule: 'In-place heap sort', detail: 'After the swap, the extracted item already sits at the end of the same array, so no second array is needed: O(1) extra.' },
    ],
  },

  // ── KEY RULES ────────────────────────────────────────────────────────────────
  rules: [
    {
      rule: 'A heap is not a sorted array',
      detail: 'Only parent-vs-child is guaranteed. [1, 5, 2, 9, 6] is a valid min heap. Siblings and cousins have no order.',
      tag: 'gotcha',
    },
    {
      rule: 'A heap is not a BST',
      detail: 'BST: left < root < right. Heap: both children are simply ≥ the parent. Left and right have no relation to each other.',
      tag: 'gotcha',
    },
    {
      rule: 'Extract: swap the root with the LAST element',
      detail: 'Always the last index — big or small does not matter. Removing the last slot never makes a hole in the tree. Then sink down.',
      tag: 'key',
    },
    {
      rule: 'Sink down: always swap with the SMALLER child',
      detail: 'The child that comes up becomes parent of the other child, so it must be the smaller one. Swapping with the bigger child breaks the order rule.',
      tag: 'key',
    },
    {
      rule: 'A random array is not a heap',
      detail: 'In a plain array the minimum can be anywhere. Build the heap first (O(N)); only then is the minimum at index 0.',
      tag: 'gotcha',
    },
    {
      rule: 'N items merged two at a time = N − 1 merges',
      detail: 'Each merge removes 2 and puts back 1, so the count drops by 1, not 2. Same reason a knockout with 8 teams has 7 matches.',
      tag: 'key',
    },
    {
      rule: 'K-th LARGEST → MIN heap of size K',
      detail: 'It feels backwards. The min heap throws out the smallest each time, so what remains are the K largest and the top is the K-th.',
      tag: 'key',
    },
    {
      rule: 'Insert goes UP, extract goes DOWN',
      detail: 'Insert: the new value starts at the bottom, compare with the parent. Extract: the wrong value starts at the top, compare with the children.',
      tag: 'key',
    },
  ],

  // ── CODE GOTCHAS ─────────────────────────────────────────────────────────────
  gotchas: [
    {
      title: 'Max heap with (a, b) -> b - a can overflow',
      code: `// ❌ breaks for big / negative numbers (b - a overflows int)
new PriorityQueue<>((a, b) -> b - a);

// ✅ safe
new PriorityQueue<>(Collections.reverseOrder());
new PriorityQueue<>((a, b) -> Integer.compare(b, a));`,
    },
    {
      title: 'Sink-down loop: check that the child index exists',
      code: `// ❌ reads past the end of the array
while (true) { int l = 2*i + 1, r = 2*i + 2; if (heap.get(r) < heap.get(l)) ... }

// ✅ left child must exist to continue; right child is optional
while (2*i + 1 < n) {
    int l = 2*i + 1, r = 2*i + 2;
    int small = l;
    if (r < n && heap.get(r) < heap.get(l)) small = r;
    ...
}`,
    },
    {
      title: 'Sums in "combine" problems need long',
      code: `// ❌ rope lengths up to 10^9 → cost overflows int
int cost = 0;

// ✅
long cost = 0;
PriorityQueue<Long> pq = new PriorityQueue<>();`,
    },
    {
      title: 'Never loop over a PriorityQueue expecting sorted order',
      code: `// ❌ prints the internal array order, NOT sorted
for (int x : pq) System.out.println(x);

// ✅ poll until empty
while (!pq.isEmpty()) System.out.println(pq.poll());`,
    },
    {
      title: 'Comparator returning 0 = undefined order, NOT equal elements removed',
      code: `// ❌ only compares soldier count — tie order is undefined
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
pq.offer(new int[]{2, 0});  // row 0: 2 soldiers
pq.offer(new int[]{2, 3});  // row 3: 2 soldiers
// comparator returns 0 → both stay, but which comes out first? NOT guaranteed

// ✅ always write ALL tie-breaking criteria the problem gives you
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> {
    if (a[0] == b[0]) return Integer.compare(a[1], b[1]); // tie-break by row index
    return Integer.compare(a[0], b[0]);
});
// Rule: count the tie-breaking conditions in the problem → write them all in the comparator`,
    },
  ],

  // ── DOUBTS (real questions a learner asks) ──────────────────────────────────
  doubts: [
    {
      q: 'Every join uses 2 ropes. So why are there N − 1 joins and not N / 2?',
      a: 'Two ropes go out but one joined rope comes back. The count drops by only 1 each time: 5 → 4 → 3 → 2 → 1, so 4 joins for 5 ropes.',
    },
    {
      q: 'In "sort every round", where does O(N² log N) come from?',
      a: 'One round costs a sort = N log N. There are N − 1 rounds. Multiply: (N − 1) × N log N. The second N is the number of rounds, not the cost of editing the array.',
    },
    {
      q: 'The minimum is at index 0 — but could it be sitting lower in the tree?',
      a: 'Not in a valid min heap. Go up from any node: child ≥ parent ≥ grandparent … ≥ root. So nothing can be smaller than the root. A small value appears at the bottom only for a moment during insert, and insert immediately lifts it up.',
    },
    {
      q: 'But I am given an array, not a heap!',
      a: 'A heap IS an array, arranged in a special order. A random array is not a heap yet: run build heap (O(N)) or add everything to a PriorityQueue first. Check: for every i, a[i] ≤ a[2i+1] and a[i] ≤ a[2i+2].',
    },
    {
      q: 'After extract, the heap is broken. What exactly are we learning to do?',
      a: 'Exactly this: how to repair it cheaply. Taking the min is trivial (index 0). The skill is re-arranging the rest into a valid heap in log N steps instead of re-sorting in N log N.',
    },
    {
      q: 'Is the last element a left child or a right child?',
      a: 'Either. Odd last index → left child, even last index → right child. The code never cares: it just takes a[size − 1].',
    },
    {
      q: 'Is the tree always binary?',
      a: 'For interview purposes, yes: a binary heap, and always a COMPLETE binary tree. That is what makes the array storage and the 2i+1 / 2i+2 maths work and keeps the height at log N.',
    },
    {
      q: 'Why swap with the smaller child and not just any child?',
      a: 'Say the parent is 12 and the children are 4 and 5. If 5 comes up, 5 becomes the parent of 4 — rule broken. If 4 comes up, 4 ≤ 5 and 4 ≤ 12. Only the smaller child can safely become the parent.',
    },
  ],

  // ── QUIZ QUESTIONS ───────────────────────────────────────────────────────────
  quiz: [
    {
      q: 'In an array-based heap, where are the children of index i?',
      options: ['i + 1 and i + 2', '2i and 2i + 1', '2i + 1 and 2i + 2', 'i / 2 and i / 2 + 1'],
      answer: 2,
      explanation: 'With 0-based indexing: left = 2i + 1, right = 2i + 2, parent = (i − 1) / 2.',
    },
    {
      q: 'Which array is a valid MIN heap?',
      options: ['[1, 5, 2, 9, 6]', '[2, 5, 2, 6, 3]', '[1, 2, 3, 0]', '[5, 4, 3, 2, 1]'],
      answer: 0,
      explanation: '[1,5,2,9,6]: 1 ≤ 5,2 and 5 ≤ 9,6. It is not sorted, and it does not need to be. In [2,5,2,6,3], index 1 (5) has child index 4 (3), and 5 > 3.',
    },
    {
      q: 'Extract min from this min heap. What does the array look like afterwards?',
      diagram: `array: [2, 4, 5, 11, 6, 7, 8, 20, 12]

            2
         /     \\
        4       5
      /   \\    /  \\
    11     6  7    8
   /  \\
  20   12`,
      options: [
        '[4, 6, 5, 11, 12, 7, 8, 20]',
        '[4, 5, 6, 7, 8, 11, 12, 20]',
        '[4, 12, 5, 11, 6, 7, 8, 20]',
        '[12, 4, 5, 11, 6, 7, 8, 20]',
      ],
      answer: 0,
      explanation: 'Swap 2 with the last (12), remove 2. Now 12 is on top: smaller child is 4 → swap. Then children are 11 and 6: smaller is 6 → swap. Index 4 has no children → stop.',
    },
    {
      q: 'During extract min, the root is swapped with which element?',
      options: ['Its smaller child', 'Its larger child', 'The last element of the array', 'The largest element in the heap'],
      answer: 2,
      explanation: 'Always the last element, whatever its value. Removing the last slot keeps the tree complete (no hole). The child swaps happen afterwards, while sinking down.',
    },
    {
      q: 'Insert 3 into the min heap [5, 12, 20, 25, 13]. Where does 3 end up?',
      options: ['Index 5 (stays at the end)', 'Index 2', 'Index 0', 'Index 1'],
      answer: 2,
      explanation: '3 lands at index 5. Parent is index 2 (20) → swap. Now at index 2, parent is index 0 (5) → swap. 3 is the new root.',
    },
    {
      q: 'What is the time complexity of building a heap from an unsorted array of N elements?',
      options: ['O(log N)', 'O(N)', 'O(N log N)', 'O(N²)'],
      answer: 1,
      explanation: 'Sink down from n/2 − 1 to 0. Half the nodes are leaves (0 work), a quarter move 1 level, an eighth move 2 … the sum is N.',
    },
    {
      q: 'You have 6 ropes and always join the two shortest. How many joins until one rope is left?',
      options: ['3', '5', '6', '12'],
      answer: 1,
      explanation: 'Each join removes 2 and adds 1, so the count drops by 1. 6 → 1 takes 5 joins. N ropes → N − 1 joins.',
    },
    {
      q: 'Minimum cost to connect ropes [1, 2, 3, 4]?',
      options: ['10', '19', '20', '30'],
      answer: 1,
      explanation: '1 + 2 = 3 → [3, 3, 4]. 3 + 3 = 6 → [6, 4]. 6 + 4 = 10. Total = 3 + 6 + 10 = 19.',
    },
    {
      q: 'To find the K-th LARGEST element with O(K) space, which heap do you keep?',
      options: ['Max heap of size N', 'Min heap of size K', 'Max heap of size K', 'Two heaps of size N/2'],
      answer: 1,
      explanation: 'A min heap of size K throws out the smallest whenever it grows past K. What stays are the K largest, and the top (their minimum) is the K-th largest.',
    },
    {
      q: 'In a min heap of N elements, where is the MAXIMUM element?',
      options: ['Index N − 1, always', 'Index 0', 'At some leaf — you must scan the leaves', 'Index N / 2, always'],
      answer: 2,
      explanation: 'The max cannot have children (they would be ≥ it), so it is a leaf, but which leaf is unknown. A min heap only gives you the minimum for free.',
    },
    {
      q: 'Why is "new PriorityQueue<>((a, b) -> b - a)" risky as a max heap?',
      options: [
        'It creates a min heap instead',
        'b − a can overflow int and give the wrong sign',
        'Lambdas are not allowed in PriorityQueue',
        'It makes poll() O(N)',
      ],
      answer: 1,
      explanation: 'For large or negative values b − a overflows. Use Collections.reverseOrder() or Integer.compare(b, a).',
    },
    {
      q: 'Sinking down: the node is 12, its children are 4 and 5. What happens?',
      options: ['Swap with 5', 'Swap with 4', 'Swap with both', 'No swap needed'],
      answer: 1,
      explanation: 'Swap with the smaller child. 4 then sits above 5 and 12, and 4 ≤ both. If 5 came up it would sit above 4 and break the rule.',
    },
  ],
}
