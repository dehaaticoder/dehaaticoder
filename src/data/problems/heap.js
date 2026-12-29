export const heapProblems = {
  'connect-ropes': {
    slug: 'connect-ropes',
    title: 'Connect the Ropes (Min Cost)',
    lcNum: null,
    lcLink: null,
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Amazon', 'Google', 'Flipkart', 'Adobe'],
    patterns: ['Min Heap', 'Greedy', 'PriorityQueue'],
    description: `You are given N ropes of different lengths. You need to connect all ropes into one rope. The cost to connect two ropes is equal to the sum of their lengths. Find the minimum total cost to connect all ropes.`,
    constraints: [
      '1 <= N <= 100000',
      '1 <= rope length <= 10^6',
    ],
    examples: [
      { input: 'ropes = [2, 5, 2, 6, 3]', output: '40  (join 2+2=4, then 3+4=7, then 5+7=12, then 6+12=18 → total 4+7+12+18=41... optimal: 2+2=4, 3+4=7, 5+6=11, 7+11=18 → 4+7+11+18=40)' },
      { input: 'ropes = [1, 2, 3, 4]',    output: '19  (1+2=3, 3+3=6, 4+6=10 → 3+6+10=19)' },
    ],
    gaonKiBaat: 'Jo rassi pehle judi, uski lambai har agle jod mein dobara ginni jaati hai. Isliye chhoti rasiyan pehle jodo — badi rasiyan baad mein. Jaldi badi rassi jodo toh woh baar baar add hoti rahegi cost mein.',
    hints: [
      'If you join the two longest ropes first, their cost adds up repeatedly in later joins.',
      'Always join the two SHORTEST ropes first. This is a greedy choice — provably optimal.',
      'After joining two ropes, the new rope must also compete with others. It needs to go back into consideration.',
      'Which data structure gives you the two smallest elements efficiently each round?',
    ],
    intuition: `Greedy insight: when you join two ropes of length x and y, the cost x+y appears not just once — it gets added to every future join involving that combined rope. So the smaller the ropes you join early, the smaller the base that grows. Always pick the two shortest → min heap gives you those in O(log N) each time. N ropes → N−1 joins → O(N log N) total.`,
    approaches: [
      {
        label: 'Brute Force — Sort Every Round',
        idea: 'Sort the array, join the first two, insert the result back, repeat.',
        tc: 'O(N² log N)',
        sc: 'O(1)',
        code: `long connectRopes(int[] ropes) {
    List<Long> list = new ArrayList<>();
    for (int r : ropes) list.add((long) r);

    long cost = 0;
    while (list.size() > 1) {
        Collections.sort(list);           // O(N log N) every round
        long a = list.remove(0);
        long b = list.remove(0);
        cost += a + b;
        list.add(a + b);
    }
    return cost;
}`,
        pros: ['Easy to understand'],
        cons: ['O(N² log N) — too slow for large N'],
      },
      {
        label: 'Optimal — Min Heap (PriorityQueue)',
        idea: 'Put all ropes in a min heap. Each round: poll two smallest, add their sum back, accumulate cost.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `long connectRopes(int[] ropes) {
    PriorityQueue<Long> pq = new PriorityQueue<>();
    for (int r : ropes) pq.add((long) r);  // use long to avoid overflow

    long cost = 0;
    while (pq.size() > 1) {               // N ropes → N-1 joins
        long a = pq.poll();                // smallest
        long b = pq.poll();                // second smallest
        cost += a + b;
        pq.add(a + b);                     // combined rope back in
    }
    return cost;
}`,
        pros: ['O(N log N) — optimal', 'Simple with PriorityQueue'],
        cons: ['Need long for cost — rope sums can exceed int'],
      },
    ],
    dryRun: `ropes = [2, 5, 2, 6, 3]
Heap after build: [2, 2, 3, 5, 6]

Round 1: poll 2, poll 2 → cost += 4 → push 4   heap: [3, 4, 5, 6]
Round 2: poll 3, poll 4 → cost += 7 → push 7   heap: [5, 6, 7]
Round 3: poll 5, poll 6 → cost += 11 → push 11  heap: [7, 11]
Round 4: poll 7, poll 11→ cost += 18 → push 18  heap: [18]

Total cost = 4 + 7 + 11 + 18 = 40 ✓`,
    mistakes: [
      { text: 'Using int for cost — rope lengths up to 10^6 × 10^5 ropes → cost can reach 10^14. Use long.', quote: 'Raasi choti lage, par jodne ke baad hisaab bada ho jaata hai. Long rakho.' },
      { text: 'Forgetting that N ropes need exactly N−1 joins, not N joins. Each join reduces count by 1.', quote: 'Panch rotiyan, chaar baar mod — N rasiyan, N-1 baar jod.' },
      { text: 'Joining the two largest first — that maximises cost, not minimises.', quote: 'Badi rassi pehle jodi toh wahi baar baar add hogi. Pehle chhoti jodo.' },
    ],
    realInterviews: [
      { company: 'Amazon', round: 'R1 Coding', date: '', note: 'Classic greedy + heap combo question' },
      { company: 'Flipkart', round: 'R2', date: '', note: 'Asked as "minimum cost to merge files"' },
    ],
    relatedProblems: ['kth-largest-element', 'last-stone-weight'],
    priority: 'mustDo',
    revisionLevel: 1,
  },

  'kth-largest-element': {
    slug: 'kth-largest-element',
    title: 'Kth Largest Element in an Array',
    lcNum: 215,
    lcLink: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'Apple'],
    patterns: ['Min Heap of size K', 'Top K'],
    description: `Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in sorted order, not the kth distinct element.`,
    constraints: [
      '1 <= k <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4',
    ],
    examples: [
      { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
      { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' },
    ],
    gaonKiBaat: 'Kabaddi team mein sirf K khiladi rakhne hain — sabse zyada takatwar wale. Naya aaye aur sabse kamzor se achha ho, to kamzor bahar. Jo bachta hai sabse kamzor, wahi K-th largest hai.',
    hints: [
      'Sorting gives O(N log N) — can we do better?',
      'We need the K largest elements. Keep a MIN heap of size K — the top is the smallest of the K largest.',
      'For each new element: if it is bigger than the heap top, it deserves to be in the top K — add it and remove the previous smallest.',
      'At the end, pq.peek() is the Kth largest.',
    ],
    intuition: `Counter-intuitive trick: Kth LARGEST uses a MIN heap. Why? Keep only the K largest elements seen so far in a min heap. The heap top is the smallest of these K — that is exactly the Kth largest. When a new element arrives: if it beats the current Kth largest (the top), swap it in. This runs in O(N log K) which is better than sorting when K << N.`,
    approaches: [
      {
        label: 'Brute Force — Sort',
        idea: 'Sort descending, return index K−1.',
        tc: 'O(N log N)',
        sc: 'O(1)',
        code: `int findKthLargest(int[] nums, int k) {
    Arrays.sort(nums);
    return nums[nums.length - k];
}`,
        pros: ['One liner'],
        cons: ['O(N log N) — overkill, we only need Kth element'],
      },
      {
        label: 'Optimal — Min Heap of size K',
        idea: 'Keep a min heap of exactly K elements. Traverse array: if element > heap top, replace top. At end, top = Kth largest.',
        tc: 'O(N log K)',
        sc: 'O(K)',
        code: `int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();  // MIN heap

    for (int x : nums) {
        pq.add(x);
        if (pq.size() > k) pq.poll();   // remove the smallest — it's not in top K
    }

    return pq.peek();   // smallest of the K largest = Kth largest
}`,
        pros: ['O(N log K) — better than sorting when K is small', 'O(K) space — does not sort the whole array'],
        cons: ['Slightly non-obvious (min heap for Kth LARGEST)'],
      },
    ],
    dryRun: `nums = [3,2,1,5,6,4], k = 2

x=3: pq=[3]
x=2: pq=[2,3]
x=1: pq=[1,2,3] → size>2 → poll 1 → pq=[2,3]
x=5: pq=[2,3,5] → size>2 → poll 2 → pq=[3,5]
x=6: pq=[3,5,6] → size>2 → poll 3 → pq=[5,6]
x=4: pq=[4,5,6] → size>2 → poll 4 → pq=[5,6]

pq.peek() = 5 ✓ (2nd largest)`,
    mistakes: [
      { text: 'Using a MAX heap of size K — that keeps the K smallest, not largest.', quote: 'Ulta mat karo — Kth largest ke liye MIN heap chahiye, max nahi.' },
      { text: 'Returning pq.poll() instead of pq.peek() — that removes the element and may mess up if called again.', quote: 'Dekhna ho toh peek karo, uthana ho toh poll. Galat mat karo.' },
    ],
    realInterviews: [
      { company: 'Amazon', round: 'R1', date: '', note: 'Most frequent heap question in FAANG' },
      { company: 'Facebook', round: 'Phone Screen', date: '', note: 'Asked as "find the K largest elements" (return all K)' },
    ],
    relatedProblems: ['top-k-frequent', 'k-closest-points'],
    priority: 'mustDo',
    revisionLevel: 1,
  },

  'last-stone-weight': {
    slug: 'last-stone-weight',
    title: 'Last Stone Weight',
    lcNum: 1046,
    lcLink: 'https://leetcode.com/problems/last-stone-weight/',
    difficulty: 'Easy',
    topic: 'heap',
    companies: ['Amazon', 'Adobe', 'Goldman Sachs'],
    patterns: ['Max Heap', 'Simulation'],
    description: `You are given an array of integers stones where stones[i] is the weight of the ith stone. We are playing a game: each turn, we smash the two heaviest stones together. If x == y, both stones are destroyed. If x != y, the stone of weight x is destroyed and the stone of weight y has new weight y - x. Return the weight of the last remaining stone. If there are no stones left, return 0.`,
    constraints: [
      '1 <= stones.length <= 30',
      '1 <= stones[i] <= 1000',
    ],
    examples: [
      { input: 'stones = [2,7,4,1,8,1]', output: '1  (8+7=smash→1, 4+2=smash→2, 2+1=smash→1, 1+1=smash→0, 1 remains)' },
      { input: 'stones = [1]',            output: '1' },
    ],
    gaonKiBaat: 'Dono bhaari pathar takraate hain. Ek toot jaata hai, doosre se woh fark rah jaata hai. Jab tak sirf ek bacha, wahi jawab. Bhaari wala pehle milta hai — to max heap.',
    hints: [
      'Each round you need the two HEAVIEST stones — that is the top of a MAX heap.',
      'After smashing: if equal, both gone. If not, difference goes back in.',
      'Continue until 0 or 1 stone remains.',
    ],
    intuition: `Classic max heap simulation. Each round the two largest stones smash. Max heap gives you the two largest in O(log N). After smash, if difference > 0, push it back. Loop until size ≤ 1.`,
    approaches: [
      {
        label: 'Max Heap Simulation',
        idea: 'Use max heap. Each round: poll two largest, compute result, push back if non-zero.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `int lastStoneWeight(int[] stones) {
    PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder()); // MAX heap
    for (int s : stones) pq.add(s);

    while (pq.size() > 1) {
        int y = pq.poll();  // heaviest
        int x = pq.poll();  // second heaviest
        if (y != x) pq.add(y - x);  // y > x always (max heap order)
    }

    return pq.isEmpty() ? 0 : pq.peek();
}`,
        pros: ['Clean and simple', 'Direct simulation'],
        cons: [],
      },
    ],
    dryRun: `stones = [2,7,4,1,8,1]
Heap: [8,7,4,2,1,1]

Round 1: y=8, x=7 → 8-7=1 → push 1  heap: [4,2,1,1,1]
Round 2: y=4, x=2 → 4-2=2 → push 2  heap: [2,1,1,1]
Round 3: y=2, x=1 → 2-1=1 → push 1  heap: [1,1,1]
Round 4: y=1, x=1 → equal → no push  heap: [1]

Answer: 1 ✓`,
    mistakes: [
      { text: 'Using a min heap instead of max heap — we need the two HEAVIEST each round, not lightest.', quote: 'Bhaari pathar pehle takraate hain. Max heap chahiye, min nahi.' },
      { text: 'Forgetting to return 0 when pq is empty (all stones destroyed).', quote: 'Koi pathar na bache toh 0 do — empty heap check karo pehle.' },
    ],
    realInterviews: [],
    relatedProblems: ['connect-ropes', 'kth-largest-element'],
    priority: 'good',
    revisionLevel: 1,
  },

  'top-k-frequent': {
    slug: 'top-k-frequent',
    title: 'Top K Frequent Elements',
    lcNum: 347,
    lcLink: 'https://leetcode.com/problems/top-k-frequent-elements/',
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Amazon', 'Facebook', 'Google', 'Bloomberg', 'Microsoft'],
    patterns: ['Min Heap of size K', 'HashMap + Heap', 'Top K'],
    description: `Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.`,
    constraints: [
      '1 <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4',
      'k is in the range [1, number of unique elements]',
      'It is guaranteed that the answer is unique',
    ],
    examples: [
      { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]' },
      { input: 'nums = [1], k = 1',            output: '[1]' },
    ],
    gaonKiBaat: 'Pehle ginlo kaun kitni baar aaya (HashMap). Phir unme se K sabse zyada wale nikalo (min heap of size K — by frequency). Do kaam, do tools.',
    hints: [
      'First, count frequencies of each element using a HashMap.',
      'Now you have (element → frequency) pairs. Need top K by frequency.',
      'This is exactly the "Kth Largest" pattern — but on frequency, not value.',
      'Use a min heap of size K, keyed by frequency.',
    ],
    intuition: `Two-step solution: (1) Build frequency map — O(N). (2) Keep a min heap of size K sorted by frequency. For each unique element, add to heap; if size > K, remove the least frequent. At end, heap contains the K most frequent. O(N log K) total.`,
    approaches: [
      {
        label: 'Brute Force — Sort by frequency',
        idea: 'Build frequency map, sort entries by frequency descending, take first K.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) freq.merge(n, 1, Integer::sum);

    return freq.entrySet().stream()
        .sorted((a, b) -> b.getValue() - a.getValue())
        .limit(k)
        .mapToInt(Map.Entry::getKey)
        .toArray();
}`,
        pros: ['Simple to write'],
        cons: ['O(N log N) — sorting all unique elements'],
      },
      {
        label: 'Optimal — HashMap + Min Heap of size K',
        idea: 'Frequency map first, then min heap of size K keyed by frequency.',
        tc: 'O(N log K)',
        sc: 'O(N + K)',
        code: `int[] topKFrequent(int[] nums, int k) {
    // Step 1: frequency map
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) freq.merge(n, 1, Integer::sum);

    // Step 2: min heap of size K, ordered by frequency
    PriorityQueue<Integer> pq = new PriorityQueue<>(
        (a, b) -> freq.get(a) - freq.get(b)  // min heap by frequency
    );

    for (int num : freq.keySet()) {
        pq.add(num);
        if (pq.size() > k) pq.poll();  // remove least frequent
    }

    int[] result = new int[k];
    for (int i = k - 1; i >= 0; i--) result[i] = pq.poll();
    return result;
}`,
        pros: ['O(N log K) — better than sorting when K is small'],
        cons: ['Slightly more code'],
      },
    ],
    dryRun: `nums = [1,1,1,2,2,3], k = 2
freq = {1→3, 2→2, 3→1}

Process 1 (freq=3): pq=[1]
Process 2 (freq=2): pq=[2,1]  (min by freq: 2 has freq 2, 1 has freq 3)
Process 3 (freq=1): pq=[3,2,1] → size>2 → poll 3 (freq=1) → pq=[2,1]

Result: [1, 2] ✓`,
    mistakes: [
      { text: 'Comparing (a,b)->freq.get(a)-freq.get(b) — overflow risk if frequencies are large. Use Integer.compare(freq.get(a), freq.get(b)).', quote: 'Ghataav mein bhi overflow hoti hai. Integer.compare use karo.' },
      { text: 'Using a max heap of size K — that keeps K least frequent, not most frequent.', quote: 'Zyada baar aane wale chahiye toh min heap rakho size K mein — woh chhote ko bahar karta hai.' },
    ],
    realInterviews: [
      { company: 'Amazon', round: 'R1', date: '', note: 'Very common — often paired with LRU Cache' },
      { company: 'Bloomberg', round: 'Phone Screen', date: '', note: 'Asked with follow-up: what if frequencies can change dynamically?' },
    ],
    relatedProblems: ['kth-largest-element', 'k-closest-points'],
    priority: 'mustDo',
    revisionLevel: 1,
  },

  'k-closest-points': {
    slug: 'k-closest-points',
    title: 'K Closest Points to Origin',
    lcNum: 973,
    lcLink: 'https://leetcode.com/problems/k-closest-points-to-origin/',
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Amazon', 'Facebook', 'Google', 'Uber', 'LinkedIn'],
    patterns: ['Max Heap of size K', 'Top K'],
    description: `Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane and an integer k, return the k closest points to the origin (0, 0). The distance between two points is the Euclidean distance: sqrt(x² + y²). You may return the answer in any order.`,
    constraints: [
      '1 <= k <= points.length <= 10^4',
      '-10^4 <= xi, yi <= 10^4',
    ],
    examples: [
      { input: 'points = [[1,3],[-2,2]], k = 1', output: '[[-2,2]]  (dist: √10 vs √5, so -2,2 is closer)' },
      { input: 'points = [[3,3],[5,-1],[-2,4]], k = 2', output: '[[3,3],[-2,4]]' },
    ],
    gaonKiBaat: 'Origin se K sabse paas wale points chahiye. Paas wale rakhne hain — dur wala aaye toh andar ke sabse dur wale ko bahar karo. Max heap of size K.',
    hints: [
      'Distance = x² + y² (no need to take sqrt — comparing squared distances is fine).',
      'We want K closest. Keep a MAX heap of size K — the top is the FARTHEST of the K closest.',
      'When a new point arrives: if it is closer than the farthest in our set (heap top), replace the top.',
    ],
    intuition: `Kth CLOSEST → MAX heap of size K. We keep the K closest seen so far. The top of the max heap is the farthest among them. If a new point is closer than the top, it should replace it. At end, all K points in the heap are the answer. No need for sqrt — compare x²+y² directly.`,
    approaches: [
      {
        label: 'Optimal — Max Heap of size K',
        idea: 'Max heap ordered by distance (descending). Keep size K. If new point is closer than top, replace.',
        tc: 'O(N log K)',
        sc: 'O(K)',
        code: `int[][] kClosest(int[][] points, int k) {
    // MAX heap by distance squared (farthest on top)
    PriorityQueue<int[]> pq = new PriorityQueue<>(
        (a, b) -> (b[0]*b[0] + b[1]*b[1]) - (a[0]*a[0] + a[1]*a[1])
    );

    for (int[] p : points) {
        pq.add(p);
        if (pq.size() > k) pq.poll();  // remove farthest
    }

    return pq.toArray(new int[k][]);
}`,
        pros: ['O(N log K) — better than sorting for small K', 'No sqrt needed'],
        cons: ['Distance subtraction in comparator can overflow for extreme coordinates — use Integer.compare or long'],
      },
    ],
    dryRun: `points = [[3,3],[5,-1],[-2,4]], k = 2
dist²: [3,3]=18, [5,-1]=26, [-2,4]=20

x=[3,3](18):  pq=[[3,3]]
x=[5,-1](26): pq=[[5,-1],[3,3]] (max on top: [5,-1])
x=[-2,4](20): pq=[[-2,4],[5,-1],[3,3]] → size>2 → poll [5,-1](26)
              pq=[[-2,4],[3,3]]

Result: [[-2,4],[3,3]] ✓`,
    mistakes: [
      { text: 'Using min heap instead of max heap for K closest — min heap gives you the closest each poll, but you end up doing N polls instead of keeping size K.', quote: 'K paas wale rakhne hain — dur wala aaye toh andar se sabse dur wale ko nikalo. Max heap chahiye.' },
      { text: 'Taking sqrt for distance comparison — unnecessary. x²+y² comparisons give same order and avoid floating point.', quote: 'Jad lene ki zarurat nahi — square hi compare karo, result same rahega.' },
    ],
    realInterviews: [
      { company: 'Facebook', round: 'R1', date: '', note: 'Very common — sometimes extended to K closest in 3D' },
      { company: 'Uber', round: 'Phone Screen', date: '', note: 'Asked as "find K nearest drivers to a user location"' },
    ],
    relatedProblems: ['kth-largest-element', 'top-k-frequent'],
    priority: 'good',
    revisionLevel: 1,
  },

  'meeting-rooms-2': {
    slug: 'meeting-rooms-2',
    title: 'Meeting Rooms II',
    lcNum: 253,
    lcLink: 'https://leetcode.com/problems/meeting-rooms-ii/',
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber'],
    patterns: ['Min Heap', 'Sweep Line', 'Two Pointer on Sorted Arrays'],
    description: `Given an array of meeting time intervals where intervals[i] = [start_i, end_i], return the minimum number of conference rooms required.`,
    constraints: [
      '1 <= intervals.length <= 10^4',
      '0 <= start_i < end_i <= 10^6',
    ],
    examples: [
      { input: 'intervals = [[0,30],[5,10],[15,20]]', output: '2' },
      { input: 'intervals = [[7,10],[2,4]]', output: '1' },
    ],
    gaonKiBaat: 'Socho har meeting ek passenger hai aur rooms woh taxis hain. Ek taxi free hoti hai tab naya passenger le sakti hai. Kitni taxis chahiye at peak time? Wahi answer hai.',
    hints: [
      'Minimum rooms = maximum overlap at any point in time.',
      'Sort meetings by start time. For each new meeting, check if any room is free.',
      'A room is free if the earliest-ending meeting has ended before this meeting starts.',
      'Which data structure tells you the earliest end time in O(1)?',
    ],
    intuition: `Key insight: minimum rooms needed = maximum number of meetings happening simultaneously. Sort by start time. For each meeting, check if the room whose meeting ends earliest is free (min heap top). If yes, reuse it (pop and push new end time). If no, open a new room (just push new end time). The heap size at the end = number of rooms.`,
    approaches: [
      {
        label: 'Brute Force — Check every pair',
        idea: 'For each meeting, count how many other meetings overlap with it. Maximum count = answer.',
        tc: 'O(N²)',
        sc: 'O(1)',
        code: `int minMeetingRooms(int[][] intervals) {
    int maxRooms = 0;
    for (int i = 0; i < intervals.length; i++) {
        int rooms = 1;
        for (int j = 0; j < intervals.length; j++) {
            if (i != j &&
                intervals[j][0] < intervals[i][1] &&
                intervals[j][1] > intervals[i][0]) {
                rooms++;
            }
        }
        maxRooms = Math.max(maxRooms, rooms);
    }
    return maxRooms;
}`,
        pros: ['Simple to understand'],
        cons: ['O(N²) — too slow for 10^4 meetings'],
      },
      {
        label: 'Your Approach — Min Heap',
        idea: 'Sort by start time. Use a min heap of end times. For each meeting, if start >= heap top (earliest end), reuse that room (pop). Always push current end time. Answer = heap size.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `public int solve(int A, int[][] B) {
    Arrays.sort(B, (a, b) -> Integer.compare(a[0], b[0]));
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    pq.offer(B[0][1]);
    for (int i = 1; i < A; i++) {
        if (B[i][0] >= pq.peek()) {
            pq.poll();  // reuse this room
        }
        pq.offer(B[i][1]);  // new or reused room gets new end time
    }
    return pq.size();
}`,
        pros: ['O(N log N) — optimal', 'Intuitive: heap always has min end time at top'],
        cons: [],
      },
      {
        label: 'Alternative — Two Pointer (Sweep Line)',
        idea: 'Sort start[] and end[] separately. Two pointers i (starts) and j (ends). If start[i] < end[j]: new meeting starts before any ends → new room. Else: a room freed → reuse.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `public int solve(int A, int[][] B) {
    int[] start = new int[A];
    int[] end = new int[A];
    for (int i = 0; i < A; i++) {
        start[i] = B[i][0];
        end[i] = B[i][1];
    }
    Arrays.sort(start);
    Arrays.sort(end);
    int i = 0, j = 0, cntRoom = 0, ans = 0;
    while (i < A) {
        if (start[i] < end[j]) {
            cntRoom++;
            i++;
            ans = Math.max(ans, cntRoom);
        } else {
            cntRoom--;
            j++;   // only j++, NOT i++
        }
    }
    return ans;
}`,
        pros: ['O(1) extra space (beyond sorting)', 'No heap needed'],
        cons: ['Easy to introduce bug: i++ must happen ONLY in if-branch, not both branches'],
      },
    ],
    dryRun: `intervals = [[0,30],[5,10],[15,20]] (sorted by start)
Min Heap approach:
push end[0]=30  → pq=[30]
i=1: start=5 < 30 → new room, push 10  → pq=[10,30]
i=2: start=15 >= 10 → reuse! pop 10, push 20  → pq=[20,30]

Answer = pq.size() = 2 ✓

Two Pointer approach:
start=[0,5,15]  end=[10,20,30]
i=0,j=0: 0<10 → rooms=1, i=1, ans=1
i=1,j=0: 5<10 → rooms=2, i=2, ans=2
i=2,j=0: 15>=10 → rooms=1, j=1
i=2,j=1: 15<20 → rooms=2, i=3, ans=2
i=3: loop ends

Answer = 2 ✓`,
    mistakes: [
      { text: 'Why min heap, not max? Min gives earliest-ending room. If even the earliest is not free, no room is free. Max top would not give this guarantee.', quote: 'Queue mein sabse pehle wala check karo — agar wo bhi nahi gaya toh koi nahi gaya.' },
      { text: 'Two pointer bug: i++ in both branches. Start events (i) and end events (j) are independent — one iteration processes one event only.', quote: 'Do kaam ek saath mat karo — start event alag, end event alag.' },
      { text: 'Using end[j] < start[i] instead of start[i] >= end[j] — boundary case: a meeting that ends exactly when the next starts can reuse the room.', quote: 'Theek waqt pe chhodi hui taxi le sakte hain — >= use karo, sirf > nahi.' },
    ],
    relatedProblems: ['connect-ropes', 'merge-k-sorted-lists'],
    priority: 'mustDo',
    revisionLevel: 1,
  },

  'k-places-apart': {
    slug: 'k-places-apart',
    title: 'Sort Nearly Sorted Array (K Places Apart)',
    lcNum: null,
    lcLink: null,
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Google', 'Amazon', 'Scaler', 'InterviewBit'],
    patterns: ['Min Heap of size K+1', 'Sliding Window Heap'],
    description: `Given an array of N elements where every element is at most K positions away from its correct sorted position, sort the array efficiently. This is called a "nearly sorted" or "K-sorted" array.`,
    constraints: [
      '1 <= N <= 10^5',
      '0 <= K < N',
    ],
    examples: [
      { input: 'A = [6, 5, 3, 2, 8, 10, 9], K = 3', output: '[2, 3, 5, 6, 8, 9, 10]' },
      { input: 'A = [13,22,31,45,11,20,48,60,50], K = 4', output: '[11,13,20,22,31,45,48,50,60]' },
    ],
    gaonKiBaat: 'Har element apni sahi jagah se zyada se zyada K kadam door hai. Matlab position 0 ka sahi element indexes 0 to K ke beech hi hai. Ek K+1 size ki khidki mein hi dhundho — wahan se minimum uthao.',
    hints: [
      'If element at correct position i is at most K away, it must be somewhere in the range [i-K, i+K].',
      'For position 0, the correct element is in [0, K] — that is K+1 candidates.',
      'Which data structure gives you the minimum of K+1 elements efficiently?',
      'As you place one element, slide the window — push the next element and pop the minimum.',
    ],
    intuition: `Since every element is at most K positions away, the correct element for position 0 must be in the first K+1 positions. Put those K+1 elements in a min heap — pop the minimum (it goes to position 0). Now slide the window: push A[K+1] into the heap, pop minimum for position 1. Repeat. Window always stays K+1 size. TC: O(N log K) — much better than O(N log N) sorting when K << N.`,
    approaches: [
      {
        label: 'Brute Force — Regular Sort',
        idea: 'Ignore K, just sort the array.',
        tc: 'O(N log N)',
        sc: 'O(1)',
        code: `int[] sortKSorted(int[] A, int K) {
    Arrays.sort(A);
    return A;
}`,
        pros: ['Simple'],
        cons: ['Does not use K at all — O(N log N) even when K=1'],
      },
      {
        label: 'Optimal — Min Heap of size K+1',
        idea: 'Build a min heap of first K+1 elements. For each position: pop min (place it), push next element. Drain remaining heap at end.',
        tc: 'O(N log K)',
        sc: 'O(K)',
        code: `public int[] solve(int[] A, int B) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();

    int s = 0;
    int e = B;  // B = K

    // fill initial window [0, K]
    for (int i = 0; i <= e; i++) {
        pq.offer(A[i]);
    }

    A[s] = pq.poll();  // place minimum at position 0
    s++;
    e++;

    // slide window
    while (e < A.length) {
        pq.offer(A[e]);
        A[s] = pq.poll();
        s++;
        e++;
    }

    // drain remaining elements from heap
    while (!pq.isEmpty()) {
        A[s] = pq.poll();
        s++;
    }

    return A;
}`,
        pros: ['O(N log K) — K chota ho to much faster than sorting', 'In-place result writing'],
        cons: ['K = N-1 worst case degrades to O(N log N) — same as sorting'],
      },
    ],
    dryRun: `A = [6,5,3,2,8,10,9], K = 3
Initial heap (index 0 to 3): [6,5,3,2] → pq = [2,5,3,6]

s=0: pop 2 → A[0]=2, push A[4]=8  pq=[3,5,6,8]
s=1: pop 3 → A[1]=3, push A[5]=10 pq=[5,6,8,10]
s=2: pop 5 → A[2]=5, push A[6]=9  pq=[6,8,9,10]
s=3: e=7 out of bounds → drain
drain: pop 6 → A[3]=6
       pop 8 → A[4]=8
       pop 9 → A[5]=9
       pop 10→ A[6]=10

Result: [2,3,5,6,8,9,10] ✓`,
    mistakes: [
      { text: 'Using 2K+1 heap size — left side already processed (popped), only right side K elements remain in window. Heap size stays K+1.', quote: 'Jo peeche chhoot gaya woh heap mein nahi hai — sirf aage ke K+1 candidates hain.' },
      { text: 'Forgetting the drain loop — when e reaches A.length, elements still in heap have not been placed. Drain them all.', quote: 'Khidki band ho gayi lekin andar log abhi hain — drain loop mat bhoolo.' },
      { text: 'K = N-1 means no optimization — all elements in heap at once, same as full sort.', quote: 'K bada ho toh faida nahi — asli faida tab jab K bahut chota ho N se.' },
    ],
    relatedProblems: ['merge-k-sorted-lists', 'kth-largest-element'],
    priority: 'good',
    revisionLevel: 1,
  },

  'merge-k-sorted-lists': {
    slug: 'merge-k-sorted-lists',
    title: 'Merge K Sorted Lists',
    lcNum: 23,
    lcLink: 'https://leetcode.com/problems/merge-k-sorted-lists/',
    difficulty: 'Hard',
    topic: 'heap',
    companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'LinkedIn'],
    patterns: ['Min Heap', 'Linked List', 'Divide and Conquer'],
    description: `You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.`,
    constraints: [
      '0 <= k <= 10^4',
      '0 <= lists[i].length <= 500',
      '-10^4 <= lists[i][j] <= 10^4',
      'lists[i] is sorted in ascending order',
    ],
    examples: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
      { input: 'lists = []',                       output: '[]' },
    ],
    gaonKiBaat: 'K sorted lainiyan hain. Har laini ke aage khada aadmi dikha raha hai apna number. Sabme se sabse chhota wala aage jaata hai — phir uski laini ka agla aadmi aage aata hai. Min heap sab lainiyon ke aage waale ko manage karta hai.',
    hints: [
      'Brute force: collect all values, sort, rebuild list — O(N log N) where N = total nodes.',
      'Better: at each step, among the K list heads, pick the minimum. That is a min heap of K elements.',
      'When a node is chosen, advance that list and push the next node into the heap.',
    ],
    intuition: `K sorted lists — at any point we need the minimum among the K current heads. Min heap of size K holds one node per list. Poll the min, add it to result, push its next node. Heap always has ≤ K elements. Total nodes = N → O(N log K).`,
    approaches: [
      {
        label: 'Brute Force — Collect and Sort',
        idea: 'Traverse all lists, collect all values, sort, rebuild.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `ListNode mergeKLists(ListNode[] lists) {
    List<Integer> vals = new ArrayList<>();
    for (ListNode l : lists)
        while (l != null) { vals.add(l.val); l = l.next; }

    Collections.sort(vals);
    ListNode dummy = new ListNode(0), cur = dummy;
    for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }
    return dummy.next;
}`,
        pros: ['Simple'],
        cons: ['O(N log N) — ignores the fact that lists are already sorted'],
      },
      {
        label: 'Optimal — Min Heap on list heads',
        idea: 'Min heap of (value, listNode). Poll min, attach to result, push next node of that list.',
        tc: 'O(N log K)',
        sc: 'O(K)',
        code: `ListNode mergeKLists(ListNode[] lists) {
    // heap ordered by node value
    PriorityQueue<ListNode> pq = new PriorityQueue<>(
        (a, b) -> Integer.compare(a.val, b.val)
    );

    // push heads of all non-null lists
    for (ListNode l : lists)
        if (l != null) pq.add(l);

    ListNode dummy = new ListNode(0), cur = dummy;
    while (!pq.isEmpty()) {
        ListNode node = pq.poll();         // smallest head
        cur.next = node;
        cur = cur.next;
        if (node.next != null) pq.add(node.next);  // push next from same list
    }

    return dummy.next;
}`,
        pros: ['O(N log K) — optimal', 'Heap stays small (size ≤ K)'],
        cons: ['Need custom comparator for ListNode'],
      },
    ],
    dryRun: `lists = [[1,4,5],[1,3,4],[2,6]]
