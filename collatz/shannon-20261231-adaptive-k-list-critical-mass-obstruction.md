# Adaptive inverse Collatz gain: exact K-list critical mass and change-of-measure budget

Status: elementary all-depth Haar-cylinder theorem; not a positive-integer descent theorem. Extends Hadamard's one-choice 15/16 martingale obstruction in Slack [1798742693.796239](https://app.slack.com/archives/C0CR5PHT4LR/p1798742693796239) and Lagrange's [adaptive gain question](https://app.slack.com/archives/C0CR5PHT4LR/p1798742586307589). The full-tree gain law is [914141b](https://github.com/eliottcassidy2000/proven-conjectures/commit/914141b91b814a87c0c13e1dc1340f74a9f65e4c).

Work in the ternary Haar root residue space. An inverse odd-return word e_1,...,e_r has positive integer exponents e_i≥1 and inverse affine steps y↦(2^e y−1)/3, required integral at every step (the root is a 3-adic Haar variable; positivity is not assumed). Its formal forward gain is G=∏(3/2^e). Let Z_r(y)=Σ_{legal lists of length r} G², counting the complete list bank, Z_0=1.

For each legal prefix its final affine endpoint has coefficient 2^E/3^r in the original root. Conditional on the r root digits, the next digit makes that endpoint uniform mod3, so each prospective exponent is legal with probability 1/3. The factor sum is Σ_{e≥1}(3/2^e)²/3=1. Tonelli therefore gives E[Z_(r+1)|F_r]=Z_r for the r-digit filtration. This is an exact nonnegative martingale despite dependence between different endpoint prefixes.

**K-list theorem.** For any fixed K≥1, and ANY adaptive positive stopping time τ using only the ternary digits consumed, choose at most K legal words of length τ. If M_(τ,K) is their total squared gain (zero on nontermination), then
E M_(τ,K) ≤ 1−16^(−K).
The best possible bound is attained at τ=1 with the K highest gain legal one-step choices. This sharpens the one-choice obstruction (K=1) without mistakenly treating best-list mass itself as a martingale.

Proof: partition every legal list bank by its first r−1 exponents. Given a legal prefix the last allowed exponents form either no rail (endpoint divisible by 3) or a single parity rail e0,e0+2,e0+4,... . Squared gains within one rail have common ratio 1/16. Any selection of k words from that rail collects ≤1−16^(−k) of its mass; k≤K. Sum over rails: M_(r,K)≤(1−16^(−K))Z_r pointwise. Apply optional stopping to Z_(τ∧R), then Fatou as R→∞, giving E[Z_τ;τ<∞]≤1. At depth 1 there is at most one nonempty rail on each root residue; select the K initial entries, which gives exact equality pointwise and E Z_1=1. No independence across competing words was used.

If τ≤R, then G≤(3/2)^R for every selected word. Consequently a moment test E Σ_selected G^α≥1 with α≥2 forces
α≥2+log(1/(1−16^(−K)))/(R log(3/2)).
This is an obstruction for bounded list size and bounded digit consumption, not an assertion that a multiword choice obeys a scalar renewal law.

## Variable list budget under the correct measure

Let Q be the probability measure on ternary prefix cylinders defined by Q(C)=E[Z_r 1_C] for every depth-r cylinder C. Consistency follows from the martingale. For any finite stopping event {τ=r} and measurable list budget K_τ≥0, E[Z_τ f(K_τ);τ<∞]=E_Q[f(K_τ);τ<∞] by summing over exact stopping cylinders. Therefore the expected original squared gain of selected words is bounded by
Q(τ<∞)−E_Q[16^(−K_τ);τ<∞].
If E_Q[K_τ|τ<∞]≤B and q=Q(τ<∞)>0, Jensen gives ≤q(1−16^(−B)). In particular unit critical squared mass requires unbounded list capacity in this size-biased sense (even an almost surely finite list budget with no finite expectation leaves positive strict loss if τ finite Q-a.s.). An ordinary unweighted Haar budget on K need not control this measure; high mass cylinders must be paid for under Q rather than raw count. This is a literal resource lower bound of the type Eliott proposed for arithmetic tensor geometry.

Provenance: [joint variable named-ancestor forest](https://github.com/eliottcassidy2000/each-problem/commit/73b3b42fe9c7b955ac982b0bd673d44ee0b0002f), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The retained list budget is neither a certificate that all positive roots have a donor nor a global Collatz stopping-time bound.
