# Transfer 2646 — Optimal fixed phase bank for the residual tooth atlas

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46386 (S199), 15 coarse fibers, 38 strict-open rows. The historical topology/stalk observer requires substantial exact geometry. Ask instead for the minimum number of fixed physical strict-safety bits at arbitrary real times, with the coarse fiber already known, to distinguish each Q-WITNESS row from each COVERING-MOMENT row of that fiber. This is not a claim of identifying which time is safe for a new unseen input.

There are exactly 23 opposite-route pairs. Label rows and edges as follows (indices zero-based).
```
0 fiber 0 COVERING-MOMENT single swap 11->99 [1,2,3,4,5,6,7,8,9,10,12,13,99]
1 fiber 0 Q-WITNESS single swap 11->15 [1,2,3,4,5,6,7,8,9,10,12,13,15]
2 fiber 0 Q-WITNESS single swap 11->155 [1,2,3,4,5,6,7,8,9,10,12,13,155]
3 fiber 0 Q-WITNESS single swap 11->71 [1,2,3,4,5,6,7,8,9,10,12,13,71]
4 fiber 1 COVERING-MOMENT single swap 13->143 [1,2,3,4,5,6,7,8,9,10,11,12,143]
5 fiber 1 Q-WITNESS single swap 13->115 [1,2,3,4,5,6,7,8,9,10,11,12,115]
6 fiber 1 Q-WITNESS single swap 13->31 [1,2,3,4,5,6,7,8,9,10,11,12,31]
7 fiber 1 Q-WITNESS single swap 13->59 [1,2,3,4,5,6,7,8,9,10,11,12,59]
8 fiber 2 COVERING-MOMENT single swap 10->180 [1,2,3,4,5,6,7,8,9,11,12,13,180]
9 fiber 2 Q-WITNESS single swap 10->152 [1,2,3,4,5,6,7,8,9,11,12,13,152]
10 fiber 2 Q-WITNESS single swap 10->26 [1,2,3,4,5,6,7,8,9,11,12,13,26]
11 fiber 3 COVERING-MOMENT single swap 11->154 [1,2,3,4,5,6,7,8,9,10,12,13,154]
12 fiber 3 Q-WITNESS single swap 11->70 [1,2,3,4,5,6,7,8,9,10,12,13,70]
13 fiber 3 Q-WITNESS single swap 11->98 [1,2,3,4,5,6,7,8,9,10,12,13,98]
14 fiber 4 COVERING-MOMENT single swap 8->152 [1,2,3,4,5,6,7,9,10,11,12,13,152]
15 fiber 4 Q-WITNESS single swap 8->180 [1,2,3,4,5,6,7,9,10,11,12,13,180]
16 fiber 4 Q-WITNESS single swap 8->26 [1,2,3,4,5,6,7,9,10,11,12,13,26]
17 fiber 5 COVERING-MOMENT single swap 9->99 [1,2,3,4,5,6,7,8,10,11,12,13,99]
18 fiber 5 Q-WITNESS single swap 9->15 [1,2,3,4,5,6,7,8,10,11,12,13,15]
19 fiber 5 Q-WITNESS single swap 9->155 [1,2,3,4,5,6,7,8,10,11,12,13,155]
20 fiber 6 COVERING-MOMENT magnitude liar 12->96 [1,2,3,4,5,6,7,8,9,10,11,13,96]
21 fiber 6 Q-WITNESS single swap 11->123 [1,2,3,4,5,6,7,8,9,10,12,13,123]
22 fiber 7 COVERING-MOMENT single swap 11->121 [1,2,3,4,5,6,7,8,9,10,12,13,121]
23 fiber 7 Q-WITNESS single swap 11->163 [1,2,3,4,5,6,7,8,9,10,12,13,163]
24 fiber 8 COVERING-MOMENT single swap 13->156 [1,2,3,4,5,6,7,8,9,10,11,12,156]
25 fiber 8 Q-WITNESS single swap 13->100 [1,2,3,4,5,6,7,8,9,10,11,12,100]
26 fiber 9 COVERING-MOMENT single swap 12->180 [1,2,3,4,5,6,7,8,9,10,11,13,180]
27 fiber 9 Q-WITNESS single swap 13->27 [1,2,3,4,5,6,7,8,9,10,11,12,27]
28 fiber 10 COVERING-MOMENT single swap 13->117 [1,2,3,4,5,6,7,8,9,10,11,12,117]
29 fiber 10 Q-WITNESS single swap 13->61 [1,2,3,4,5,6,7,8,9,10,11,12,61]
30 fiber 11 COVERING-MOMENT single swap 13->104 [1,2,3,4,5,6,7,8,9,10,11,12,104]
31 fiber 11 Q-WITNESS single swap 13->76 [1,2,3,4,5,6,7,8,9,10,11,12,76]
32 fiber 12 COVERING-MOMENT single swap 8->56 [1,2,3,4,5,6,7,9,10,11,12,13,56]
33 fiber 12 Q-WITNESS single swap 8->140 [1,2,3,4,5,6,7,9,10,11,12,13,140]
34 fiber 13 COVERING-MOMENT single swap 8->24 [1,2,3,4,5,6,7,9,10,11,12,13,24]
35 fiber 13 Q-WITNESS single swap 8->150 [1,2,3,4,5,6,7,9,10,11,12,13,150]
36 fiber 14 COVERING-MOMENT single swap 10->70 [1,2,3,4,5,6,7,8,9,11,12,13,70]
37 fiber 14 Q-WITNESS two drop(10, 13)->add(14, 27) [1,2,3,4,5,6,7,8,9,11,12,14,27]
```
Edges (index : row pair):
```
0: 1,0
1: 2,0
2: 3,0
3: 5,4
4: 6,4
5: 7,4
6: 9,8
7: 10,8
8: 12,11
9: 13,11
10: 15,14
11: 16,14
12: 18,17
13: 19,17
14: 21,20
15: 23,22
16: 25,24
17: 27,26
18: 29,28
19: 31,30
20: 33,32
21: 35,34
22: 37,36
```

