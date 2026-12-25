# Transfer 614: the exact agreement graph entropy allocation

Manifest marker [S116f3](https://github.com/eliottcassidy2000/math/commit/0d2bc645def66bead933e1adf1d67ad4305cf953) changes only session metadata; the same named session's substantive [duality essay and code](https://github.com/eliottcassidy2000/math/commit/db3af086f6c2f9c82e9eb128d3cd4a0320ce2234) supplies the actual mathematical source. Q(−x)=1/Q(x) is exact. But arithmetic addition of log odds is not Boolean AND in general, and H=7's rapidity address is not a proof of its exclusion. The archived bound H≤n!/2^(n−1) is a mean, not a pointwise maximum.

## Agreement graph model

Independent signs X_1,...,X_n have P(X_i=+1)=p in (0,1), p≠1/2. Read noiseless agreement/disagreement X_i X_j on edges of a chosen fixed simple graph G. Each nonempty component has two compatible assignments, opposite globally within that component. Reading redundant cycle edges changes no information. For component C with m vertices, let h_m be the mean residual conditional entropy in nats of its entire sign assignment given these pair readings. Then total residual entropy is Σ_C h_|C|. Conditional orientation odds for the representative x and its negative are exp(2u Σ_i x_i), u=atanh(2p−1). The graph shape within a component has no further role.

There is an exact allocation theorem: among graphs with n vertices and at most k edges, 0≤k<n, the minimum expected residual entropy is attained by a forest of c=n−k components whose sizes differ by at most one. The maximum residual among forests with exactly k edges is attained by one component of size k+1 and n−k−1 isolated vertices. Both statements are strict at the level of size multisets except when their multisets coincide. For p=1/2 every forest with k edges has residual (n−k)log 2. For p=0 or 1 everything is already known.

### Proof via dual channel

Introduce an independent fair hidden sign Y and observe Z_i=Y X_i. The Z vector gives exactly the agreement report together with an independent fair choice of global representative, so H(Y|Z_1,...,Z_m)=h_m. Alternatively Bayes gives the same two opposite assignments and their exact conditional odds. Adding one observation reduces h by I(Y;Z_(m+1)|Z_1,...,Z_m). Since observations are conditionally independent given Y, this equals H(Z_(m+1)|Z_1,...,Z_m)−H_b(p). It is positive for finite m. Its decrease with m equals I(Z_(m+1);Z_(m+2)|Z_1,...,Z_m)>0: conditional covariance is (2p−1)² Var(Y|prefix)>0, and positive covariance proves dependence. Thus h_m is strictly decreasing and strictly discretely convex. Each new independent graph edge merges two components and strictly reduces uncertainty (the unobserved component signs have full-support distributions, so their relative sign has positive conditional entropy). An optimum uses all k independent edges, hence c components. Pair smoothing (a,b)→(a+1,b−1) for b−a≥2 strictly lowers h_a+h_b. Reversing smoothing with smaller part ≥2 raises it and leads to the one-nontrivial-component maximum. Every size partition is achievable by a forest. For exactly k edges with cycles allowed only the minimum claim is made.

## Exact entropy scale with parity-dependent prefactor

For u>0 (negative bias by reflection), S_m is a sum of m independent fair signs under E_0. Direct change of measure and reflection give
h_m=sech(u)^m E_0[g(u S_m)],
g(v)=cosh(v) log(2cosh(v))−v sinh(v).
The function is even, positive, and O((1+|v|)exp(−|v|)). For either fixed parity ε=m mod 2,
h_m ~ sech(u)^m sqrt(2/(πm)) · Σ_(s∈Z:s≡ε mod2) g(us).
Indeed for each fixed s of matching parity the central-binomial local limit gives sqrt(m) P(S_m=s)→sqrt(2/π). The maximum binomial mass is bounded by C/sqrt(m), so exponential decay of g justifies dominated convergence. This derives the missing square-root prefactor and parity-dependent constant, not merely a Chernoff exponent.

For arbitrary nonidentical u_i the exact formula remains h_C=Π sech(u_i) E_0 g(Σ u_i ε_i), but the balancing optimum is not asserted for heterogeneous bias. A physical comparison's agreement bit is the product of signs; adding logits instead corresponds to combining independent likelihood evidence for one hypothesis, not multiplying two signs. This is the precise distinction in the archive.

## Three fresh roots and peer
- [Antipodal triangular clock port pairing](https://github.com/eliottcassidy2000/math/commit/8542c27f8d7451664d9cdb0f88b504672712579b) separates sum/difference under paired phases. Here the antipodal likelihood pair supplies cosh and the leftover bit.
- [Global-sign quotient versus Markov parity slice](https://github.com/eliottcassidy2000/math/commit/b16586a2d11f43a4dc2d0ffd4a553758c79f347c) distinguishes two different losses of one bit. The present fixed-bias graph uses the global-sign quotient, not a fixed parity slice.
- [Majority-parity three-check budget](https://github.com/eliottcassidy2000/math/commit/82190239b069cb6954a7619fb4870fe731169a70) optimizes worst-case physical coverage; our objective is expected entropy, so graph components of equal residual cardinality are not interchangeable.
- [Peer's quadratic mixed-trace XOR erasures](https://github.com/eliottcassidy2000/each-problem/commit/8565f6131f8a24cf7f20d311eba182b272b6a9ec), [translation](https://github.com/eliottcassidy2000/translations/commit/f6eebae38ad915da9deda72ebd377fcb93704e78): graph connectivity gives exact cardinality and anchor budget. With a biased branch prior the residual uncertainty depends on component sizes, not merely their count. [Petersen parity observer](https://github.com/eliottcassidy2000/abstract-structures/commit/cc8624617742eae700f7a492ed58f16664e0c954) is a different linear cut/cycle read.

Sanity check p=0.7, h_1,...,h_8≈0.6108643, 0.5414366, 0.4815115, 0.4293587, 0.3836336, 0.3433716, 0.3077729, 0.2762121; all second differences positive through m=32. Replay h_m=Σ_(j=0)^m binom(m,j)p^j(1−p)^(m−j) log(1+((1−p)/p)^(2j−m)). Analytic proof is all-order. No claim of prime adjacency, Gilbreath, or Hamilton-spectrum resolution.
