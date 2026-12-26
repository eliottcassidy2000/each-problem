# Global weakest-triangle pruning is a relative-neighborhood graph, not a causal DAG

Archive pass 741/5413, index 477/raw 478: [Kind-Pasteur S116n14](https://github.com/eliottcassidy2000/math/commit/b1ed7a4b61d0dcb81e31f59d6d266a126bce8a26), `crystal_beyond_ranking_s116n.py`, engine 8. It constructs an *undirected* symmetric matrix of correlation strengths, deletes the globally weakest edge belonging to a triangle, then labels surviving edges causal. Its demo ends in a star. We establish the exact compiler, all possible outputs, and a random-law obstruction to acyclicity. Treat the iteration cap as removed; all initial weights in this theorem are distinct and strictly above the code's 0.01 eligibility threshold.

## One-pass identity

On a finite weighted simple graph, remove the unique weakest edge in an existing triangle having globally smallest such weight, repeat until triangle-free. The set of deleted edges is **exactly the set of edges that are weakest in at least one original triangle**. No iteration is needed.

For proof, every selected edge is weakest in a current and hence original triangle. Globally selected weights increase strictly: removing edges only shrinks the collection of candidate triangles and never introduces a new candidate. If an edge e weakest in an original triangle were never removed, either that triangle survives (impossible at termination), or its first removed edge f≠e has larger weight. Immediately before removing f, the original triangle is intact and e is a strictly lighter eligible candidate. Contradiction.

On a complete graph this gives the explicit survivor test
```
uv retained iff no x distinct from u,v satisfies w(ux)>w(uv) and w(vx)>w(uv).
```
It is the relative-neighborhood graph under reversed weight order, with the classical Euclidean-distance formulation due to [Toussaint (1980)](https://doi.org/10.1016/0031-3203(80)90066-7). Here no Euclidean or triangle-inequality hypothesis is required. The identity is about the archive's precise global deletion policy; sequentially deleting the weakest edge of an arbitrarily selected triangle need not agree.

## Every connected triangle-free graph occurs, even on valid correlations

The survivor graph is triangle-free because every original triangle loses its weakest edge. Every removed edge uv has a two-step replacement ux,xv of strictly higher original weights. Recursively replace any removed edge of that path; the finite strict increase ensures replacement by a walk of retained edges all higher than uv. Thus **every threshold-level connected-component partition** of the original and the output agrees exactly, for all thresholds using retained original weights. In particular the output contains the unique maximum spanning tree on a connected weighted graph: the heaviest edge across each cut is necessarily retained. This is a genuine single-linkage preservation law, not a causal claim.

Conversely let G be *any* connected triangle-free simple graph on n named vertices. On the full complete graph assign weights with all edges at shorter graph distance in G strictly stronger, breaking ties distinctly. Every original G edge is stronger than all nonedges; it cannot be weakest of a triangle because G is triangle-free. Every nonedge uv with graph distance d≥2 has a shortest-path next vertex x, with distances 1 and d−1, so is removed. Hence the exact image class is the connected triangle-free graphs, including every cycle of length≥4 and complete bipartite graphs. Minimum size n−1 (tree), maximum floor(n²/4) (Mantel, attained by a balanced complete bipartite graph).

This remains true for actual correlation matrices, not merely arbitrary similarity tables. Take any distinct desired complete edge weight order and rescale it to entries in (1/2,1/2+1/(8n)). Set diagonal to 1. The matrix equals (I+J)/2 plus a symmetric zero-diagonal perturbation whose maximum absolute row sum is <1/8. Therefore its smallest eigenvalue is ≥1/2−1/8>0, so it is a legitimate positive definite correlation matrix (e.g. realized by a centered Gaussian vector). Every weight clears 0.01 and all relative comparisons are unchanged. In particular n=4, any valid correlation order with both diagonals weaker than the square sides produces the undirected four-cycle. The code does not even orient its edges, and observational pairwise correlation alone cannot justify causal direction. A finite cutoff of 100 deletions can additionally leave triangles.

## Independent-rank random law

Take independent continuous identically distributed weights (equivalently their quantiles are iid U[0,1]). Let S_n be the number of surviving edges. Conditional on w(uv)=x the independent witness tests at all n−2 other vertices give probability (1−(1−x)²)^(n−2). Put
```
I_m = integral_0^1 (1−u²)^m du = (2m)!!/(2m+1)!!.
E S_n = binom(n,2) I_(n−2) ~ (sqrt(pi)/4) n^(3/2).
```
The double factorial identity follows by integration by parts (I_0=1, I_m=2m I_(m−1)/(2m+1)); the asymptotic follows by u=t/sqrt(m), dominated by exp(−t²). The weight deficiency sqrt(n)(1−x) conditional on a fixed edge surviving has limiting density 2 exp(−t²)/sqrt(pi), t≥0. This is a marked-edge law under the random model, not a general degree distribution.

**Concentration.** For disjoint pairs of edges, omit all the tests at the other two endpoints. The remaining witness banks are independent, including the two tested edge weights. Thus joint survival ≤I_(n−4)^2. The covariance upper bound I_(n−4)^2−I_(n−2)^2=O(n^(−2)) follows from the two recurrence ratios and I_m=O(m^(−1/2)). There are O(n⁴) pairs. For two edges sharing one endpoint, assign disjoint halves of the n−3 exterior witnesses to the two tests. These relaxed tests have independent underlying edge weights; the joint probability is ≤I_floor((n−3)/2) I_ceil((n−3)/2)=O(n^(−1)), and there are O(n³) pairs. Diagonal variances sum to at most E S_n. Therefore Var S_n=O(n²), and
```
S_n/n^(3/2) -> sqrt(pi)/4 in mean square.
```
Since the graph is always connected, its cycle rank S_n−n+1 has the same asymptotic. In particular the probability of producing an undirected tree tends to zero (indeed O(1/n) by Chebyshev). The model can itself be realized with valid correlation matrices by the affine scaling above, while retaining independent continuous off-diagonal ranks. It is not claimed to model arbitrary empirical correlations.

## Other engines' audit boundary

Engine 9 returns the *sorted* scores of its final tournament; all transitive tournaments on n vertices have the identical vector (0,1,...,n−1), so the archive's own reversed-ranking demo cannot discriminate, and indeed its printed Boolean equality is True. Engine 7 explicitly takes a threshold despite the prose saying none; the example yields eight singleton clusters. Engine 10 is an unimplemented scheduling suggestion; no maximum-information claim follows. These are direct limitations, not proofs about every possible clustering or scheduling modification.

## Replay

For all 720 strict weight orders on K4, direct weakest-edge deletion and the original-triangle minimum bank agree. On K5 through K12, 4,000 random weight permutations per order (32,000 total) agree. Of all 33,866 labeled graph masks on 2..6 sites, 3,801 connected triangle-free masks are realized by the distance-order construction, checked exactly. An additional finite random model check (mean, expectation from the integral, sample sd):
```
n=25, 150 samples: 54.1467, 54.5535, 3.2070
n=50, 150 samples: 155.6733, 155.4858, 5.7879
n=100, 50 samples: 441.4000, 441.4494, 11.3349
n=200, 20 samples: 1249.3000, 1250.9625, 14.5743
```
Use vertex pairs in lexicographic order and triangle lists. For a weight array mark min-weight index of every original triangle; compare with an iterative set that scans only triangles none of whose edges is deleted. For graph realization run Floyd–Warshall from every binary adjacency mask and assign w(uv)=−(M+1)·dist_G(u,v)+pair_index for M=binom(n,2); compare survivors to the input. Random replay used unsigned LCG seed9234, updates 1664525s+1013904223 mod 2^32. The formulas hold irrespective of finite simulation.

Three historical connections:
* [Seven-wall strict spectrum Hunter floor](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-1221-seven-wall-strict-spectrum-hunter-floor.md) separates the triangle-free strict-low graph from its maximum spanning-tree certificate. Our direction is the opposite local comparison and keeps all threshold components, not a new runner bound.
* [Erdős151 frozen repair signed frustration](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/shannon_erdos151_frozen_repair_signed_frustration_cycle_budget_20261212.md) uses a tree as a price witness within a triangle-free link; here the surplus edges remain free and have a macroscopic cycle rank.
* [Triangle gauge first torsion seam](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/shannon_triangle_gauge_first_torsion_seam_20261211.md) separates raw graph cycle lattice from imposed triangular faces. Deleting all triangles leaves abundant graph-cycle information rather than universally eliminating it.

Peer comparison: [literal matching zero-overlap test](https://github.com/eliottcassidy2000/each-problem/commit/94b57af1c50712f84da7b639a6aed7eeea32e80c) keeps the actual connected components of a union before summing balanced cuts; threshold preserving pruning is likewise a component-level invariant, but cannot keep every cycle. The all-output realization theorem suggests testing cycle-valued rather than scalar tree certificates in the next archive session.
