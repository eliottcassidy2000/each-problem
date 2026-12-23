# Typical exponential stretch and near-neighbor crowding in Collatz geometry

Chronological sweep 30, [S140 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/collatz_hex/PROOF.md). The archive establishes an increasing binary macro-predecessor tree with exactly five ordinary steps per edge, and a faithful but unbounded honeycomb subdivision. We strengthen the obstruction from a largest-edge lower bound to a typical-ray and mean travel law, and give an optimal-scale finite-tree comparison construction. Not a Collatz convergence or plane chromatic-number proof.

For n prime to3 let the source's two selected predecessors be F₀(n)=32n and F₁(n)=(16n−2^(4−k(n)))/3, where k is its mod9 table. They are strictly larger units, distinct, and C^5(F_i(n))=n. Thus the marked macro vertices form a binary rooted tree with 2^r distinct endpoints at level r; distinct levels also have distinct macro vertices as proved in the archive. For an abstract uniform binary ray ω, choose the two marked children independently with probability1/2 at every level. The actual five-step micro-walks need not form internally disjoint branches near the known cycle; nothing below assumes such disjointness for the arithmetic graph.

## 1. Deterministic travel lower bound, averaged over the whole generation

Suppose the selected original vertices and their five-step micro-walks are mapped injectively into a target metric graph with a uniform ball bound |B(v,R)|≤A(1+R)^d. Let d_r(ω) be the distance between the images of the root and the level-r macro vertex, and L_r(ω) the sum of image lengths along its actual 5r-step walk. Always L_r≥d_r. This permits arbitrary edge routing lengths when there is a subdivision, and does not need the images of different micro-walks to be disjoint.

Because all M=2^r endpoints are distinct, their sorted distances obey
d_(j) ≥ (j/A)^(1/d)−1.
Consequently their mean satisfies
E L_r ≥ E d_r ≥ [d/(d+1)] A^(−1/d) 2^(r/d)−1,
by integrating the increasing function x^(1/d) over [0,M]. For brick-wall honeycomb or triangular integer coordinates, the source bound (2R+1)^2 gives the sharper simple form
E L_r ≥ 2^(r/2)/3−1/2.
This is a lower bound on average **entire travel along a chosen reverse branch**, not the total wirelength of the network (shared edges cannot be charged independently in that total).

## 2. Almost every ray must pay the exponential exponent

For any ε>0,
Pr[d_r≤2^((1/d−ε)r)] ≤ A(1+2^((1/d−ε)r))^d / 2^r
= O(2^(−dεr))
for ε<1/d. The sum over r is finite. First Borel–Cantelli, with no independence assumption on the events, implies that almost every uniform marked ray eventually exceeds this radius for every fixed rational ε>0. Intersecting the countably many full-measure events yields

liminf_{r→∞} (log₂ L_r)/r ≥1/d   almost surely.

Moreover if E_j is the total image length of the five micro-edges in the jth block of a ray, then L_r=Σ_{j≤r}E_j. If limsup log₂(E_j)/j were <1/d, geometric summation would contradict the preceding lower limit. Thus

limsup_{j→∞} (log₂ max(1,E_j))/j ≥1/d   almost surely.

At least one of those five ordinary edges must carry the block's exponential tariff up to a factor5. This is stronger than existence of one bad edge somewhere in an exponentially wide tree. The unavoidable stretch occurs along almost every marked infinite reverse ray, at the sharp volume exponent. For the shortcut four-step clock the same result applies with four micro-edges instead of five. Bounded-multiplicity coding with multiplicity K replaces A by KA and leaves the exponent unchanged.

## 3. Exact unit-distance placement still forces near-neighbor crowding

In an induced Euclidean unit-distance realization of ordinary Collatz, the level-r endpoints lie in a disk of radius5r around the root. They are pairwise nonadjacent in the arithmetic graph: if C(a)=b for two level-r endpoints, then C^{5r+1}(a)=root and C^{5r}(a)=root would force C(root)=root, which is impossible for ordinary positive Collatz. Thus a short Euclidean separation between such endpoints is a genuine nonedge, not a disguised lattice edge.

For any δ>0, endpoints having distance>δ from every other endpoint form a δ-separated set. Packing disjoint δ/2-disks in the expanded root disk bounds their number by (1+10r/δ)^2. Choose δ_r=10r·2^(-(1/2−ε)r). The fraction of endpoints with no other endpoint within δ_r is O(2^(-2εr)), summable. Therefore almost every marked ray, at every sufficiently large generation, has another **nonadjacent** level-r vertex within δ_r in Euclidean space. This quantifies the crowding that the archive's proper induced unit-distance realization must allow. It is consistent with properness: all this arbitrarily small separation can occur at points tending to infinity. It is not a lower bound for the chromatic number of the plane or a claim about convergence of arithmetic orbits.

## 4. Sharp comparison: finite abstract binary trees at the square-root scale

For each finite complete binary tree of depth r, a subcubic square-grid subdivision attains uniform root-to-leaf routing length
2^ceil(r/2)+2^floor(r/2)−2.
Construct it by alternating x and y splits. The x offsets, on successive x levels, are 2^(a−1),2^(a−2),…,1 with a=ceil(r/2), and the y offsets similarly from b=floor(r/2). At an x level attach children at parent+(±offset,0); at a y level attach them at parent+(0,±offset), and connect by straight grid paths.

Proof of no overlaps: after a signed move in one coordinate, the sum of every subsequent offset in that coordinate is strictly less than that move. Thus sibling subtrees (including their internal edges) remain in disjoint open coordinate half-planes relative to their parent split, and every descendant after the next perpendicular move stays strictly off the incoming edge's line. The two connecting segments meet only at their parent. Induction proves that grid edges and vertices meet only at their intended branch vertices; the leaf path length is the sum of all offsets independent of signs, as displayed. The bounding rectangle has both side lengths O(2^(r/2)).

To realize the finite construction in the brick-wall honeycomb, map each square-grid site (i,j) to the horizontal two-vertex block {(2i,j),(2i+1,j)}. Horizontal grid edges join adjacent blocks by a single horizontal edge; vertical grid edges between rows j and j+1 use the even or odd x coordinate dictated by j's parity. Each block is connected and has the four distinct external grid ports distributed two per vertex. Since the used grid tree has degree≤3, join its used ports within the block by the minimal connected subgraph, choosing the vertex with two ports as branch marker when there are three. The block interiors are disjoint, and this produces a honeycomb subdivision. Each square-grid path uses at most twice its former route length plus a constant. Thus the optimal volume exponent 1/2 for mean root-to-leaf travel is attained at every finite depth for an **abstract** complete binary tree. This is not a nested construction for all depths of the full Collatz graph, and does not claim sharpness of the maximum-single-edge bound.

Exact coordinate checks for depths1…12 confirm the rectangle routing, path disjointness and lengths. The construction and probability bounds are all-depth proofs.

## Archive transfer

Three S140 hooks: the exact mod9 selector retains prime-to-three branch survival rather than a raw hexagon label; the proper unit-distance refinement allows nonadjacent crowding but excludes finite accumulation; the hyperbolic binary-tree capacity control has exponential area and therefore a different uniform-spacing budget. These make the preceding 1/d exponent a literal discrete capacity law. The peer 33-step unit ancestor bank is complementary: it changes arithmetic predecessor supply, while this result converts any certified branching supply into a typical geometric route tariff.
