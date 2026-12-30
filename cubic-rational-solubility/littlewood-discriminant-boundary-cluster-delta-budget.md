# Boundary clusters preserve the full twelve-node discriminant delta budget

2026-12-30. Extends [the transverse line/conic gate](https://github.com/eliottcassidy2000/each-problem/commit/221c33e4fb06037a0e7c4340e1425f77175e3f07). The previous geometric incentive for factoring the base discriminant required all twelve outside nodes to lie in the invertible critical-section open. That assumption is unnecessary for the delta budget: boundary clusters cost at least as much delta as the number of ordinary parent nodes in the cluster. This is a geometric statement, not descent of the resulting components to the marked field.

**Theorem.** Keep the actual marked conjugate-triple norm-trace chart
    F(x,z)=N_K(x)+Tr_K(x q(z))+c(z)
of an ordinary isolated-node cubic fourfold, with K/E a cubic field and the three geometric q_i smooth conics. Assume c≠0 and the common base of all q_i and c has no curve, the other cases already giving an E-line in the marked-triple compiler. Let
    D(z)=c(z)²+4N_K(q(z)).
Then D is a nonzero reduced plane sextic, and for every geometric point z of the base, the local delta invariant δ_z(D) is at least the number of ordinary parent nodes projecting to z from outside the marked norm plane. In particular a fifteen-node parent gives a reduced sextic with total delta at least twelve and therefore at least three geometric components. Some component is a line or a conic. We do not claim that an individual such component is E-defined or satisfies the earlier quotient-divisibility gate.

## 1. Local equations and scope

Extend scalars to an algebraic closure of E, and use the split form
    F=x1 x2 x3+x1 q1(z)+x2 q2(z)+x3 q3(z)+c(z).
Any outside node has nonzero base coordinate z, so dehomogenize one base coordinate to 1. Work in the resulting two local base variables, with all q_i,c read in that affine chart. The singular equations are
    xj xk=−qi,
    x1 dq1+x2 dq2+x3 dq3+dc=0,
    F=0.
The differential equation is on the two-dimensional affine base; the remaining projective derivative follows by Euler. Every q_i is a smooth conic because the marked vertex is ordinary (the other block of its Hessian is the norm's two-variable product). Hence dq_i is nonzero at its zeros.

The previous note proves that D is reduced under the stated finite-common-base and c≠0 assumptions: a repeated component in the open where all q_i c are nonzero gives a positive-dimensional singular locus by the critical-section derivative identity. A repeated component on the boundary lies in c=0 and some q_i=0, hence the smooth irreducible conic q_i divides c. Galois transitivity forces either three distinct conics dividing a cubic, impossible, or a common conic factor, excluded. The same argument excludes D identically zero (the open is dense and would give a singular curve). Thus local delta invariants are finite.

We use the following elementary local rank-one fact. If a reduced plane curve germ has quadratic term a u², a≠0, solve its u derivative formally for the critical u=h(v) with h(0)=0. Translating and absorbing a formal unit gives a formal germ u²+g(v). Reducedness implies g≠0. If m=ord_v g, then δ=floor(m/2): after absorbing another unit this is u²+v^m, two branches with contact m/2 if m is even, or one branch with semigroup ⟨2,m⟩ if odd. These standard normalization computations also apply to nonconvergent formal series in characteristic zero. In particular lower bounds for m give lower bounds for delta. If the quadratic coefficient has rank one and the germ is singular, m≥3.

## 2. Invertible critical points

If x1x2x3=n≠0 then all q_i and c are nonzero, c=2n, and x_i=−n/q_i. Thus at most one parent node projects to z. The x-Hessian determinant is 2n, so the implicit elimination of x gives the local reduced equation c−2√(−Nq) on the branch through the parent point. The other factor of D is a unit. The parent ordinary Hessian makes the reduced two-variable quadratic nondegenerate; hence D has an ordinary node and delta one. This is the previous open argument.

## 3. Exactly one x-coordinate zero

By relabeling take x1=0, x2=b, x3=d, with b d≠0. Then q1=−bd≠0 and q2=q3=c=0. Set a=dq2, a'=dq3, γ=dc. The parent equations read
    b a+d a'=−γ,
    b d=−q1.
There are no other kinds of parent nodes above this same base point: q1≠0 forces x2x3≠0, and q2=q3=0 forces x1=0. The covectors a,a' are nonzero.

If a,a' are independent, the differential equation determines b,d uniquely. The quadratic part of D at z is
    γ²+4q1 a a' = (b a−d a')².
It is nonzero and rank one; D is singular, so delta at least one. This prices the unique possible parent node.

If a'=λ a, λ≠0, then the differential equation gives b+λ d=μ for a fixed μ, and the product equation yields at most two solutions. The rank-one quadratic above is still nonzero at any ordinary parent node: the x-Hessian is of rank two with kernel vector (0,b,−d); its coupling to the base variables is b a−d a'. If this covector vanished the full affine Hessian would have a nontrivial kernel, contradicting ordinariness. Thus b−λ d≠0 at an ordinary solution (in particular the product/sum quadratic has distinct roots).

Take formal base coordinates u with linear part a and v tangent to a=0. Both q2,q3 and c have linear part proportional to u, hence restrict at u=0 to order ≥2 in v. Consequently
    D(0,v)=O(v⁴),
    D_u(0,v)=O(v²).
The rank-one quadratic is a nonzero multiple of u². The critical series u=h(v) solving D_u=0 has order ≥2, and Taylor substitution gives D(h(v),v)=O(v⁴). The rank-one normal form has m≥4 and delta ≥2. This bounds the entire possible two-node cluster even if only one solution is present.

## 4. All three q_i zero (finite common-base points)

The remaining possibility is q1=q2=q3=0, hence all pairwise products xj xk vanish and c=0. Each parent node has at most one nonzero x-coordinate. If all x_i=0, its x-Hessian block is zero and its coupling to the two base variables is a 3×2 matrix. Some nonzero x direction annihilates this coupling, so the five-variable affine Hessian is singular. This cannot be an ordinary node.

For a remaining parent node with x_i≠0 the equation is
    x_i dq_i+dc=0.
Because dq_i≠0 at a conic point, dc≠0 for any such node. There is at most one node for each i, and a node exists precisely if dq_i is proportional to dc: then its unique nonzero scalar x_i satisfies the differential equation, the x-derivatives already vanish and F=0. (We only count the actual nodes under the ordinary-parent assumption.) Let k∈{1,2,3} be their number. Equivalently exactly k of the three q_i have tangent covector proportional to dc at the base point.

Use local formal coordinates u=c and v transverse, possible since dc≠0. Along u=0, each of those k forms q_i has order at least two in v; the others have order at least one. The discriminant is literally
    D(u,v)=u²+4 q1(u,v)q2(u,v)q3(u,v).
Its quadratic part is u². We have
    D(0,v)=O(v^(3+k)).
In differentiating the product once in u, the least possible remaining order is obtained by deleting one of the order-two factors:
    D_u(0,v)=O(v^(k+1)).
This estimate is valid even if some restriction is identically zero. The critical series h solving D_u=0 therefore has order ≥k+1. Taylor expansion yields
    D(h(v),v)=O(v^min(3+k,2k+2)).
For k=1,2,3 these lower bounds are respectively 4,5,6. By the reduced rank-one normal form, delta is at least respectively 2,2,3, in every case at least k. This prices all common-base clusters.

There are no other cases: when any x_i is zero, the equations for the pairwise products force either exactly one x_i zero (two q_i zero and the third nonzero) or at most one x_i nonzero (all q_i zero). Base points without parent nodes require no contribution.

## 5. Global arithmetic scope

The marked norm plane itself has only the three marked possible singular points, since its cubic restriction is the product of three distinct coordinate linear forms and its plane singularities are exactly the three vertices. Every other node projects to the base, and the cases above show
    sum_z δ_z(D) ≥ #outside ordinary nodes.
For a reduced plane sextic with r geometric irreducible components, the normalization exact sequence gives
    sum δ = 10+r−1−sum genera.
Hence twelve outside nodes force r≥3. If none of the components is a line, degrees ≥2 with total six force exactly three conics. The line/conic factor bank is therefore genuinely relevant even without any assumption about invertible projection of the twelve outside nodes.

The following remain unproved: an E-defined component of degree at most two, or another usable field-degree descent; the regular quotient condition c/q on it; a selector guaranteed to produce a rational point. A factor supplied over a further extension cannot be counted as E-defined. An actual E-line, if obtained, still uses the prior quintic-line converter only when [E:Q]=5. The delta inequality is geometric and needs no speculative arithmetic hypothesis; it gives neither a point-from-index-one theorem nor an unrestricted primitive-recursive cubic solver.

Three distinct archive analogies: [deletion and hidden coimages](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a) motivates retaining cluster sizes rather than counting distinct projections; [rank-two port tests](https://github.com/eliottcassidy2000/each-problem/commit/b36705cba2b1118a8d1b285b913ffda02c9b0e55) motivates checking the actual kernel coupling; [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) motivates the critical series beyond the visible quadratic.
