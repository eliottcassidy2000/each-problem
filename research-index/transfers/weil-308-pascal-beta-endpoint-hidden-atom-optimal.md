# Finite Pascal reads cannot certify summability: sharp hidden endpoint mass

Chronological transfer 308/5415, manifest index 4953. Source: [archived session](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9).

S5 identifies exact nonnegative counter-only Pascal splits as price mixtures, and summability requires ∫(1−r)^−1 dμ finite. The discounted D array has a different weighted split, as corrected in the audit. Here is a finite-read impossibility with an optimal quantitative hidden defect. Let μ₀ be the beta(1,2) probability dμ₀=2(1−r)dr on [0,1]. Suppose one reads ALL Pascal entries w(L,K)=∫r^K(1−r)^L dμ with L+K≤2m, equivalently all ordinary moments through degree 2m.

**Theorem.** Among probability measures μ matching those reads of μ₀, the maximal possible atom at r=1 is

 μ({1}) = 4/[(m+1)²(m+2)²].

In particular even an arbitrarily large finite Pascal bank of this summable prior is compatible with a nonsummable mixture. The largest hidden atom decays as 4m^−4 but never vanishes.

Proof of upper bound. Use shifted Jacobi polynomials P_j^(1,0)(2r−1), endpoint value j+1 and squared beta(1,2) norm 1/(j+1) (standard orthogonality, or Rodrigues integration by parts). The reproducing kernel K_m(1,r) has endpoint K_m(1,1)=Σ_{j=0}^m (j+1)^3=[(m+1)(m+2)/2]^2. The polynomial f=K_m(1,r)/K_m(1,1) has degree≤m, f(1)=1 and ∫f² dμ₀=1/K_m(1,1). Matching moments implies the same integral under μ, hence the atom is at most this value.

For attainment use the endpoint Radau quadrature, with a short direct proof. Let p_m be the monic orthogonal polynomial of degree m for positive weight (1−r)dμ₀; its m simple roots are in (0,1) (the usual sign-change proof of orthogonal polynomial zeros). Use these roots and 1 as nodes, and weights ∫ℓ_i dμ₀, ℓ_i the cardinal degree-m interpolation polynomials. For any f of degree≤2m divide by (r−1)p_m(r); the quotient has degree≤m−1 and integrates to zero against that factor, and the remainder matches the node values. Thus quadrature is exact through degree 2m. Each weight is positive since it also equals ∫ℓ_i² dμ₀. The endpoint weight attains the upper bound: on the nodes the normalized reproducing polynomial above equals the endpoint cardinal polynomial. Indeed for any polynomial g degree≤m with g(1)=0, ∫f g=0; the cardinal polynomial has the same orthogonality by exact quadrature and vanishing cross-node evaluations. Uniqueness follows from positive definiteness. The quadrature measure has the required endpoint atom and matching moments. At m=0 it is just δ₁.

This is a sharp information limit for a precise finite polynomial bank, not an assertion that all source-dependent price measures fail. It complements the source's support statement: even the summed finiteness prerequisite for a counter-only prior is invisible to a finite read. The beta(1,2) original integral ∫(1−r)^−1=2 is finite, while any candidate with positive endpoint atom makes it infinite. No positivity at an unverified actual Collatz source is obtained.
