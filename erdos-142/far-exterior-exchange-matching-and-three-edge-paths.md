# Erdős #142: far exterior exchange is a weighted bipartite cut

Let A⊂[0,n] and B⊂(4n/3,∞)∩ℤ separately contain no nonconstant three-term AP. Assign nonnegative removal weights to A. All of B must be inserted. Define the forced old vertices

    F = { a∈A : a=2s−t for some s<t in B },

and on A\F put an edge a→b when a<b and 2b−a∈B. Then the exact minimum removal weight is w(F) plus the minimum weighted vertex-cover cost of this edge graph. The graph is bipartite; for unit weights its cost is its maximum matching size. Hence this physical multi-insertion problem is a single weighted bipartite cut after the forced deletions.

Proof: any mixed AP with two new vertices has its old vertex in F. Any mixed AP with one new vertex has it last, and is precisely an edge. If a→b→c, writing s=2b−a and t=2c−b gives c=(a+s+2t)/4>n. Thus no vertex has both an incoming and an outgoing edge. Even the raw, not yet forced-deleted graph has the canonical cut: tails a<2n/3 and heads b>2n/3. For the latter inequalities, a=2b−s≤2n−s<2n/3 and b=(a+s)/2>2n/3. The raw threshold cannot include equality: A={0,2,3}, B={4,6} gives a raw triangle at n=3. This particular triangle is removed by F={2}, so it is not a sharpness claim for the residual weighted-cut theorem.

## Exact pair cost

If B={s,t} and d=t−s, each vertex has at most one edge of each label. Edges along a path alternate labels. Moving two edges along the path shifts the tail coordinate by ±d, or the head coordinate by ±d/2, with the sign fixed once the starting shore and first label are fixed. Therefore any path of four edges places three distinct vertices of A in an AP. No cycle can occur either: a four-cycle is ruled out by the same nonzero shifts even if the first and last vertex hypothetically coincide; a longer cycle has a four-edge simple subpath. Components have at most three edges.

Write E for the number of residual edges, W for the number of vertices of degree two, and Q for the number of edges joining two such vertices. The exact unweighted cost is

    |F| + E − W + Q.

Indeed the cover contributions per path of one, two, three edges are 1,1,2. If d is odd each tail can use at most one label (only one midpoint is integral), so Q=0 and a single old head per nontrivial component suffices. A three-edge component is possible for even d: n=14, A={0,2,13,14}, B={24,26}; the residual path is 0–13–2–14 (or its reversal).

Under independent old-vertex deletion with probability p, the insertion success probability is exactly p^|F| times the product of the one-, two-, and three-edge factors 2p−p², p+(1−p)p², and 3p²−2p³ (condition on deleting F, then require a cover on each separate path).

## Replay and scope

Enumerated all AP-free A⊂[0,n] for 1≤n≤10 and all nonempty AP-free B of at most three points from the seven integers immediately above 4n/3. Exhaustive removal of old subsets independently agreed with |F| plus an augmenting-path matching on all 61,992 pairs, including 10,427 with forced vertices. On 24,108 two-site pairs the local expression |F|+E−W+Q also agreed.

This is the far-exchange counterpart to the earlier [blocker path and square law](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b): now one graph prices simultaneous insertions, and a nonzero two-edge translation prevents squares. The near-endpoint case is not handled. For an extremal parent A, any such B within [0,M] must satisfy |B|−|F|−ν≤r₃(M+1)−r₃(n+1); the theorem does not control ν for an advantageous B, and neither signed mean or the fixed-length asymptotic follows.

Archive cross-checks ([pinned session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md)): L32010–32015 uses a literal arithmetic phase progression inside an apparently more general folded cloud, analogous to following every other vertex of the alternating path. L51021–51027 distinguishes a parity bridge from robustness under removing a named site; here parity constrains the tail degree but the far cut handles both parities. L18463–18470 validates an interval-event product on fixed carriers; here exact deletion probabilities factor only after separating the forced sites and disjoint components.
