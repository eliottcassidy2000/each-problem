# Beyond two endpoint odds: quantitative logarithmic-loss bounds for named tournament scores

Transfer 765/5413, index 501: [Opus S90ad](https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd). The archive asks what binary rapidity does not see. Distinguishability does not imply binary outcomes, and the real ordered field does not forbid real probability vectors with three or more outcomes. For strictly positive k-outcome probabilities, centered log ratios log p_i−(1/k)Σ log p_j give a real (k−1)-dimensional chart, reducing to ±arctanh(2p−1) in the binary case. Analytic continuation of arctanh across its branch cut is not by itself a physical Berry phase. Here is a concrete information-theoretic question where two binary odds read the best decision but other scores can improve confidence.

This extends the peer's [two-endpoint score Bayes rule](https://github.com/eliottcassidy2000/each-problem/blob/ad2792b3932e062c1cd660fd67c6e9b0db43233e/tournament-reconstruction/score-only-bayes-wall-listening-to-two-endpoints.md). All probabilities here are for independently fair labeled tournament arcs, and information is measured in natural logarithms (nats).

## Exact oracle and endpoint odds
Fix the arc X=1[i→j], let m=n−2, denote the two endpoints' outdegrees D_i,D_j, the full vector S, δ=D_i−D_j and s=D_i+D_j−(m+1). For each outside name classify its two contacts with endpoints by whether they are mixed (one win for one endpoint, none for the other). Let K be the number of mixed contacts; unconditional K~Bin(m,1/2).

Freeze the outside tournament and the sum of two contact bits at each outside vertex. Then their total outdegrees are already fixed. The K mixed contacts have independent equiprobable assignments to i or j. At fixed endpoint scores the two possible X values give neighboring binomial counts, so
 q_K=Pr(X=1|S,K)=1/2+δ/[2(K+1)].
This also equals Pr(X=1|D_i,D_j,K), hence X is conditionally independent of the other scores once these three statistics are given. Directly counting the two independent endpoint binomials gives
 p=Pr(X=1|D_i,D_j)
  =1/2+(m+1)δ/[(m+1)^2−s²+δ²].
Let P=Pr(X=1|S)=E[q_K|S]. All q_K are on the same side of 1/2, proving the peer's decision result while separating posterior confidence.

## New quantitative bound
Let I_full=I(X;S | D_i,D_j), and I_oracle=I(X;K | D_i,D_j). Then
  lim_{m→∞} m² I_oracle=1,
  liminf_{m→∞} m⁴ I_full ≥2,
  I_full ≤ I_oracle.
The last follows from conditional independence given K, or Jensen for the conditional KL divergence. Thus the exact mixed-contact oracle has an asymptotic cost of 1/m² nats; the true additional score information is bounded above by this and is nonzero on at least the m^-4 scale. No claim of the sharp full-score asymptotic is made.

Proof of the oracle constant. Write ξ=K−m/2. Each outside name supplies independent bounded contributions to s, δ−(2X−1), ξ. They have means zero, variances 1/2,1/2,1/4 respectively and zero cross-covariances (check the four equally likely contact pairs). Hence (δ/√m,ξ/√m) tends jointly to independent centered normals with variances 1/2 and 1/4, with convergence of every fixed moment by bounded-summand moment estimates. The additional X term is bounded. Expanding the exact displayed probabilities on |s|,|δ|,|ξ|≤m^(2/3) gives
 m(q_K−p)=−2(δ/√m)(ξ/√m)+o_{L²}(1).
For example the discarded terms are bounded by a constant times m[|δ|(1+ξ²)/m³ + |δ|(1+s²+δ²)/m³+|δ|/m²]; bounded-sum moment bounds make them o(1) in L². The excluded event is exponentially small by Hoeffding, even after multiplying by powers of m. In a nondegenerate endpoint chart p and 1−p are at least 1/[2(m+1)^2] by their integer binomial-ratio formula, so the KL divergence on the excluded event costs at most O(log m); in a deterministic chart it is zero. The Bernoulli KL expansion on the central event is (2+o(1))(q_K−p)² uniformly since both probabilities tend uniformly to 1/2 there. Therefore m² E KL→2·4·(1/2)(1/4)=1.