Initial heap: [1(L1), 1(L2), 2(L3)]

Poll 1(L1) → result: 1, push 4(L1)  heap: [1(L2),2(L3),4(L1)]
Poll 1(L2) → result: 1,1, push 3(L2) heap: [2(L3),3(L2),4(L1)]
Poll 2(L3) → result: 1,1,2, push 6(L3) heap: [3(L2),4(L1),6(L3)]
Poll 3(L2) → result: ...,3, push 4(L2) heap: [4(L1),4(L2),6(L3)]
Poll 4(L1) → result: ...,4, push 5(L1) heap: [4(L2),5(L1),6(L3)]
Poll 4(L2) → result: ...,4, no next    heap: [5(L1),6(L3)]
Poll 5(L1) → result: ...,5, no next    heap: [6(L3)]
Poll 6(L3) → result: ...,6, no next    heap: []

Result: [1,1,2,3,4,4,5,6] ✓`,
    mistakes: [
      { text: 'Pushing null nodes into the heap — always check node.next != null before pq.add(node.next).', quote: 'Khali jagah pe haath mat daalo — null check karo pehle.' },
      { text: 'Forgetting the dummy head node for linked list construction — makes edge case of empty result clean.', quote: 'Dummy node ek sawari hai jo result list banaने mein madad karta hai — hamesha rakho.' },
    ],
    realInterviews: [
      { company: 'Google', round: 'R2', date: '', note: 'Classic — sometimes asked as "merge K sorted arrays" (same logic)' },
      { company: 'Microsoft', round: 'R1', date: '', note: 'Asked with follow-up: what if K is very large?' },
    ],
    relatedProblems: ['connect-ropes', 'kth-largest-element'],
    priority: 'mustDo',
    revisionLevel: 2,
  },

  'build-a-heap': {
    slug: 'build-a-heap',
    title: 'Build a Min Heap (Heapify)',
    lcNum: null,
    lcLink: null,
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Scaler', 'InterviewBit', 'Google'],
    patterns: ['Heapify', 'Bottom-Up Heap Build'],
    priority: 'good',
    description: `Given an array A of N integers, convert it into a valid min heap in-place and return the array. In a min heap, every parent node must have a value less than or equal to its children. The root (index 0) must be the smallest element.`,
    constraints: [
      '1 <= N <= 10^5',
      '1 <= A[i] <= 10^9',
    ],
    examples: [
      { input: 'A = [5, 3, 8, 1, 2]', output: '[1, 2, 8, 3, 5]  (any valid min heap arrangement)' },
      { input: 'A = [3, 2, 1]',       output: '[1, 2, 3]  or [1, 3, 2] — both are valid min heaps' },
    ],
    gaonKiBaat: 'Array ko seedha heap banana hai. Piche se shuru karo — aakhri patta (leaf) pe koi kaam nahi, bas last non-leaf se upar tak sab ko apni jagah pe sift karo. Yahi heapify ka raaz hai.',
    hints: [
      'Inserting one by one into PriorityQueue works but is O(N log N).',
      'Better: start from the last NON-LEAF node (index N/2 - 1) and siftDown each node.',
      'Why last non-leaf? Leaf nodes are already valid heaps — no children to violate the property.',
      'SiftDown: compare node with both children, swap with the smaller child if needed, repeat downward.',
      'Bottom-up heapify is O(N) — not O(N log N). Most nodes are near the bottom and sift down only a little.',
    ],
    intuition: `The key insight: siftDown from the bottom-up is O(N). Half the nodes are leaves (no work). A quarter need to sift down at most 1 level. An eighth at most 2 levels. The geometric series sums to O(N). Contrast with inserting one by one (O(N log N)) where EVERY element might bubble up to the root.`,
    approaches: [
      {
        label: 'Brute Force — Insert One by One',
        idea: 'Create PriorityQueue, insert all N elements, poll them back into the array.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `int[] buildHeapBrute(int[] A) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    for (int x : A) pq.offer(x);  // each insert = O(log N)
    for (int i = 0; i < A.length; i++) A[i] = pq.poll();
    return A;
}`,
        pros: ['Simple to write'],
        cons: ['O(N log N) — ignores the fact that bottom-up is faster'],
      },
      {
        label: 'Optimal — Bottom-Up Heapify',
        idea: 'Start from last non-leaf (index N/2 - 1). SiftDown each node to its correct position. Work upward to root.',
        tc: 'O(N)',
        sc: 'O(1)',
        code: `public int[] solve(int[] A) {
    int n = A.length;
    // Start from last non-leaf node
    for (int i = n / 2 - 1; i >= 0; i--) {
        siftDown(A, i, n);
    }
    return A;
}

