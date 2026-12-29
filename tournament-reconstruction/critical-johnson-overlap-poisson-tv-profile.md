# The critical Johnson overlap has a shifted Poisson profile

Consider the Johnson chain exchanging a uniformly chosen member of an r-set with a uniformly chosen nonmember among k others, at total rate one. Suppose r→∞ and r²/k→θ<∞. At time u=r(log r+c) for fixed real c the worst-start total-variation distance tends to
`d_TV(Poisson(θ+exp(−c)), Poisson(θ))`.
At θ=0 this is the usual Gumbel profile (one minus the Gumbel CDF). At θ>0 a terminal return cannot simply be thrown away. The result transfers to a physical rare-gate chain provided a TV comparison to the rate-rescaled Johnson chain, including the terminal internal state, is available at this horizon.

Proof. Relative to the original r-set, write X for the overlap at accelerated time t=u/r. Its birth and death rates at x are respectively
`b(x)=(r−x)²/k, d(x)=x(1−(r−x)/k)`.
Compare via common-minimum-rate coupling to an immigration–death process Y with birth θ_k=r²/k and death y, both starting at r. For x≠y, the drift of |x−y| is bounded by
`−|x−y| + |b(x)−θ_k| + |d(x)−x| ≤ −|x−y| + 3rx/k`.
The same inequality holds at equality by taking the total unmatched rate. Here the reference immigration clocks with the same constant rate do not separate a pair, and the reference linear death clocks close a gap at rate equal to its size; replacing the X clocks costs at most the unmatched absolute rate. Also exactly
`(d/dt) E X = θ_k−(1+r/k) E X`,
so E X≤r exp(−t)+θ_k. Integrating yields
`E|X(t)−Y(t)| ≤ (3r/k)(r t exp(−t)+θ_k)`.
At t=log r+c this is O((r/k)log r)=o(1). The law of Y(t) is the sum of independent Bin(r,exp(−t)) and Poisson(θ_k(1−exp(−t))), hence converges in TV to Poisson(exp(−c)+θ). In stationarity X is hypergeometric with factorial moments (r)_j²/(r+k)_j→θ^j for each fixed j, which gives the Poisson limit and, on the integer state space, TV convergence. The stabilizer of the original r-set acts transitively on every overlap shell, so the full Johnson TV distance is exactly the overlap distance; symmetry makes all starting states equivalent.

Compare the [three slow bands](https://github.com/eliottcassidy2000/each-problem/commit/92679fd8114eb470ac99a1bb654220838378947b), which do not themselves handle growing r. Archive parallels: [protected residues](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26192-L26200), [difference of two named witness masses](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50751-L50759), [residue register versus magnitude](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71891-L71899).
