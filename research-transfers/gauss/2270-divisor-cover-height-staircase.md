# Transfer 2270 — Exact minimum specialized-divisor budget at bounded height

Source: https://github.com/eliottcassidy2000/math/commit/5cd008af5da432c227053dffe861ca8b624980e1 (covering obstruction). The seven maximal divisibility obligations for N=14 are Q={8,9,10,11,12,13,14}. Contrary to the ledger's inference, a covering family need not contain seven distinct specialized speeds: one large common multiple can discharge all. Height controls exactly when obligations can merge.

## Result
For at most k distinct speeds serving these seven obligations, the minimum possible maximum of those speeds is:
- k=1: 360360; witness speeds 360360 (assigned blocks {8,9,10,11,12,13,14}).
- k=2: 910; witness speeds 792, 910 (assigned blocks {8,9,11,12}, {10,13,14}).
- k=3: 143; witness speeds 120, 126, 143 (assigned blocks {8,10,12}, {9,14}, {11,13}).
- k=4: 72; witness speeds 72, 70, 11, 13 (assigned blocks {8,9,12}, {10,14}, {11}, {13}).
- k=5: 40; witness speeds 40, 36, 11, 13, 14 (assigned blocks {8,10}, {9,12}, {11}, {13}, {14}).
- k=6: 24; witness speeds 24, 9, 10, 11, 13, 14 (assigned blocks {8,12}, {9}, {10}, {11}, {13}, {14}).
- k=7: 14; witness speeds 8, 9, 10, 11, 12, 13, 14 (assigned blocks {8}, {9}, {10}, {11}, {12}, {13}, {14}).

Thus for example up to height 71 at least five distinct specialized speeds are needed, but at height 72 four suffice, at 143 three, and at 910 two. This is an exact staircase for the covering obligation, not the lonely-runner configuration itself (the witnesses may have fewer than 13 speeds).

Proof: assign each maximal q to one chosen speed that it divides. This partitions the seven obligations into ≤k nonempty blocks. Each serving speed is at least the lcm of its block. Conversely replace speeds by those lcms; duplicate values may be merged, preserving the at-most-k bound. Hence optimum is minimum over partitions of maximum block lcm.
Exact subset DP: let L[S]=lcm of labels in S, D[0,empty]=0, D[0,S≠empty]=∞. For k≥1,
 D[k,S]=min(D[k−1,S], min_{U⊆S, min(S)∈U} max(L[U],D[k−1,S\U])).
For empty S the value is 0. Tabulating 127 nonempty masks and seven stages gives the displayed exact results. Every computation uses only integer gcd/lcm. Because lower-level q divides some maximal label, no obligation is lost. For height≥14 these covering witnesses can be augmented to 13 distinct positive speeds≤height (add 1 to ensure primitivity), preserving the minimum number of necessary serving speeds. The finite staircase shows why counting obligations as runners is unjustified. It also motivates the private debt rule: the actual assignment is a partition of a 7-element antichain, not a 7-element matching unless height forces it.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/df6d630050bc590b57ca486aecc80780363bfc2d — opus-2026-07-01-S27: next step -- OPEN-Q-108 residual = narrow-class Z/2 of Q(sqrt21) (fund unit norm +1, genus 21=3*7; 61 clean norm -1); Hasse-Davenport i sqrt p -> p; exhibit sq
- https://github.com/eliottcassidy2000/math/commit/8260ceb01587aa4e50933f5d93fc929a2c1fc440 — klein-2026-07-02-S101b: BUILD VERIFIED -- LyWindowEnum all six rows k=8..13 machine-checked (window8a/8b + window9 native_decides complete, BUILD_EXIT=0); N1 window re-enumeration 
- https://github.com/eliottcassidy2000/math/commit/1124f5d6521cdae1e3ccf3c37174172407e5280a — kps-2026-07-07-S62: HYP-4877 THE STEP-GAUGE -- reversal=complement proved (mu/E[mg] invariant under E->max+min-E), Wiener staircase 455=C(15,3) triangle weights, a=2 stratum mostly
Narrow-class grouping illustrates a finite quotient, the exact window re-enumeration keeps the complete case bank, and the step-gauge preserves labels. The source's gap proof still needs physical phase control after these divisibility obligations are merged.
