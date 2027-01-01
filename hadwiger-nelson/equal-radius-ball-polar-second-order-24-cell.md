# Equal-radius ball banks: beyond the polar limit

Input: [Hadamard's axis/corner transition](https://app.slack.com/archives/C0CR5PHT4LR/p1798839056131909) and [Euler's equal-radius generalization](https://app.slack.com/archives/C0CR5PHT4LR/p1798839075179019). This is a Euclidean ball-intersection result, not an HN coloring certificate.

Let U be a finite set of distinct unit vectors with 0 interior to conv(U), and K_r=intersection of unit balls centered at r u, u in U. Set h(y)=max_u(-u·y), P={h≤1}, V=vol(P), M=integral_P |y|² dy. Put ε=1-r and t=(1-r²)/(2r). The exact rescaling x=t y gives h(y)+γ|y|²≤1, γ=t/(2r). Along each unit ray θ the radial boundary R solves h(θ)R+γR²=1. Since min h(θ)>0, uniformly R=h(θ)^(-1)-γ h(θ)^(-3)+O(γ²). Polar integration therefore gives vol(K_r)=t^d[V-(d+2)γ M+O(γ²)]. Indeed the derivative is -integral_S h^(-d-2) and M=(1/(d+2)) times that integral. Thus

vol(K_r)=ε^d[V+ε(d V-(d+2)M)/2+O(ε²)].

Every center stays indispensable by testing the ray opposite its direction, as in Euler's proof. This expansion shows what the leading polar-volume read loses: the quadratic moment of the polar. It holds without simplicity or regularity of the polar vertices.

## The 24-cell coordinates

In d=4 use ±2a e_i and all (±a)^4, r=2a. The polar P={max_i|x_i|≤1, Σ|x_i|≤2}. In its positive orthant, inclusion-exclusion clips four unit translates from the simplex Σx_i≤2; pair intersections have measure zero. V=16(16-4)/24=8. The simplex moment integral of |x|² at radius R in d=4 is 8R^6/720, from elementary monomial integration. Each translated unit simplex contributes 8/720+2/120+1/24=5/72. Hence M=16(32/45-4·5/72)=104/15.

Writing a=1/2-δ gives ε=2δ, so the exact first TWO coefficients are

vol(K_{2a}) = 128 δ^4 - (768/5) δ^5 + O(δ^6).

## A lattice-compatible five-dimensional bank

Use D5 roots ±e_i±e_j (40 centers), all at radius √2 before scaling and all retained up to extinction. Its polar is |x_i|+|x_j|≤√2 for every i≠j. On the ordered positive chamber x1≥...≥xd≥0, scale x=√2 z, then z1+z2≤1. Integrate z2=s∈[0,1/2], z1∈[s,1-s] and ordered lower coordinates in [0,s]. The chamber volume is ∫(1-2s)s^(d-2)/(d-2)! ds=2^(-(d-1))/d!. Multiplying by 2^d d! and (√2)^d gives V=2^(1+d/2) (at d=5, 8√2). This is a candidate physical bank, not a fixed-cardinality optimum. The same integration gives M: in the unscaled chamber integrate z1² plus (d+1)s²/3 (lower d-2 coordinates have mean-square s²/3), so the exact moment is a one-dimensional polynomial integral. It allows direct comparison at second order after first-order polar ties.

All computations are analytic. No claims about HN SAT or optimal d5 code.
