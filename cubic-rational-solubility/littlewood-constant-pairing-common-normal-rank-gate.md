# Constant mixed pairing map forces common norm and contact normals of rank at least two

2026-12-30. This is a conditional physical restriction downstream of [the transitive three-conic classification](https://github.com/eliottcassidy2000/each-problem/commit/1022a48f6b964e8b2166349e606efeaede968ca5) and [the rank-one mixed-contact grid](https://github.com/eliottcassidy2000/each-problem/commit/00b18b43710b57e2c44ce9d50851bd0f4ee7741b). It is not a point-descent theorem.

## Statement and physical guards

Keep the actual degree-five isotropic-spread chart with faithful A5/S5 action and stabilizer A4/S4, the ordinary fifteen-node parent, and the actual marked norm-trace coordinates
    F=x1x2x3+x1 q1(z)+x2 q2(z)+x3 q3(z)+c(z)
over a splitting field. Suppose the reduced discriminant is the three-conic case, with twelve distinct transverse invertible projected nodes.

Also assume the actual rank-six symmetric determinant chart for this SAME marked triple:
    F=scalar·det M+scalar'·h1h2h3
in a linear symmetric 3x3 matrix coordinate system, with three actual contact factors. Its twelve rank-one contact nodes partition into three 4-point blocks h_i=h_j=0 (each set is the intersection of two transverse smooth conics on the Veronese parameter plane, with the third h nonzero there), and the Galois action transports these physical marks equivariantly. These are the known smooth-contact chart guards, not a claim about an arbitrary rank-six matrix representation. In particular they must be checked for the chart to which the argument is applied.

For each unordered pair of discriminant conics p_i,p_k, the three q_j produce a named map from q labels to the three pairings of its four intersection nodes, by the rank-one difference grid. If this map is constant for one p-pair, it is constant for all three by transitivity. Then the two three-dimensional covector spaces
    U=span(x1,x2,x3),   H=span(h1,h2,h3)
satisfy dim(U∩H)≥2. This rank statement is independent of representative scalings and descends to E.

## 1. The contact blocks really match the discriminant blocks

There are two partitions of the twelve actual outside nodes into three blocks of four: their projected p-pair intersections, and the physical contact pairs of the determinant chart. Both are invariant under the marked-field stabilizer. The two partitions coincide by uniqueness of such a block system for the actual action.

In the A4 case the action on the twelve outside nodes is regular (as proved by the F4 spread stabilizer), so blocks of size four correspond to subgroups of order four. There is only the normal Klein group V4. In the S4 case the stabilizer of an outside node is a transposition (fixing the two named spread lines and one of the three nonzero vectors on the second line, as proved in the classification); a block of four corresponds to a subgroup of order eight containing that transposition, necessarily its unique Sylow-2 subgroup D8. To see uniqueness directly, the three Sylow-2 subgroups are stabilizers of the three unordered pairings on four labels; a transposition preserves exactly the pairing containing its two moved labels together. Hence there is a unique invariant four-block partition in either group.

Moreover the four actual rank-one matrices in a physical contact block are linearly independent: their four Veronese parameter points have no three collinear because each lies on a smooth conic. Take three of those points as a projective basis and the fourth with all three coordinates nonzero. The first three rank-one matrices are the diagonal axes, and the fourth has nonzero off-diagonal entries. Their four-dimensional vector span J is contained in ker h_i∩ker h_j and equals it, since independent contact factors impose two linear conditions. This uses transverse contact geometry, not merely a count of four points.

## 2. Normalize the four projected points and retain the selected pairing

Two transverse smooth conics p_i,p_k in P² have four points in projective general position; their ternary matrices can be simultaneously diagonalized over the closure. Indeed the pencil determinant has three distinct roots corresponding to its three rank-two singular members, so p_i⁻¹p_k is semisimple with distinct eigenvalues and admits an orthogonal eigenbasis for p_i. The four intersection points in these coordinates are represented by sign vectors (±a,±b,±d) with even sign parity, where all a,b,d are nonzero: the two independent diagonal equations in their three squares have a one-dimensional kernel with all coordinates nonzero by distinctness of the eigenvalues. These four representatives sum to zero and their only vector relation is this relation. Choose the scales of the four actual parent point representatives to have exactly these projected coordinates. This is possible because the projection is linear away from the norm plane and the projections are defined and distinct. Nothing here identifies numerical coordinate values without an actual normalization.

The rank-one grid writes q_j−β p_i and q_j−β' p_k as rank-one matrices. Their rank-two difference selects one singular member of the pencil. In the diagonal basis its kernel is a single missing coordinate axis. The two rank-one summands are independent (their difference has rank two) and each annihilates that missing axis. Thus q_j is block diagonal along the selected coordinate axis. In particular q_j has equal values at the two representatives in each selected pair of the four sign vectors: the pairing flips both remaining coordinate signs while keeping the missing axis sign, so every quadratic term of q_j is unchanged. This is exactly the pairing from the singular member's two factor lines, not a random equality of two evaluations.

If the q-to-pairing map is constant, all three q_j have equal values on each of the same two pairs of normalized projected points.

## 3. The common-normal rank implication

At the actual projected parent nodes the gradient equations give x_j x_k=−q_i(z), and all three x coordinates are nonzero by the invertibility theorem. On either selected pair of parent points, the three q_j values agree. Hence all pairwise products of the three x coordinates agree. Taking ratios r_i between the corresponding x coordinates of the two points gives r_i r_j=1 for all i≠j, so r_1=r_2=r_3=±1. The two x-vectors are therefore equal up to simultaneous sign.

The four actual points in this contact block consequently have x-image span of dimension at most two, one vector per paired group. Since those four points span J=ker h_i∩ker h_j, the linear map x:J→K (after splitting, to a three-space) has rank at most two. A nonzero linear combination of the x-coordinate covectors annihilates J. Equivalently
    U∩span(h_i,h_j) ≠0.
This holds for all three physical contact pairs by transitive transport of the constant map.

If U∩H had dimension one, its nonzero line would have to lie in all three pair planes span(h_i,h_j), whose triple intersection is zero since the h_i are independent. Therefore dim(U∩H)≥2. Independence of h_i is part of the actual rank-six chart guard (otherwise the three contact factors would not be a genuine three-dimensional normal chart; pair independence also follows from transverse distinct conics). This finishes the rank implication without assuming either full coincidence or diagonalizability of the original matrix chart.

## 4. Exact equivariance choices and comparison with the explicit concurrent Petersen normal form

For the A4 action, stabilizer of a p-pair is V4; it acts regularly on the four assigned nodes, trivially on their three pairings, and trivially on the three q labels. Thus equivariance alone permits all three-to-three maps for a fixed p-pair, with cyclic transport determining the other two. In particular partially collapsed maps are not ruled out by the group.

In S4 the stabilizer of a p-pair is D8, acting faithfully on the four assigned nodes: the point stabilizer is a noncentral transposition/reflection, with trivial core in D8. Its induced action on the three pairings has one fixed point and one swapped pair. Its action on the three q labels has the same orbit types, since both triples have the same normal V4 kernel in S4. Hence an equivariant map is either constant at the fixed pairing, or bijective (two choices for the swapped pair). In the constant case the preceding rank-two intersection condition follows.

For comparison, [Euclid's actual concurrent Petersen normal form](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2) gives p and q conics diagonal in a single coordinate system, and the rank-one correction of q_j relative to p_i is supported on coordinate j−i modulo 3 (the exact square-assignment table there). For a fixed pair p_i,p_k, their two corrections for q_j lie on distinct coordinate axes, so the selected rank-two pencil member misses the third coordinate. That missing coordinate cycles with j. Thus this particular explicit normal form lies on the **bijective** map branch, not the constant branch treated here. No contradiction with its higher-degree critical curves is inferred.

## Scope

An actual common-normal rank lower bound is a finite geometric restriction; it does not say that the common two-plane yields a rational line in X. In particular a common annihilator line of the two coordinate systems may still carry a nonzero binary determinant cubic. Further incidence or arithmetic is needed. This result is complementary to the [all-line trace-zero converter](https://github.com/eliottcassidy2000/each-problem/commit/f4297034dbe24977b0311f6b620ebbde57a40663) and the [complete component-field theorem](https://github.com/eliottcassidy2000/each-problem/commit/87a85064ae34a8c7117ed330ed003c6e524bd0b2); it relies on neither an unproved degree-three factor theorem nor a general quintic-point selection strategy.
