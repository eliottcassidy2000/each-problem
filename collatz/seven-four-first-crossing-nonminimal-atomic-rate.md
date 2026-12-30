# Exact exponential rate of the nonminimal physical 7/4 crossing charge

The [7/4 first-return calculation](https://github.com/eliottcassidy2000/each-problem/commit/2552155c39705112283735309a7a4096c7ad0cc9) concerns survival of a positive prefix; here the stopping event is instead the **first crossing of a high debt threshold a**, as in the [archived Haar debt queue](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md).

For every fixed σ>1, weight each odd positive integer u by u^(−σ), and count, in every first-crossing cylinder, all representatives except its least positive one. For integer a≥1 the total charge W_σ(a) has exact exponential rate
```
lim_(a→∞) W_σ(a)^(1/a) = 1/r_σ,
r_σ>1 solves r_σ^7 − 2^σ r_σ^4 + 1 = 0.
```
For σ=2, r_σ=1.5650375878… . This rate is for the already-discardable nonminimal charge, not for the inherited representative.

Proof: if K is the cumulative number of halvings at crossing, its cylinder modulus is B=2^(K+1), with least positive representative u₀≤B. Its nonminimal charge lies between (ζ(σ)−1) B^(−σ) and ζ(σ) B^(−σ), since (j+1)B≥u₀+jB≥jB. The first-crossing cylinders are disjoint. Thus it is enough to sum 2^(−σ K) over first-crossing words. Give the increments 7−4k the tilted weights
```
w_k=2^(−σ k) r_σ^(7−4k),  k≥1.
```
The scalar moment sum is r^7/(2^σ r^4−1); at r=1 it is <1, tends to infinity, and as a function of log r is strictly convex. It crosses one exactly once for r>1, with positive derivative. Hence the w_k form a probability measure of positive debt drift. The first passage of level a occurs almost surely and its overshoot is 0,1 or 2. Undoing the tilt over all finite first-passage words traps their original weight sum between r_σ^(−a−2) and r_σ^(−a). Multiply by the zeta bounds and 2^(−σ) from B=2^(K+1).

For a fixed positive integer u and any cylinder on its orbit with B>u, its literal representative is the least representative. If that seed crosses arbitrarily high thresholds, its weight u^(−σ) therefore survives at every sufficiently high threshold in the omitted part. The new rate cannot pay that inherited atom. In Principia's [pinned campaign v2](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d), the relevant abstract transfer I checked is community declaration KilledGapTailCore.mass_eq_zero_of_summable_tail, file KilledGapTailCore.lean line 53: it requires the *same nonnegative x* below each tail of a summable nonnegative majorant. This is not a claim to have identified the announcement's underlying Collatz-specific declaration or discharged that domination hypothesis.
