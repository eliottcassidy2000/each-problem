# All-height extreme-run cooling clock on the quarter-million prime panel
Hadamard's [all-height extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798732274564439) of the [ternary rule](https://github.com/eliottcassidy2000/each-problem/commit/4fe47d383606595ada211205e6234d379c63ad22): a current maximum M survives depth k iff the window is entirely {0,M} and its halved (divide by M) binary difference is 1. Proof endpoint propagation: if one parent equals M, its window is pure extreme by induction; if other parent's unshared endpoint is interior, each successive boundary value is x or M−x (nonzero), so other parent cannot be 0. Thus every extreme output comes from a pure extreme window.
 
For each current maximum, compute the lifespan exactly by applying Rule90 only to maximal {0,M} runs containing M, counting until all entries zero or run exhausted. The max of these lifespans gives the first depth at which M disappears from the actual row. Advance the *whole* row by that exact depth, then repeat for its NEW maximum, allowing skipped height levels. On the genuine N=262144 panel there are exactly 48 occupied positive height levels before 1, and all extreme runs containing the current maximum have length ≤8. The sum of maxima of those run lengths across the 48 actual entrance rows is131; exact lifespan sum112, strict gain at 14 levels. Do not use the upper bound 131 as a substitute for replaying the actual entrance rows. Maximum height 19 persists eight steps in [149681,149688] from row72. Height7 persists seven steps from row97 on [141708,141714], and height2 exactly two on [141706,141708] from row110. This is a nonuniform, named physical ledger; no statement that other panels have such short extreme runs. 
Full ledger (r,H,number of nonzero extreme runs,max length,death):
```
0 74 1 1 1
1 71 1 4 3
4 65 1 2 2
6 63 1 1 1
7 62 1 1 1
8 59 1 1 1
9 56 2 1 1
10 54 2 2 2
12 52 2 5 5
17 51 1 1 1
18 50 1 1 1
19 49 1 3 3
22 48 1 1 1
23 45 1 1 1
24 44 1 2 2
26 43 2 3 3
29 42 1 2 1
30 41 2 5 2
32 40 1 6 4
36 39 1 3 3
39 38 1 2 1
40 37 1 2 2
42 35 2 2 2
44 34 2 3 3
47 33 1 2 1
48 31 2 3 3
51 30 2 4 3
54 29 1 4 2
56 28 1 2 2
58 27 2 2 2
60 25 7 3 3
63 24 7 4 4
67 23 1 2 1
68 22 1 2 2
70 20 2 2 2
72 19 2 8 8
80 15 2 5 4
84 14 2 5 4
88 13 1 4 4
92 12 1 2 2
94 11 2 2 2
96 8 1 1 1
97 7 4 7 7
104 6 1 1 1
105 5 1 5 3
108 4 1 1 1
109 3 2 2 1
110 2 1 3 2
```
Reconstruction: sieve as in preceding ternary note; at each entrance scan maximal {0,H} runs containing H. For every run divide by H and repeatedly replace adjacent entries by XOR until empty or identically zero. Take maximum number of rounds; advance actual differences that many rounds, repeat. This yields the table directly. It is exact without all-row search in the extreme subproblem, but not a sublinear algorithm for computing the other heights.
Archive lenses [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The real obstacle is global arithmetic control of these successive entrance rows, not reconstructing the last M-defect.