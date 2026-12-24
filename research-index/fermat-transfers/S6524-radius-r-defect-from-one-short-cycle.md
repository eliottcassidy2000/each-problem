# One short cycle gives a universal marked Moore-route energy floor

Chronological transfer S6524. [Pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_zero_set_centered_pythagorean_20261201/README.md).

The archived exact radius-r defect uses W=Σ_{j=0}^r P_j(A), with nonbacktracking route count including the null walk. Each row sums to Moore order n, so F=W−J has zero row sum and all negative entries equal −1. Let G contain a simple cycle of length g≤2r.

If r<g≤2r, from each cycle vertex exactly 2r−g+1 other cycle vertices have both cycle directions of length ≤r (clockwise distance a runs g−r through r). Each corresponding F entry is ≥1. In every such row the total absolute negative mass equals the positive mass and its squared energy is at least twice that positive unit count. Therefore ||F||²_F≥2g(2r−g+1).
If g≤r, each other cycle vertex has both directional routes, and the original vertex has two full cyclic routes in addition to the null walk. Per cycle row the positive mass is ≥(g−1)+2=g+1 and positive squared mass ≥(g−1)+4=g+3. Equal negative mass gives row energy≥2g+4; hence ||F||²_F≥2g(g+2).

These bounds require only one marked cycle, not that cycles be disjoint. At r=2, g=3 yields12 and g=4 yields8, consistent with the source's exact triangle-square load, though weaker than its nonzero-degree general gap. At arbitrary radius, F≠0 iff some cycle has length≤2r: any repeated nonbacktracking route either repeats a vertex internally (cycle of length≤r), or two distinct simple routes to the same endpoint form a cycle in their union of length≤2r. Conversely a short cycle yields the row witnesses just proved. This makes a local necessary and sufficient obstruction to the exact zero detector, without estimating global D(d,r) more sharply or resolving a missing Moore graph.
