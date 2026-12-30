# Exact minimum circular near-pair count: packing discontinuity at the regular polygon (S549o)

Transfer 1848, [Oracle S549o](https://github.com/eliottcassidy2000/math/commit/f8e5b03e962e83b7d3535d0acd1fc4b65c90f6d9). Archived Lean proof of near-pair uses Dirichlet boxes. Its geometric inference to antipodal ties is not valid. We instead extend the geometric near-pair conclusion to an exact all-order extremum.

For n≥3 and m distinct points on the unit circle, let E_n(m) be the minimum number of unordered pairs at circular distance strictly less than 1/n. Let T_j(m) be the number of edges in the disjoint union of j cliques with sizes as equal as possible, allowing empty cliques. In particular, writing m=aj+r with 0≤r<j,
T_j(m)=j a(a−1)/2+ra.

**The exact law is E_n(m)=0 for m≤n, and E_n(m)=T_(n−1)(m) for every m>n.** Thus for n+1≤m≤2n−2 the minimum is m−n+1 (not merely m−n); at m=2n−1 the minimum is n+1. The change at m=n is singular: exactly n mutually separated distinct sites at threshold1/n must be a regular n-gon, but one extra site forces at least two short pairs.

## Proof

Use the graph G on the m circle points with edges defined by strict circular distance<1/n. Any independent set of size n has cyclic gaps ≥1/n, hence all equal exactly1/n; larger independent sets impossible. If m≤n use m equally spaced points (with the single-point and empty cases immediate).

If m>n and α(G)≤n−1, Turán's theorem for the complement, which has no clique of size n, gives |E(G)|≥T_(n−1)(m). This lower bound is attainable with n−1 tiny clusters of balanced sizes centered at equally spaced points: their center separation 1/(n−1)>1/n allows positive sufficiently small radii making within-cluster distances strictly below threshold and all cross-cluster distances strictly above. Distinct sites can be chosen inside each small cluster, and no independent set of size n occurs.

If α(G)=n, an independent grid is regular. Each site outside that grid lies strictly between two grid sites and is at circular distance<1/n from exactly those two (all other grid sites are farther than1/n). Removing the grid therefore removes precisely 2(m−n) edges. Conversely adding a regular grid to any distinct residual configuration, rotating it to avoid coincidences, creates exactly this many cross edges and no internal grid edges. Thus the **exact recurrence** for m>n is
E_n(m)=min(T_(n−1)(m), 2(m−n)+E_n(m−n)).

We now show the first branch is always optimal for m>n. Put s=m−n. If 1≤s≤n−2, T_(n−1)(n+s)=s+1≤2s. If s=n−1, it is n+1≤2(n−1). If s=n, it is n+3 (also valid n=3, giving6), ≤2n. For s>n induction gives E_n(s)=T_(n−1)(s). Using the discrete increment T_j(i+1)−T_j(i)=floor(i/j),
T_(n−1)(s+n)−T_(n−1)(s)
 = Σ_(i=s)^(s+n−1) floor(i/(n−1))
 ≤ n(2s+n−1)/(2(n−1)) ≤ 2s
because s≥n and n≥3 (equivalent to n(n−1)≤2s(n−2)). Thus even the exact-grid branch cannot improve the balanced cluster construction. This completes induction.

**Extremal graph types.** Unless the exact-grid branch ties the cluster bound, equality forces the graph to be the balanced union of n−1 cliques by the equality case of Turán. The base comparisons give grid ties only at m=n+1 for any n≥3, and additionally (n,m)=(3,5),(3,6); for s>n the last bound is strict. At m=n+1 a grid plus one point gives P3 and isolated vertices. At n=3,m=5 the two residual points must be independent and occupy distinct grid intervals; the near graph is P5. At n=3,m=6 the residual independent triple is itself a regular triangle, giving C6. In each exceptional case the balanced clique graph is still attainable. This classifies abstract extremal graph types, not their metric realizations.

At n+1 through 2n−2 another sharp construction uses n−1 gaps of length1/n, and r=m−n+1 isolated short gaps each1/(nr) separated by long gaps, yielding exactly r near pairs. At m=2n−1 use n−1 long gaps and n short gaps of1/n², one adjacent pair of shorts and the rest isolated; exactly one extra nonadjacent near pair yields n+1. Verified these explicit cyclic gap constructions by exact modular pair enumeration for all n=3,...,30 and m=n+1,...,2n−1 (434 cases). The general cluster construction proves the full law independently.

This gives a sharp combinatorial circular strengthening of the archive's near-pair pigeonhole, linking the tournament odd-cycle packing/Turán complement viewpoint, the regular polygon rigidity from S547, and the physical versus scalar gap register of S548o. At the strict threshold a near pair is not an antipodal tie, and no observer-specific LRC theorem follows.
