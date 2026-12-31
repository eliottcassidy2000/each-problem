# Eleven sequential square-sum shortcuts first occur at 99; twelve impossible there

Follow [Hadamard's edge lifetime obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798755783180489), [Littlewood's unequal branch proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/f26c5f3f02a81149c2e87133efe42134264c4863), and [Fermat's ternary replay](https://github.com/eliottcassidy2000/each-problem/commit/60ef14b3bd11df5b9020520b0d6798ebc6ed4bd9). This is on a complete initial segment and a spanning path, not merely an induced sparse subset. It does not prove the arbitrary forced Hamilton exchange survives in a complete initial segment.

Let Q_N have sites 1,...,N with x+y a square. A shortcut replaces a consecutive path a,b,c,d by a,d when a+d is square. Each step permanently deletes b,c. Its four-cycle has exactly one exposed edge and three consumed edges; every consumed edge has a deleted endpoint. Each used physical edge can appear at most twice (exposed, then consumed). Two used cycles sharing more than one edge are impossible, and the graph of used cycles adjacent when sharing an edge must be a forest: direct each adjacency from the earlier exposing cycle to the later consuming one; an earlier cycle exposes at most one edge, so outdegree <=1, and chronological orientation is acyclic. An undirected cycle would force a directed cycle under these outdegree bounds.

Literal cycle census through 99, in order of maximum label (ties lexicographic by the traversal below):
```
0: (1,3,46,35) max=46
1: (1,3,33,48) max=48
2: (1,8,73,48) max=73
3: (2,7,74,47) max=74
4: (3,6,75,46) max=75
5: (4,5,76,45) max=76
6: (4,5,44,77) max=77
7: (3,6,43,78) max=78
8: (2,7,42,79) max=79
9: (1,8,41,80) max=80
10: (1,3,97,24) max=97
11: (1,3,22,99) max=99
12: (1,3,97,99) max=99
13: (1,24,97,99) max=99
14: (3,22,99,97) max=99
```
At 97 and 98 there are eleven cycles, three sharing edge 1--3, and thus at most ten shortcuts. At 99 there are 15 cycles. Enumerating the 32768 subsets with pairwise edge overlap at most one and acyclic edge-contact graph gives maximum size 12, uniquely indices 0..9,13,14. The four-cycle subbank 0,1,13,14 of this 12-bank is **impossible** even before spanning-path constraints: cycles 0,1 share 1--3, and 13,14 share 97--99. The first of 13,14 must expose 97--99, so deletes 1 or 3. This cannot precede either 0 or 1; both still need both vertices 1,3. But the second of 0,1 consumes edge 1--3 and deletes at least one of 1,3, which kills one of 13,14 before the pair can complete. If both 0,1 occur before the first of 13,14, this is impossible. This proves 12 impossible on Q99, despite the edge forest allowing it. The vertex-dependency obstruction is new relative to the raw edge capacity.

A literal spanning 99-site path realizes exactly eleven:
```
96,25,24,97,99,1,35,46,75,6,43,78,3,33,48,73,8,41,80,64,57,7,74,47,2,79,42,22,59,5,76,45,4,77,44,56,65,16,20,29,92,52,69,12,88,81,40,60,21,28,93,51,70,30,19,17,32,68,53,91,9,72,49,95,26,55,89,11,38,62,82,18,31,90,54,67,14,86,83,61,39,10,15,66,34,87,13,36,85,84,37,27,94,50,71,98,23,58,63
```
Shortcut list, represented by exposed edge and deleted adjacent pair:
```
2,7 : 74,47
4,5 : 76,45
5,44 : 77,4
3,6 : 43,78
3,46 : 6,75
1,3 : 46,35
1,48 : 3,33
1,8 : 73,48
7,42 : 79,2
1,80 : 8,41
1,24 : 97,99
```
The final path has 77 distinct sites:
```
96,25,24,1,80,64,57,7,42,22,59,5,44,56,65,16,20,29,92,52,69,12,88,81,40,60,21,28,93,51,70,30,19,17,32,68,53,91,9,72,49,95,26,55,89,11,38,62,82,18,31,90,54,67,14,86,83,61,39,10,15,66,34,87,13,36,85,84,37,27,94,50,71,98,23,58,63
```
All adjacencies at every step were verified by integer square tests, and every replacement preserves both original endpoints. Thus the eleventh threshold is 99 and the twelfth is strictly larger.

Reproduce census with nested loops over a<b,d with d>b, c>a, distinct vertices, and require all four sums a+b,b+c,c+d,d+a perfect squares. This enumerates each unoriented cycle exactly once (a is minimum, b<d resolves reversal). For each subset, union-find the contact graph; reject a shared-edge multiplicity>1 or a union of already connected cycles. At N=99 unique 12-bank as above. The search for the witness first chose legal chronology using the additional necessary condition that deleted vertices cannot appear in any later cycle; then contracted the four final exposed edges (5--44,7--42,1--80,1--24) and located a spanning terminal path, finally reversed the eleven moves. Only the explicit replay and finite upper bound are used, not completeness of the Hamilton search.

Further direction: a full initial-segment Hamilton exchange whose two alternatives are isolated by minimal edit constraints remains open. Here the complete initial segment really attains a history obstruction and its sharp threshold, while the induced-cycle forced exchange from Littlewood is a separate statement. Archive lenses: [square-sum endpoints](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/square-sum-endpoints/README.md), [rigid Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
