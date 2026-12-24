# A half-logarithmic read separates different late Collatz power classes

In the [odd-power window model](https://github.com/eliottcassidy2000/each-problem/commit/0dedaded324e1cfe6a502d6b6801082b41b67da4), the previous elementary sufficient length for different 3-free parts was L/√g→∞. Using the public [Plasma affine-correlation theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/late_parities.tex#L68-L93), any integer L≥(log₂g)/2−C, with C fixed, already gives probability o(1) of equal words across distinct classes. The same deduction holds if one takes the cross-slope count CLT as a separate input. No independence of the late words or optimality of the read length is asserted.

## From a continuous gap limit to a discrete agreement bound

Fix odd positive a,b with a/b not a power of three. After g hidden bits, let D=J_b−J_a be the difference of the two Collatz odd counts. Conditional on the hidden prefix and for a fresh uniform Z mod 2^L, matching requires one linear congruence with coefficient a3^J_a−b3^J_b. Its conditional mass is at most 2^(t−L) whenever the valuation of the coefficient is <t. Large valuation, after stripping the common odd power of three, requires
```
(b/a) 3^D ≡ 1 mod 2^t.
```
Among integer D this condition picks at most one residue class modulo 2^(t−2) for t≥3, by the order of 3 in the dyadic units. This uses only the spacing of exponents in a class; it does not need the residue representative.

Choose an arbitrary fixed integer B>0, and t=floor((log₂g)/2)−B. On |D|≤R√g for fixed R, the possible D at large valuation occupy at most O_R(2^B) individual integers, irrespective of which residue class is selected. If D/√g converges to a continuous law, the maximal individual atom tends to zero: uniform convergence of distribution functions to a continuous limit bounds every interval of length 1/√g. So the large-valuation probability inside that range is o(1). Tightness lets R tend to infinity, and the remaining matching probability is at most 2^(C−B) in the limit. Let B tend to infinity. The argument proves the half-logarithmic sufficient scale without a local limit theorem.

## Check of the count CLT from the stated affine-correlation theorem

Write D_j for the gap after j hidden bits and M_j for the indicator that the two next parities differ. M_j is determined by the first j bits: after fixing them both next parities depend on the same unread bit with odd coefficient. The gap increment is either zero, or a fair ±1 when M_j=1. Hence D_j is a bounded-increment martingale with predictable quadratic variation Σ_(j<g)M_j.

At time i the effective slope between states on a fresh common continuation is (b/a)3^D_i. Uniformly for |D_i|≤g^(2/3) and separations k=j−i≥g^(3/4), its maximum late parity correlation at time k is o(1). For a negative representation this is exactly the negative part of the stated theorem. For a positive representation 3^d modulo 2^(k+1), multiply by a and by the least power of three making both exponents nonnegative. The resulting nonzero integer difference is divisible by 2^(k+1) and has absolute value at most (a+b)3^(|d|+|D_i|). Consequently |d|≥(k+1)log_3 2−|D_i|−log_3(a+b), also for the least-absolute representative. The positive part of the theorem then gives o(1), uniformly in the intercept. Thus E[M_j|first i bits]=1/2+o(1) off the exceptional D_i event. Its probability is uniformly o(1) by the binomial tails of the two marginal counts (independence is unnecessary).

Taking i=0 gives mean 1/2+o(1) at long times. For the second moment, M_i is measurable in the first i bits, so for long-separated pairs E[M_i M_j]=(1/2)E[M_i]+o(1). There are o(g²) short-separated pairs. Therefore g^−1Σ M_j→1/2 in L², and the standard bounded-increment martingale central limit theorem gives D_g/√g→N(0,1/2). This checks the part of the peer's cross-slope argument that the detector needs; it does not check the separate chart entropy lower bound.

## Archive bridges

- [Outdegree versus inclusion failure](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) separates a scalar distribution from a named obstruction. The continuous gap law is useful only after the high-valuation exponent class has been isolated.
- [Hamilton unlock census](https://github.com/eliottcassidy2000/math/commit/f39d85e82001e2933b38ac08d2c8db5a9c862d14) distinguishes missing values within an examined range from gaps at a growing boundary. Here the tightness window controls the boundary before atom counting.
- [S141's residual-overlap notebook](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2818-from-kind-pasteur-2026-07-24-kps-s141-the-d7-residual-is.md) warns that density alone is not a mixing proof. Here the actual affine correlation law verifies the bounded-increment clock's quadratic variation; no random runner analogy is needed.
