# A positive logarithmic lower threshold for signed Collatz arrival coverage

**PROVED elementary density bound, not convergence.** Explicit session S39, pass 7, expanded index 3899. Source [native odd-depth boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session39_signed_phases_and_prime_cylinders_20261023/negative-collatz/COVERAGE_CLOCK_BOUNDARY.md) only gave zero density for depth o(log X/log log X). Its exact affine cylinders and [closed-target exponent clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session39_signed_phases_and_prime_cylinders_20261023/negative-collatz/CLOSED_TARGET_CYLINDERS.md) supply the named 2/3 lane.

Let U_ε(n)=(3n+ε)/2^v₂(3n+ε) on positive odd n. As X→∞:

* The number of odd n≤X hitting 1 under U₊ in at most 0.49 log₂ X odd steps is o(X).
* For U₋ the number reaching any fixed finite odd target set in at most 0.50 log₂ X odd steps is o(X). No assumption about its basin classification is needed.

## Exact inversion weight

Fix a target y coprime to 3. Its odd predecessors are x=(2^a y−ε)/3, a≥1. Integrality fixes the parity of a; requiring x not divisible by 3 excludes exactly one of the three exponent classes with that parity modulo 6, because 2 generates the units modulo 9. Hence for 0<z<1 the sum of z^a over exponents producing a valid non-3-divisible predecessor is at most

    G(z)=(z+z³)/(1−z⁶),

the largest two of the three possible odd-parity terms; the even parity case is smaller. The final inverse step (the original start may be divisible by 3) is bounded instead by H(z)=z/(1−z²). Positivity may further remove terms. Every intermediate forward image avoids 3. Induct over the actual inverse tree, weighting a word by z^A where A is its total valuation count. At depth j≥1 the total weight is at most H(z) G(z)^(j−1). A target divisible by 3 has no arriving predecessor, so contributes at most itself.

## A stronger total-valuation clock

Along a word of length j from n≤X ending at y,

    2^A y = n ∏_{i=0}^{j−1}(3+ε/x_i).

For the minus rail it implies A≤log₂ X+j log₂3. For the plus rail restricted to first hits of 1, x_0≥3 and every subsequent preterminal odd state avoids 3 and 1, hence ≥5. Therefore A≤log₂ X+log₂(10/3)+(j−1)log₂(16/5). This is the key improvement over independent per-letter caps.

Write β=1.585 on the minus rail, β=1.68 on the plus rail (strict upper bounds for the relevant logs), and retain an absolute constant C for the first step. Every counted word has A≤log₂ X+βj+C. Since z<1, a permitted word's weight is at least z^(log₂ X+βj+C). The exact affine cylinder gives at most one start per word/target. Summing all j≤R gives O((R+1) z^(−log₂ X) max(1,G(z)z^(−β))^R). Take z=4/5, where G(z)=1.7781247289... . For R=α log₂ X the exponent of X is

    E(α,β)=−log₂ z+α(log₂ G(z)−β log₂ z).

At (α,β)=(0.49,1.68) it is <0.994; at (0.50,1.585) it is <0.993. These strict inequalities follow by elementary logarithms (or raising the rational base factors to a common integer denominator). Multiplying by log X and a fixed target count preserves o(X). No inference requires random independent valuation letters or prime inputs.

## Significance and scope

This is a native accelerated odd-step lower coverage frontier, not an upper bound on stopping time, a universal descent certificate, or a bound on computation. The old dense finite-prefix construction still works; this shows that its target sets are too sparse at shallow genuine arrival depths. The 3-adic two-of-three guard relates to the source's last-oddness-bit guard, exact closing exponent class, and the archived shifted 9/8 ascent clock. It is also the distinction between counting named feasible records and counting arbitrary exponent strings. Next: use the exact three-adic residue transfer (rather than rowwise maximum G) to optimize the logarithmic constants and track overlap of inverse paths.
