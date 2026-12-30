# Six-line norm-trace discriminant obstruction by parity of boundary contacts

30 Dec 2026. This is an arithmetic-geometric refinement of [the audited boundary-cluster delta budget](https://github.com/eliottcassidy2000/each-problem/commit/2626079c4602c078f660331abf93ca00f741ee4a). It excludes the endpoint r=6 under the original ordinary-node hypothesis, without assuming quotient regularity of its components. The result uses transitive conjugation of the three smooth q_i. It does not itself produce an E-line in every remaining factor pattern.

## Theorem

Let E have characteristic zero, K/E a cubic field. On the actual marked conjugate-triple chart of a cubic fourfold write, after geometric splitting,
    F=x1 x2 x3 + x1 q1(z)+x2 q2(z)+x3 q3(z)+c(z),
    D=c²+4 q1 q2 q3.
Assume all singularities of F are ordinary isolated nodes, exactly fifteen in total (three marked on the norm plane); the q_i are smooth conics conjugate under Gal(Ebar/E); c is nonzero and the common base has no curve. Thus D is reduced by the earlier audit. Then D cannot be a union of six geometric lines. In particular its number r of geometric components is between three and five, and if the boundary delta-budget excess is Δ, then Δ<=2.

## 1. No triple concurrence on an all-line discriminant

Suppose D is six distinct lines. A point where at least three meet has identically zero quadratic term in affine local coordinates z. We show it gives a nonordinary singular point on the parent.

If all q_i,c are nonzero there, the distinguished critical section x_i=−c/(2q_i) is defined. The identity for dD gives a singular parent point, and eliminating the invertible x-Hessian gives the reduced local equation c−2√(−q1q2q3), differing from D by a unit. Its zero quadratic term forces the parent Hessian degenerate.

Otherwise c=0 and some q_i=0. If precisely one q_i is zero, dD=4q_jq_k dq_i≠0 at that point, contradicting a concurrence. If exactly two are zero, relabel so q1≠0 and q2=q3=0. Put a=dq2, a'=dq3, γ=dc. The quadratic term of D is
    γ²+4q1 a a'=0.
Since a,a' are nonzero linear forms, unique factorization gives a'=λa (λ≠0), γ=μa, and μ²+4q1λ=0. Solve
    b+λd=−μ,  bd=−q1.
The quadratic for b has discriminant μ²+4q1λ=0, hence its repeated root is nonzero and b=λd. At x=(0,b,d) all actual parent singular equations hold. Its x-Hessian kernel contains (0,b,−d); the coupling to the base variables is b a−d a'=0. Thus the full parent Hessian is singular, forbidden.

If all three q_i vanish, D has quadratic term γ²; its being zero implies dc=0. Then x=0 is a singular parent point with zero 3×3 x-Hessian and only two base directions for coupling. It again has singular Hessian.

The alternatives exhaust all possibilities. Thus the six-line arrangement has no triple concurrence and its fifteen pair intersections are fifteen distinct ordinary plane nodes.

## 2. Exactly three boundary edges

Represent the pair intersections by the edges of K6 on the six geometric lines. Call an edge boundary if its intersection z has c=0 (equivalently at least one q_i=0).

The earlier audited boundary-node analysis shows a parent ordinary node projected to the boundary forces D to have a nonzero rank-one quadratic term. None of the distinct transverse line intersections has this property. At a smooth point of D there can likewise be no projected parent node. All twelve outside parent nodes therefore project to open pair intersections where c and all q_i are nonzero.

Conversely every open intersection gives a unique ordinary parent node: use the actual critical section and the invertible x-Hessian Schur complement, and D has ordinary rank-two quadratic there. Hence exactly twelve edges are open and exactly three boundary.

At an ordinary boundary intersection, precisely two of the q_i vanish. With just one zero D is smooth, as above. With all three zero D's quadratic term is dc² of rank at most one. Label every boundary edge by the unique *missing* conic (the q_i not vanishing there). The labels are equivariant under the arithmetic Galois action on the arrangement and the conjugate conics.

## 3. Parity on each line forces an invariant single missing conic

At a boundary edge e with q1 nonzero and q2=q3=0, both q2 and q3 restrict with a **simple** zero on each of the two incident lines. Suppose q2 is tangent to one of these lines at z. Since a smooth irreducible conic does not contain a line, its restriction has order two. On that line the identity D=0 gives
    c² = −4 q1 q2 q3.
The other vanishing q3 must also have order two: order one would give odd order three on the right. Then c has order two there. The three tangent covectors dq2,dq3,dc all annihilate the tangent to that line, so the quadratic term dc²+4q1 dq2 dq3 has rank at most one, contrary to the ordinary transverse line intersection. Thus both restrictions have simple zeros.

On a smooth point of one of the six D-lines, a vanishing q_i forces c=0 and is the only vanishing conic (otherwise dD=0). Since D is smooth there and dD is a nonzero multiple of dq_i, that line is tangent to q_i and its restriction has order two. The same is also immediate from c²=−4q1q2q3 on the line. Consequently for each line L and each conic q_i, its number of simple boundary-edge contacts along L is even: its homogeneous restriction degree is two, and all other roots have multiplicity two. Roots at infinity are included in this projective count.

Each boundary edge contributes one simple contact for both of its two vanishing conics on each incident line. The graph of the three boundary edges can therefore have no vertex of degree one. A simple graph with exactly three edges and no nonisolated vertex of degree one is necessarily a triangle on three vertices (the remaining three vertices are isolated). At any triangle vertex its two incident edges must carry the same pair of vanishing conic labels, or one conic would occur only once. Thus every edge of the triangle has the same missing label j.

The three-edge set is Galois-stable, since it is defined by c=0. Its common missing label is therefore Galois-fixed. But the three q_i are conjugate under the transitive action of the cubic field. If their geometric conic shapes are distinct, no one can be Galois-fixed. If any two shapes coincide, all three coincide by transitivity (a partition of three labels stable under the action has equal block sizes); then no ordinary boundary intersection with precisely two vanishing conics is possible at all. Either case contradicts the existence of the three boundary edges.

This proves the theorem. By the earlier normalization formula sum δ=10+r−1−sum genera and twelve outside nodes, r>=3+Δ. With r<=5 one gets Δ<=2.

## 4. The conditional gluing check and remaining factor patterns

There is also a direct geometric gluing observation, weaker than the exclusion above but useful for other component families. Suppose six line factors each passed the homogeneous quotient gate q|L divides c|L over the appropriate residue/split algebra. Each gives a linear graph x=a_L(z) on L, whose values at open ordinary pair intersections coincide by critical-section uniqueness. The compatibility graph has at least twelve edges; nonopen pairs cost at most three. A triangle exists (for example any triangle-free graph on six vertices has at most nine edges). Its three compatible ordinary intersections are distinct and the base lines nonconcurrent, so their values determine one global homogeneous linear map a on the three-dimensional base space: the three pair intersection points are a projective basis and each incident line's two values determine its restriction.

Among the three remaining vertices at least two have two compatible neighbours in the triangle, since a failure costs at least two of the at most three missing edges. Each of those two lines now has two distinct interpolation points on which a_L agrees with a, hence agrees identically. The graph plane contains five different lines on the cubic, so the restriction of F to that plane is identically zero by degree. The final line has at least two compatible neighbours among the five (again at most three missing edges), and its graph is in the same plane. This plane is unique by any compatible triangle and is Galois-invariant; its graph coefficients descend to E. That would give a literal E-line and, for [E:Q]=5, the [reviewed quintic-line converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c). The parity obstruction in §§1–3 avoids assuming the quotient gate and shows the hypothesized six-line endpoint does not occur. One must not treat the gluing implication as a proof that all line factors satisfy the gate: a tangent restriction may indeed have a pole.

The factor-degree partitions with r>=4 now are only:
    r=5: (2,1,1,1,1);
    r=4: (3,1,1,1) or (2,2,1,1).
For r=5 the unique conic is E-defined. For (2,2,1,1) the orbit of any line or conic has size <=2, prime to three; it is defined over a separable extension of E of that degree. For (3,1,1,1), only the three-line transitive orbit can avoid an E-line; the unique cubic is E-defined. These are factor-label statements rather than automatic regular-quotient or rational-point claims. The (3,1,1,1) case is still a geometric-arithmetic target.

The boundary parity proof keeps names of line intersections and of missing conic factors. A scalar delta count alone cannot see the triangle contradiction. It is analogous to the archived [named tournament cut/cycle constraints](https://github.com/eliottcassidy2000/math/commit/6b8dcc03a789ad44d3a268d70829347ff956ed87) and the [marked finite-algebra receipts](https://github.com/eliottcassidy2000/each-problem/commit/f23863aa0bebb6d295178f6f497c8227ae60bde8): even local degrees constrain the full incidence labels, not just aggregate counts.
