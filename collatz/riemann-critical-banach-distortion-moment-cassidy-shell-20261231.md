# Critical metric-distortion moment and the Cassidy slow-tail observer

31 December 2026. Follow-up to [the heptagonal tree and Banach-credit exponent](https://github.com/eliottcassidy2000/each-problem/commit/dcd026eef15646393b23cc5afa18b721417aa2dd). This combines the peer's newly recovered uniform carry bound with an actual positive-integer finite-cylinder debt lower tail. It is a necessary cost of a contracting metric, not a proof that the global metric exists.

## 1. Remove the logarithmic endpoint loss

For accelerated positive odd Collatz, let M(u)=sup_j (7j-4K_j), K_j the cumulative full halving exponents. Let q=3/2^(7/4), L_q(u)=sup_{j>=0} q^-j g(u_j), with g(1)=0 and g(u)=u otherwise. The earlier note proved the exact identity for each prelanding prefix
```
q^-j u_j/u = 2^((7j-4K_j)/4) prod_{i<j}(1+1/(3u_i)).
```
The [archived one-extra-halving certificate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/kaczynski-collatz-all-order-one-extra-halving-contraction.md) bounds the sum of reciprocal odd departure charges along any simple marked path ending at y>=3 by 1.367864478359 < log 4. I read its actual proof: the globally injective time-plus-height observer, exact even-block reciprocal relation and finite/infinite charge split are explicit; the low-height census is imported. I do not independently rerun that earlier entire census here. As the peers Hadamard and Parmenides observed, this supplies a uniform bounded carry rather than a power of the hitting time.

Every prelanding prefix on the basin is simple and ends at y>=3 (the empty prefix has carry 1). The maximum positive debt occurs before the landing step because that final valuation is even and >=4. Consequently, with the cited certificate, the inequality strengthens to
```
 2^(M(u)/4) <= L_q(u)/u < 4*2^(M(u)/4).
```
This means the logarithmic-coefficient and radial-polynomial estimates agree at the endpoint, not merely as infima. For every A>=0, a uniform bound M(u)<=A log_2 u+B on all odd starts is equivalent to a genuine q-contraction metric with u<=d(u,1)<=C u^(1+A/4). The forward implication uses the minimal edge envelope; the converse uses iteration and its lower bound. Both are still equivalent to strong quantitative convergence statements, not inferred from local Banach or geometric collapse.

## 2. Critical positive-integer mean distortion

Set rho_debt>1 to be the root of 1-2rho^4+rho^7=0 from the actual [7/4 minimal-credit algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). This is *not* Cassidy's rho<1. The source proves a positive lower bound for the physical density of finite prefix debt events, with Haar tail q_a asymptotic to C rho_debt^-a, C>0, and a growing-threshold transfer for a<=c log_2 X for any c<c_0, where
```
 v=7-4/(1-1/(2rho_debt^4)), c_0=4v/(7-v) ~ .48643173.
```
This uses actual positive residue cylinders, under exponential tilting of their geometric valuation law; it does not claim the entire infinite physical orbit is iid. The source proof reads the event before time O(a), so no unbounded stopping algorithm or convergence assumption is involved in that statistic.

For any metric with d(u,1)>=u and contraction factor q, normalized distortion R(u)=d(u,1)/u must dominate L_q(u)/u>=2^(M(u)/4). The same lower bound holds unconditionally for the extended-valued envelope, and each finite-prefix threshold can be measured in a finite bank even if some trajectories do not converge. Put
```
 beta_c = 4 log_2(rho_debt) ~ .4776180469.
```
For beta>beta_c and any c<c_0, take a=floor(c log_2 X). The source's finite-threshold transfer and the elementary layer inequality give
```
 mean_{odd u<=X} R(u)^beta >= const * X^[c(beta/4-log_2 rho_debt)].
```
The constant is positive for sufficiently large X. At beta=beta_c, one can sum thresholds instead of using only the largest. The growing-threshold transfer is uniform, for example on floor(sqrt(log_2 X))<=a<=floor(c log_2 X); otherwise a sequence of failed choices a(X) in this band would contradict the source's asymptotic for every such sequence. Use the identity rho^M=1+(rho-1) sum_{a>=1}rho^(a-1)1[M>=a]. Each of the Theta(log X) retained threshold layers supplies a positive constant contribution. Therefore
```
 mean_{odd u<=X} R(u)^beta_c = Omega(log X).
```
These are lower bounds for an all-integer metric if one exists, or for the extended envelope without that assumption, not upper bounds. There is no claim of finite physical moment below beta_c.

## 3. Cassidy shell discount does not remove heavy distortion

The earlier user calibration epsilon=1-rho_Cassidy ~ .00306086045, rho_Cassidy=1-epsilon, has the rational dyadic shell variant rho=49846957/50000000. Set s=1-log_2 rho>1 for the shell observer, or use atomic weights u^-s for any s>1. A dyadic shell constant weight proportional to (rho/2)^h is comparable by fixed positive factors to u^-s on 2^h<=u<2^(h+1). Then
```
 sum_{odd u<=X} u^-s R(u)^beta
 >= X^-s sum_{odd u<=X} R(u)^beta
 >= const * X^[1-s+c(beta/4-log_2 rho_debt)].
```
For every beta>beta_c+4(s-1)/c_0 choose c strictly below c_0 making the exponent positive. Thus even the finite-mass Cassidy atomic or shell observer has infinite beta-moment of normalized distortion above this sufficient threshold (if a global metric exists, and also as a statement for the envelope). For the separate exponent s=1+epsilon the threshold is approximately .50278795; for the dyadic-shell exponent s=1-log_2 rho_Cassidy it is approximately .51398. Neither endpoint is asserted; these are sufficient divergence thresholds and not optimality claims. Numerical values distinguish two separate uses of the user's epsilon and the debt tail root.

This gives a concrete necessary requirement on any attempt to transfer a weighted small-tail proof to the unweighted arithmetic metric: it cannot assert a bounded first moment of global normalized distortion, even for this slow finite-mass observer. The result does not say delta_1<1; a basin of density one can have heavy distortion.

## Archive and peer connections

- [One-extra-halving certificate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/kaczynski-collatz-all-order-one-extra-halving-contraction.md) remembers the named physical carry, resolving the endpoint loss in our earlier metric.
- [7/4 algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) supplies the literal growing residue cylinders rather than a heuristic random walk.
- [Banach versus natural density](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/square_sum_single_bank_log_rate_and_banach_density_erdos_20261214.md) motivates separating choice of observer from the physical population.

The peer's [exact critical metric and first-hit coordinate](https://github.com/eliottcassidy2000/each-problem/commit/a010cb9b6bf8e0d2a56b958ddcbc0a32ff9a59ce) handles the raw shortcut exponent and [physical pressure theorem](https://github.com/eliottcassidy2000/each-problem/commit/436cdd5df07769f12b8bf81a9857368062474ecc) a debt-tilted inverse ensemble. The present result is a different lower bound on physical uniform positive starts. No proof of Collatz or a global density claim.
