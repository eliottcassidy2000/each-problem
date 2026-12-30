# Transitive Petersen projection is injective and wholly invertible; only three conjugate conics

30 Dec 2026. Under the ordinary transitive fifteen-node, smooth-contact, stable marked triple, finite common-base and c≠0 hypotheses, assume the twelve outside nodes are themselves transitive under Gal(bar/E). This holds for the marked Petersen spread: A4 acts transitively on the twelve outside F4² vectors, as in [the actual concurrent example](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2). No concurrency of normal spaces is used below. E/Q has degree prime to3 and K/E is the cubic field of the triple.

Combine [the degree-three factor embargo](https://github.com/eliottcassidy2000/each-problem/commit/f8a51399eb58725e36a351c8859b063bb1bcb948), [the six-line exclusion](https://github.com/eliottcassidy2000/proven-conjectures/commit/0dff6d7940414a2eabbd5d5d9348f20ed6299ecc), and [the boundary delta budget](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2d628a15eb3).

## 1. Rule out the integral cubic times three lines

In this factor type the E-defined geometrically integral cubic C is invariant. The set of outside nodes projecting onto C is invariant, so by transitivity either all twelve or none do. The total sextic delta budget is at most 13. At any z receiving an ordinary outside node, D has multiplicity exactly two: invertible case ordinary node, one-zero case nonzero rank-one quadratic by the Hessian coupling, common-base case c_lin² with dc≠0. Thus a triple-component intersection cannot receive an outside node and costs at least three unmarked delta, exceeding the surplus at most one. In particular no intersection of two of the three lines lies on C. The delta sum on C is therefore at most 9+1=10 (pair intersections with the three lines plus its own genus defect). The delta sum off C is at most 3 (three line pairs). Neither can pay twelve actual outside nodes. This excludes this factor type.

Hence D is three smooth conics constituting a single transitive cubic orbit over E. Its total delta is exactly 12. Every counted node must consume precisely its budget, with no unmarked singularities or surplus.

## 2. Common-base triple clusters impossible by degree

The projection fibers of the twelve outside nodes all have the same size k by transitivity. The preceding delta argument gives k<=3. For k=3, there are four distinct common-base points, and at each all three q_i are tangent to c. If any q_i pair is distinct it would meet with multiplicity at least two at each of four points, contradicting their intersection degree four. Thus all three q_i are proportional. But their common smooth conic then meets c with multiplicity at least two at four distinct points, contradiction to degree six and the finite-common-base guard.

## 3. Dependent two-node clusters impossible: the bitangent triangle forces c=0

If k=2, exact delta budget and the local classification leave only the case of one x-coordinate zero and two q_i zero with proportional differentials (the common-base two-node cluster also impossible directly: its three q_i labels would be partly zero, and transitivity on nodes would require six such base points, containing twelve marked incidences; see the additional argument below). For the one-zero type, there are six base points; by the conjugacy of the q_i, each of the three pairs gets exactly two tangencies. The third q is nonzero at each. Hence q_1,q_2,q_3 are distinct smooth conics, each pair bitangent at two distinct points, and the three pair contact sets are disjoint. Every contact point satisfies c=0 and dc proportional to the pair differential (the parent singular equations).

A pair of bitangent nonsingular conics has a rank-one member in its pencil: on q_1 the other conic cuts the double of the divisor of the chord line through the two tangencies; therefore q_2=a q_1+ℓ² after allowing a scalar in the linear form over the algebraic closure. Likewise q_3=b q_1+m². The two covectors ℓ,m are independent, or all pair contacts would coincide. Since q_3−λq_2 is rank one for some nonzero λ, r=b−λa cannot be zero (otherwise a difference of two independent rank-one forms has rank two). Its kernel of dimension two must therefore equal span(Q_1^{-1}ℓ,Q_1^{-1}m). Applying the matrix to these two vectors proves ℓ and m orthogonal in Q_1^{-1}, with nonzero norms there. Thus a common congruence diagonalizes all three forms; by rescaling over the closure set
    q_1=x²+y²+z²,
    q_2=(a+1)x²+a(y²+z²),
    q_3=−(a+1)(x²+z²)−a y²,
with a(a+1)≠0. To see the last expression, scale q_2,q_3 to rank-one increments x²,y²; as their difference up to scalar has rank one, the x,y coefficients must cancel while the common z coefficient does not. This forces λ=−1,b=−a−1.

Let pure cubic coefficients of c be X,Y,Z for x³,y³,z³ and J its xyz coefficient. Vanishing at the six tangencies implies
    c|x=0=(y²+z²)(Y y+Z z),
    c|y=0=(x²+z²)(X x+Z z),
    c|z=0=((a+1)x²+a y²)(X x/(a+1)+Y y/a).
These restrictions determine every coefficient except J. At x=0 and y²+z²=0, the x-direction is tangent to q_1 and q_2. Hence dc proportional to the conic differential forces
    ∂_x c= a X y²/(a+1)+X z²+J yz=0
at BOTH points. Their difference forces J=0 and then X=0. At the two y=0 contacts the same evaluation gives −Y/a times z², forcing Y=0. At the z=0 contacts ∂_z c=Z(x²+y²) gives −Z/a times x², forcing Z=0. Thus c≡0, contradiction.

For completeness, if k=2 nodes project at a common-base point then all q_i vanish and exactly two have tangent differential proportional to dc. Since the cluster type is invariant, all six base points would lie on all three q_i. Two distinct conics cannot meet in six distinct points, so the q_i coincide; but then at every common-base point either all three (or none) are tangent to dc, not exactly two. Contradiction. Thus every k=2 type is excluded.

## 4. The remaining singleton clusters lie in the invertible open

Now k=1 and all 12 projections distinct. Since D is a union of three smooth conics, any singular point whose quadratic initial form is a nonzero square comes from two tangent smooth branches (or more branches, which only raises delta), and has delta >=2. Every boundary ordinary node has precisely such square initial form by the reviewed local equations; any mult>=3 also cannot host an ordinary node. The total budget is exactly twelve, so no outside projection is on the boundary. All twelve have q_i c nonzero and are transverse ordinary intersections of the three conics.

Consequently the discriminant graph is a bijection between the twelve outside nodes and the twelve pairwise transverse conic intersections, valid for the whole marked Petersen outside-transitive branch, not just the explicit concurrent parameter. This is a geometric rigidity theorem obtained by ruling out actual clustered alternatives; it does not imply that a conjugate conic descends individually to E (factor embargo says otherwise), nor produce a quintic line. It sharpens the target to the three-conic critical graph with twelve literal marked invertible intersections.

Three archive lenses: [Pythagorean parity and tangent structure](https://github.com/eliottcassidy2000/math/commit/3e38ac60b5960a20821b0209d91ea01b5b974c48), [named symmetric-square audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session197/symmetric-square-audit/SYMMETRIC_SQUARE_REVIEW.md), [overlap parity rather than scalar counts](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The true obstruction here is the contact derivative at both marked tangent points, not just the number of nodes.
