# Sharp zeta threshold of the physical 7/4 least-seed birth bank

30 December 2026. Extends the [harmonic late-birth reserve](https://github.com/eliottcassidy2000/each-problem/commit/46c9a9e6dcedcd8fad2d4f6acf2d19e2fb47b4ea) using the [sharp periodic 7/4 survival law](https://github.com/eliottcassidy2000/each-problem/blob/de9f47c823d96057624fe5468cbac74143016593/collatz/seven-four-first-return-periodic-leading-constants.md). The exponent here measures actual positive integers born on the active tree, not inverse gain raised to a power.

Use the strict first-return active valuation tree, with D_i=7i−4K_i>0 at every positive prefix. Every active word of depth m defines one odd residue class with modulus M=2^(K_m+1) and its least positive representative r. Define B to be the set of all physical integers ever appearing as least representatives of active words (including root 1). A birth is the first time that integer appears. Distinct births are distinct physical integers: after first being the least representative a seed is inherited along its unique active path, and cannot return once inactive.

Let g=(3/4)(7/6)^(7/4)=0.982241… and
    σ_* = 1+(4/7) log₂(g) = 0.985229… .
**Theorem.** The Dirichlet sum Σ_{u∈B}u^(−s) converges precisely when s≥σ_* (for real s>0). At σ_* the total weight of births after depth H is Θ(H^(−1/2)); at any fixed s∈(σ_*,1], the tail is geometrically small, up to the polynomial m^(-3/2) factor. As a consequence the entire birth bank, not just persistent failures, is power-sparse and its harmonic 3:4 boundary-orbit saturation is finite.

## Upper bound

For exact siblings j_k of a parent, as in the harmonic proof, high-bit siblings satisfy j_k≥2^(k−1), and low-bit positive siblings are bounded below by 2^p where p is the preceding one-bit of the 2-adic root. Thus for all s>0
    Σ_{k:j_k>0} j_k^(−s) ≤ 2/(1−2^(−s)).
Each activated new representative r+j_k M costs at most (j_kM)^(-s). Hence the total birth weight at depth m+1 is bounded by
    C_s 2^(−s) Σ_active 2^(−s K_m)
      ≤ C_s 2^(−s) 2^((1−s)7m/4) P_m
for 0<s≤1, since active implies K_m<7m/4 and P_m=Σ_active 2^(−K_m). The strict first-return survival bound is P_m=O(g^m/m^(3/2)). Therefore the exponential base is g·2^((1−s)7/4), exactly one at σ_*. Sum in m. For s>1 use monotonicity in s of all positive-integer weights.

For clarity the survival bound can be established independently by tilting the geometric exponent law 2^-k by exp(θ(7−4k)), θ=log(7/6)/4, and normalizing by g. The tilted geometric law has success parameter 4/7. At depth m the sum K_m is negative-binomial with maximum atom O(m^-1/2) by Stirling. Conditional on any fixed total positive debt d, all cyclic rotations of the word have the same weight, and at most d of its m starting positions are strictly positive at all partial sums (good running-sum roots have distinct integer heights in an interval of length d). Then untilted survival ≤g^m O(m^-3/2)Σ_{d≥1}d·exp(−θd), proving the bound.

## Matching lower bound: actual births, not just surviving cylinders

For each sufficiently large m choose d_m in {2,3,4,5} congruent to 7m modulo 4. The centered tilted sum K_m=(7m−d_m)/4 has probability Θ(m^-1/2). At least one cyclic starting position of any word with positive total d_m is strictly positive throughout (start after the last global minimum of cumulative heights); exchangeability gives conditional probability ≥1/m. Undoing the tilt and using bounded d_m, the Haar weight of these active parents is Θ(g^m/m^(3/2)). All these parents have common M=2^((7m−d_m)/4+1).

At each such parent, both k=1 and k=2 children remain active: d_m+3>0 and d_m−1>0. At most one of their j_k is zero. The other is among {1,2,3}, so its new least physical representative is <4M. It costs at least (4M)^(-s). Across parents and depths the chosen births are distinct by the unique-path observation. Thus the total birth weight at depth m+1 is bounded below by a positive s-dependent constant times
    [g·2^((1−s)7/4)]^m / m^(3/2).
This proves divergence for s<σ_* and the two-sided critical tail Θ(H^-1/2). It also gives matched exponential bases for σ_*<s≤1 at fixed s. Unlike a density estimate for parity words, every lower-bound term is the actual least positive integer in an active child class.

## Application to marked boundary orbit saturation

At σ_*, the finite Dirichlet total implies |B∩[2^L,2^(L+1))|≤C·2^(σ_* L) with C fixed (in fact the ratio to 2^(σ_*L) tends to zero). This is the power-sparse hypothesis of the [whole-radical 3:4 boundary orbit saturation lemma](https://github.com/eliottcassidy2000/each-problem/commit/9f8004468b856660acf5beb08e8e8598fb57b1c4). It applies to any fixed positive affine pullback of B as well by bounding u^-σ_* in terms of the image height. Thus the entire ever-born bank can be safely used as a harmonic exceptional target, not merely the set of seeds still alive forever. The earlier theorem's saturation cost is finite.

Scope: an actual directed boundary failure need not yet have a representative in this bank. The theorem gives an exact physical zeta threshold for a larger target with a vanishing late birth budget, not a proof of the missing transport or either official Collatz obligation.

Archive mechanisms: [local run receipts and immutable source](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md), [first-drop sharp exponential and power rate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-marked-first-drop-sharp-exponential-and-power-rate.md), [3/4 rail and twin sandwich](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-rail-twin-sandwich-wheel-duplication-and-square-sieve.md).
