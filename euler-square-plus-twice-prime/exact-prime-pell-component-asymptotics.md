# Every fixed length occurs as an exact prime path component, with an asymptotic

Use the [both-prime residual forest](https://github.com/eliottcassidy2000/each-problem/commit/6c91e1e209bc591d8beb446289e75c394e627d6d). For positive N≡3 mod 8 connect distinct primes p,t>√N/2 if N=a²+2pt with positive odd a. Count components, not just possible N. Edge labels are the roots a.

**Theorem.** For every fixed h≥1 the number of components of exactly h edges summed over N≤X is asymptotic to

    c_h X^(3/2) / (log X)^(h+1),   c_h>0.

Even requiring every root label in that component to be prime gives

    c'_h X^(3/2) / (log X)^(2h+1),   c'_h>0.

No conjecture on prime tuples in one variable is required. Both claims are for fixed h, with no uniform estimate as h grows. Thus they do not settle the maximum order of growth or Euler's prime-exit problem. In particular the second claim means prime **root labels**, not prime values of (N−a²)/2.

## Parametrization and independence

Use coordinates (a₀,p₀,p₁) in that order. Generate the remaining linear forms by

    (a_{i+1},p_{i+1},p_{i+2}) = (2p_{i+1}−a_i,p_{i+1},p_i+2a_i−2p_{i+1}).

This preserves N and the sum a_i+p_i+p_{i+1}. As in the forest proof the two incident labels at a shared prime must sum to twice that prime, so oriented paths are counted once by their initial triple. Conversely the displayed recursion with all p_i distinct, all a_i positive odd and all p_i prime above threshold gives such an oriented segment. Distinctness failures on proper linear hyperplanes can simply be deleted at cost O_h(X).

All h+1 prime-site forms and h root forms are pairwise nonproportional. They equal one at (1,1,1), so proportionality would be equality. On (0,1,−1) the prime-site values are 1,−1,3,−11,41,… by the recurrence u_{i+2}=−4u_{i+1}−u_i, with strictly growing absolute values after the initial tie and alternating signs. The root values −u_i−u_{i+1} are even, starting at 0 with strictly growing magnitudes thereafter (consecutive magnitude differences increase by the recurrence). This separates the forms even between the two lists.

## Constants

Let Ω_h be the real domain of triples with 0<N≤1, every a_i>0 for 0≤i<h and every p_i>√N/2 for 0≤i≤h. It is bounded: each endpoint p_i has a partner above √N/2 and so p_i<√N. Its boundary has measure zero by the polynomial inequalities; its volume is positive near any (t,t,t) with 0<t<1/√3. Removing the coincidence planes has no effect on volume.

Let F denote either list of required prime forms (sites alone, or sites and roots), m=|F|. For odd primes ℓ put

    β_ℓ = (1−1/ℓ)^(−m) ℓ^(−3) #{v mod ℓ : ∏_{f∈F} f(v)≠0 mod ℓ}.

These factors are positive by (1,1,1) and 1+O_h(ℓ^(−2)) outside finitely many primes, by pairwise independence modulo all primes avoiding fixed nonzero minors and the two-term union bounds. At 2 take a₀ odd and p₀,p₁ odd and equal mod 4. These are exactly four of the 64 classes mod 4; they ensure N≡3 mod 8 and all later p_i lie in the same odd class mod 4. Conversely any oriented path satisfies these conditions (the site 2 cannot occur). The local factor is 2^m/16.

The relevant constant in the theorem is

    (1/2) · vol(Ω_h) · 2^m · (2^m/16) · ∏_{ℓ odd} β_ℓ.

Indeed apply the fixed finite-complexity linear equations in primes theorem on each of the four translates of 4Z³ in √X Ω_h. Nonproportional homogeneous parts give finite complexity; the odd local factors are unchanged by the invertible affine substitution. Sources: [Green–Tao, Linear equations in primes](https://arxiv.org/abs/math/0606088), with [Möbius orthogonality](https://arxiv.org/abs/0807.1736) and [Green–Tao–Ziegler inverse theorem](https://arxiv.org/abs/1009.3998) supplying the general inputs. To spell out the passage from the weighted convex-body statement, sandwich the bounded domain by fixed finite unions of boxes with arbitrarily small volume difference. For upper boundary boxes use the nonnegative weighted sum on their positive-form parts, still convex. Prime powers of exponent ≥2 in any form cost O_h(X^(5/4) log^(m+1) X) including weights, by fixing that value. For unweighting, N≤X/log^(2m+4) X contributes negligibly even by counting all triples, and any required root below √X/log^(2m+4) X contributes negligibly by fixing that value. All remaining required primes have logarithm (1/2+o(1))log X uniformly. The first 2^m in the formula converts that scale. Division by two forgets orientation.

This counts h-edge **segments**. A segment which is not a full component extends on at least one end. The number of such segments is at most twice the count of (h+1)-segments retaining primality of the original h roots when required, without a condition on the extra root. For each choice of end, the same argument applies to a sublist with one more prime-site form, hence an extra inverse log. This proves the identical leading constant for **exact components**. As a normalization check, h=1 with no prime-root condition gives the nonsquare residual semiprime count; square loops are excluded by definition.
