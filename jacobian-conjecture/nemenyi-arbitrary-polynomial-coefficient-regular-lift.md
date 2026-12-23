# Regular parameter lifting for every polynomial coefficient A(y)

Source [S120 regular parameter lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/jacobian/REGULAR_PARAMETER_LIFT.md). That theorem classifies P_t=t y^m x+B(y). We extend the classification to arbitrary nonzero A in K[y], K of characteristic zero, with full regularity in t and fixed response R(T). This is a restricted Poisson-bracket image theorem, not a general Jacobian conjecture solution.

## Classification

For P_t=t A(y)x+B(y), let J be the ideal of R∈K[T] for which {P_t,Q}=R(P_t) with Q∈K[t,x,y] and {P,Q}=P_xQ_y−P_yQ_x.

If A is a nonzero constant:
* B is nonconstant linear: J=K[T].
* B is constant beta: J=(T-beta).
* Otherwise: J=0.

If A=a(y-alpha)^m, a≠0, m≥2, alpha∈K:
* B constant beta: J=(T-beta).
* B=beta+c(y-alpha)^s with c≠0 and positive s|m−1: J=((T-beta)^((m−1)/s)).
* Otherwise J=0.

For every other A (including a nonconstant linear A or a polynomial with two distinct roots over an algebraic closure), J=0. In fact such an A does not admit any nonzero fixed response even on the generic fibre.

## Rational primitive obstruction

Work over K(t,y) in coordinates P_t,y; differentiation at fixed P_t gives {P_t,Q}=t A(y) ∂Q/∂y. Since x=(P_t−B)/(tA), Q is polynomial in P_t with coefficients rational in y,t. A nonzero coefficient of R in the differential equation shows that 1/A has a rational primitive F over K(t). It also has one over K: specialize the finitely many rational coefficients in t at a K-value avoiding poles (K infinite). Conversely whenever F'=1/A,

    Q=R(P_t)F(y)/t + H_t(P_t), H_t ∈ K(t)[T],

is the general generic solution in these coordinates.

We now classify rational primitives of inverse polynomials. Over an algebraic closure, if A is nonconstant, F has no pole except at roots of A. A pole of F of order d differentiates to a pole of order d+1, so simple roots of A are impossible. Write the number of distinct roots as r≥1, multiplicities m_i≥2, M=sum m_i. Then F has denominator degree D=sum(m_i−1)=M−r. As F' = 1/A has order M at infinity and M≥2, F tends to a finite constant there, and F−F(infinity) vanishes to exact order M−1 (characteristic zero). A nonzero rational function with denominator degree D cannot vanish at infinity to order >D. Hence M−1≤M−r, so r=1. Unique root alpha belongs to K (the coefficient of y^(m−1) in monic A is −m alpha). Thus A is a translated pure power of order at least two; its primitive is F=−(y-alpha)^(1−m)/(a(m−1)). Constant A has F=y/a.

This is the key extra gate: even two high-multiplicity poles cannot have all their residue obstructions disappear simultaneously. No cancellation of formal local logarithms is assumed.

## Regular-lift criterion for nonconstant B

If Q is polynomial in x,y,t, the generic expression forces R(B)F(y) to be a polynomial in y, by reading its x⁰ coefficient: H_t(B) is polynomial in y. All higher x-terms of R(P_t)F(y) are polynomial, since A F is polynomial. The first term's t^(-1) leading coefficient is R(B)F(y)≠0. In the other term no nonzero polynomial h(P_t) can lose its leading t-order at t=0, since h(B)≠0 for nonconstant B. Thus H_t has minimal coefficient order exactly −1 and cancellation requires R(B)F∈K[B]. Equivalently F∈K(B), with R(T)H(T)∈K[T] for the unique H∈K(T) with F=H(B).

Conversely if F=H(B), and R H=G is polynomial, then

    Q=[R(P_t)F(y)−G(P_t)]/t

is polynomial: the x⁰ coefficient cancels identically, all higher terms contain t and factor A F, and the bracket has the desired fixed response. Thus J is exactly the denominator ideal of H.

For constant A, F=y/a; F∈K(B) forces deg B=1 by the degree of rational composition (or Bezout and polynomial degree), giving H polynomial. For pure-power A, put d=m−1. Membership F∈K(B) implies (y-alpha)^d∈K(B), hence in K[B] by coprime numerator/denominator substitution. Differentiating shows all roots of B' equal alpha. Consequently B=beta+c(y-alpha)^s with s|d. H is a nonzero constant times (T−beta)^(-d/s), proving the displayed ideal.

## Constant B boundary

At t=0 P_t is constant, so R(beta)=0 is necessary. In the allowed A cases A F is polynomial and Q=A(y)x F(y) supplies exactly {P_t,Q}=P_t−beta, by the generic formula. Multiplication by polynomial functions of P_t gives all multiples. This also covers constant A without invoking any nonconstant-B Laurent argument.

## Cross-index and test examples

A=(y−1)^4(y+1)^4 has no rational primitive for 1/A: its hypothetical F has denominator degree 6 but decay order7. No nonzero generic response exists, independently of B. A=(y−2)^7 allows B=3+5(y−2)^2 with generator (T−3)^3, but not B=3+5(y−2)^4. A=2 and B=y^2 fails regular lifting, despite generic polynomial solutions. These examples isolate generic fibre versus regular family, not a statement about arbitrary two-variable polynomial maps.

Three archive roots: S119 cyclic weighted cokernel retains the ordered marked right-hand side rather than just determinant; S102 singular Pfaffian interior keeps the radical port; S77 factorial-filtered observer tracks the actual integral denominator. Here the missing degree at infinity gives a one-unit obstruction for each additional pole. It is comparable to the full-projective missing-degree tariff (not an identity between those problems): a finite chart's apparent compatibility is not enough until the infinity seam is included.
