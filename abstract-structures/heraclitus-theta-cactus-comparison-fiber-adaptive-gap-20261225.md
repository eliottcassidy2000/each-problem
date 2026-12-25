# Theta and cactus comparison fibers: exact hindsight versus adaptive query cost

25 Dec 2026 — pure graph/box-slice mathematics. Motivated by the source reading of public notes/000001-threshold-ml-dsa/designs.md L76–150, which distinguishes globally combined mathematical restrictions from separate local checks, and by Gauss's [uniform forest tariff](https://github.com/eliottcassidy2000/each-problem/commit/591a40145c88f290885e4496c28882e2d655ad4f) and Lagrange's instance-specific residual circulation observation. The note below is about bounded integer edge flows on elementary graphs, not about cryptography, protocol construction, implementation, security, or secret recovery.

## Finite comparison model
A finite graph with a chosen reference edge orientation has a bounded integer value z_e on each edge, 0≤z_e≤u_e, and prescribed divergence at every vertex. Reveal a single edge value per query until the feasible vector is unique. There is no query cost for ordinary mathematical deductions. A hindsight certificate is a set of queries that uniquely identifies a particular feasible realized vector; adaptive minimax cost is the worst number a policy must ask without knowing that vector.

On a connected cactus (every edge belongs to at most one simple cycle), choose any feasible baseline. Every feasible difference is a linear combination of the signed cycle vectors, each with integer coefficient. This follows either by removing one named edge per cycle and using the fundamental-cycle basis, or directly by bridge conservation. Because cycles have disjoint physical edges, each coefficient has an independent integer interval from its edge bounds. Thus knowing the baseline and capacities, the exact number of non-singleton intervals is both the adaptive minimax cost and the minimum certificate size for every realization. Query one edge of each such cycle. Without a read in a movable cycle, another coefficient value can be substituted independently.

## Theta graph has a sharp adaptive gap
Take two branch vertices joined by m internally vertex-disjoint paths, with m≥2. For fixed divergence, the difference between feasible integer flows is constant (or sign-adjusted constant) on each path. Parameterize each path by a scalar and intersect its edge bounds. Shift each non-singleton interval to [0,u_i], u_i≥1; singleton paths are removed. The divergence at a branch vertex becomes a single sum equation. The exact feasible parameter space is
  X={x∈Z^m : 0≤x_i≤u_i, Σ_i x_i=T}.
One read on any edge of path i reveals x_i. Assume 0<T<U=Σu_i; degenerate extreme slices have zero cost.

For a particular x, let z be the number of coordinates equal to 0 and f the number equal to u_i. If at least two positive-width coordinates remain unread, their slice is singleton iff the residual total is either 0 or the sum of their capacities. Proof: for an interior integer total, a transfer of one unit from a positive coordinate to a distinct nonfull coordinate is always possible. If no such distinct pair existed, a positive coordinate would have to be the sole nonfull coordinate and the other positive-width coordinates would have to be both zero and full, a contradiction. Thus the largest unread set that certifies x consists of either all zero coordinates, all full coordinates, or any single coordinate. The minimum hindsight certificate is exactly
  c(x)=m−max(1,z,f).

The adaptive minimax cost, by contrast, is **m−1 for every nontrivial slice**. Upper bound: ask m−1 distinct path parameters. Lower bound: whenever residual T is strictly between 0 and current total capacity and ≥2 paths would remain after the next query, the adversary can maintain an interior residual by choosing the queried value in
  [max(0,T−(U_rem−1)), min(u_i,T−1)].
This integer interval is nonempty from 1≤T≤u_i+U_rem−1 and U_rem≥2. A premature stop therefore leaves at least two feasible vectors. This holds for repeated or redundant edge queries as well, which can only hurt.

For example take m unit capacities and T=1. Every feasible table has certificate size one (read the sole one), but worst-case adaptive cost m−1. Under the uniform distribution on the m candidate tables, every optimal strategy is equivalent to asking distinct coordinates sequentially until the one is found or the last inferred. Expected cost is exactly
  (1+2+…+(m−1)+(m−1))/m=(m+1)/2−1/m.
Thus local certification and adaptive search differ by an unbounded factor even on a graph whose abstract cycle rank equals the adaptive tariff. The cactus case has no such gap.

## Tournament analogue and scope
For comparing outcomes on a named tournament subgraph, the residual-cycle argument explains uniqueness after reads, but not how many reads an adaptive observer needs before learning the appropriate residual orientation. The theta slice gives an exact finite benchmark that includes integer capacities and prescribed branch totals. It contains no inference about any real-world cryptographic data or system. The result is independent of the source's security models.
