# Hankel buffers: exact tail obstruction and a sub-square-root comparison

This extends the [first-changed-run computation](https://github.com/eliottcassidy2000/each-problem/commit/87c537ed13778e2bd2447fe00bdc2813974828d4) beyond one contact. Notation and inputs: Plasma [L3897](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g1_tower/L3897_variable_degree_contact/_proof.md), [L3898](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g1_tower/L3898_actual_bank_minor_chain/_index.md) and [L3899](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g1_tower/L3899_maximal_degree_shadow_quotient/_proof.md). We prove the comparison rather than inferring it from rank.

Use a fixed source f_j=η·2^{J_{j−1}}(2^{e_j}−1) as there, q=2/a, θ=−f(q) in Z₂, N=2n, H=N−1−m with m≥0 contacts and n≤H. Assume there is a nonzero (m+1)-row minor among

    V_j=(f_j,…,f_{j+m}),   1≤j≤s≤H.

This holds in particular if m+1≤s and the leading order-s Hankel determinant h_s is nonzero (take the first m+1 columns). Denote the valuation at 2 of one such minor by d. The metric ||z||_m is the minimum real lift length in the prescribed weights of L3897, Λ_m the complete odd-saturated integer image. Index zero refers to maximal degree at the SAME N.

## Exact two-local reduction

Let L be the Z₂-row lattice of V₁,…,V_H and set

    D=(q^m,q^(m−1),…,1),  B=Σ_{k≥0} q^k V_{H+1+k}.

For an integer pair z=(u,v) put E=−a^(m+1)(θu+v)/2^N. Then

    z∈Λ_m  iff  E∈Z₂ and E D − a^(−H)u B ∈ L.             (1)

Thus two elements of one finite quotient test the entire tilt. In fact (1) only needs B modulo 2^d, so at most d of its terms matter. For actual integer θ the tail can also be read by subtraction.

To prove it, reverse the coefficients as p_j=P_{H+1−j}, j=1,…,H+1. Contact and scaled error together read Σ p_j W_j=(0,…,0,E), where

    W_j=(f_j,…,f_{j+m−1},Σ_{k≥0} q^k f_{j+m+k}).

Indeed the m contacts remove all terms of Pf of degrees H+1,…,N−1; the remaining error starts at N. Also u=a^H Σ q^{H+1−j}p_j. The coefficient vectors e_j−q e_{j+1} and e_{H+1} form a unimodular basis over Z₂; only the last contributes to u. Their W-rows are V_j T and B T, where T maps a row (x₀,…,x_m) to (x₀−qx₁,…,x_{m−1}−qx_m,x_m). The latter identity follows by telescoping. Multiply through by T⁻¹; the last unit vector becomes D. This proves (1) by Smith reduction (integer intersection with the 2-adic image is odd saturation).

Consequently

    2^d Λ₀ ⊆ Λ_m ⊆ Λ₀,                                  (2)

because 2^d Z₂^{m+1}⊆L, E is integral on Λ₀ by the endpoint congruence, and extension from H to H+1 by dividing the same polynomial by a preserves image, contact and real norm.

**Exact stabilization.** If J_H≥d then every later V_j belongs to L, so B vanishes in the quotient. In this case

    Λ_m={(u,v): θu+v=0 mod 2^(N+R_m)},
    R_m=v₂δ_{m+1}(V)−v₂δ_m(V truncated to its first m columns),

where δ denotes the maximal-minor gcd on rows 1,…,H, and δ₀=1. Indeed multiplying L by T projects to the same first-m lattice as L itself: the new generators there are the forward differences U_j−q U_{j+1} of the original m-column rows. With all later rows included, summing with weights q^k recovers each U_j. Lattices here are closed. Now take the kernel of that coordinate projection: its last-coordinate ideal has valuation given by the displayed index difference. This is exactly the order exponent of D modulo L. In particular the additional precision is fixed for every fixed m once one pivot block exists and J_H grows past its valuation. A non-eventually-periodic run tape has J_H→∞ and cofinal normal orders by the [recurrence argument](https://github.com/eliottcassidy2000/each-problem/commit/87c537ed13778e2bd2447fe00bdc2813974828d4).

Both pieces in (1) matter before stabilization: x₀=493 at n=2,m=1 has a tilted index 256 with just seven true bits.

## Simultaneous archimedean comparison

Suppose S_j=Σ_{i≤j}|f_i|q^i ≤ C(j+1)^C for all j. Constants below may depend on a and C, not on m,s,N. We claim

    ||z||₀ ≤ ||z||_m ≤ 2^{O((m+1)s)} |z|₂,
    |z|₂ ≤ N^{O(1)} ||z||₀,                               (3)

where |·|₂ here denotes **Euclidean** length over R.

The first inequality is degree extension. The last follows from the endpoint evaluation columns (1,F_{j−1}), F_k=Σ_{i≤k}f_i q^i, and Cauchy–Schwarz. For the middle inequality, in weighted variables x_j=2^{H+1−j}a^{j−1}p_j the columns of (u,v,contacts scaled by 2^H) are

    C_j=(1,F_{j−1}, q^{j−1} f_j,…,q^{j−1} f_{j+m−1}).

The differences C_j−C_{j+1} for the m+1 pivot indices have first entry zero; after dividing by q^{j−1} the remaining entries are

    (−q f_j, f_j−q f_{j+1},…,f_{j+m−1}−q f_{j+m}).

This triangular transform of V_j has nonzero determinant. Adjoin C₁. All entries in this (m+2)-column basis are bounded by 2^{O(s)} since m+1≤s and |f_i|≤C(i+1)^C(a/2)^i. Their common denominator divides a^s. Thus its nonzero determinant is at least a^{−s(m+2)} in magnitude, and cofactors are at most 2^{O((m+1)s)} by the determinant expansion. Inverting on (u,v,0,…,0) and implementing the differences by signed coefficients proves (3), including when indices overlap. The same entry bound on the integral pivot gives d=O((m+1)s).

## Consequence for the rate question

For either successive minimum or the shortest image not on a fixed real line through zero, write μ_m. From (2)–(3)

    0 ≤ log₂(μ_m/μ₀) ≤ O((m+1)s + log N).

Moreover J_m=O(m+1) since 2^{J_m}=1+Σ_{i≤m}|f_i|. Hence the rates normalized by a^n 2^{J_m} differ by o(1) whenever (m+1)s=o(n). **No J_H≥d condition is needed for this comparison.** For instance if s=O(m+1) normal orders are available, buffers m=o(√n) cannot change the exponential rate. At fixed m a single fixed pivot suffices.

For the second minimum this transfers L3899’s rational limit 2−log₂ a and irrational liminf 1−log₂ a along the full even sequence when the pivot hypothesis holds there. The latter liminf is NOT asserted on arbitrary sparse normal subsequences. For integer θ the shortest nonroot has the rational endpoint rate as well, using the endpoint root separation. In particular, on a hypothetical integer source with polynomial S and these small buffers at a=3 the rate is 2−log₂3, strictly above 2/5. This identifies where a new estimate must enter. It neither supplies the conflicting upper bound in [the source sketch](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/research/spine_potential/g1_tower_kill_l527/normalized_tail/nonroot_selection/full_prefix/degree_extension/_index.md) nor proves that such a source exists.
