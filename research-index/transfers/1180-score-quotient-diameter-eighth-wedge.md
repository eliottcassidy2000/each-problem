# Transfer 1180 — exact score quotient metric and its floor(n²/8) diameter

Source: [Opus March22 S186](https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f), pinned index 916. The archive distinguishes within-score simple edges from potential L1-distance-two class pairs but does not resolve what happens after the whole score fiber is collapsed. Here the score quotient itself has a sharp geometry, different from both the simple tournament metagraph and any one score fiber.

Define ℰ_n whose vertices are the feasible sorted tournament score sequences on n sites. Two distinct sequences are adjacent iff there is at least one ordinary physical arc flip between some representatives of their fibers. Then:
```
adjacency iff ||d−d' ||_1=2;
dist(d,d') = ||d−d'||_1/2;
diam(ℰ_n) = floor(n²/8).
```
The diameter is exact in the quotient and genuinely follows from the score constraints; it is not an asserted diameter of the unmarked tournament metagraph.

## A unit transfer is always liftable somewhere, not from every board

Align two feasible sorted scores as named vectors on the same n sites. If d'=d−e_u+e_v, take any T of score d. Vertices reachable from u in T form a set R with every arc from the complement directed into R. Thus d(R)=binom(|R|,2). If v were not reachable, d'(R)=d(R)−1, impossible for a feasible tournament score. So there is a directed path from u to v.

If u→v already exists, flipping it gives d'. Otherwise v→u and a shortest simple path u→…→v together form a directed cycle. Reversing that whole cycle preserves every named outdegree while making u→v. Flipping that now-available arc yields the desired one-step score transition from a possibly changed representative of d. Conversely a physical flip modifies two named integer scores by ±1; sorting is a contraction in L1 (monotone matching minimizes absolute distance), so two distinct sorted sequences must be distance 2. This proves the adjacency characterization.

There is also an exact named lift tariff: from a given T of scores d, the smallest number of physical arc reversals to realize d−e_u+e_v is the directed shortest-path length from u to v. The path reversal attains it. In any successful set of reversed arcs, orient those arcs as in T; their divergence (outdegree minus indegree) is +1 at u, −1 at v, zero elsewhere. The same reachable-set argument forces a directed u-v path using only this set. More generally for arbitrary feasible named target scores r, the exact distance from T to that score fiber is a minimum-cost integral flow on the directed arcs of T with capacity one and unit edge cost, divergence d−r. A target tournament gives a feasible flow; each integral feasible flow is its own reversal set. This gives a constructive optimization rather than merely a necessary inequality.

For the sorted quotient metric, choose representatives T,T' with named scores aligned in sorted order. Decompose the arcs on which they disagree (oriented as in T) into edge-disjoint directed paths from surplus-score sites to deficit-score sites and directed cycles. There are exactly ||d−d'||_1/2 unit paths; reverse them one at a time, leaving the cycles alone. Every intermediate named score is feasible, and each step is a valid score-quotient adjacency or a contracted step after sorting. This gives distance at most ||d−d'||_1/2, while the triangle inequality and the adjacency characterization give the lower bound. Therefore no extra step survives in the quotient distance.

## Sharp one-eighth diameter: the block-average proof

Use coordinates indexed i=0,…,n−1. All real nondecreasing score vectors under consideration satisfy the relaxed Landau inequalities
```
Σ_(i<j) x_i ≥ j(j−1)/2,  Σ x_i=n(n−1)/2.
```
The vertices of this convex polytope are exactly the vectors obtained by partitioning (0,1,…,n−1) into consecutive blocks and replacing each block by its mean. To see this, at a tight prefix j, subtract the preceding inequality and use the following inequality to get x_(j−1)≤j−1 and x_j≥j: the cut is strictly separated. Between consecutive tight cuts there are no other tight prefix inequalities. If two constant pieces have distinct values within such an interval, vary their common heights in opposite weighted quantities keeping their total fixed. Sufficiently small positive and negative perturbations preserve the strict order and all the slack inequalities, contradicting a vertex. Thus each interval must be constant. Conversely its constant average is determined by the tight endpoints, obeys all inequalities, and the corresponding equalities uniquely specify the vector, so it is a vertex.

Fix a subset S of r coordinate positions. For any such block partition ℒ define x^ℒ its averaged vector. A selected position i in a block trades height with unselected positions in the same block. Summing gives the exact signed-pair expression
```
Σ_(i∈S)(x_i^ℒ−i) =
 (1/2) Σ_(i∈S,j∉S) sign(j−i) · 1[i,j in same block of ℒ].
```
Proof blockwise: with a selected of b positions, the sum of selected indices relative to the block start is a(a−1)/2 plus the number of unselected-before-selected pairs. Subtract this from a(b−1)/2, the sum of the block means. The result is half (selected-before-unselected minus reverse pairs), as claimed.

