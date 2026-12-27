# Transfer 2007 — labeled pair-law collision at the actual four-runner floor

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68927 (S603). At δ=1/4 compare speed lists A=(1,2,3), B=(1,6,3) with names in that order. In a common 24-cell partition t∈[j/24,(j+1)/24], the exact bad-mask counts (bit i means distance to integer <1/4) from masks 0 through7 are

A: 0,6,4,2,6,0,2,4
B: 2,4,2,4,4,2,4,2.

Proof: each discontinuity has denominator divisible into 24, so evaluate midpoint (2j+1)/48, bit i iff min(r,48-r)<12, r=(v_i(2j+1)) mod48. Thus all named single probabilities equal 1/2, and all named pair overlaps (1/4,1/6,1/4) equal across both lists. Their triple overlaps differ (1/6 vs1/12); p0=0 vs1/12. A is tight at 1/4, B strictly loose. The *whole named pair law* cannot decide strictness even at N=4, not just the scalar second moment. This corrects any suggestion that no exact physical low-order collision is known, but it is not a proof that every fixed order is blind at the moving LRC floor.

At fixed δ=1/4 one can extend this collision to arbitrarily many distinct positive speeds retaining the pair law and zero vs positive safe mass. Append w=24, then96,384,... . Each new speed divisible by the common denominator of all existing cell endpoints, so its good/bad indicator has marginal 1/2 on every old cell, exactly independent of the full old mask. The new denominator bank divides 4w; iterate. The full depth polynomials multiply by ((1+z)/2)^r. In the loose family the surviving positive measure is 2^-r/12. This is a fixed-threshold construction, not the LRC floor 1/(k+1) for the enlarged k. Primitive gcd remains1.

General Bonferroni tail identity: for any integer depth D in [0,k],
Σ_{j=0}^r (-1)^j E binom(D,j)=p0+(-1)^r E[1_{D>0} binom(D-1,r)].
This follows from the alternating partial Pascal identity. Every finite positive speed set has positive full-depth mass on 0<t<δ/vmax; hence if covered, the partial sum is strictly nonzero of sign (-1)^r for every r<k, regardless of a minimal subfamily Helly number. This is not evidence of an all-order moment-identification obstruction by itself. For abstract histograms on 0..k, matching first k-1 moments leaves a one-dimensional difference a(-1)^j binom(k,j); hence |p0-p0'|<=2^(1-k) by total positive mass. The bound is attained by even/odd binomial laws, whether or not these can be realized by actual runner speeds. This separates exact moment cancellation from the physical realization problem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f9b8e9bdac2739b5fbafea9287fa45eb1ef7bd2c — monad-explorer-2026-07-09-S2: THM-666 clamped grid-port PROVED + phi-interval drift composition (closed-form valid-phase interval; mass criterion; exact-rational checker) -- 100% fire on single-scale all r; residual = detuned-harmonic families (loose, M = 2/23, foreign-ruler witness 48/161); gcd-subgroup dispatch named; HYP-5717; canon + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f — oracle-2026-05-31-S2: H=17, H=19 α-tuple enumerations PROVED
- https://github.com/eliottcassidy2000/math/commit/206f582e4573991d52b9715dc11f008d4309837e — opus-2026-03-22-S179: 24-cell + permutohedron — polytope trinity, D4 triality, icosahedral G_5
