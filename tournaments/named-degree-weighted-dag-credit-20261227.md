# Named in/out totals: an exact weighted DAG test, and its unit-capacity boundary

This answers the weighted refinement of the [divergence-and-total-mass certificate](https://github.com/eliottcassidy2000/each-problem/commit/cf674f5130e9b02c5bddd214e43d64233458d982). Every vertex i has prescribed incoming mass p_i and outgoing mass q_i, both nonnegative, with equal grand totals. There are no prescribed forbidden pairs or pair capacities in the weighted result. The question is whether *some* realization is acyclic, not whether a given realization is.

## The test

Order the vertices with q_i >= p_i first, by increasing p_i, then those with q_i < p_i, by decreasing q_i. For this order compute
`C = max(0, max_k(p_k − sum_{i<k}(q_i−p_i)))`.
A weighted DAG exists if and only if C=0. Integer margins give integer weights. The algorithm takes O(n log n) comparisons and constructs a sparse witness in one pass after sorting.

**Fixed order.** The prefix balance before k is all as-yet-unsent supply of earlier vertices. It must cover p_k without counting k's own output. Assign p_k from earlier supply, then deposit q_k; the final balance is zero. This constructs only forward arcs. A queue implementation emits at most 2n−1 nonzero pairs, since each assignment exhausts an open supply or a current demand, and the last assignment exhausts both. The same balance formula gives the minimum initial credit, whether zero or not.

**Optimal order.** Let b_i=q_i−p_i. Two adjacent jobs i,j require initial credit max(p_i,p_j−b_i), irrespective of the surrounding jobs. Their terminal balance does not depend on their order. For two gain jobs with p_i≤p_j, the displayed value is ≤p_j, a lower bound in reverse order. Reversing time swaps p and q and replaces initial credit by terminal credit; the total change is fixed. Thus two loss jobs can be sorted by decreasing q. For a gain job i and a loss job j, putting i first requires at most max(p_i,p_j), whereas putting j first requires at least that amount. Adjacent swaps prove optimality, including ties.

## Unit capacity is a genuine extra constraint

The five named margins (in,out) for A,B,C,D,E are (2,2),(1,2),(1,1),(2,0),(0,1). A weighted witness uses E→B, B→C, B→A, C→A with weight one, and A→D with weight two. A simple oriented realization uses A→B, B→C, C→A, E→A, A→D, B→D. But no simple DAG has those degrees. In a topological order, E must be first and D last (unique source and sink); C must be immediately before D since it is the only remaining vertex with outdegree one. In the two middle slots A cannot precede B (it needs two distinct earlier parents). If B precedes A, then E's only outgoing arc must go to B, so A has at most one distinct earlier parent. Contradiction. Exhaustive 3^(n choose 2) simple oriented boards through n=5 found no smaller *graphical* separator. The optimal credit order matched all permutations on 6,000 reproducible integer banks of sizes 2–7 (seed 123; LCG multiplier 1664525, increment 1013904223, each margin the high 16 bits modulo 8).

For a **fixed** order and unit capacities, the exact criterion is the capacitated Hall family: for every demand subset S, sum_{j∈S} p_j ≤ sum_i min(q_i, |{j∈S : i<j}|). Each donor may use a named recipient at most once. This follows from a bipartite flow with unit capacity on eligible pairs, choosing for each donor the cheaper side of the cut. With unrestricted arc weights the donor contribution instead becomes q_i when any eligible j is in S and zero otherwise; taking k=max S then reduces all inequalities to demand prefixes. The weighted sorting proof does not sort the capacitated problem.

## Archive bridges

- [Zeckendorf nonconsecutive mediators](https://github.com/eliottcassidy2000/math/commit/bf43e53e41a80db15bc8dc49950ab2098aaefad5): forcing an available donor to be distinct is a compatibility condition, not an adjustment to its scalar weight.
- [Fermat polygon chord-energy split](https://github.com/eliottcassidy2000/math/commit/5ec1816de0ff82c54fa9b5dd8b75f3d0f7e08b3e): the total chord-energy mass erases the split; here total signed divergence likewise cannot record the matching of named supply and demand.
- [Moving-root trijection](https://github.com/eliottcassidy2000/math/commit/51c68955c68628c2227b9d718a6abfd38f552fdc): the transitive compressed order still needs its marked endpoints; keeping unit-pair eligibility supplies the corresponding extra data in the fixed-order Hall test.