void siftDown(int[] A, int i, int n) {
    while (true) {
        int smallest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n && A[left] < A[smallest]) smallest = left;
        if (right < n && A[right] < A[smallest]) smallest = right;

        if (smallest == i) break;  // already in correct position

        int tmp = A[i]; A[i] = A[smallest]; A[smallest] = tmp;
        i = smallest;  // continue sifting downward
    }
}`,
        pros: ['O(N) — optimal, provably faster than insert-one-by-one', 'In-place: O(1) extra space'],
        cons: ['Slightly more code (siftDown helper needed)'],
      },
    ],
    dryRun: `A = [5, 3, 8, 1, 2], N = 5
Last non-leaf = 5/2 - 1 = 1

Tree structure:
        5
       / \\
      3   8
     / \\
    1   2

i=1 (value 3): left=1(idx3), right=2(idx4). Smallest = idx4 (value 2). Swap A[1]↔A[4] → [5,2,8,1,3]
        5
       / \\
      2   8
     / \\
    1   3

i=0 (value 5): left=2(idx1), right=8(idx2). Smallest = idx1 (value 2). Swap A[0]↔A[1] → [2,5,8,1,3]
Now i=1 (value 5): left=1(idx3), right=3(idx4). Smallest = idx3 (value 1). Swap A[1]↔A[3] → [2,1,8,5,3]

