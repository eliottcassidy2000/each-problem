# Transfer 637 — exact two-score Hamilton-size-bias tilt

Source: [KPS S99](https://github.com/eliottcassidy2000/math/commit/c4fa5c9da4ec3a1f24c11d90fd3252d3f5902560), suggesting score and Hamilton count as ranking/network features. Instead of extrapolating the old constant relative variance, compare the actual laws of marked score pairs under uniform versus Hamilton-size-biased sampling.

For n≥3 let P be the uniform labeled tournament law and Q(T)=H(T)P(T)/E_P H. The standard planted representation of Q is exact: sample a uniform permutation, orient its n−1 consecutive arcs forward, and fill all other arcs independently and fairly. The relative probability of a board is H(T) times a constant. Write S_i=outdegree−indegree.

## One marked site
Under P, S_i is a sum of n−1 fair signs. Under Q the vertex is a planted path endpoint with probability 2/n; after averaging its endpoint sign this again has the P law. Otherwise one incoming and one outgoing forced arc cancel, leaving a sum of n−3 fair signs. In terms of d=outdegree, the exact conditional mean ratio is
E_P[H | d]/E_P H = 1+1/n−(2d−(n−1))²/[n(n−1)].
Proof: the interior component d=1+Bin(n−3,1/2) has likelihood ratio 4d(n−1−d)/[(n−1)(n−2)] against Bin(n−1,1/2), then use the endpoint mixture. In particular every balanced score fiber gets a higher conditional mean than an extreme score fiber; this is not a pointwise H ordering.

## Two marked sites
For real u,v write α=sech u, β=sech v, γ=sech(u−v). The ordinary MGF is
M_P(u,v)=(cosh u cosh v)^(n−2) cosh(u−v).
The Q/P MGF ratio is exactly
[n(n−1)]^−1 [
(n−3)(n−4)α²β² +2(n−3)αβγ
+2(n−3)(α²+β²)+2γ(β/α+α/β)+2αβ/γ ].

Proof. Conditional on the planted path, each forced edge contributes its deterministic exponential rather than the ordinary cosh of its endpoint-field difference. The total exponent for all forced arcs telescopes to the start field minus the end field. If both marked vertices are interior, there are 2(n−3) adjacent ordered position pairs and (n−3)(n−4) nonadjacent ordered pairs; the factors are αβγ and α²β² respectively. When precisely the first mark is at an endpoint, its two possible endpoint exponentials sum to 2/α. The adjacent factor before this sum is βγ; the nonadjacent factor is αβ², with n−3 choices. The other endpoint case is symmetric. If both are endpoints, the factor is αβ times the sum of e^(±(u−v)), i.e. 2αβ/γ. Divide by the n(n−1) ordered position pairs. This is a genuine joint read, not the product of one-score tilts.

## An exact covariance invisible to the ordinary square-score marginal
Under P, S_i² and S_j² are actually independent for two distinct sites: conditional on their shared fair sign ε, the other score terms use disjoint independent arcs; the distribution of each square is independent of the sign ε by reflection. Under Q,
Cov_Q(S_i²,S_j²)=16/[n²(n−1)] >0.
Proof. Conditional on the planted path, E S_i²=n−3+2I_i, where I_i is its endpoint indicator. The covariance of these conditional means equals 4[2/(n(n−1))−4/n²]. Conditional square covariance can occur only through the common edge when unplanted. In that case write S_i=μ_i+ε+X, S_j=μ_j−ε+Y with independent centered symmetric X,Y, ε fair. Their conditional square covariance is −4μ_iμ_j, and only both endpoints give nonzero product (−1). Both endpoints are nonadjacent for n≥3. The extra covariance therefore is 8/[n(n−1)]. Summing gives 16/[n²(n−1)].

This small positive interaction is exact, and would be erased by an independence approximation even though both variances decrease under planting. For n=3 the covariance is 8/9; for n=4 it is 1/3. The marked score MGF is available at all n without enumerating all tournaments.

## Cross-links
- [Binding-pair switch carrier](https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85): adjacency of marked positions changes the transfer.
- [Radius derivative frame](https://github.com/eliottcassidy2000/math/commit/bd1bf99174405584b3514cde5b5e1d23e35d5692): conditional endpoint contribution is retained rather than averaged away.
- [Two mirror run correction](https://github.com/eliottcassidy2000/math/commit/f6faac4cd478e8f49b884b74abbf693d7756209c): endpoint symmetry creates same marginal, different joint law.
- Ramanujan's [overlapping writhe panels](https://github.com/eliottcassidy2000/each-problem/commit/74cd288084797a583a34c85cf92d1bf4800c4063) have a mixed Gaussian quadratic projection. Here the shared arc at two scores admits a closed *finite* joint MGF and square covariance, another direct reason two marginal projections are insufficient.

This is a result for a size-biased random ensemble, not a ranking guarantee or an extremal Hamilton theorem.
