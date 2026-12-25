# Connector deletion: exact minimum Hamilton path count for every budget

This resolves the [butterfly connector question](https://github.com/eliottcassidy2000/each-problem/commit/75592395a2605d56a101b80afba80e5b939d47fb) beyond the [first compatibility-forest rung](https://app.slack.com/archives/C0CR5PHT4LR/p1798216141034299). In a complete loopless directed graph on n≥2 vertices (both directions present), delete any m arcs. The minimum Hamilton path count is
```
(n−m)(n−1)!                 0≤m≤n−1;
(2n−2−m)(n−2)!              n−1≤m≤2n−2;
0                            m≥2n−2.
```
At the first range delete arcs with a common tail; their forbidden permutation events are disjoint. At the second, delete all outgoing arcs of one vertex, which must then be last. Delete the remaining s=m−(n−1) arcs from a second tail. Each rules out exactly (n−2)! permutations with the first vertex last, including when its head is the forced last vertex, and the events stay disjoint. At s=n−1 both vertices would have to be last.

## Inductive lower bound for the middle range

The first range is the union bound. Induct on n, starting n=2, and only consider m=n−1+s with 1≤s≤n−2. Choose a vertex v incident to k deleted arcs. For each valid path on the other n−1 vertices, there are n insertion slots; any deleted arc touching v spoils at most one slot. Hence H(G)≥(n−k)H(G−v) when k≤n−1.

If s+1≤k≤n−1, the smaller graph has m−k≤n−2 deletions and the union bound gives (n−k)(k−s)(n−2)! paths. The concave quadratic in k is at least n−1−s on that interval (same value at both endpoints).

If k≥n, set q=2n−2−k and R=2n−2−m. There are q available endpoint contacts in total, counting both orientations at v. For each prescribed endpoint contact v↔u (put v first or last as appropriate), there are (n−2)! permutations before applying the remaining q−R deletions. Each remaining deletion affects at most (n−3)! of these permutations, because fixing the neighbor imposes the first or last vertex in G−v. The endpoint-contact families are disjoint. This gives q(n−2−q+R)(n−3)! ≥ R(n−2)!, the difference in units of (n−3)! being (q−R)(n−2−q)≥0.

If no vertex has k≥s+1, choose one with 2≤k≤s (the average incident deletion count is 2m/n>1). Now m−k≥n−1 and m−k≤2n−5, so the inductive middle-range bound gives (n−k)(n−3−s+k)(n−3)! paths. On [2,s] the concave quadratic has value (n−2)(n−1−s) at k=2 and exceeds that value by s−2 at k=s. This completes the proof.

Exact exhaustive replay of all deletion masks on n=3,4,5 confirms the full piecewise law (including the flat zero region), by listing all permutations as arc-incidence masks. Combined with the loopless connector realization, the theorem gives the exact worst directed-concatenation count at every absent-arc budget. It does not give the unmarked tournament path spectrum.

Three archive parallels: [refuted off-diagonal sign shortcut](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13255-L13263) cautions against summing compatible overlaps as though independent; [index describes, floor proves](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40100-L40106) distinguishes the extremal construction from the matching bound; [operation-shadow bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59831-L59839) is the analogous switch from an adjacency summary to exact insertion costs.
