# S189: dyadic q-Rédei survives, odd roots fail; an exact finite relation-lattice loneliness certificate

The [archive THM-1820](https://github.com/eliottcassidy2000/math/commit/ffe79052571b91c951b923f1b13467dd3d85aa10) proposes q-Rédei root-of-unity nonvanishing and a finite relation-lattice test of lonely-runner coverage. Both can be sharpened with exact scope.

## 1. The q-Rédei question: prime-power distinction
For a labeled tournament T let R_T(z)=Σ_{directed Hamilton permutations}z^{inv(π)}. Rédei's theorem gives the odd integer R_T(1)=H.

**Theorem.** R_T(ζ)≠0 at every root of unity of dyadic order 2^a, including order 1. For a≥1 this is moreover a 2-adic unit in Z[ζ]: reduce modulo the prime above 2, where ζ≡1. Its value reduces to H≡1. Equivalently a zero would require the cyclotomic polynomial Φ_{2^a} to divide R_T, and evaluating at 1 would give even H. The integral cyclotomic norm is odd. Since every conjugate has absolute value at most H, for a≥2 the conjugate pair yields the explicit lower bound |R_T(ζ)|≥H^{-(φ(2^a)−2)/2}; order 1 and 2 have absolute value at least 1. No asymptotic hypothesis.

The analogous statement at arbitrary odd roots is already false on strongly connected examples:
* n=4, backward arcs (1→0),(3→0),(3→1) relative to labels 0,1,2,3, all other arcs forward. The complete directed path list is 0231,1023,1230,2310,3102, with inversions 2,1,3,5,4. R(z)=z+z²+z³+z⁴+z⁵=z Φ5(z), hence vanishes at primitive fifth roots. Strong since 1→2→3→1 and 3→0→2.
* n=5, backward arcs (2→0),(4→0), all other arcs forward. Directed paths 01234,12034,12340,12403,20134,23401,24013,34012,40123 have respective inversions 0,2,4,4,2,6,5,6,4. Thus R(z)=1+2z²+3z⁴+z⁵+2z⁶=(1+z+z²)(1−z+2z²−z³+2z⁴), zero at primitive third roots. Strong by Hamilton cycle 012340.

Exact enumeration of all 8 orientations at n=3, 64 at n=4, and 1024 at n=5 shows no order-5 zero below n=4 and no order-3 zero below n=5. The listed actual path permutations independently verify the counterexamples. Padding by transitive ordinal sums with all added labels following the original labels preserves R, so infinitely many orders exhibit these failures (not necessarily strong). Nonvanishing at all other orders is not settled.

## 2. Finite Fourier relation register with uniform error
For positive integer speeds v_1,...,v_n let f be the indicator of ||t||≥δ on R/Z, 0<δ≤1/2. Its mean is 1−2δ. The precise formula for the good-set measure is the limit of the finite Fejér-regularized relation sums; no absolute convergence of the sharp sinc lattice series is needed. Also, rationally independent real speeds yield the product measure in the **long-time Cesàro limit**, not generally on [0,1]. The source's two statements have different time quantifiers.

Use the positive Jackson kernel J_K=F_K²/∫F_K² with Fejér F_K=sin²(πKt)/(K sin²πt), integer K≥1. It has integral one, Fourier degree 2(K−1). The exact normalization is (2K²+1)/(3K), obtained by summing squared triangular Fourier coefficients. On |t|≤1/2,
    F_K(t)≤min(K,1/(4K t²)), 
    J_K(t)≤min(3K/2,3/(32K³t⁴)).
Split at |t|=1/(2K), giving ∫|t|J_K≤3/(4K). For an interval indicator the L1 distance of a translation by t is at most 2|t|. Consequently ||f−J_K*f||_1≤3/(2K).

Set f_K=J_K*f, 0≤f_K≤1. Integer v_i make t↦v_i t Haar measure preserving. Telescoping the product therefore gives
    | ∫∏ f(v_i t) − Σ_{k·v=0, |k_i|≤2(K−1)} ∏ f̂(k_i) Ĵ_K(k_i) |
         ≤ 3n/(2K).
The finite sum is a literal register; it can be computed exactly with algebraic trigonometric values when δ is rational. The uniform tail bound uses no assumption about short relations or distribution of relation coefficients. In particular if there is no nonzero relation with ||k||∞≤2(K−1), the sum is exactly (1−2δ)^n; choose K≥14n and δ=1/(n+1). Since ((n−1)/(n+1))^n≥1/9 for n≥2 (logarithmic series or monotonicity), we obtain a strictly positive measure >1/9−3/28. Thus an **O(n)-box relation-free certificate** suffices for the LRC threshold, not merely an infinite rational-independence condition. n=1 is trivial. General speed sets have many short relations; this is not a globally positive bound. The relation-richest claim in the source is a finite observation, not a proof of all-order optimality.

Three archive lenses: [relative nullcone relation lattice](https://github.com/eliottcassidy2000/math/commit/ffe79052571b91c951b923f1b13467dd3d85aa10), [actual fold deletion and spectral observer](https://github.com/eliottcassidy2000/math/commit/eb256dfcc1f9aabf6ff65a0f70949f8bd22203eb), and [prime-frequency named carry](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The peer [anchored necklace ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/8c695d1980cc392c2d813b575ec07c96949f264b) demonstrates why even a complete origin-free pattern does not supply the speed relation register used here. The [score-pair Vandermonde involution](https://github.com/eliottcassidy2000/each-problem/commit/021df8062d6ec8944d5422e88d6b2e45d4dbad94) isolates signed cancellation, not all root-of-unity weighted unsigned path sums.
