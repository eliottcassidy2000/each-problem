# Transfer 2267: exact gap envelope of a marked round tournament

Source [mac-mini S7-angleE, HYP-2605](https://github.com/eliottcassidy2000/math/blob/3fb67ed99d46b572e2bdcf8e4a542629498e2302/07-reflections/the-lrc-residual-is-a-round-tournament-event.md) calls the 1/7-gap event a scale-local sink in the winding tournament. The metric qualification is essential: even the entire named tournament plus cyclic order loses angular gaps. We compute exactly what its geometry-free shadow can certify.

## Closed marked realization polytope

Fix a cyclic order of k≥2 labels, choose a root, and label them in that order 0,...,k−1 in this paragraph. Assume the marked round tournament is realized by distinct, non-antipodal points. Orient edges by clockwise displacement <1/2 (reversing the source convention globally if necessary). Take lifts x0=0<x1<...<x_(k−1)<1, with pair conditions for i<j:

* if i→j, x_j−x_i<1/2;
* if j→i, x_i−x_j<−1/2.

The closure P of the marked realization region is the polytope given by replacing these strict inequalities, including the order and wrap inequalities, by weak ones. In fact any point satisfying the weak system is approximated by mixing it with a strict realization. The polytope is bounded.

Every vertex of P has all coordinates in (1/2)Z. At a vertex the graph of tight difference inequalities must connect all coordinates to the fixed root: otherwise translate an unattached component by ±ε, preserving tight constraints and all slack constraints for sufficiently small ε, contradicting extremality. Along any active path from the root each difference is an integer multiple of 1/2.

**Consequently every individual consecutive gap of every strong marked round tournament has supremum exactly 1/2 over strict realizations.** Its maximum on P is a half-integer, and positive because a strict realization exists. It is ≤1/2: in a strict realization, a gap >1/2 puts all the points in the complementary open semicircle, hence gives a transitive tournament. The weak closure cannot exceed this bound by density. The half-integer maximum is therefore 1/2; approaching it is possible by mixing with a strict point, but reaching it produces an antipodal pair. This refutes any hope of certifying a small maximum gap purely by the entire labelled strong board and order.

For the phase problem this does not mean the particular arithmetic one-dimensional orbit visits every geometric realization.

## Exact minimum and strict cutoff criterion

Add the inequalities x_(i+1)−x_i≤g and x0−x_(k−1)≤g−1. Take every difference constraint x_v−x_u≤w as an edge u→v. The edge weights are a+b g with a∈(1/2)Z and b=0 or 1. The root can be reset by translation. Feasibility is equivalent to every directed cycle having nonnegative weight: necessity is telescoping, sufficiency is the shortest-distance solution from an extra source with zero edges to all vertices.

All cycles with sum b=0 are nonnegative because the original realization exists. Thus the infimum of the maximum gap is

g_* = max_C (−Σ_C a)/(Σ_C b),

over simple directed cycles with Σ_C b>0. It belongs to [1/k,1], and its reduced denominator is at most 2k. It is a maximum on a finite set of rational candidates n/(2r), 1≤r≤k, and computable by binary search using Bellman–Ford without enumerating cycles.

The physical strict inequalities require one further criterion: a mixed weak/strict difference system is feasible iff it has no negative-weight cycle and no zero-weight cycle containing a strict edge. Necessity is direct; for sufficiency, decrease each strict edge by a common ε>0 smaller than every positive simple cycle weight divided by k. Then no cycle becomes negative. This also handles ties at g_*=θ, where the closed optimum alone does not decide actual attainability. For rational θ and integer scaled weights, multiplication by k+1 followed by subtracting 1 from each strict tariff makes this test exact.

A strict realization with all gaps <θ exists iff g_*<θ (mix a closed optimum with a strict realization). A realization with all gaps ≤θ requires the mixed-cycle test, which may reject equality.

## Why named long arcs individually are not enough

Let the nine circle phases be
(0,650,2367,4052,4541,5673,6199,7047,9818)/10001.
The shortest clockwise endpoint arc longer than 1/2 spans four consecutive gaps. Thus testing individual long arcs and the total sum yields only g≥max(1/9,1/8)=1/8.

But the directed constraint cycle

2→7→8→4→5→1→2

has weights 1/2,g,−1/2,g,−1/2,g, hence forces g≥1/6. A weak realization at g=1/6 is (0,0,2,4,4,6,8,8,10)/12. Thus g_*=1/6 exactly. This is a genuine multiway difference-constraint obstruction, not a statistic of the minimum long-arc length.

Even on one fixed arithmetic ensemble the marked board cannot read the exact event. For E={0,...,7}, x=3/25 and x=123/1000 lie in the same open half-circle breakpoint cell (1/10,1/8), so all named arcs and the circular order are identical. Their maximum gaps are respectively 4/25 and 139/1000, strictly on opposite sides of 1/7.

## Exact census on consecutive arithmetic ensembles

For E={0,...,k−1}, partition the phase circle at x=h/(2d), 1≤d≤k−1. On open cells all arc signs and circular orders are constant. At a rational midpoint compute the marked board, then apply the finite constraint-cycle test with θ=1/7, first with weak gap caps and then with strict caps. Every cell has a distinct marked register in this bank. The corresponding exact forced-gap measure and actual gap measure are:

| k | cells | forced >1/7 | equality-only net feasible | strict net feasible | forced-gap measure | actual μ_(1/7) |
|---:|---:|---:|---:|---:|---:|---:|
| 7 | 24 | 18 | 6 | 0 | 13/20 | 1/1 |
| 8 | 36 | 14 | 0 | 22 | 43/105 | 691/735 |
| 9 | 44 | 10 | 0 | 34 | 43/168 | 247/294 |
| 10 | 56 | 10 | 0 | 46 | 13/56 | 38/49 |
| 11 | 64 | 10 | 0 | 54 | 1/5 | 1381/2205 |
| 12 | 84 | 10 | 0 | 74 | 173/990 | 13823/24255 |
| 13 | 92 | 10 | 0 | 82 | 9/55 | 477/1078 |

Equality-only net feasible means the abstract board admits maxgap≤1/7 but never <1/7. For k7 the six such cells can realize an equally spaced heptagon; the actual arithmetic event nonetheless has measure1. For k8..13, no equality-only cells occur. The marked-board implication is strictly weaker than the actual gap read in every row. In particular at k8 it retains only 43/105 of phase mass although 691/735 has a large physical gap.

Exact replay: take the common denominator lcm(2,4,...,2k−2), sort all endpoint multiples, and at the midpoint use integer coordinates modulo twice that denominator. Add all k(k−1)/2 semicircle edges, k order edges, and k gap edges. For θ=1/7 multiply every tariff by14, then by k+1, subtract 1 for strict edges, and test by k relaxation passes from all-zero initial distances. A strict relaxation in pass k implies a negative cycle. Count cells by the two tests and add their actual widths. For actual μ partition at h/d and (7h±1)/(7d) for the same differences; direct rational midpoints then read the literal maximal consecutive gap. This is a 400-cell finite census of the genuine marked phase registers, not a random graph model. Independent replay confirmed all 400 cells, minimum-gap histograms, forced masses, strict feasibility, and the explicit nine-site cycle witness.

Archive links: [exact anchored-sector clock](https://github.com/eliottcassidy2000/each-problem/commit/5614fac449e057c912176153bf5d3d99b8a8d2e5), [physical seven-sector translation observer](https://github.com/eliottcassidy2000/each-problem/commit/4a6e1649085ca8c907ce0d8d0b7ba4f1fedc8425), [saturated relation lattice](https://github.com/eliottcassidy2000/each-problem/commit/a1f378b87ecb70f00716ff75ca1618fc9a92f969). The proof identifies the missing geometric register; no unconditional sector cap, LRC or Hamilton extremal result follows.
