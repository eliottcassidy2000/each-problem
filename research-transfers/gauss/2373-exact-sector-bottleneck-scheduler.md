# Transfer 2373 — Exact bottleneck insertion order for named sector states

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53107 (codex S58, insertion DP and empirical greedy order comparisons). There is an exact minimum-width scheduler at finite size, requiring no greedy conjecture.

Let full labels on all wall atoms of a fixed speed bank E be recorded, with zero pinned and the other k clocks indexed [k]. For each subset S let cost c(S) be the number of distinct still-missing sets on the atoms after inserting S. Since order does not affect c(S), a schedule is a monotone Boolean-lattice path. Its optimal maximum support is
W(∅)=c(∅), W(S)=max(c(S), min_{i∈S} W(S\{i})).
Proof by last inserted coordinate: all paths to S end at one such predecessor; choose its optimum and charge the endpoint. Backpointers reconstruct an optimal schedule. Compute all subset masks per atom with one OR update using its least set bit, then deduplicate states for costs. O(number of distinct atom words·2^k+k·2^k) operations, and O(2^k) DP space plus fixed 128-bit mask-of-states for each subset. At seven sectors all c≤128.

There is a second exact conditional frontier if full named label words are known: kill an atom whose current missing set is not contained in the union of its remaining labels; absorb empty missing sets as completed. This pruning is equivalent to retaining unsuccessful-yet live atoms on ultimately coverable words. It preserves all final successful mass, but computing the full suffix union already knows the final coverability; it is a replay/state-compression method, not a shortcut to proving unknown final cover mass. Apply the same optimization to its support.

Exact values (raw optimum, raw increasing order, pruned optimum, pruned increasing):
```
0,1,2,4,8,12,16,20,24    39 39 15 21
0,4,6,8,10,12,14,15,16   55 56 17 19
0,1,2,3,4,5,6,21,22,23  50 51 21 22
0,2,4,6,8,10,12,14,15    51 51 16 16
```
All subsets examined on distinct full label words (336,364,504,308 respectively). For the second row an optimal raw order is 16,15,8,4,6,12,14,10; the pruned optimum uses 12,8,4,6,14,16,15,10. This exposes why a schedule optimized for raw state width need not be optimal for the goal-specific pruned frontier. The method is exact for fixed finite boards only; it is not a subexponential universal LRC method or a proof of wide decorrelation.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3317f1df0a9a969dde795ed5fd5db5a1cacbbbca — opus-2026-07-09-S169: arc-count good-period route partly a-priori/Lean -- LRCArcCount.lean (good_period_of_arccount + pigeonhole, kernel-pure, built 8476 jobs); closing inequality 
- https://github.com/eliottcassidy2000/math/commit/8a6c0e70914fecc3ec565eb3170925e179be2b27 — opus-2026-07-11-S224: THE FINISH MAP -- the LRC(14)-S3 far-bound is DECORRELATION + a finite table, not an inverse theorem. Split by additive excess: exc<=k-2 finite Freiman table 
- https://github.com/eliottcassidy2000/math/commit/d9463eed86c9e594a68267fca1f5e21be7ea08de — mac-mini-2026-07-18-S111: content law clean form + uniform family exclusion (THM-1006 sec.I); honest verdict that counting provably cannot prove the law
