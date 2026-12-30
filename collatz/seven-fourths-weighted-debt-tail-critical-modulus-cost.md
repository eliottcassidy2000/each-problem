# The 7/4 first-hit debt has an exact weighted tail-feasibility threshold

**Scope.** This extends the [archived 7/4 minimal-credit law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). It addresses the user's December 30 prompt about shrinking costs of later induction cases in Principia. Our cost below is a *specified residue-cylinder cost*, not an identification with any unexamined Lean obligation. It is unconditional, but does not establish convergence of any previously unresolved integer.

For the accelerated odd map T(u)=(3u+1)/2^k, k=v_2(3u+1), a finite k-word (k_1,...,k_n) is exactly one odd dyadic residue cylinder of conditional mass 2^(-K), K=Σk_i. Define debt D_i=7i−4Σ_{h≤i}k_h. For integer A≥1, let W_A be all first-hit words whose debt first reaches A at their end. Distinct such words specify disjoint cylinders. Define the weighted total
    Z_s(A) = Σ_{w∈W_A} 2^{s K(w)} 2^(−K(w))
           = Σ_{w∈W_A} 2^(−(1−s)K(w)).
The factor 2^{s K} charges extra for the modulus of a later/deeper case. It allows a precise test of how much addressing cost can be added without ruining tail summability.

**Theorem.** For s≥0 let
    a_* = log_2(7/3)+(4/7)log_2(3/4) = 0.9852281360342516...,
    s_* = 1−a_* = 0.0147718639657484....
If 0≤s≤s_*, then Z_s(A) is finite and decays exponentially in A. More precisely let a=1−s and r be the larger positive solution of
    r^7/(2^a r^4−1)=1.
At s=s_* the two roots above 1 coalesce at r_*=(4/3)^(1/7) ≈1.0419536274; at s=0 take the nontrivial root r>1. Then
    r^(−A−2) ≤ Z_s(A) ≤ r^(−A).
If 0≤s<s_*, the tail of the sum restricted to word lengths >L has an explicit geometric bound. If s>s_*, the full weighted sum is infinite at **every** A≥1.

## Proof: tilted subcritical and boundary clocks

For z>1 with 2^a z^4>1, define the one-step total
    B_a(z)=Σ_{k≥1} 2^(−ak) z^(7−4k)=z^7/(2^a z^4−1).
Its logarithmic derivative in z vanishes precisely at 2^a z^4=7/3, where the minimum is (3/4)(7/(3·2^a))^(7/4). Thus the threshold a_* is exactly where this minimum first reaches 1. In the stated finite regime the larger root r>1 makes
    P_r(k)=2^(−ak) r^(7−4k)
a probability law. Its debt drift is nonnegative (positive except at the double root), by the logarithmic derivative of B_a at r. At the double root it is a centered, nondegenerate finite-variance geometric-increment random walk, so it oscillates almost surely, hence eventually crosses A. Positive drift gives the same crossing by the strong law. At first hit, A≤D≤A+2 because the largest positive jump is 3. Change measure on the disjoint first-hit words:
    Z_s(A)=E_r[r^(−D_tau); tau<∞],
which yields the two bounds, including the critical exponent.

For strict s<s_* choose z in (1,∞) with B_a(z)<1 (e.g. the minimum). Weight of all n-step words with D_n≥A is ≤z^(-A) B_a(z)^n by multiplying each weight by z^(D_n−A). First-hit words are a subset. Thus the total cost of all later words of length >L is at most
    z^(−A) B_a(z)^(L+1)/(1−B_a(z)).
This is an explicit later-case decay certificate for this charge model. At equality, the total remains finite, so its later-word tail tends to zero even though this geometric estimate disappears.

## Proof: supercritical obstruction by exact integer first-hit words

Let n be a multiple of four and K=7n/4, so D_n=0. There are binom(K−1,n−1) positive compositions with these totals. Every such word has a cyclic rotation with all partial debts ≤0 (start immediately after a maximum partial sum). Each rotated output has at most n preimages under rotation. Hence at least binom(K−1,n−1)/n distinct named words stay at debt ≤0 for n steps and return to zero.

Append exactly ceil(A/3) copies of k=1 to each. This is a first-hit word at time n+ceil(A/3); the appended charge is a fixed factor depending only on A and s. It never crossed A before the suffix. For n→∞ through multiples of four, Stirling gives the aggregate lower bound at these times, up to a positive constant depending on A and s,
    n^(−3/2) [ (7/4)^(7/4) / ((3/4)^(3/4) 2^(7a/4)) ]^n.
The bracket exceeds 1 exactly when a<a_*. Therefore even the cost of single later length classes grows without bound, and the full sum diverges. All selected words are literal feasible dyadic residue cylinders, not abstract paths discarded by a local congruence test.

## Relation to an induction proof

The archived debt potential M(u)=sup_i D_i is finite for every positive odd integer if and only if Collatz holds. A vanishing Haar/weighted cost of high debt or late first-hit cylinders does not imply this pointwise assertion; even a fixed integer can lie in nested arbitrarily narrow cylinders. This result quantifies exactly how far the *aggregate 7/4 charge* can be strengthened: multiplying each cylinder mass by modulus^(0.01477...) is still affordable (critical), while counting each cylinder with unit cost (s=1) is already infinite at every threshold. A proof using Principia's shrinking obligations must provide an actual bridge between their charge and such physical integer survivors, or a different injective accounting that is not a sum over all these words. Do not infer convergence from a convergent cost series alone.

Source status: the December 30 v2 [Principia dataset](https://huggingface.co/datasets/principia-math/collatz-campaign) README explicitly retains both cycle and divergent-orbit obligations. Its manifest counts 4,161 verified/recorded ledger rows, three open (overall and the two subgoals), and says no new Lean rebuild was performed by the dataset exporter. This note is an independent quantitative transfer of the older 7/4 potential, not a Lean audit of their claimed cost theorem.
