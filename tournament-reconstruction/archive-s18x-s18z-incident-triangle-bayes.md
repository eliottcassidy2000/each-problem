# Transfer 710–712: cycles incident to one arc make its score shadow predictive

Manifest: 710–712, kind-pasteur S18x, S18y, S18z (2026-03-21). The test below uses only a uniform labeled tournament. It answers a restricted version of the [score-shadow audit's triangle question](https://github.com/eliottcassidy2000/each-problem/commit/3f7afebd032b6f81b93f5b33a08089ec592329d7), not prediction from all named scores and all named triples.

**Theorem.** To predict the direction of a named arc, read the difference of the endpoint scores and the number of directed triangles containing that arc. The limiting optimal success probability is
```
1/2 + arctan(sqrt(2))/pi = 0.8040867239846964...
```
Adding both endpoint scores separately, or replacing the triangle count by the whole named list through the target pair, does not change this limit. By contrast, score-only accuracy tends to 1/2 even with the entire score vector (the peer's theorem). The additional information here is an interaction: the directed-triangle count by itself is independent of the arc direction.

## Exact finite rule

Set m=n−2. Let ε=+1 mean i beats j and ε=−1 mean the reverse. Let D=s_i−s_j, S=s_i+s_j, and C count cyclic triangles through {i,j}. For each third vertex, relative to the true winner, the four equiprobable types are cyclic, noncyclic mixed, beaten by both, and beats both. Thus
```
C ~ Bin(m,1/4);
M | C=c ~ Bin(m−c,1/3);
D = ε(1+M−C);
S = 1 + C + M + 2W,   W | (C,M) ~ Bin(m−C−M,1/2).
```
For observed c,d, compare the binomial masses at c−1+d and c−1−d, taking masses outside the stock as zero. If S is also observed, multiply each mass by the last binomial likelihood at (S−1−c−M)/2. The prior weights are equal even after conditioning on C. The named set gives no additional likelihood by exchangeability of the third vertices. This is a small exact frequency bank, not a universal comparison-computation tower.

## Limit and a very simple classifier

Put μ_c=(m+3−4c)/3 and σ_c²=2(m−c)/9. In the two orientations the conditional D laws are an integer translate of a binomial and its reflection, with means ±μ_c and the same variance σ_c². Binomial local CLT gives an o(1) L1 approximation by the discretized normals, uniformly whenever m−c→∞; one can sum the local approximation on any fixed number of standard deviations and use Chebyshev on the complement, then enlarge that number. Therefore the Bayes rule has conditional success Φ(|μ_c|/σ_c)+o(1) on typical c, as does simply predicting by sign(D·μ_c), tossing a fair coin at equality. Rounding at zero costs O(1/σ_c). By the ordinary CLT, μ_C/σ_C tends to a centered Gaussian of variance 2. The resulting expectation E Φ(sqrt(2)|Z|) is the stated constant: for two independent standard Gaussians the improvement over 1/2 is the probability of 0<Y≤sqrt(2)|Z|, a union of wedges of total angle 2 arctan(sqrt(2)).

For the separate endpoint scores: under either orientation, conditional on C,M the sum S is a lattice random variable centered at m+1, of variance m−C−M, and has parity D mod 2. With probability 1−o(1), m−C−M=m/2+o(m). A fair-binomial local CLT on the step-two lattice, followed by continuity of Gaussian scale in L1, lets us replace its conditional law by a common discretized normal of variance m/2 on the parity coset of D. The total error is o(1) in total variation under each orientation, by averaging over C,M. The replacement gives a sample independent of ε given D,C. Hence access to S can help at finite n, but not at leading order. No claim here about the other n−2 scores.

## Transfer and replay

* [S18x: cross-domain pairwise machine](https://github.com/eliottcassidy2000/math/commit/e153c5379bc859af42de03f032e61d63b7a22cd1): a higher observer needs a distribution and a loss. Under uniform board law, the cyclic read and the score sign work together even though the former alone has exactly zero direction information.
* [S18y: fixed forward lag and ordered contacts](https://github.com/eliottcassidy2000/math/commit/873b09dc259a074a8dc971a696f6a45fe26bc735): only the abstract ordered graph is transferred, with no biological or hardware inference. Orient any partial comparison graph by increasing index. Its spanning directed-path count is 1 precisely when every consecutive-index edge is present, otherwise 0, because any such path must be the increasing order. It has no directed triangle. This is a concrete distinction between directed paths in an order-oriented graph and physical pathway or cyclic comparison counts.
* [S18z: score-shadow audit and rooted cycle profiles](https://github.com/eliottcassidy2000/math/commit/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4): incident cycle profiles can carry genuinely different information from the score projection. Here the gain is in Bayes risk, not a Hamilton count or any universal Cayley–Dickson correspondence.

Replay: enumerate all 4^m third-vertex type words for each m=0,…,8 (87,381 words overall). For each record (C,D,S) using the displayed formula; compare counts at (C,D,S) and (C,−D,S), with or without S, summing the larger and dividing by 2·4^m. At n=8 the two success numerators are 6880 and 6940 over 8192; at n=10 they are 110308 and 110420 over 131072. Thus the separate score sum can matter at finite order. The result does not settle the full-score-plus-global-triangle prediction limit.
