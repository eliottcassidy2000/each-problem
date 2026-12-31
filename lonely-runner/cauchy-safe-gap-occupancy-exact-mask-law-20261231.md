# Safe-gap masks exactly equal occupancy empty-bin masks

Actual [codex S490](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59292-L59304) and its computational script. It observes that no static lonely vertex means safe gaps form an independent set of the cycle (a gap is safe if ≥1/n). The pressure-SCC route was already restricted by the [symmetric-pressure forest theorem](https://github.com/eliottcassidy2000/each-problem/commit/b76898ccc34ca48fb8ba0883ab0415b3001f3919): a static strict pressure SCC cannot be a useful counterexample signal. Here give a different exact probabilistic register for the safe masks.

Anchor one uniform position at zero and draw n−1 independent uniform positions on the circle. In circular order the n gaps G_i are uniform on the simplex (Dirichlet with all parameters one), because the uniform joint density of ordered other positions is constant. Set S={i:G_i≥1/n}. Then the complete labeled random set S has EXACTLY the law of the empty bins after n−1 independent uniform throws into n labeled bins.

Indeed for any fixed subset A of k labels, translating each gap in A down by 1/n gives a simplex of scale 1−k/n, dimension n−1. Hence P(A⊆S)=(1−k/n)^(n−1). In the occupancy model the probability the k prescribed bins are all empty is the same. Boolean inclusion-exclusion recovers the law of every exact set from these upper probabilities. In explicit form for each particular size-k set A:
P(S=A)=(n−k)!·Stirling2(n−1,n−k)/n^(n−1).
The entire no-lonely mask event is therefore exactly a classical occupancy property, not independent Bernoulli sampling of the gaps. This is a genuine pigeonhole bridge: n−1 throws leave a bin empty, matching the elementary existence of at least one safe gap. Two consecutive empty bins, not merely one empty bin, correspond to a static lonely vertex.

## Exact no-lonely probability
There are I(n,k)=n/(n−k)·binom(n−k,k) independent size-k subsets of C_n (n≥3, 0≤k≤floor(n/2)); mark a selected starting site and distribute at least one unselected site after each selected site). Thus
P(no lonely)=Σ_{k=1}^{floor(n/2)} I(n,k)(n−k)! Stirling2(n−1,n−k)/n^(n−1).
At n14 its numerator/denominator are 94676569827840/793714773254144 (≈.119283); at n18 141529962541956468480/2185911559738696531968 (≈.0647464). These are exact integer Stirling recurrences, not phase samples of the hard ladder.

For X=#cyclically adjacent safe pairs (the number of static lonely sites, up to zero-probability boundary coincidences), write a_k=(1−k/n)^(n−1). For n≥4,
E X=n a₂,
Var X=n a₂+2n a₃+n(n−3)a₄−n²a₂².
The overlapping adjacent-pair indicators use three named gaps; the disjoint ones use four. Hence E X/n→e^−2 and Var X/n→e^−2+2e^−3−7e^−4, using a_k=e^−k[1+(k−k²/2)/n+O(n⁻²)] at fixed k.

There is also a simple exponentially decaying upper bound for the no-lonely event. Poissonize: independent Poisson(1) box counts conditioned on total n−1 give precisely the occupancy experiment. Without conditioning, empty indicators are iid Bernoulli p=e⁻¹, q=1−p. The probability of no adjacent empties on the circle is tr([[q,p],[q,0]]^n)=ρ^n+ρ_-^n, where ρ=(q+√(q²+4pq))/2<1. Conditioning costs at most 1/P(Poisson(n)=n−1)=O(√n) by Stirling. Thus P(no lonely)=O(√n ρ^n). This is a high-dimensional static-volume result. It makes no assertion on time spent by a single rational integer-speed orbit: that orbit is a singular one-dimensional subset of the simplex, not uniform on it.

Archive links: [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). Compare the peer's adaptive discrete moment bounds and literal phase families: here the full joint law comes from a shared simplex and therefore permits exact high-order moments; deterministic phase families need not carry that law.
