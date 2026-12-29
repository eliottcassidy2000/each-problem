# A sharp second-moment wall for exact speed banks

This extends the [all-speed first-moment wall](https://github.com/eliottcassidy2000/each-problem/commit/cbb9a76341684f94027a003bf31c77c55fabbdc9) in a different direction: Haar phase, but the entire named pair-moment matrix. It does not rule out geometry-aware or speed-dependent duals.

Let k≥2, X_i be the indicator of danger ||v_i t||<h, and put p=2h. For any rational 0<h<1/2, choose a base Q divisible by the denominator of h and by lcm(2,…,k+1), and take v_i=Q^(i−1), 1≤i≤k. Under uniform t in [0,1), danger is exactly the first base-Q digit of {v_i t} lying among the lowest hQ or highest hQ digits (apart from null endpoints). Thus the actual full joint law on this primitive, divisor-covering bank is iid Bernoulli(p), not just asymptotically so. In particular the probability of live phase is (1−p)^k.

Given only the named first and second moments p,p² of that bank, the sharp forced lower bound on live mass is

    max{0,(1−p)(1−(k−1)p)}.

Indeed, for C=sum X_i, the polynomial (1−C)(1−C/k) is at most 1[C=0] on {0,…,k}, giving the second term. When that term is nonnegative, assign mass p² to C=k, kp(1−p) to C=1, and the remainder to C=0, choosing the singleton uniformly. It has the required named moments and attains the bound. For k≥3 and p≥p0=1/(k−1), start from the zero-live law at p0, then independently OR each bit with an independent Bernoulli((p−p0)/(1−p0)) bit. Pairwise independence and zero live mass both persist. For k=2 the bound already covers the whole interval.

Consequently for k≥3 at the Lonely Runner target h=1/(k+1), even an exact Haar named-pair bank admits an abstract all-cover law with precisely the same data as the actual positive-live law. Any relaxation using only that data, even with all consequences of positive semidefiniteness of the degree-one moment matrix, cannot certify strict live mass on every such speed bank. This is a limitation on those observables, not a claim that some other integer speed bank realizes the zero-live distribution.

The third moment breaks this identical-data obstruction: the polynomial −(C−1)(C−3)(C−4)/12 is also a lower bound for 1[C=0] at every integer C≥0. Plugging in the iid factorial moments at p=2/(k+1) gives (k−1)^2/(k+1)^3>0. Compare the archive's [adaptive adjacent-root moment bound](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36). The remaining LRC burden is to control this or another triple inequality for non-lacunary banks.
