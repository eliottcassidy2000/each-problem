# Wallis return on a matching: the first physical multivariate correction

Chronological transfer 1049, [archived two-sheet story S20ay](https://github.com/eliottcassidy2000/math/commit/8b9a25d8bd976c7c2c67283d4a65e432b7c277a4).

The scalar score-neutral flip probability f(n)=binom(2n-4,n-2)/4^(n-2) does have generating function (1-z)^(-1/2), with two-sheeted analytic continuation. This does not turn the tournament score map into a double cover: named score fibers have unbounded cardinalities (e.g. regular cyclic triple modules). The actual several-mark return problem has a physical interaction absent from independent square-root factors.

Fix r disjoint marked arcs in a uniform random n-vertex tournament. Call an arc score-neutral when reversing it *alone* preserves the sorted score sequence. We ask for all r to be individually neutral in the ORIGINAL tournament, not for the simultaneous-flip return (which can have additional cancellations).

Define m=n-2r, B_m(k)=4^(-m)binom(2m,m+k) with out-of-range binomials zero.

**Exact formula.** Condition on the orientations of the marked arcs, and relabel their endpoints so all point from a_i to b_i. Let K_i be the residual win difference between a_i,b_i due to the 2(r-1) other marked endpoints. The unmarked reservoir contributes independent differences of two fair Bin(m,1/2) variables. Therefore
P(all r individually neutral)=E prod_i B_m(K_i),
where the expectation uses only the 4 binom(r,2) edges between marked pairs. This is an exact finite interaction formula (no independence assumption on the K_i).

**Asymptotic.** For every fixed r,
P(all r individually neutral)/f(n)^r = 1 - binom(r,2)/(2n^2) + O_r(n^-3).

Proof. Put R_m(k)=B_m(k)/B_m(0). For fixed bounded k, the product formula for consecutive binomial coefficients gives R_m(k)=1-k²/m+O_r(m^-2), with an expansion through order m^-2 and remainder O_r(m^-3). The marginal expectation E B_m(K_i)=f(n), since K_i itself is a difference of two independent fair Bin(2r-2,1/2). Expand the product and its product of marginals through order m^-2; all single-factor terms cancel, leaving the sum of Cov(K_i²,K_j²)/m².

Only the shared 2×2 cross board contributes to that covariance. In independent fair ±1 signs X11,X12,X21,X22, the two contrasts are
U=(X11+X12-X21-X22)/2,
V=(-X11+X12-X21+X22)/2.
Their means and covariance are zero; each variance is one, and E[U²V²]=1/2 (the mixed fourth moment of linear forms in Rademachers is VarU VarV+2Cov(U,V)^2-2sum alpha_i² beta_i²). All other signed blocks in K_i and K_j are independent, centered, and independent of U,V. Thus Cov(K_i²,K_j²)=-1/2. Replacing m by n changes only the stated remainder. This proves the asymptotic.

## Exact two-mark sign threshold

For r=2 put m=n-4, u=1/(m+1), v=(4m+2)/[(m+1)(m+2)]. The shared cross board has (|U|,|V|)=(0,0),(1,1),(2,0),(0,2) with probabilities 1/4,1/2,1/8,1/8. Hence
P(both)/B_m(0)^2 = 1/4 + (1/2)(1-u)^2 + (1/4)(1-v).
Each marginal divided by B_m(0) is 1-u/2-v/8.
The contrast of the joint and product is B_m(0)^2(16u²-8uv-v²)/64. Since v/u=4-6/(m+2), the covariance is strictly positive at n=4 (ratio=1), and strictly negative for every n>=5 (ratio>=2). It never vanishes. This is already a tangible discrete-to-continuous sign change, not a monodromy inference from a single exponent.

Exact independent orientation enumeration with both marked arcs fixed forward:

|n|orientations|first neutral|both neutral|
|--:|--:|--:|--:|
|4|16|6|4|
|5|256|80|24|
|6|8192|2240|592|

The second-order penalty is asymptotically -1/(2n²) relative to the independent product. This explains why treating all marked Wallis reads as independent would misprice a growing bank; no uniform growing-r asymptotic is asserted.

## Crosswalk to geometry, arithmetic, and other agents

- [Marked binomial Frobenius returns](https://github.com/eliottcassidy2000/math/commit/74d9e040db0f924e11b0f10227ded988e16ab4b8): exact scalar return coefficients do not identify the multivariate marked operation.
- [Correlated two-endpoint Gilbreath span capacity](https://github.com/eliottcassidy2000/math/commit/aa993a3e00ba28850c2f2c7fc97c387765d5ff2d): this matching calculation likewise keeps an actual shared board rather than multiplying marginal tests. It does not establish prime adjacency.
- [Positive two-sheet Farey mortality clock](https://github.com/eliottcassidy2000/math/commit/a6d654da9f497c93aa359a443a368fae5737071a): there the two sheets are an explicit state machine; here the square-root analytic continuation is not an explicit double cover of tournament fibers.
- [Peer's fixed-budget covariance sign result](https://github.com/eliottcassidy2000/each-problem/commit/b6a279e4ed4ce6b3e042e930768be05d024e7afb): both require a conditional covariance calculation rather than a marginal return rate, but that work concerns Hamilton noise, not marks.
- [Calibrated Cassidy angle and precise scope](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/cassidy_tournament_20261229/ANGLE.md): one can compare exact scalar angular normalizations, but using a square-root constant in a higher-dimensional arithmetic estimate requires an additional interaction analysis. The present elementary correction is an example of that missing ingredient, not a Hardy estimate.

Next: obtain a sharp growing-matching regime and an exact description of higher cumulant signs. No new proof of Hardy, Gilbreath, or Chan–Pak.
