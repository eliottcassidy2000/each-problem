# Regular spectral blindness persists at every order: exact fair-padding oscillation

Archive S139 [regular critical-circle family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/regular_spectral/REGULAR_CRITICAL_LINE.md) proves a one-parameter order-five isospectral weighted family with H oscillation t^4/27. Here we extend that actual regular family to **every order n≥5**, with exact normalized gap and an explicit reason that only one path-cover coordinate varies.

Fix t with 0<|t|≤1. Let A_t(x) be the archived five-vertex regular family. Its skew matrix K has support on the three marked coordinates and two outer vertices, K_i4=x_i,K_i5=−x_i,K_45=t, with Σx_i=t, Σx_i²=t². For each m≥0 append m fair vertices, with both arc weights 1/2 on every edge touching any new vertex, and call the result A^(m)_t(x). It remains regular because the skew extension is K⊕0_m and K1=0.

All members on the original x circle have the same full adjacency spectrum at order n=m+5:

    (n−1)/2,     −1/2 repeated n−3 times,
    (−1±i√3 t)/2.

Thus they share the finite critical line, reduced critical circle, functional equation, determinant data, and all-one resolvent. This follows by decomposing into the all-one line and its orthogonal complement, with the skew block of rank2 unchanged.

**The exact oscillation width of H, and of Δ, on this extended circle is**

    W_m = m!(m+1) t^4 /(27·2^m).

Relative to the fair-tournament Hamiltonian expectation n!/2^(n−1), this is exactly

    W_m/(n!/2^(n−1)) = 16 t^4/[27 n(n−1)(n−2)(n−3)].

In particular no finite n≥5 gains exact H reconstruction merely by attaching arbitrarily many completely fair vertices. The relative loss decreases at an explicit fourth-power rate rather than disappearing identically.

## Why all higher path-cover coordinates agree

For any weighted tournament T of order5, p_c is the weighted unordered path-cover sum into c nonempty paths, with each path weight the product of its directed arcs. On the archive's circle H=p_1 varies, while the total directed triangle weight τ is fixed by regularity and t.

The other coordinates are exactly

    p_2=15+6τ, p_3=25+2τ, p_4=10, p_5=1.

For p_2, partitions are 1+4 or2+3. The weighted OCF for order4 gives H=1+2 times the sum of its triangle weights, so summing over the five four-subsets yields 5+4τ (each triangle is counted twice). For a pair plus complementary triple, the pair has H=1 and the triple H=1+2τ_triple; summing gives 10+2τ. For p_3, partitions are 3+1+1 or2+2+1. The first contributes 10+2τ and the second has 15 pair partitions, all unit weighted H factors. The other entries follow from choosing the only pair or all singletons. Therefore the original spectral blindness is confined to p_1 on this circle.

## Exact fair-padding formula

Consider a Hamiltonian word on the n=m+5 vertices. Cut its original-vertex portions at the m exterior vertices, producing c nonempty runs on original vertices. Conversely an unordered cover by c original paths can be arranged in c! orders, choose c occupied gaps among the m+1 gaps of an ordered exterior permutation, and choose that permutation in m! ways. Every edge except the 5−c internal original path edges touches a new vertex and is fair. There are m+c−1 such edges. Hence

    H(A^(m))=m! Σ_(c=1..5) c! p_c binom(m+1,c) / 2^(m+c−1).

Here the convention binom(m+1,c)=0 outside range deals with m=0 as well. For two x values on the archived circle only p_1 differs, so

    ΔH^(m)= [m!(m+1)/2^m] ΔH_original.

The archived exact extrema differ by t^4/27 and are both attained on the circle. Because all determinant terms stay fixed at each n, their Δ oscillation is identical. This proves the claimed width and the normalized expression by cancellation of factorials. The result is about the specified weighted family, not maximum spectral blindness across all isospectral tournaments and not a counterexample to any Riemann-zeta conjecture.

## Distribution on the marked circle

If x is drawn uniformly by angle on the circle, write s_i=x_i/t=1/3+(2/3) cos(θ+2πi/3), i=0,1,2. Then s_1s_2s_3=(2/27)(cos3θ−1). This follows directly from the triple-angle identity or expanding the product. Hence the original H is its midpoint plus (t^4/54) cos3θ, and the extended H is its own midpoint plus (W_m/2) cos3θ. The normalized deviation has exactly the arcsine law: mean zero, variance W_m²/8, and CDF 1/2+arcsin(2d/W_m)/π for deviation d∈[−W_m/2,W_m/2]. This is a distribution induced by a declared uniform angular parameter on a concrete isospectral circle, not a random-tournament distribution.

Three archive joins: S136 homogeneous context tomography explains the cover coordinates, S132 pure-blue wrapper distribution distinguishes a specific class population, and S138 determinant-stability support conditions retain physical edge incidence. In the current family, fair padding creates a literal positive receiver for the hidden H coordinate at all orders. The prime and RH analogies remain typed finite spectral facts only.
