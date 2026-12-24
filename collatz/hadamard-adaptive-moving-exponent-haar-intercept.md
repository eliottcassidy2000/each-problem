# Almost-sure drift for a moving, even adaptively chosen, polynomial exponent bank

24 December 2026. The [fixed-Q energy contraction](https://github.com/eliottcassidy2000/each-problem/commit/772b8c3264a857a15883a66798208aae95187401) is strong enough to remove the assumption that the physical exponent is selected independently of a single Haar intercept. This is a formal moving-state result at a *persistent* 2-adic intercept, not a proof that the actual return map uses such an intercept across scales.

Let α=log_16 3. For each fixed 2-adic unit q=3^s (integer s, possibly negative), let g_h(q,B) be the rounded h-digit conditional mean debt. With B Haar on Z₂, the fixed-q digit martingale and energy bound give
E_B max_(j≤H) |g_j(q,B)|² ≤ C H^(1−α)
uniformly in integer s. This is precisely the earlier fixed-Q theorem and Doob inequality, no new dynamical assumption.

## Moving-bank theorem
Fix C₀>0, γ≥0, and ε>0. For Haar-almost every B there is H₀(B) such that for all h≥H₀,
sup_(|s|≤C₀ h^γ, s integer) |g_h(3^s,B)| = O_B(h^((1−α+γ)/2+ε)).
In particular γ=1 gives exponent 1−α/2+ε≈0.80188+ε, so the drift per unit depth tends to zero even if s=s_h(B) is chosen adversarially after seeing the *whole* B. Countable intersection permits all rational C₀,γ,ε and hence all such parameter choices. The same proof works for any deterministic sequence of exponent sets whose union through H has size O(H^γ), regardless of location.

Proof: for dyadic H=2^k set A_H={s: |s|≤C₀H^γ}. For each s use Markov on the fixed exponent's maximal inequality, and union bound over A_H. With threshold H^((1−α+γ)/2+ε), the probability of any failure among 1≤j≤H and s∈A_H is at most
C H^γ H^(1−α) H^(−(1−α+γ+2ε)) = O(H^(−2ε)).
This is summable along dyadic H. Borel–Cantelli and comparison of adjacent dyadic scales yield the theorem. No independence across exponents, across h, or between an adaptive s_h and B is needed.

More generally if ν is an arbitrary probability distribution on the single intercept B absolutely continuous relative to Haar, the same null exceptional set stays null. At finite depth, the explicit bad-set bound allows conversion under an upper density or a specified absolute-continuity modulus, without demanding product Haar in (Q,B).

## Limitation and next target
The actual rounded-return controller may generate a different *correlated intercept* B_h at each scale or select a deterministic initial integer, which can belong to a Haar-null exceptional set. The theorem does not authorize replacing such intercepts by one Haar B. The required next step is a literal physical coupling to nested digits (or a quantitative occupation bound avoiding exceptional sets). This is stronger than fixed-Q averaging, but neither Collatz nor worst-state return rate follows.

Contrast [the abstract nonsummable energy example](https://github.com/eliottcassidy2000/each-problem/commit/a8bea37fc2ec11b66822b246370c4161588bdd1e): summability is not needed for the moving-bank linear drift statement. Three archive connections: [bounded-window margins](https://github.com/eliottcassidy2000/math/commit/ed9cfdcacb07e09747a291e0f022ddda667a79fc) (dyadic window before extrapolation), [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) (choice after seeing the state), [source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md) (the actual intercept remains an independently justified input).