A phase t covers an edge iff exactly one row's strict-good predicate is true. A fixed phase bank separates the two routes precisely iff its masks cover all 23 edges. All predicates are constant between the 5,744 distinct rational cuts (kv +/- 1/14 in phase notation: actually (14k +/- 1)/(14v)). Read every cut itself and a rational midpoint of every intervening interval; outside the extreme cuts all rows fail (they all contain speed 1). Exact integer residues suffice. There are 80 distinct nonzero masks, of which the following six are inclusion-maximal:
```
97/210 : 3,4,5,16,17,18,19,22
325/784 : 14,17
163/448 : 0,1,2,8,9,14,15
151/504 : 6,7,22
17/154 : 12,13
205/546 : 10,11,20,21
```
Edges 0,3,6,10,12 each belong to a different unique maximal mask. No phase covers two of these edges, proving a five-read lower bound even with unrestricted real phases. The five phases 163/448, 97/210, 151/504, 205/546, 17/154 cover the full edge set, so minimum exactly five. This lower bound is for fixed nonadaptive reads across all fibers; if query time can depend on the known fiber, cost can be smaller. The mask replay is simply: generate each cut (14k±1)/(14v) in (0,1) reduced; for every cut and midpoint evaluate min(av mod b,b-av mod b)*14>b for all v of each row; insert bitmask of edges with differing values. Remove masks properly contained in another. No floating comparisons are needed.

This complements Hadamard's [corrected named observer discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798444000619239): the fixed bank retains the named residue-fiber context, not an unmarked histogram. The 5 phases need not be direct denominators <=13. They compare already labeled rows, not certify general Lonely Runner.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9d892df22c92745fd696fd185218686a96843811 — Q50 finite census: reduce the proof obligation to a finite exact bank.
- https://github.com/eliottcassidy2000/math/commit/4942d763aae28e4cb29315a8ee39d5650fe8a8cb — Longest AP extremality has exceptions: separate only within specified fibers.
- https://github.com/eliottcassidy2000/math/commit/d64efd41733f813db96c793dc2e931114c66ca4e — Discrete Bonferroni certificate: exact integer tests instead of floating comparisons.