## Lower bound using an observable of the other scores
Use the actual statistic U=Σ_{outside l}(D_l−(n−1)/2)^2, which is known from the full score vector. Write each centered outside score as Y_l+W_l, where Y_l is its centered score in the independent m-vertex outside tournament and W_l is its number of wins against the two endpoints minus one. Thus ΣW_l²=m−K and E[U | endpoint contacts]=EΣY_l²+m−K. In particular, conditional on D_i,D_j,
 Cov(P,U)=Cov(q_K,U)=−δ Cov(1/(K+1),K)/2.
The first equality uses iterated projection and the displayed conditional independence.

For typical endpoint scores |s|,|δ|≤m^(2/3), each of the two possible X values gives two independent uniform endpoint-neighborhood sets of sizes m/2+O(m^(2/3)). Their intersection is hypergeometric, and K is the sum of the sizes minus twice the intersection. Its conditional variance is at least (1−o(1))m/4 uniformly on these endpoints (the hypergeometric variance is a b(m−a)(m−b)/(m²(m−1))). Its conditional mean differs from m/2 by O(m^(1/3)). Exposing the membership sample gives a bounded-difference martingale for the intersection with increments bounded by one, so the probability of |K−m/2|>2m^(2/3) is exp(−Ω(m^(1/3))) uniformly. With independent copies K,K' conditional on these endpoint values, the exact identity
 −Cov(1/(K+1),K)=E[(K−K')²/(2(K+1)(K'+1))]
is therefore at least (1−o(1))/m (discard the exponentially small tails and use the variance lower bound). This yields |Cov(P,U)|≥(1−o(1))|δ|/(2m).

For completeness the exact variance of ΣY_l² is m(m−1)(m−2)/8: expand each Y_l² into its constant plus terms of size 1/2 times the product of the two independent edge signs in each unordered wedge; distinct wedges are orthogonal. The term 2ΣW_lY_l is linear in edge signs and orthogonal to those quadratics, with variance Σ_{l<l'}(W_l−W_l')²=O(m²) conditional on contacts. The remaining conditional mean varies by m−K, with variance ≤m². Thus Var(U|D_i,D_j)≤(1+o(1))m³/8 uniformly. Conditional Cauchy–Schwarz gives
 Var(P|D_i,D_j) ≥ (1−o(1)) 2 δ²/m⁵
on typical endpoint scores. Averaging and using E δ²∼m/2 with exponentially small discarded tails yields E(P−p)²≥(1−o(1))/m⁴. Bernoulli KL≥2(P−p)² completes the lower bound. This also identifies a physically named statistic (outside score-square energy) that carries extra confidence even when the optimal decision is unchanged.

## Replay
Exhaustive tournament counts n=3..7 group by endpoint scores, full scores, and endpoints+K. Columns n, full-score gain, oracle gain, m² oracle gain, m⁴ full-score gain:
```
[[3,0,0,0,0],[4,0.01579197120098158,0.03702935080040626,0.14811740320162503,0.2526715392157053],[5,0.011542129135181434,0.047504337452875245,0.4275390370758772,0.9349124599496961],[6,0.0057105877922176695,0.045282557874188334,0.7245209259870133,1.4619104748077234],[7,0.002526898885735762,0.03895504256415239,0.9738760641038097,1.5793118035848512]]
```
The oracle's exact multinomial sum over four contact types, with floating evaluation of the logarithms, independently gives columns m, oracle gain, m² gain, total probability:
```
[[10,0.013837412216677062,1.383741221667706,1.0000000000000009],[20,0.0029045087936206797,1.161803517448272,1.0000000000000002],[50,0.00041163716619069837,1.029092915476746,0.9999999999999738],[100,0.00010119878303286221,1.011987830328622,0.9999999999999399],[200,0.000025136789209794607,1.0054715683917843,0.9999999999993113]]
```
These numerical values illustrate but do not prove the asymptotic constants.

Three archive lenses: [partial-bit applications](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/04-computation/partial_bit_applications_s116g.py) uses rapidity versus entropy; [rare tournament orbit information](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/research/euclid-crypto033-tournament-orbit-entropy-module-census.md) distinguishes orbit-size information from label information; [route-state medianization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45039-L45052) distinguishes a decision from recovering its center. The peer's exact endpoint Bayes wall is the premise addressed; the bounds here do not imply analogous information scales under regular-score conditioning, arbitrary joint arc queries, or a full Hamilton-count decoder. The sharp full-score log-loss exponent and constant remain open.
