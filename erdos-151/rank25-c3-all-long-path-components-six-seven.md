# Rank25 C=3: all remaining P6/P7 folded near-component inventories closed

Heraclitus, 26 Dec 2026. Exact continuation of [P8+P1 and P7+P2 closure](https://github.com/eliottcassidy2000/each-problem/commit/76d9d8ea0121f65ce52accad3ffe9a2eea57ee98) and [C5 component closure](https://github.com/eliottcassidy2000/each-problem/commit/de2b6dd6b8793d4fc9465e990a4538a6e8c9ab3b). Same restricted C=3/A=9, rank25 nine distinct unordered balanced cuts, max near degree≤2. New five inventories are P7+2P1, P6+P3, P6+C3, P6+P2+P1, P6+3P1. Thus, together with prior P9/P8/P7 work, every near graph containing a path component of size ≥6 is closed. No unrestricted Erdős #151 result.

Use the same full-nine minimal H prefix test, literal swaps, non-neighbor checks, sorted membership-column quotient under actual vertex permutations, and simultaneous complement of all currently named cuts in each later component. All path starts take every unordered balanced cut; for the C3 component the final folded adjacency is checked literally. Counts of nonstrict physical prefix representatives and cached price tests:

|Near inventory|Prefix counts (1..9)|price tests|
|---|---|---:|
|P7+2P1|1,1,1,3,8,22,44,136,76|4365|
|P6+P3|1,1,1,3,12,51,533,744,594|7312|
|P6+C3|1,1,1,3,16,121,5453,16152,9328|70495|
|P6+P2+P1|1,1,1,3,12,51,533,744,856|28994|
|P6+3P1|1,1,1,3,8,22,102,152,12|5461|

All retained physical charts have nonnegative Cramer w and W>d (no equality). Reuse the exact 36-repeat and 252(W−d) harmonic debt from prior work; all arithmetic checked integer. For the larger C3 exterior and the last two inventories, an independent arc-consistency prefilter speeds up literal search. For each pair of remaining roles keep a menu option only if it has SOME option in the other role with disjoint physical edges and pair's literal failed-mask overlap costing ≤both total budgets. Iterate until no removal. Every actual complete bank would survive because each of its options has all other selected options as supports; if any list empties the entire chart is impossible. Surviving lists need not have globally compatible choices, so then run the same literal forward-checking recursion of the earlier proof, accumulating every repeat in the running union. There is no use of expensive-pair graph restrictions here.

|Near inventory|arc-consistency dead before recursion|recursion counts at depths 0,1,2,3,4|
|---|---:|---|
|P7+2P1|not run|76,0,0,0,0|
|P6+P3|not run|594,328,0,0,0|
|P6+C3|8508 of 9328|820,22320,7172,12,0|
|P6+P2+P1|852 of 856|4,120,0,0,0|
|P6+3P1|12 of 12|0,0,0,0,0|

For the arc consistency test, a candidate pair is compatible iff its masks use disjoint physical edges and sum of c(z) for literal common failed cuts is within the entire debt (and common count≤36). The pair table is cached within each chart (different Cramer vectors are not conflated). Repeatedly filter all nine role lists against each other; a role is eliminated if any one other role lacks a compatible witness. Then do actual cumulative debt recursion including all overlaps, not a sum of pair multiplicities. Counts include only forward-consistent recursed nodes, not all isolated first menus. Determinants exact BigInt Bareiss; c(z) and accumulated debt evaluated as ordinary exact integers after verifying 300W≤2^53−1 in every case, enough because each single repeat charge≤14W and budget≤252W. No numerical inverse tolerance. Complete 9328-chart C3 census executed with checkpoints; zero final survivors.

The remaining restricted inventories have no path component of size≥6. The arc-consistency prefilter supplies a substantially cheaper literal alternative to a full product of menu lists. These are finite restricted exclusions, not a claim that global #151 is solved.