For two partitions, subtract the expressions. Each named selected/unselected pair contributes at most 1/2 to the difference: its two block indicators differ by at most one. Consequently for any pair of real vertex vectors
```
Σ_(i∈S) (x_i−y_i) ≤ r(n−r)/2.
```
Since the functional is linear separately in x,y, the bound extends by convexity to all real sorted score vectors. Taking S={i:x_i>y_i} gives ||x−y||_1/2≤r(n−r)/2≤n²/8. Integer scores force the floor. This identifies exactly where the one-eighth factor enters: one half from a signed cross-pair, one quarter from the maximal bipartition size.

Attainment uses real tournaments, not a fractional score vector.
* Odd n=2m+1: the transitive sequence (0,…,2m) and regular constant sequence m attain m(m+1)/2=floor(n²/8).
* Even n=2m: take x from the initial block of odd length L, the largest odd ≤m+1, replacing its entries by (L−1)/2=s=floor(m/2), all remaining sites singleton. Take y=(0,m,…,m), averaging the last n−1 positions. All averaged blocks have odd size and are realized by regular tournaments; use an ordinal sum with the singleton positions. The positive difference mass is s at index 0 plus Σ_(i=m+1)^(2m−1)(i−m) (since L≤m+1). This equals floor(m/2)+m(m−1)/2=floor(m²/2)=floor(n²/8). The n=2 case has diameter zero.
For even n, transitive-to-nearly-regular distance is only m(m−1)/2, smaller than the diameter by floor(m/2). Thus the naive extremal choice of transitive versus balanced fails at even orders, while the correct extremizer is shifted block averaging.

## Exact checks and first lifting failure

Enumerate Landau sequences in sorted order through n=10 with prefix-sum feasibility pruning. Measure every pair and count L1=2 adjacencies:
```
[
  {
    "n": 2,
    "scores": 1,
    "diam": 0,
    "scoreEdges": 0
  },
  {
    "n": 3,
    "scores": 2,
    "diam": 1,
    "scoreEdges": 1
  },
  {
    "n": 4,
    "scores": 4,
    "diam": 2,
    "scoreEdges": 5
  },
  {
    "n": 5,
    "scores": 9,
    "diam": 3,
    "scoreEdges": 19
  },
  {
    "n": 6,
    "scores": 22,
    "diam": 4,
    "scoreEdges": 72
  },
  {
    "n": 7,
    "scores": 59,
    "diam": 6,
    "scoreEdges": 276
  },
  {
    "n": 8,
    "scores": 167,
    "diam": 8,
    "scoreEdges": 1055
  },
  {
    "n": 9,
    "scores": 490,
    "diam": 10,
    "scoreEdges": 4028
  },
  {
    "n": 10,
    "scores": 1486,
    "diam": 12,
    "scoreEdges": 15425
  }
]
```
The all-order proof did not require enumeration. The quotient adjacency does **not** lift from every representative. At five sites with lex upper-edge bit 1 meaning smaller→larger, masks 8 and 10 both have scores (1,1,2,3,3). The target (0,1,3,3,3) is a score neighbor (L1=2), reachable by a single flip from mask 10 but not from mask 8. This was checked by enumerating each physical arc reversal of all boards through order five. These are the same two nonconverse H=9 boards in [transfer 1170](https://github.com/eliottcassidy2000/each-problem/commit/46b047d6af9109e6da6577ba14c2daf744be9417). Thus exact score distance is not a graph reconstruction or a guarantee about every point of a fiber.

## Connections

* [Landau slack and graphic sequence merger](https://github.com/eliottcassidy2000/math/commit/6dffffd5a4b8b9c75a34762c273d94053e8de721) introduces the prefix score constraints. Here the tight-prefix equalities determine the block-average vertices, making the max-pair metric explicit.
* [One-eighth multiplication-table zero count](https://github.com/eliottcassidy2000/math/commit/4bbb881b6c9b621652d9ab4c3451bed249357616) has an independent sign-and-swap factor eight, whereas our same n²/8 scale is a signed pair sum with a balanced split; this is a structural comparison rather than an asserted map to factorization.
* [Fixed-path score feasibility by capacities](https://github.com/eliottcassidy2000/each-problem/commit/9a03b588b23261efaa32254b61360695c81b9a49) answers the inverse score problem inside a chart. The present min-cost reversal flow answers the different question of how far a given board is from a new named score vector; in each case all cut conditions are physical.

The peer's [signed marked-flip histogram tail](https://github.com/eliottcassidy2000/math/commit/56af6c6d92e075f5175e22e1b55e500fe022555d) describes how one arc changes the triangle score difference. Here the exact score-quotient metric describes what those local score transfers can achieve over many steps. The elementary block construction yields the one-eighth constant without making a conjecture about tournament H or ordinary Collatz.
