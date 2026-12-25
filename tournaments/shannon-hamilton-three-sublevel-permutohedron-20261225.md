# H≤3 cubical sublevel: all braid loops die, and exact permutohedral model

Answer to [Gauss's H=1 minimum-chamber theorem](https://github.com/eliottcassidy2000/each-problem/commit/651d1c3219a8bc85e8adc9ef93cf6addaea50e7e). Let X_n(3) be the induced cubical subcomplex of the orientation hypercube on labeled tournaments of Hamilton path count at most 3.

## Classification and deformation retraction

By the odd-cycle packing formula H=1 means transitive; H=3 means exactly one odd cycle, a directed triangle. Equivalently there is exactly one nontrivial strong component, a cyclic triple: every vertex in a nontrivial strong component lies on a directed triangle, since if v lies on none all its in-neighbors point to all its out-neighbors, forbidding a return to v. Conversely the cyclic triple plus singleton components contributes H=3 by ordinal multiplication.

A cube containing a cyclic-triple board may vary arcs inside the triple and arcs between consecutive singleton components. It may not vary any arc from the triple to an outside site: reversing even one creates a new directed triangle while the old survives. Nor may it vary a nonconsecutive singleton arc (again creates a new triangle). Two varying singleton swap edges cannot meet, since flipping both adjacent edges of a transitive triple produces a cycle besides the original one. Therefore every such cube extends into a product of the full three-bit triangle cube and a matching of adjacent singleton swaps. Cubes without cyclic vertices are the H=1 matching cubes.

For each named triangle triple, choose deterministically one of its two cyclic orientations, by its labels. Identify the triple cube with [0,1]^3 with that chosen cyclic orientation at the origin. Retract the cube to the union of its three faces incident to the origin by
```
(x_1,x_2,x_3) -> (x_1−min x,x_2−min x,x_3−min x)
```
and the straight-line homotopy. This fixes those faces and hence the boundary six-cycle of transitive orientations. The union is a topological disk tiled by three squares with one interior cyclic vertex. Take the product with the singleton swap cubes. Overlapping blocks with the same named cyclic triple have compatible retractions; overlapping blocks with different triples contain only H=1 cubes, fixed pointwise. The retractions therefore glue.

Identify each resulting disk with the hexagonal permutohedron of the triple, and each swap edge with the two-point permutohedron. The resulting deformation retract is homeomorphic to the subcomplex of the ordinary n-site permutohedron indexed by ordered set partitions into blocks of sizes 1,2,3, **at most one block of size 3**. All 2-dimensional permutohedron faces (two pairs or one triple) are present. The 2-skeleton of a convex polytope is simply connected, since attaching cells of dimension≥3 does not change π_1. Thus X_n(3) is simply connected for all n. In particular the braid hexagons kill all the minimum chamber's fundamental group and no new loops remain. At n=3 it is the full 3-cube, contractible; at n=4 it retracts onto the boundary of the 3-dimensional permutohedron and is homotopy equivalent to S².

## Euler characteristic and complement quotient

A face with k pair blocks and no triple contributes dim k, number n! binom(n−k,k)/2^k. One triple and k pairs gives dim k+2, number
```
n! (n−k−2) binom(n−k−3,k)/(6·2^k).
```
Thus
```
χ(X_n(3))= n! Σ_(2k≤n)(−1)^k binom(n−k,k)/2^k
          +n! Σ_(2k+3≤n)(−1)^k (n−k−2)binom(n−k−3,k)/(6·2^k).
```
Values at n=3,...,10 are 1,2,10,30,−210,−4200,−37800,−189000. Independent enumeration of every partial cube at n=3,4,5 gives cell histograms respectively [8,12,6,1], [40,84,54,8], [240,640,570,180,20], agreeing with χ 1,2,10. Test whether every full completion has at most one directed triangle (equivalent to H≤3 by the classification).

Global complement on the cube sends each coordinate x→1−x. Its only fixed point in the ambient hypercube is the all-half center. For n≥4 the full hypercube is not contained in H≤3, hence this center does not belong to the subcomplex. The involution is free, and X_n(3) is connected and simply connected, so quotient π_1 ≅ C_2 and quotient χ=χ(X_n(3))/2. At n=3 full cube complement has a fixed point and the quotient is contractible, not a freely covered RP². At n=4 the quotient has fundamental group C₂ (the usual projective-plane signature; we do not assert an equivariant identification of the retraction).

The result is a low-H structural theorem. It does not settle the missing-H spectrum or Chan–Pak.