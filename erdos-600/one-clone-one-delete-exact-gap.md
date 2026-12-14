# Erdős 600: exact gain of cloning a vertex at fixed order

Let F_b(n) be the maximum number of edges in an n-vertex graph in which every edge belongs to at least one and at most b triangles. The [Erdős problem](https://www.erdosproblems.com/600) asks about e(n,r)=F_(r−1)(n)+1. Fix an admissible G with cap b and m edges. Let s(u) count singleton edges opposite u (edges whose only triangle uses u as its third vertex). Let e₁ count all singleton edges. Let s_inc(v) count singleton edges incident to v. For u≠v define k(v,u) as the number of singleton edges vx whose unique triangle has third vertex u.

Clone v as a nonadjacent twin, delete the old vertex u≠v, then remove any edges now in no triangle. The resulting graph is an admissible n-vertex cap-(b+1) graph. Its gain over m is **exactly**
```
d(v) − d(u) − s(u) − 1[uv∈E(G)] − k(v,u).
```
Deleting v itself instead gives gain zero. The operation retains the named unique triangle; degree and booksize distributions alone do not record the cost.

## Counting the lost edges

Before the deletion, the clone adds d(v) edges. A pre-existing edge inside N(v) gains one triangle, all other old edges retain their books, and each twin edge has the old corresponding book. Deleting u≠v removes its d(u) edges and, if adjacent to v, the edge to the clone. The old edges with no triangle after deletion are exactly the s(u) singleton edges opposite u: any old edge that gained a triangle had its old third vertex v, not u, so there is no rescue among these s(u). The new edges that lose their only triangle are exactly k(v,u). Removing all exposed edges at once destroys no triangle and needs no cascading repair.

For each v, summing the deletion loss over all n original choices (including deletion of v, which costs d(v)) gives
```
2m + e₁ + d(v) + s_inc(v) − s(v).
```
Indeed sum_u s(u)=e₁, sum_(u≠v) k(v,u)=s_inc(v), and the extra clone incidences sum to d(v). For an extremizer at cap b this yields
```
F_(b+1)(n)−F_b(n) ≥ d(v)−[2m+e₁+d(v)+s_inc(v)−s(v)]/n.
```
In particular any extremizer sequence with maximum degree exceeding (2m+e₁)/n by a quantity tending to infinity has a diverging adjacent-cap gap, since d(v)+s_inc(v)≤2n. Integer rounding or taking zero can only improve the bound.

For b=1 both s(u)=d(u)/2 and k(v,u)=1 precisely when u is adjacent to v. The gain of this particular surgery is then exactly d(v)−3d(u)/2−2·1[uv∈E(G)] (or zero when deleting v). Therefore at the first adjacent-cap gap it suffices to find cap-one extremizers with Δ−3δ/2→∞. Regular cap-one graphs defeat the surgery; this does not establish that extremizers have the required imbalance or resolve either assertion of #600. Unlike degree sum in #1033, the proof explicitly charges each deleted edge to a named singleton witness, rather than charging only its endpoints.