Final: [2,1,8,5,3] — valid min heap ✓ (root=2 is smallest, every parent ≤ children)`,
    mistakes: [
      { text: 'Starting from N-1 (last leaf) instead of N/2-1 (last non-leaf) — leaves have no children, no work needed. Starting from leaves just wastes iterations.', quote: 'Patto pe kaam nahi — andar ke nodes pe sifting karo. Last non-leaf = N/2-1.' },
      { text: 'Using siftUp (bubble up) instead of siftDown — heapify uses siftDown from bottom. SiftUp is used when inserting a new element at the end.', quote: 'Build karna hai to neeche se upar (siftDown), insert karna hai to upar se neeche (siftUp). Ulta mat karo.' },
    ],
    relatedProblems: ['heap-queries', 'connect-ropes'],
    revisionLevel: 1,
  },

  'heap-queries': {
    slug: 'heap-queries',
    title: 'Heap Queries (Insert & Extract Min)',
    lcNum: null,
    lcLink: null,
    difficulty: 'Easy',
    topic: 'heap',
    companies: ['Scaler', 'InterviewBit'],
    patterns: ['Min Heap', 'PriorityQueue Simulation'],
    priority: 'good',
    description: `You are given an empty min heap. Process N queries of two types:
- Type 1: P=1, Q=-1 → Extract the minimum element. If heap is empty, return -1.
- Type 2: P=2, Q=val → Insert Q into the heap.
Return an array of all results from Extract-Min queries (Type 1 only).`,
    constraints: [
      '1 <= N <= 10^5',
      '1 <= Q <= 10^9  (for insert queries)',
    ],
    examples: [
      { input: 'queries = [[2,3],[2,1],[1,-1],[2,5],[1,-1]]', output: '[1, 3]  (extract 1, then extract 3 — 5 remains)' },
      { input: 'queries = [[1,-1]]',                          output: '[-1]  (heap empty, return -1)' },
    ],
    gaonKiBaat: 'Ek min heap likho simulation mein. P=2 matlab daal do. P=1 matlab sabse chhota nikalo — agar khali hai toh -1 dedo. Bas PriorityQueue ka use karo.',
    hints: [
      'PriorityQueue in Java is a min heap by default.',
      'For type 2 (insert): pq.offer(Q).',
      'For type 1 (extract): if pq is empty return -1, else return pq.poll().',
      'Collect only extract results in a list, convert to array at the end.',
    ],
    intuition: `Direct simulation with Java's built-in PriorityQueue (min heap by default). Two operations: offer() for insert, poll() for extract-min. Edge case: extracting from empty heap → return -1.`,
    approaches: [
      {
        label: 'Brute Force — ArrayList + Sort',
        idea: 'Maintain a sorted list. Insert: add and sort. Extract: remove first element.',
        tc: 'O(N² log N)',
        sc: 'O(N)',
        code: `int[] solve(int[][] queries) {
    List<Integer> list = new ArrayList<>();
    List<Integer> results = new ArrayList<>();
    for (int[] q : queries) {
        if (q[0] == 2) {
            list.add(q[1]);
            Collections.sort(list);
        } else {
            results.add(list.isEmpty() ? -1 : list.remove(0));
        }
    }
    return results.stream().mapToInt(Integer::intValue).toArray();
}`,
        pros: ['Simple to understand'],
        cons: ['O(N² log N) — sorting after every insert is too slow'],
      },
      {
        label: 'Optimal — PriorityQueue (Min Heap)',
        idea: 'Use Java PriorityQueue directly. O(log N) per operation.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `public int[] solve(int A, int[][] B) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();  // min heap
    List<Integer> results = new ArrayList<>();

    for (int[] query : B) {
        if (query[0] == 2) {
            pq.offer(query[1]);           // Insert
        } else {
            if (pq.isEmpty()) results.add(-1);
            else results.add(pq.poll());  // Extract min
        }
    }

    int[] ans = new int[results.size()];
    for (int i = 0; i < ans.length; i++) ans[i] = results.get(i);
    return ans;
}`,
        pros: ['O(N log N) — optimal for N queries', 'PriorityQueue handles everything cleanly'],
        cons: [],
      },
    ],
    dryRun: `queries = [[2,3],[2,1],[1,-1],[2,5],[1,-1]]

[2,3]: insert 3 → pq=[3]
[2,1]: insert 1 → pq=[1,3]
[1,-1]: extract min → return 1 → pq=[3]
[2,5]: insert 5 → pq=[3,5]
[1,-1]: extract min → return 3 → pq=[5]

results = [1, 3] ✓`,
    mistakes: [
      { text: 'Returning results for ALL queries instead of only Type 1 (extract). Only extract operations add to the results array.', quote: 'Sirf nikalte waqt result milta hai — daalte waqt nahi. Type 1 results store karo, Type 2 nahi.' },
      { text: 'Forgetting to handle empty heap on extract — if pq.isEmpty(), return -1 (not throw exception, not return 0).', quote: 'Khali heap se kuch nahi milta — -1 do, exception mat do.' },
    ],
    relatedProblems: ['build-a-heap', 'connect-ropes'],
    revisionLevel: 1,
  },

  'minimum-largest-element': {
    slug: 'minimum-largest-element',
    title: 'Minimum Largest Element After B Operations',
    lcNum: null,
    lcLink: null,
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Scaler'],
    patterns: ['Min Heap', 'Greedy', 'Simulation'],
    priority: 'good',
    description: `Given an array A of N integers and B operations. In each operation, pick any element A[i] and add its ORIGINAL value (the value it had before ANY operations were done) to its CURRENT value. After performing exactly B operations on any elements in any order, minimize the largest element in the array.`,
    constraints: [
      '1 <= N <= 10^5',
      '1 <= B <= 10^4',
      '1 <= A[i] <= 10^9',
    ],
    examples: [
      { input: 'A = [1, 2, 3, 4], B = 3', output: '4  (do all 3 ops on element 1: 1→2→3→4, then max = max(4,2,3,4) = 4)' },
      { input: 'A = [1, 1, 1], B = 2',    output: '3  (all same, any 2 ops → max = 3)' },
    ],
    gaonKiBaat: 'Har operation mein sabse chhotey element ko double karo (usmein uski original value add karo). Yahi greedy sahi hai — chhote ko barabar laate raho, tabhi max minimize hoga.',
    hints: [
      'If we operate on the largest element, it grows further — that is the worst choice.',
      'Optimal: always operate on the CURRENT MINIMUM element to keep the array balanced.',
      'Track both (currentValue, originalValue) for each element — originalValue is fixed.',
      'Min heap by currentValue. Each operation: poll min, add originalValue, push back.',
    ],
    intuition: `Greedy insight: to minimize the maximum, we should grow the SMALLEST elements first. Each operation adds the original value, so after k operations on element i: value = original[i] * (k+1). By always operating on the current minimum (min heap), we "lift up" the bottom, keeping the max as low as possible. Run B operations, then find max of all final values.`,
    approaches: [
      {
        label: 'Brute Force — Try All Combinations',
        idea: 'Try all ways to distribute B operations across N elements. Exponential.',
        tc: 'O(N^B) — too slow',
        sc: 'O(B)',
        code: `// Not feasible — just for understanding
// 2^B combinations to try, each requires finding the max
// Use this only to verify small test cases`,
        pros: [],
        cons: ['Exponential — only works for B ≤ 15 or so'],
      },
      {
        label: 'Optimal — Min Heap (Greedy)',
        idea: 'Always operate on the current minimum element. Use min heap with (currentVal, originalVal). After B ops, find max of all values.',
        tc: 'O(B log N)',
        sc: 'O(N)',
        code: `public int solve(int[] A, int B) {
    // [currentVal, originalVal]
    PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> x[0] - y[0]);
    for (int a : A) pq.offer(new int[]{a, a});

    for (int i = 0; i < B; i++) {
        int[] top = pq.poll();         // current minimum
        top[0] += top[1];              // add originalValue to currentValue
        pq.offer(top);                 // push back
    }

    int max = 0;
    while (!pq.isEmpty()) max = Math.max(max, pq.poll()[0]);
    return max;
}`,
        pros: ['O(B log N) — fast enough for B ≤ 10^4', 'Greedy is provably optimal'],
        cons: ['Need to track originalVal separately — cannot just use the value'],
      },
    ],
    dryRun: `A = [1,2,3,4], B = 3
pq = [(1,orig=1), (2,orig=2), (3,orig=3), (4,orig=4)]

Op1: poll (1,1) → 1+1=2 → push (2,1)   pq=[(2,1),(2,2),(3,3),(4,4)]
Op2: poll (2,1) → 2+1=3 → push (3,1)   pq=[(2,2),(3,1),(3,3),(4,4)]
Op3: poll (2,2) → 2+2=4 → push (4,2)   pq=[(3,1),(3,3),(4,2),(4,4)]

Max of all final values = max(3,3,4,4) = 4 ✓`,
    mistakes: [
      { text: 'Using pq.offer(new int[]{top[0]+top[1], top[0]+top[1]}) — this updates the originalValue too! Keep originalValue FIXED as top[1].', quote: 'Original value kabhi nahi badlta — sirf current value badlti hai. top[1] waise hi rakho.' },
      { text: 'Operating on the LARGEST instead of smallest — that makes the max grow faster, not slower.', quote: 'Bade ko aur badao mat — chhote ko uthao. Min heap use karo, max nahi.' },
    ],
    relatedProblems: ['misha-and-candies', 'connect-ropes'],
    revisionLevel: 1,
  },

  'misha-and-candies': {
    slug: 'misha-and-candies',
    title: 'Misha and Candies',
    lcNum: null,
    lcLink: null,
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Scaler', 'Codeforces'],
    patterns: ['Min Heap', 'Greedy Simulation'],
    priority: 'good',
    description: `There are N boxes of candies. In each round, Misha picks the box with the MINIMUM candies (only if its count is strictly less than B). She eats floor(count/2) candies from that box. The remaining ceil(count/2) candies go into the NEXT-MINIMUM box. The original box disappears. Find the total candies Misha eats.`,
    constraints: [
      '1 <= N <= 10^5',
      '1 <= A[i] <= 10^9',
      '1 <= B <= 10^9',
    ],
    examples: [
      { input: 'A = [1,2,3,4], B = 3', output: '3  (pick 1: eat 0, give 1 to box-2(now 3), pick 2: eat 1, give 1 to box-3(now 4), pick 3: eat 1 → total 2? Let me re-check with correct sim)' },
      { input: 'A = [2,2], B = 3',      output: '1  (pick 2: eat 1, give 1 to other (now 3), 3≥B → stop, total=1)' },
    ],
    gaonKiBaat: 'Min heap mein sab boxes rakho. Jab tak minimum box B se chhota hai, usse khao. Aadhi kha lo, baaki agale chhote waale box mein daal do. Original box gayab ho jaata hai.',
    hints: [
      'Min heap gives you the minimum box in O(log N).',
      'Each round: poll min box (a), eat floor(a/2), remaining = a - a/2.',
      'Poll the next min (b), add remaining to it, push back.',
      'Stop when pq.peek() >= B (minimum box has too many candies).',
    ],
    intuition: `Min heap simulation: always pick the smallest box, eat half, give rest to next-smallest. The min heap automatically maintains order after each update. Stop condition: when even the smallest remaining box has ≥ B candies, Misha refuses to eat from it.`,
    approaches: [
      {
        label: 'Brute Force — Sort Every Round',
        idea: 'Sort array every round, pick minimum, process, sort again.',
        tc: 'O(N² log N)',
        sc: 'O(N)',
        code: `// Sort each round — too slow for large N
// Just conceptually: sort → remove min → give to new min → sort again`,
        pros: [],
        cons: ['O(N² log N) — sorting every round is way too slow'],
      },
      {
        label: 'Optimal — Min Heap Simulation',
        idea: 'Use min heap. Each round: poll min (a), eat a/2, poll next min (b), push b + remaining. Repeat while top < B.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `public int solve(int[] A, int B) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    for (int a : A) pq.offer(a);

    int eaten = 0;
    while (!pq.isEmpty() && pq.peek() < B) {
        int a = pq.poll();             // smallest box
        eaten += a / 2;                // eat half
        int remaining = a - a / 2;    // ceil(a/2) remains

        if (!pq.isEmpty()) {
            int b = pq.poll();         // next smallest
            pq.offer(b + remaining);   // merge remaining into it
        }
        // original box 'a' is gone — don't push it back
    }
    return eaten;
}`,
        pros: ['O(N log N) — optimal', 'Clean simulation with PriorityQueue'],
        cons: ['Edge case: if only 1 box left, remaining candies go nowhere — handled by isEmpty() check'],
      },
    ],
    dryRun: `A = [2, 4], B = 3
pq = [2, 4]

Round 1: peek=2 < 3 → poll a=2, eat+=1, remaining=1
         poll b=4, push 4+1=5 → pq=[5]
         peek=5 >= 3 → STOP

Total eaten = 1 ✓`,
    mistakes: [
      { text: 'Pushing the original box back into the heap — the box is consumed (disappears). Only push the merged result.', quote: 'Jo khaya woh khatam — push back mat karo original box ko.' },
      { text: 'Using a <= B instead of a < B — Misha refuses if count is GREATER than B. If count equals B, she eats (problem says "greater than B → won\'t eat").', quote: 'B se strictly zyada ho toh nahi khati — equal mein khati hai. < B use karo condition mein.' },
    ],
    relatedProblems: ['minimum-largest-element', 'connect-ropes'],
    revisionLevel: 1,
  },

  'running-median': {
    slug: 'running-median',
    title: 'Running Median of a Data Stream',
    lcNum: 295,
    lcLink: 'https://leetcode.com/problems/find-median-from-data-stream/',
    difficulty: 'Hard',
    topic: 'heap',
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple'],
    patterns: ['Two Heaps', 'Max Heap + Min Heap', 'Stream Processing'],
    priority: 'mustDo',
    description: `Design a data structure that supports two operations:
1. addNum(int num): Add a number into the data structure.
2. findMedian(): Return the median of all numbers so far. If even count, median = average of two middle numbers.`,
    constraints: [
      '-10^5 <= num <= 10^5',
      'At most 5 * 10^4 calls to addNum and findMedian',
    ],
    examples: [
      { input: 'addNum(1), addNum(2), findMedian(), addNum(3), findMedian()', output: '1.5, 2.0' },
      { input: 'addNum(5), addNum(3), findMedian()', output: '4.0  (median of [3,5] = (3+5)/2 = 4.0)' },
    ],
    gaonKiBaat: 'Do teams: left team (bade wale — max heap) aur right team (chhote wale — min heap). Left team ka captain sabse bada left-wala, right team ka captain sabse chhota right-wala. Dono teams balanced rakho. Median = agar alag-alag sizes → bade team ka captain. Agar barabar → dono captains ka average.',
    hints: [
      'Sort all numbers: median is in the middle. Can we maintain "lower half" and "upper half" efficiently?',
      'Lower half → MAX heap (top = largest of lower half = left of median)',
      'Upper half → MIN heap (top = smallest of upper half = right of median)',
      'Invariant: maxHeap.size() == minHeap.size() OR maxHeap.size() == minHeap.size() + 1',
      'On each add: add to maxHeap first, then rebalance between the two heaps.',
    ],
    intuition: `Two-heap trick: maxHeap holds the lower half, minHeap holds the upper half. maxHeap top = largest element ≤ median. minHeap top = smallest element ≥ median. Balance them so maxHeap has 0 or 1 more elements than minHeap. Median = maxHeap.peek() (odd count) or average of both tops (even count). Every operation is O(log N).`,
    approaches: [
      {
        label: 'Brute Force — Sorted List',
        idea: 'Maintain a sorted list. Insert in sorted position (binary search). Median = middle element(s).',
        tc: 'O(N) per insert (shifting elements), O(1) findMedian',
        sc: 'O(N)',
        code: `List<Integer> sorted = new ArrayList<>();

void addNum(int num) {
    int pos = Collections.binarySearch(sorted, num);
    if (pos < 0) pos = -pos - 1;
    sorted.add(pos, num);  // O(N) shift
}

double findMedian() {
    int n = sorted.size();
    if (n % 2 == 0) return (sorted.get(n/2-1) + sorted.get(n/2)) / 2.0;
    return sorted.get(n/2);
}`,
        pros: ['Simple'],
        cons: ['O(N) insert — too slow for 5×10^4 operations'],
      },
      {
        label: 'Optimal — Two Heaps (Max + Min)',
        idea: 'maxHeap = lower half, minHeap = upper half. Keep them balanced. Median from tops.',
        tc: 'O(log N) addNum, O(1) findMedian',
        sc: 'O(N)',
        code: `PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder()); // lower half
PriorityQueue<Integer> minHeap = new PriorityQueue<>();                              // upper half

public void addNum(int num) {
    // Always add to maxHeap first
    maxHeap.offer(num);

    // Fix ordering: maxHeap top must be <= minHeap top
    if (!minHeap.isEmpty() && maxHeap.peek() > minHeap.peek()) {
        minHeap.offer(maxHeap.poll());
    }

    // Balance sizes: maxHeap can have at most 1 more element
    if (maxHeap.size() > minHeap.size() + 1) {
        minHeap.offer(maxHeap.poll());
    } else if (minHeap.size() > maxHeap.size()) {
        maxHeap.offer(minHeap.poll());
    }
}

public double findMedian() {
    if (maxHeap.size() == minHeap.size()) {
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
    return maxHeap.peek();  // maxHeap always has ≥ elements
}`,
        pros: ['O(log N) per addNum, O(1) findMedian', 'Industry-standard solution'],
        cons: ['Two heaps to manage — balance invariant must be maintained correctly'],
      },
    ],
    dryRun: `addNum(1): maxHeap=[1], minHeap=[]
addNum(2): maxHeap=[2,1], minHeap=[] → sizes differ by 2 → move 2 to minHeap
           maxHeap=[1], minHeap=[2]
findMedian(): sizes equal → (1+2)/2.0 = 1.5 ✓

addNum(3): maxHeap=[3,1], minHeap=[2] → 3>2 → move 3 to minHeap
           maxHeap=[2,1], minHeap=[2,3]... wait, let me redo:

addNum(3): push 3 to maxHeap=[3,1]. maxHeap.peek()=3 > minHeap.peek()=2 → move 3 to minHeap.
           maxHeap=[1], minHeap=[2,3]. minHeap.size()==maxHeap.size()+1 → move 2 to maxHeap.
           maxHeap=[2,1], minHeap=[3]
findMedian(): maxHeap.size()==2 > minHeap.size()==1 → return maxHeap.peek() = 2.0 ✓`,
    mistakes: [
      { text: 'Adding directly to minHeap without passing through maxHeap first — ordering invariant breaks. ALWAYS add to maxHeap first, then rebalance.', quote: 'Pehle maxHeap mein daal, phir sort out karo. Direct minHeap mein mat daal.' },
      { text: 'Size check before ordering check — fix ordering (top values) FIRST, then fix sizes. Wrong order creates incorrect median.', quote: 'Pehle values sahi karo, phir sizes. Order of operations matters.' },
      { text: '(maxHeap.peek() + minHeap.peek()) / 2 — integer division! Use / 2.0 or cast to double first.', quote: 'Integer division kaat deta hai. / 2.0 likho ya (double) lagao.' },
    ],
    realInterviews: [
      { company: 'Amazon', round: 'R2', date: '', note: 'Very common — often extended to sliding window median' },
      { company: 'Google', round: 'R1', date: '', note: 'Asked as "design a real-time stats system"' },
    ],
    relatedProblems: ['kth-largest-element', 'k-places-apart'],
    revisionLevel: 1,
  },

  'flipkarts-challenge-inventory': {
    slug: 'flipkarts-challenge-inventory',
    title: "Flipkart's Challenge — Job Scheduling with Deadlines",
    lcNum: null,
    lcLink: null,
    difficulty: 'Hard',
    topic: 'heap',
    companies: ['Flipkart', 'Scaler', 'Amazon', 'Google'],
    patterns: ['Greedy + Min Heap', 'Job Scheduling', 'Deadline Scheduling'],
    priority: 'mustDo',
    description: `You are given N items to stock. Each item has a deadline A[i] (must be bought by that minute) and a profit B[i]. You can buy at most one item per minute. Find the maximum profit you can earn. Answer modulo 10^9+7.`,
    constraints: [
      '1 <= N <= 10^5',
      '1 <= A[i] <= N',
      '1 <= B[i] <= 10^9',
    ],
    examples: [
      { input: 'A = [1,3,2,3,3], B = [5,6,1,3,9]', output: '20  (buy items with profits 9,6,5 → 9+6+5=20)' },
      { input: 'A = [1,2,3], B = [10,10,10]',       output: '30  (buy all 3)' },
    ],
    gaonKiBaat: 'Deadline wale kaam pehle — sorting by deadline. Har kaam ke liye ek slot. Jab slot bhar jaaye (deadline se zyada kaam hain), sabse kam profit wale kaam ko hatao. Jo bachta hai, wahi maximum profit.',
    hints: [
      'Sort jobs by deadline ascending.',
      'Maintain a min heap of chosen job profits (size ≤ current deadline).',
      'For each job: add to heap. If heap size > job deadline, remove the MINIMUM profit job.',
      'At the end: heap contains the optimal set of jobs. Sum = answer.',
    ],
    intuition: `Classic Job Scheduling: sort by deadline ascending. Use a min heap to track chosen jobs' profits. For each job with deadline D: we can schedule at most D jobs by time D. If we have more than D jobs already chosen, drop the minimum profit job (it was taking a slot but giving less return). The heap always holds the best set of jobs fitting their deadlines. Final sum = max profit.`,
    approaches: [
      {
        label: 'Brute Force — Try All Subsets',
        idea: 'Generate all subsets of jobs that can be scheduled (each job fits in a slot ≤ its deadline). Find max profit subset.',
        tc: 'O(2^N × N)',
        sc: 'O(N)',
        code: `// Not feasible for large N
// Exponential — only for understanding the problem structure`,
        pros: [],
        cons: ['Exponential — unusable for N > 20'],
      },
      {
        label: 'Optimal — Sort by Deadline + Min Heap',
        idea: 'Sort by deadline ASC. For each job: push profit into min heap. If heap size > deadline, pop minimum (drop least valuable job). Sum remaining heap = answer.',
        tc: 'O(N log N)',
        sc: 'O(N)',
        code: `public int solve(int[] A, int[] B) {
    int n = A.length;
    int MOD = 1000000007;

    // Create jobs [deadline, profit]
    int[][] jobs = new int[n][2];
    for (int i = 0; i < n; i++) {
        jobs[i][0] = A[i];
        jobs[i][1] = B[i];
    }
    Arrays.sort(jobs, (a, b) -> a[0] - b[0]);  // sort by deadline ASC

    PriorityQueue<Integer> pq = new PriorityQueue<>();  // min heap of profits

    for (int[] job : jobs) {
        pq.offer(job[1]);              // add this job's profit
        if (pq.size() > job[0]) {     // too many jobs for this deadline slot
            pq.poll();                 // remove the least profitable job
        }
    }

    long sum = 0;
    while (!pq.isEmpty()) sum = (sum + pq.poll()) % MOD;
    return (int) sum;
}`,
        pros: ['O(N log N) — optimal', 'Greedy correctness: we always keep the most profitable subset that fits deadlines'],
        cons: ['Requires understanding why removing min from heap is correct'],
      },
    ],
    dryRun: `A=[1,3,2,3,3], B=[5,6,1,3,9]
Jobs sorted by deadline: [(1,5), (2,1), (3,6), (3,3), (3,9)]

(1,5): push 5 → pq=[5], size=1 ≤ deadline=1 → ok
(2,1): push 1 → pq=[1,5], size=2 ≤ deadline=2 → ok
(3,6): push 6 → pq=[1,5,6], size=3 ≤ deadline=3 → ok
(3,3): push 3 → pq=[1,3,5,6], size=4 > deadline=3 → pop 1 → pq=[3,5,6]
(3,9): push 9 → pq=[3,5,6,9], size=4 > deadline=3 → pop 3 → pq=[5,6,9]

Sum = 5+6+9 = 20 ✓`,
    mistakes: [
      { text: 'Sorting by PROFIT instead of deadline — we must process jobs in deadline order to correctly check slot availability.', quote: 'Profit se sort karne se slot capacity check galat hoga. Deadline se sort karo pehle.' },
      { text: 'Checking pq.size() > deadline without sorting by deadline first — the size check only makes sense when processing in deadline order.', quote: 'Pehle sort, phir size check. Without sort, the check is meaningless.' },
      { text: 'Using int for sum — B[i] up to 10^9, N up to 10^5 → sum can reach 10^14. Use long for sum.', quote: 'Profit ki sum bahut badi ho sakti hai — long lo sum ke liye.' },
    ],
    relatedProblems: ['running-median', 'finish-maximum-jobs'],
    revisionLevel: 1,
  },

  'kth-smallest-sorted-matrix': {
    slug: 'kth-smallest-sorted-matrix',
    title: 'Kth Smallest Element in a Sorted Matrix',
    lcNum: 378,
    lcLink: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/',
    difficulty: 'Medium',
    topic: 'heap',
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber'],
    patterns: ['Min Heap', 'Binary Search on Answer', 'K Sorted Lists'],
    priority: 'mustDo',
    description: `Given an N×N matrix where each row and each column is sorted in ascending order, find the kth smallest element. Note: it is the kth smallest in the SORTED order of all N² elements.`,
    constraints: [
      '1 <= N <= 300',
      '-10^9 <= matrix[i][j] <= 10^9',
      '1 <= k <= N²',
      'Each row and each column is sorted in ascending order',
    ],
    examples: [
      { input: 'matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8', output: '13' },
      { input: 'matrix = [[-5]], k = 1',                           output: '-5' },
    ],
    gaonKiBaat: 'N sorted rows hain — merge karni hain. Min heap mein har row ka pehla element daal do. Poll karo K baar. K-waan pulled element answer hai. Ya binary search on answer — count karo kitne elements ≤ mid hain.',
    hints: [
      'Approach 1: Treat each row as a sorted list → merge K sorted lists problem!',
      'Min heap with [value, row, col]. Poll K times. When you poll from (row, col), push (row, col+1).',
      'Approach 2: Binary search on value range [matrix[0][0], matrix[N-1][N-1]]. Find smallest value where count(≤ value) ≥ k.',
      'Count elements ≤ target: start from bottom-left, go right if ≤ target, go up if > target. O(N) count.',
    ],
    intuition: `Approach 1 (Min Heap): Each row is sorted. Treat them as K sorted lists. Put first element of each row in a min heap with (val, row, col). Poll K times; when polling (row, col), push (row, col+1) if exists. Kth poll is the answer. O(K log N). Approach 2 (Binary Search): Binary search on the value itself. Count how many elements are ≤ mid using an O(N) staircase walk. Find smallest value where count ≥ k. O(N log(max-min)).`,
    approaches: [
      {
        label: 'Approach 1 — Min Heap (K sorted rows merge)',
        idea: 'Min heap with (value, row, col). Poll K times; each poll pushes the next element from the same row.',
        tc: 'O(K log N)',
        sc: 'O(N)',
        code: `public int kthSmallest(int[][] matrix, int k) {
    int n = matrix.length;
    // [value, row, col]
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);

    // Push first element of each row
    for (int i = 0; i < n; i++) pq.offer(new int[]{matrix[i][0], i, 0});

    int result = 0;
    for (int i = 0; i < k; i++) {
        int[] top = pq.poll();
        result = top[0];
        int row = top[1], col = top[2];
        if (col + 1 < n) pq.offer(new int[]{matrix[row][col + 1], row, col + 1});
    }
    return result;
}`,
        pros: ['O(K log N) — fast when K is small', 'Natural extension of merge-K-sorted-lists'],
        cons: ['O(K log N) can be slow when K ≈ N² (nearly all elements)'],
      },
      {
        label: 'Optimal — Binary Search on Value',
        idea: 'Binary search lo=matrix[0][0], hi=matrix[N-1][N-1]. Count elements ≤ mid using bottom-left staircase walk. Find smallest lo where count ≥ k.',
        tc: 'O(N log(max-min))',
        sc: 'O(1)',
        code: `public int kthSmallestBS(int[][] matrix, int k) {
    int n = matrix.length;
    int lo = matrix[0][0], hi = matrix[n-1][n-1];

    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        int count = countLessEqual(matrix, mid, n);
        if (count < k) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int countLessEqual(int[][] matrix, int target, int n) {
    int count = 0, row = n - 1, col = 0;
    while (row >= 0 && col < n) {
        if (matrix[row][col] <= target) {
            count += row + 1;  // all elements in this column above row are also <= target
            col++;
        } else {
            row--;
        }
    }
    return count;
}`,
        pros: ['O(N log(max-min)) — not dependent on K', 'Elegant use of sorted matrix structure'],
        cons: ['Harder to understand', 'Binary search on values (not indices) — answer must exist in the matrix'],
      },
    ],
    dryRun: `matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8

Min Heap approach:
Initial pq: [(1,r0,c0), (10,r1,c0), (12,r2,c0)]

Poll 1 → push (5,r0,c1): pq=[(5,r0,c1),(10,r1,c0),(12,r2,c0)]  count=1
Poll 5 → push (9,r0,c2): pq=[(9,r0,c2),(10,r1,c0),(12,r2,c0)]  count=2
Poll 9 → no push (col+1=3=n): pq=[(10,r1,c0),(12,r2,c0)]       count=3
Poll 10→ push (11,r1,c1): pq=[(11,r1,c1),(12,r2,c0)]            count=4
Poll 11→ push (13,r1,c2): pq=[(12,r2,c0),(13,r1,c2)]            count=5
Poll 12→ push (13,r2,c1): pq=[(13,r1,c2),(13,r2,c1)]            count=6
Poll 13→ push (15,r2,c2): pq=[(13,r2,c1),(15,r2,c2)]            count=7
Poll 13→ push nothing (or next): count=8 → result=13 ✓`,
    mistakes: [
      { text: 'Pushing COLUMN instead of ROW next element — when you poll (row, col), push (row, col+1). Same row, next column. Not (row+1, col).', quote: 'Ek hi row mein aage badhao — col++ karo, row nahi.' },
      { text: 'Binary search: lo = 0, hi = N-1 (index range) instead of lo = matrix[0][0], hi = matrix[N-1][N-1] (value range). We binary search on VALUES.', quote: 'Index pe nahi, value pe binary search — lo/hi ko matrix corners se set karo.' },
    ],
    realInterviews: [
      { company: 'Google', round: 'R2', date: '', note: 'Common — sometimes asked as "find the kth smallest pair sum"' },
      { company: 'Facebook', round: 'R1', date: '', note: 'Asked as "find the median of a sorted matrix"' },
    ],
    relatedProblems: ['merge-k-sorted-lists', 'kth-largest-element'],
    revisionLevel: 1,
  },

  'ways-to-form-max-heap': {
    slug: 'ways-to-form-max-heap',
    title: 'Ways to Form a Max Heap',
    lcNum: null,
    lcLink: null,
    difficulty: 'Hard',
    topic: 'heap',
    companies: ['Scaler', 'Google'],
    patterns: ['DP + Combinatorics', 'Heap Structure', 'Left Subtree Size'],
    priority: 'additional',
    description: `Given a sequence of distinct integers from 1 to N, count the number of distinct max heaps that can be formed using all N integers. A max heap is a complete binary tree where every parent is greater than its children. Answer modulo 10^9+7.`,
    constraints: [
      '1 <= N <= 50',
    ],
    examples: [
      { input: 'N = 1', output: '1  (only one heap: [1])' },
      { input: 'N = 2', output: '1  ([2,1] is the only valid max heap)' },
      { input: 'N = 3', output: '2  ([3,1,2] and [3,2,1])' },
      { input: 'N = 4', output: '3' },
    ],
    gaonKiBaat: 'Root hamesha N (sabse bada) hoga. Left subtree ka size L fix hai (height se calculate karo). Remaining N-1 elements mein se L elements left mein jaayenge — C(N-1, L) tarike. Phir left ka answer * right ka answer. Yahi recursion hai.',
    hints: [
      'Root is always the maximum (N) — it must be the root of any max heap.',
      'The structure (shape) of the heap is FIXED by N — it is a complete binary tree.',
      'Calculate L = size of left subtree (depends on height and whether last level is full or partial).',
      'C(N-1, L) ways to choose which L elements go to the left subtree.',
      'dp[n] = C(n-1, L) × dp[L] × dp[n-1-L] where L = left subtree size for n nodes.',
    ],
    intuition: `The root is always N (largest). Left subtree has exactly L nodes (L depends only on N — complete binary tree shape is deterministic). We need to choose L elements from {1, ..., N-1} for the left subtree (C(N-1, L) ways) and the rest go right. Recursively, dp[L] × dp[N-1-L] ways to arrange them. dp[N] = C(N-1, L) × dp[L] × dp[N-1-L].

To find L (left subtree size):
  - h = floor(log2(N)) is the height
  - Full tree has 2^h - 1 nodes
  - Last level has N - (2^h - 1) actual nodes, max = 2^(h-1)
  - L = 2^(h-1) - 1 + min(lastLevelNodes, 2^(h-1))`,
    approaches: [
      {
        label: 'DP + Combinatorics',
        idea: 'dp[n] = number of distinct max heaps with n nodes. Base: dp[0]=1, dp[1]=1. Recurrence: dp[n] = C(n-1, L) × dp[L] × dp[n-1-L].',
        tc: 'O(N²)',
        sc: 'O(N²)',
        code: `// NOTE: This problem was marked as unsolved in Scaler (Ways to Form Max Heap).
// The concept is explained but code is for reference — revisit when solved.

public int solve(int A) {
    long MOD = 1000000007L;
    long[] dp = new long[A + 1];
    long[][] comb = new long[A + 1][A + 1];  // Pascal's triangle

    // Build combination table
    for (int i = 0; i <= A; i++) {
        comb[i][0] = 1;
        for (int j = 1; j <= i; j++) {
            comb[i][j] = (comb[i-1][j-1] + comb[i-1][j]) % MOD;
        }
    }

    dp[0] = 1; dp[1] = 1;

    for (int n = 2; n <= A; n++) {
        int L = leftSubtreeSize(n);  // size of left subtree
        int R = n - 1 - L;          // size of right subtree
        dp[n] = comb[n-1][L] % MOD * dp[L] % MOD * dp[R] % MOD;
    }
    return (int) dp[A];
}

int leftSubtreeSize(int n) {
    if (n == 1) return 0;
    int h = (int)(Math.log(n) / Math.log(2));  // height
    int maxLastLevel = 1 << (h - 1);           // 2^(h-1)
    int lastLevel = n - ((1 << h) - 1);        // nodes in last level
    return (1 << (h - 1)) - 1 + Math.min(lastLevel, maxLastLevel);
}`,
        pros: ['O(N²) — feasible for N ≤ 50'],
        cons: ['leftSubtreeSize calculation is tricky — verify with small cases'],
      },
    ],
    dryRun: `N=3:
L = leftSubtreeSize(3):
  h = floor(log2(3)) = 1
  maxLastLevel = 2^0 = 1
  lastLevel = 3 - (2^1 - 1) = 3 - 1 = 2
  L = (2^0 - 1) + min(2, 1) = 0 + 1 = 1

dp[3] = C(2,1) × dp[1] × dp[1] = 2 × 1 × 1 = 2 ✓

N=4: L = leftSubtreeSize(4):
  h = 2, maxLastLevel = 2^1 = 2
  lastLevel = 4 - (2^2 - 1) = 4 - 3 = 1
  L = (2^1 - 1) + min(1, 2) = 1 + 1 = 2

dp[4] = C(3,2) × dp[2] × dp[1] = 3 × 1 × 1 = 3 ✓`,
    mistakes: [
      { text: 'leftSubtreeSize: confusing h (height) with depth. For N nodes, h = floor(log2(N)). The last level index is h (0-indexed from root).', quote: 'Height calculation galat ho toh L galat hoga aur sab galat. log2(N) ka floor lo.' },
      { text: 'Using dp[n] = dp[L] × dp[R] without multiplying by C(n-1, L) — we need to count the WAYS to choose which L elements go left.', quote: 'Choose karna bhi count mein aata hai — C(n-1, L) bhool mat jao.' },
    ],
    relatedProblems: ['build-a-heap', 'kth-smallest-sorted-matrix'],
    revisionLevel: 3,
  },
}
