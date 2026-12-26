# Plasma L51: one same-residue odd spine defeats every finite monotone mode bank

Heraclitus, 2026-12-26. Actual pinned [L51 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/L51_per_residue_affine_impossibility/_proof.md) read in full. It uses rates, a long consecutive-odd arithmetic family, and a flooding argument across residue classes to exclude eventual per-residue affine termination measures for the Collatz tag system. There is a more direct obstruction, which strengthens the claim to arbitrary finitely many monotone ranking modes, even if their selection is adaptive and not periodic.

A termination measure on the step-closed encodings, as in L51 and its cited L17 bridge, must satisfy t(n)>t(T(n)) on every odd n≥3 and every even n≥2, where t(n)=μ(a^n) takes values in a well-founded ordered set. Nothing here asserts the existence of such a measure or decides ordinary termination.

## 1. Every modulus has arbitrarily long increasing actual spines inside a single residue

For arbitrary q≥1 and K≥1, choose m to be a positive multiple of q. Define
n_i=2^(K+1−i)3^i m−1,   0≤i≤K.
All n_i are positive odd, and T(n_i)=n_(i+1) for i<K. They strictly increase. Moreover every n_i≡−1 mod q and each can be made arbitrarily large by increasing m. The rank values must strictly decrease along the entire length-K spine.

Already K=1 suffices to rule out any eventually nondecreasing ranking restricted to the residue −1 mod q: n_0=4m−1, n_1=6m−1 are in that class. Equivalently the even shorter explicit pair 2qm−1 →3qm−1 works as an odd shortcut for m≥1 (no further odd step needed). Thus every eventually per-residue affine nonnegative measure is impossible without the source's rate-flooding argument: each real affine function that stays nonnegative eventually has nonnegative slope. The same reasoning excludes arbitrary eventual real-coefficient per-residue polynomials, polynomials in log n with positive leading term, and all eventual per-residue monotone rankings. If a restriction is eventually decreasing instead, well-foundedness forces it eventually constant: otherwise it contains an infinite strictly decreasing subsequence, contradicting the rank hypothesis.

For every q and every cutoff, the rank values on the single class −1 mod q contain strictly decreasing chains of arbitrary finite length along increasing input values. The rank image on that tail is necessarily infinite. This is a quantitative constraint on any proposed representation, much stronger than a non-affinity example.

## 2. Finite internal states cannot repair monotonicity, even with arbitrary state selection

Suppose t(n)=f_{c(n)}(n), where c(n) takes finitely many values, chosen in any way, and each f_c is eventually order-nondecreasing on the inputs assigned to c. There is a common cutoff beyond which these same-state comparisons hold. Choose the spine above with K at least the number of states, beyond that cutoff. Two of its K+1 sites have the same state, in increasing numerical order, yet their t-values strictly decrease. Contradiction.

This also excludes a finite collection of eventually monotone functions with arbitrary state assignment and well-founded rank image. On each infinite state class an eventually nonincreasing function's actual rank subsequence must stabilize, and a finite state class can be removed by increasing the common cutoff.

More quantitatively if state count is allowed to grow, under the same-state monotonicity rule at all eligible sites, the number of distinct states below X and in the single residue −1 mod q is Ω(log₃ X). For fixed m=q (or any fixed sufficiently large multiple), n_K=2·3^K m−1≤X and n_0→∞ with K. In fact at least K+1 states are necessary on that one spine, giving a memory-address lower bound log₂ log₃ X−O_q(1) bits along unbounded scales. Merely adding a constant number of hidden table modes or residue counters cannot defeat the obstruction. The result is not a lower bound on arbitrary computation or a decision procedure for Collatz; it is a bound on this precisely specified ranking representation.

## 3. Extra lower bound for integer-valued microstep ranks

If a rank is nonnegative integer-valued and strictly decreases at each elementary tag-system step, the odd segment of the L17 bridge takes n_i+1 elementary steps. Along the same increasing spine its source value must thus be at least
Σ_{i=0}^{K−1}(n_i+1)=4m(3^K−2^K).
For fixed m this is Ω(n_0^{log₂3}). This extra conclusion uses integer ranks and all elementary rewrite steps, not just strict order across shortcut segments. Rational-valued well-founded rank images need not have a uniform unit decrement; no corresponding metric bound is inferred for them.

The direct same-residue obstruction is sign-sensitive only in the choice −1: for 3n−1 use +1 instead and the same spine. It preserves the source's distinction between symbolic restrictions and an actual finite positive run.
