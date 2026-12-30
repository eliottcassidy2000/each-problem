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


## Verified source match and a factor-four improvement of the actual ATG tail bound

I retrieved the public v2 dataset revision [3cb98a97e88251b7b290135ff993662ae8d0a11d](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). The SHA-256 of downloaded verified.parquet is **cf6500b71bff0646db211db6762dde6a16bb4d7e9d08095e7f5c3696fda029f3**, matching the manifest. I located the likely exact claim: ledger line 4942, ID collatz-ledger-u-8569f6a45e9c8d0d7256193d, ATGExcursionTail.lean, children_tail at line 170. It bounds a finite partial-sum difference by remainder(k,29β/30,H), given B≥1, β≥0 and 29β/30<1. Line 4943, ID collatz-ledger-u-4808261a112b718bded0805d, child_moment at line 81 is conditional on FiniteBound(k), specifically the finite numerator bound at date 512 in row_le. Line 4944, ID collatz-ledger-u-90a29eb8ae49e56fd620591d, ATGExcursionAt23.residual at line 120 assumes cert : ∀ k, FiniteBound k, an exhaustion condition halt on x beyond H, and pointwise step inequality. Its conclusion bounds x(i,0) by the paid tree total plus 24100 β^(−H), where β=10001/10000. These are real Lean declarations extracted from the dataset, not a fresh compilation. The residual hypotheses are not established merely by the tail lemma.

**New quantitative improvement of last_card** (mathematical proof, not yet Lean-formalized). In the shortcut map, each length-t parity word determines exactly one residue modulo 2^t, and its slope is 3^j for j odd steps before division by 2^t. Thus for any B≥1
    #{z mod 2^t : shortcutSlope(t,z) > B·2^t}
      ≤ B^(−1/2) · ((1+√3)/√2)^t.
Indeed, majorize the indicator by 3^(j/2)/(√B·2^(t/2)), sum over all words, and use the binomial theorem. The source's last_card proof includes the last-set in the union of the high-slope arms and their shifted copies. It discards B when constructing high(t). Retaining the actual B instead bounds
    |lastSet(k,B,t)| ≤ (2/√B) · c^t,  c=(1+√3)/√2 < 483/250 < 29/15.
At B=23 use √B>4 for the purely rational inequality
    |lastSet(k,23,t)| ≤ (1/2)(483/250)^t.
Consequently exits and children in the cited proofs obey the same forms with r=483β/500 and an extra **factor 1/4**:
    exits ≤ 2^(bits+1) r^t /4,
    children ≤ 2^(bits+1) r^t(2t+3)/4.
The old remainder formula can be used with the new r and divided by four. The source already establishes nonnegative child charge ≤2t+3, hence no further geometric relation needs to be assumed. This improves only the infinite tail bound; the finite prefix at H=512 remains a separate calculation and cert : ∀ k, FiniteBound k remains a hypothesis until actually checked. A safe weaker improvement retaining the former r=29β/30 is simply to divide the old remainder/overflow bounds by four. For the existing residual, if the same finite moment certificate (<0.99) is available, replace 24100 by 6025 using the improved exit moment in the last-moment step. No actual proof of the residual one-step inequality or exhaustion follows.

The bridge to the 7/4 register is explicit: at shortcut time t, j odd steps and t halvings give debt 7j−4t. A high-slope arm implies
    7j−4t > (7 log_3 2−4)t+7 log_3 B,
where the time coefficient is positive. On the endpoint of an actual accelerated odd block this is exactly the archive debt; otherwise this is the shortcut-prefix debt (not a completed-block statistic). This explains why a weighted high-slope tail is a special subset of the 7/4 debt bank, rather than a new universal pointwise bound. The strengthened counting argument is for every residue and every t, independent of any random assumption about a single integer.
