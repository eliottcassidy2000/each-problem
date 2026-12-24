# A stronger logarithmic triangle transversal bound via packing partition function

Pass 324, S309 (2026-11-13). Source [hypergraph seams and moving core](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session309_changing_module_returns_20261113/HYPERGRAPH_SEAMS.md), which bounds exceptional vertices by 3 floor(log_3 H) via a maximal triangle packing. We sharpen the number of vertices needed to make a tournament transitive to floor(log_2 H), and give a count-guided constructive certificate. No use of an undiscovered universal Hamilton-count decoder.

For any finite 3-uniform hypergraph E, let tau(E) be minimum vertex hitting set and Z(E)=sum over disjoint edge packings M of 2^|M| (include empty). Then
                  Z(E) ≥ 2^tau(E).
Proof by induction on vertex count. If every vertex has edge degree≤1, edges are disjoint and Z=3^{|E|}, tau=|E|. Otherwise choose a vertex v meeting d≥2 edges. Exact split by whether the packing omits v or uses the unique edge through it gives
 Z(E)=Z(E−v)+2 sum_{e∋v} Z(E−e).
Here deletion removes the specified vertices and all incident edges. tau(E−v)≥tau(E)−1, tau(E−e)≥tau(E)−3, by adding back the removed vertices to a cover. Induction yields
 Z(E) ≥ 2^{tau−1}+2d·2^{tau−3} ≥ 2^tau.
The argument works also if tau−3 negative, since Z≥1.

For a tournament T let E its directed-triangle hypergraph. The established odd-cycle packing formula H(T) is ≥Z(E), because the triangle-only packings are a nonnegative subset. A tournament is transitive iff no directed triangle, so the minimum feedback vertex set is exactly tau(E). Therefore
       tau(T) ≤ floor(log_2 H(T)).
Since H is always odd, H≥2^{tau}+1 if tau>0. At H=63 this permits at most5 exceptional vertices, versus maximal-packing budget9; at H=27 it permits at most4 versus9. It bounds the **minimum** transitive-spine exceptional set, not the size of every maximal packing's union.

## Actual deletion certificate

The same argument can produce a hitting set by recursive counts in T. For vertex v on d≥2 triangles, odd-cycle packing formula split at v gives
 H(T) ≥ H(T−v)+2 sum_{triangle e∋v} H(T−e),
since packings where v lies on some longer odd cycle are additionally nonnegative. If every displayed remaining count were greater than H(T)/2 (single deletion) or H(T)/8 (triangle deletion), the right side would exceed H(T) for d≥2. Thus some actual 1- or 3-vertex deletion reduces H by at least 2 per deleted vertex in multiplicative budget. Recurse. If all triangles disjoint, delete one vertex from each triangle and stop; product budget costs at most log_2 H by H≥3^number. This is an explicit count-guided feedback set with total deletions ≤log_2 initial H. It is not a resource-efficient way to compute H or an exact-count neutral return. No hidden arithmetic rounding is needed.

## Finite control

All 33,867 labelled boards through six vertices: enumerate directed triangle masks, literal hitting sets and Hamilton counts via independent subset DP. Every bound holds. Minimum observed H at tau=1,2,3: 3,9,45 (scope n≤6 only). No assertion that base2 is optimal for actual tournament triangle hypergraphs; e.g. disjoint triangles attain base3 and there is additional weight from longer odd cycles. This proof uses a general hypergraph partition-function inequality, not the claim every abstract hypergraph is realizable.

Historical cross-links: S309 weighted hypergraph seams and switching-ready vertices; S303 disjoint triangle-peel capacity; S302 exact ladder seed price; S294 positive odd-cycle packing / contextual valuations; S307 symmetry budget. Strong exceptional-set certificate becomes tighter, but its profile and order still need physical retention when constructing a return. Chan–Pak remains open.