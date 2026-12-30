# Exact boundary singularity count of the inert ratio surface in every characteristic

Supplement [the noncritical fiber integrality theorem](https://github.com/eliottcassidy2000/each-problem/commit/12539fefa2df8943e79cb4e7c598695253806da8). Let F_r=Πx_i−rΠ(x_i+x_{i+1}) on sum x_i=0. For r!=0 every boundary singularity has at least two zero coordinates and two zero adjacent sums. This criterion is also sufficient, since both product gradients then vanish.

If exactly two x_i are nonzero, they are opposite and sum zero. Among the cycle edges at least one edge of the three zero sites has y=0; if the nonzero sites are adjacent their joining edge is also zero, and the two remaining zero-zero edges contribute further zeros. If nonadjacent there is only one zero-zero edge, and no adjacent nonzero pair. Thus precisely the five adjacent-support points qualify in every characteristic.

If exactly three x_i are nonzero, the two zero coordinates are either adjacent or nonadjacent. With adjacent zeros their connecting y is zero. Any additional zero y would have to join two nonzero coordinates that are opposite, forcing the third nonzero coordinate zero by the trace constraint. With nonadjacent zeros no y is zero except a possible nonzero-opposite edge, which again forces the third coordinate zero. Thus no exactly-three-support boundary point qualifies.

Support one is impossible, and support four/five cannot have two x-zeros. Thus the boundary singular locus as a reduced set consists exactly of the five points [e_i−e_{i+1}], independent of r and characteristic. These are all conjugated cyclically by the inert Frobenius, hence no boundary singularity is rational over the finite base field. The same argument works in characteristic two since the cancellation condition is still x_i+x_j=0.

At noncritical r these five are the ONLY geometric singularities. Their local Hessian types need separate computation; the statement does not assert they are ordinary. This is a precise singular-site budget for future point-count or resolution arguments.

## Local tangent cone
At p=[1,−1,0,0,0], use x0=1 and trace to eliminate x1=−1−a−b−c, with (a,b,c)=(x2,x3,x4). Then Πx has lowest term −abc (degree3). The adjacent sums are −a−b−c, −1−b−c, a+b, b+c, 1+c, whose product has lowest term (a+b+c)(a+b)(b+c) (degree3). The tangent cone is therefore the plane cubic
   −abc−r(a+b+c)(a+b)(b+c).
It is not a quadratic node. Its detailed type controls any resolution-based surface point bound; the local cubic cone has the same named product structure as the finite norm ratio.