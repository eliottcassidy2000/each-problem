# Exceptional five-cone frame: common-normal rank five forces apex span three

Scope: actual transitive fifteen ordinary-node parent, with the five-cone spread still under consideration (six rank-six determinant charts per contact). Uses the [faithful spread](https://github.com/eliottcassidy2000/each-problem/commit/421f5fc6cc144e4b3317473756a7dffbd4ce3607), [frame trichotomy](https://github.com/eliottcassidy2000/each-problem/commit/82cba99766e655f62e0a424d62d96a8f59367c8c), and separately [concurrent exclusion](https://github.com/eliottcassidy2000/each-problem/commit/1468e7fd70e36f2cda44dcedc5bc1238eb4a13c8). Let V be the rational linear span of the five geometric apices, U_i the three-dimensional image of the Hessian at apex i, U=sum_i U_i. These spans descend. No assumption of a rational section point is used.

## Rank-two polar obstruction

In fact the following general observation holds: on a cubic fourfold whose fifteen distinct ordinary nodes are a transitive Galois orbit spanning P^5, there is no nonzero k-rational vector c with Hessian rank at most two.

Indeed the directional derivative D_c F is a quadratic with Hessian H_F(c), by fully symmetric cubic polarization. It vanishes at all nodes, since they are singular. If the derivative is zero identically, the cubic is independent of one coordinate and its cone vertex [c] has multiplicity three, contrary to the hypothesis of only ordinary isolated nodes.

If it is nonzero of rank at most two, its geometric zero locus is one hyperplane or a pair of hyperplanes. A distinguished rational hyperplane containing any node contains all fifteen by transitivity, contradicting their span. If the hyperplanes are exchanged, either every node lies in their intersection or every node belongs exclusively to one of them, again by transitivity. In the latter case Galois symmetry exchanges the two exclusive sets, so the total number of nodes is even, contrary to fifteen. In the former case their span is at most P^3, also impossible.

The hypothesis that the actual fifteen contact nodes span P^5 follows directly from smooth rational normal quartic contact geometry: any five marks on a contact span its P^4, and the seven nodes outside that half-hyperplane cannot all lie in it.

## Application

If U is not the full six-dimensional dual space, its annihilator contains a nonzero rational vector c. For every apex v_i, H_F(v_i)c=0 because c annihilates the Hessian image. Polar symmetry gives H_F(c)v_i=0. Thus V is inside the kernel of H_F(c). If dim V>=4 then rank H_F(c)<=2, forbidden by the preceding argument. The known no-three-collinear rank-three-apex lemma forces dim V>=3, so necessarily dim V=3. Moreover H_F(c) has rank exactly three, and its kernel is exactly V.

Hence failure of the common normal spaces to span the ambient dual does NOT leave arbitrary frame-carrier rank cases: it forces ALL five cone apices into a rational projective plane, with no three collinear, and a precisely rank-three polar quadratic whose vertex plane is that apex plane.

If the annihilator of U had dimension >=2, apply the same reasoning to every nonzero rational c therein: H_F(c) induces an invertible symmetric ternary form on the same quotient by V. The determinant is a homogeneous ternary-form pencil determinant, an additional arithmetic constraint, not by itself a contradiction over k. In the actual frame the already established dimension bound on U is 5 or 6, so the rank-five branch has precisely one such c-line.

This excludes dim U=5 and dim V>=4, but not the remaining simultaneous dim U=5, dim V=3 branch or the rank-six frame. No claim of rational-point closure. A rank-three polar cone has a rational base conic point by the odd-degree node orbit whenever at least one node projects outside V; this alone gives no point of X.
