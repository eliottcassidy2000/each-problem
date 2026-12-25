# Transfer 674–676: the finite-board crossover at a star zero endpoint

The [repeated limit-function endpoint estimator](https://github.com/eliottcassidy2000/each-problem/commit/242b109f802b2cec1f067d98e8f3e9e983996a35) has a growing-b finite-board counterpart for a star read graph, or finitely many vertex-disjoint stars after the exact coefficient normalization. This treats named random tournament reads, not deterministic Hamilton extrema.

## The finite read is a lattice variable

For a single d-leaf star let W=binom(d,2) and let U_d be the sum of the d independent arc signs oriented out of the center. The degree-normalized read polynomial is exactly
`1+z(d−U_d²)/(2 sqrt W).`
There is only one possible wedge component in a supported forest, and the signed wedge sum is (d−U_d²)/2. For a union of vertex-disjoint stars, W is their total wedge count, and the exact degree-normalized polynomial factors into one such linear factor per star, each using the same denominator 2 sqrt W. This uses falling-factorial normalization of each degree 2k by (n)_(2k)/(2 sqrt W)^k; it need not be an exact product under one common ordinary edge fugacity. With a single star the difference is only a known scalar change of z.

Assume the largest degree is d→∞, attained by a fixed number m of stars, and every lower degree is at most (1−η)d for some fixed η>0. In b independent boards let M be the least absolute negative zero, and put c_d=2 sqrt W/d. Once one top star has U_d²/d<η, no lower degree can supply a closer zero. Thus with probability tending to one (b→∞),
`M/c_d = (1−L²/d)^−1,`
where L is the smallest absolute imbalance among the mb independent top-star readings. The single-star case has no competitors. Its exact probability is Pr(L>s)=(1−Pr(|U_d|≤s))^(mb).

## Three sampling regimes

1. **Subcritical b=o(sqrt d), b→∞.** The interval |U_d|≤sqrt(dt)/b contains asymptotically sqrt(dt)/b integers of the correct parity. The binomial local limit assigns each mass asymptotic to sqrt(2/(πd)) uniformly in this window. Thus b²(M/c_d−1) has limiting survival exp(−m sqrt(2/π) sqrt t), the ideal-function Weibull law in a simultaneous finite-n, growing-b limit.
2. **Critical b/sqrt d→β∈(0,∞).** On a subsequence of fixed parity π=d mod 2, for every fixed integer s≥0,
`Pr(L>s) → exp(−m β sqrt(2/π) # {l∈Z: |l|≤s, l≡π mod2}).`
So d(M/c_d−1) converges to the square of this integer-valued minimum; it is a parity-dependent lattice law, not the continuous Weibull law.
3. **Supercritical b/sqrt d→∞.** The minimum |U_d|=π occurs with probability tending to one. The best finite-board endpoint c_d/(1−π²/d) is attained, rather than refined indefinitely at the ideal b^−2 scale.

The local limit used here is the elementary Stirling approximation to 2^−d binom(d,(d+l)/2) for l≡d modulo 2 and l=o(sqrt d). At a fixed lattice threshold the critical-law statement uses the exact discrete event for L; the transformed zero variable is interpreted by convergence in distribution. A general read-graph counterpart needs additional control of its finite-board near-zero coefficient and need not have this identical lattice effect.

## Archive intake and scope

- [674: ranked-token comparator experiments](https://github.com/eliottcassidy2000/math/commit/8931020cd14cab417075ae444199dc8934ee0e77). A single strictly ordered scalar logit list is a transitive tournament; different contexts can create cycles when comparisons are combined. A gap or a cycle alone is not a calibrated hallucination probability or a performance guarantee. Preserve the comparison context, as the star law preserves the parity context.
- [675: session-close model receipt](https://github.com/eliottcassidy2000/math/commit/0f8f4e789d4364410500bcfe5f81445cf26770e6). The receipt separates investigated practical probes from mathematical inventory; it adds no controlled evidence for deployment claims. A finite-n zero crossover similarly needs an actual finite law, not just an ideal limit or implementation promise.
- [676: Cartan-style split](https://github.com/eliottcassidy2000/math/commit/c8882b3595da1e0857e9dc06bc9d5fee678b0ab6). The skew/symmetric decomposition is literal: every real square matrix splits as (A−Aᵀ)/2+(A+Aᵀ)/2, and the commutator of two symmetric matrices is skew. That identity does not establish a transformer gauge interpretation. Here too a literal decomposition (disjoint stars) is what gives an exact product, not an analogy of dimensions.

With or without a Gaussian bulk, the star sampling crossover does not make any statement about consecutive primes or the deterministic Hamilton polynomial.
