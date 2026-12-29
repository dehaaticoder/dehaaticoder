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
    revisionLevel: 2,
  },
}
