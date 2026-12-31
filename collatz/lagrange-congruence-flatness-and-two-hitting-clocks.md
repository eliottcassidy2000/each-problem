# Logarithmic congruence flatness and two-clock cancellation for Syracuse marks

Let S(n)=(3n+1)/2^e on positive odd integers with e=e(n)=v₂(3n+1). Write

    L_X(g) = (2/log X) Σ_{odd n≤X} g(n)/n.

Suppose |f|≤1 and λ,z are fixed complex units. Assume

    L_X( |f(n) − λ z^e(n) f(S(n))| ) → 0,                 (1)

where the exponent means e(n). For every fixed modulus Q and odd a if Q is even, set d=gcd(2,Q)/Q. Then

    L_X(f 1_{n≡a mod Q}) − d L_X(f) → 0.

**If (λ,z)≠(1,1), even L_X(f) tends to zero.** No limit of L_X(f) is assumed in the untwisted case. The result holds for any fixed finite bank of congruences, via their lcm, not uniformly for growing moduli.

Examples: f can mark any union of complete orbit components; a fixed no-low threshold causes at most finite failures of invariance. More strongly, fix a target set, set f=0 on odd starts never hitting it, and on a hit after j steps and total E divisions by two put f=λ^j z^E. When the target has zero logarithmic density (e.g. {1}), (1) holds. Finite Fourier inversion gives equidistribution of these two hitting clocks modulo any fixed pair of moduli jointly with all fixed source congruences, **in absolute logarithmic mass relative to the total hitting mass**: each cell equals its predicted fraction times that mass plus o(1), not a relative error for a vanishing mass.

## The analytic input explicitly discharges absolute continuity

Use [Tao, Remark 1.13 and Proposition 1.14, eqs. (1.24)–(1.27)](https://arxiv.org/pdf/1909.03562#page=11). For F_e(x)=(3x+1)/2^e on the 3-adics, sample successive exponents independently with weights 2^(−e), e≥1. Let μ_n be the depth-n offset distribution. These are consistent, since the last n letters determine the low n trits. Put g_n(x)=3^n μ_n(x mod 3^n) relative to normalized Haar. Tao's oscillation sum is exactly

    ‖g_n−g_m‖₁ ≪_A m^(−A),             n≥m≥1.

Thus g_n has a probability-density limit g in L¹, giving the stationary law. This is direct use of the *summed* oscillation, not just one-trit entropy or Fourier decay. In particular the entire sequence is uniformly integrable. Starting from Haar, the n-step image has density exactly g_n: conditional on the word, its slope is 3^n times a unit, so its image is Haar in the specified cylinder.

## Additional odd moduli and twists

Work on G=ℤ₃ × ℤ/M with gcd(M,6)=1, probability Haar ν on both factors. Define
P_z u=Σ_{e≥1}2^(−e)z^e u∘F_e, using the same e on both factors.
For z=1 the n-step Haar image is g_n times uniform on ℤ/M: each marked branch permutes that second factor. Consequently for any bounded u, any bounded cylinder approximation v,

    ‖P_z^n(u−v)‖₁ ≤ ∫|u−v|g_n dν.

The right side tends uniformly in n to zero as v tends to u in L¹ at bounded sup norm.

On the finite factor alone the untwisted chain is irreducible: F₁ F₂⁻¹ is doubling, composing doubling with F₁ gives x↦3x+1, and conjugating that map by doubling gives 3x+2. Their quotient is translation by one. Inverses belong to the permutation semigroup. It is aperiodic since F₂ fixes 1. For z≠1 the twisted matrix has spectral radius strictly below one. Indeed any unit-modulus eigenvalue requires a nonzero eigenvector of constant modulus, by the maximum principle and irreducibility. Equality in the triangle inequality forces z^e u(F_e x)=ωu(x) on every branch. The fixed points −1 of F₁ and 1 of F₂ give ω=z=z², impossible.

For v of ternary depth b, P_z^b v only depends on the finite factor. Hence P_z^n v tends uniformly to zero if z≠1 and to a constant if z=1 (the constant is ∫vg dν). Passing by the uniform-integrability bound gives the same L¹ limits for bounded measurable u. In particular u=λP_z u implies u=0 except for (λ,z)=(1,1), when u is constant.

## Passing from the actual integers

Project each odd n to (n in ℤ₂^×, n in G). The unmarked L_X measures tend weakly to product Haar by elementary harmonic sums in progressions. On any subsequence extract weak limits of the f-weighted measures. They have densities H of modulus ≤1 with respect to product Haar by domination. The dyadic exponent sequence under normalized odd Haar is iid with masses 2^(−e): each inverse branch y↦(2^e y−1)/3 sends odd Haar onto the conditional Haar on one cylinder of measure 2^(−e). A word of total E gives a cylinder of modulus 2^(E+1), so these coordinates generate up to a null set.

For clarity, the limiting relation is pointwise almost everywhere:

    H(w,x)=λ z^e H(shift w,F_e x),     e=w₁.             (2)

Test on a fixed first branch e and a clopen cylinder. In the term with f(S(n)), substitute y=S(n). The inverse requires 2^e y≡1 mod 3, and then n=(2^e y−1)/3 is positive odd for the admissible odd y. Replacing 1/n by 3·2^(−e)/y costs a summable error for fixed e; changing the upper endpoint to X costs O_e(1) before normalization. The inverse cylinder is clopen: dividing by three uses one more trit. The coefficient 3·2^(−e) is exactly the inverse change of Haar density on that image: 2^(−e) for the branch, 3 for its ternary compression. This proves (2) by (1), separately for every e, with no uniform-in-e exchange of limits.

Average in w. The average u satisfies u=λP_z u, so is zero or constant as proved above. Iterating (2) and conditioning on x and the first j exponents gives λ^j z^(w₁+…+wⱼ)u(F_{wⱼ}…F_{w₁} x). These conditional means are all zero in the twisted cases and the same constant in the untwisted one. Martingale convergence proves this also for H. Taking M to include the prime-to-six part of Q and using arbitrary subsequences proves the assertions.

## Limitation

The [prescribed-histories calculation](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3996-L4136) distinguishes retaining an exact duration from forgetting it. Here we can mark any fixed pair of *clock residues* in the hitting statistic; this does not show a uniform estimate at an exact growing duration, imply binary-valued subsequential densities, or force every start to hit 1. A limiting fractional constant is compatible with the proof.
