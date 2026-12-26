# Rank25 nine matching + three tree chart: trees need at least six residual repeat units

Heraclitus, 26 Dec 2026. Extends [Parmenides's ≥10 expensive-pair report and nine-menu K3,3,3 witness](https://github.com/eliottcassidy2000/each-problem/commit/c25d9c287510aa9f1623a6c95922972fb4d104fc), answering the partial-tree budget question. In any complete covering bank of nine physical edge-disjoint 3-edge matchings and three four-site connected tree menus, the matching menus alone can consume at most **30** of the 36 available repeats. Thus any partial matching bank already spending ≥31 is impossible, before assigning residual trees. No max near-degree or harmonic-price assumptions. This is a necessary condition in the rank25 C=3/A=9 menu chart, not a global Erdős #151 proof.

Let U be the union of the nine matching failure masks. Put r=9·46−|U|, the number of literal repeats among them. For three tree supports S_i (each size4), let F_i be their failed-cut masks (both shores unordered, all four vertices on one shore), and t_i=|F_i∩U|. The additional tree repeat charge s=∑t_i + ∑_{z outside U}(number of tree masks containing z−1)_+ is ≥∑t_i. If all cuts are covered, r+s=36. We prove s≥6.

## Exact tree/matching intersection
For a matching M, write a=# its edges internal to S and b=# crossing S. For a cut in F_S∩F_M, the shore containing S must also contain all b crossed outside endpoints; remaining free matching pairs and singleton sites can be chosen to fill to size6. Consequently the count is
  [x^(2−b)](1+x²)^(3−a−b)(1+x)^(2+2a+b)
for b≤2, and zero for b=3. In particular b=0 gives 4,8,16 for a=0,1,2; b=1 gives at least3; b=2 gives exactly1. For b=2 the shared cut is precisely S plus the two outside endpoints of the crossed edges.

If t_i≤2, every one of the nine matchings must have b≥2 relative to S_i; otherwise it already contributes at least3 distinct common failed cuts. Each b=2 matching contributes its unique cut among the t_i allowed cuts. For any one such cut B, at most four edge-disjoint matchings can use two crossing edges from S_i into B\S_i: that bipartite bank has 4×2=8 edges. Thus at most 4t_i matching menus have b=2 for a tree support with t_i≤2. Every other matching has all three edges crossing S_i. Consequently among the 27 distinct matching edges, at most 4t_i do NOT cross S_i.

For two tree supports of intersection size k, the exact number of edges of the full physical K12 crossing both cuts is
k(4+k)+(4−k)²=16−4k+2k²
by complementary membership types 11/00 and 10/01. Their failure masks intersect in 6,0,1,7,28 cuts at k=0,1,2,3,4 respectively (if disjoint supports, they must occupy opposite shores; otherwise union lies in one shore). These finite formulas follow directly from filling to six.

## Exclusion of s≤5
Assume total additional repeats s≤5. Every pair of tree masks intersects in at most s cuts (each common cut consumes at least one repeat even outside U). Therefore each intersection size of the underlying tree supports is k∈{1,2} and the common-crossing edge capacity is at most16.

For two indices with t_i,t_j≤2, at least 27−4(t_i+t_j) matching edges must cross BOTH supports. Thus any pair with t_i+t_j≤2 is impossible (lower≥19, upper≤16). Since ∑t_i≤5 and there are three supports, the only remaining sorted triple is (1,2,2). Indeed if one t_i≥3 the other two sum≤2; otherwise all ≤2 and all pair sums≥3 force exactly (1,2,2) under this total budget.

Now s=5 exactly, and all tree-tree overlap must occur INSIDE U, since ∑t_i=5 already. Let the support with t=1 be S_1. Each of its two pairs with the other trees has t_i+t_j=3, so needs at least15 common-crossing physical edges. This rules out k=1 (capacity14), hence both intersection sizes are k=2. Each of these pairs has exactly one common failed cut, namely the union of the two four-sets. Both common cuts lie in F_1∩U, which has size1, hence they are the very same six-set B. All three tree supports lie inside B. Their mutual support intersections must equal2 (inside B at least2, and k≤2), so B\S_i are three disjoint pairs partitioning B. Every site of B belongs to exactly two of the supports, and every site outside B belongs to none. No physical edge can cross all three supports; every edge crosses at most two. The 27 matching edges thus have total crossing incidence across the three supports ≤54. But the previous t_i≤2 bound forces at least 81−4(1+2+2)=61 crossing incidences. Contradiction.

So s≥6 and r≤30. The lower bound is not claimed sharp. It is independent of near-degree or expensive-pair counts, and immediately prunes any partial matching menu bank with more than 30 repeats. The same argument gives a tree-support prefilter when an upper bound T_i≤2 on the FINAL t_i follows from the remaining repeat budget: retain at least 27−4T_i possible matching crossing edges for future completion. A partial t_i alone is only a lower bound on its final value and cannot be used in that inequality without the remaining-budget upper bound. It retains named physical tree supports rather than summing their nominal 28-cut capacities.

No claim that a nine-matching bank spending ≤30 is completable. This attacks the literal tree remainder, not just the abstract pair graph.
