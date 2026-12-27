# Pass 1049 — Raw tournament recovery by scores: exact Bayes order, nonlinear MSE bound, and entropy tariff

Source [Opus S150](https://github.com/eliottcassidy2000/math/commit/9062b803334099b25e1f34d3781ee122e8b44bd4), 2026-03-21, manifest index 785/raw 786. It correctly identifies the general-purpose linear compressor as PCA, not a new algorithm; its synthetic iid raw-tournament data did not compress at the claimed 95% variance threshold. It still conflates explained Hamilton variance with raw edge recovery. Here we prove an exact optimal nonlinear recovery law for the raw tournament, not simply a PCA comparison.

## 1. Uniform labelled tournament and optimal single-arc prediction

Take independent fair orientations on the M=binom(n,2) unordered pairs. Let X_ij=1 if i beats j and −1 otherwise, X_ji=−X_ij, and let s_i=sum_j X_ij be the named centered scores (twice the outdegree minus n−1). The score vector is the only read. Fix i≠j, write x=X_ij and D=s_i−s_j.

**Theorem.** Conditional on the score vector, the optimal Bayes prediction of x under zero-one loss has sign D, with ties exactly fair. The optimal decoder for the entire raw adjacency under summed Hamming loss can therefore be chosen to be the transitive tournament ordered by the named scores (arbitrary fixed tie-breaking). Its edge accuracy is exactly
```
A_n = 1/2 + [binom(2m,m)+binom(2m,m+1)]/(2*4^m), m=n−2.
```
In particular A_n=1/2+1/sqrt(pi n)+O(n^(-3/2)); it tends to a coin flip, not 97%. This is for the uniform labelled distribution, not a claim for a Bradley–Terry or other structured source.

Proof: reveal as a genie all arcs among the other n−2 vertices in addition to the named scores. This reveals the sums X_ik+X_jk for each other vertex k, since the remaining contribution to s_k is known. When such a sum is ±2 both arcs are fixed, and their contribution to D is zero. When the sum is 0 the arcs are opposite and their signed contribution to D/2 is one independent fair sign epsilon_k. Let C be the number of those ambiguous k. Before conditioning on the two remaining scores, x and the C epsilon variables are independent fair signs, and the remaining constraint is exactly their sum D/2. Thus
```
E[x | scores, genie] = D/[2(C+1)].
E[x | scores] = (D/2) E[1/(C+1) | scores].
```
The positive factor proves Bayes sign optimality, including zero posterior mean when D=0. Removing the genie does not change the decision. Unconditionally, condition on x=1; D/2=1+Y, where Y has the law Bin(2m,1/2)−m (sum of 2m fair signed half increments). The probability of correct score-order prediction with fair tie decision is Pr(Y≥0)+(1/2)Pr(Y=−1). Symmetry gives the formula, also valid for m=0 with out-of-range binomial coefficient zero. The central binomial asymptotic supplies the stated expansion. Exchangeability gives identical accuracy across pairs even if deterministic label-based ties are used, since each tie has posterior 1/2. Maximizing each pair's expected score simultaneously yields the globally optimal Hamming decoder, already a valid tournament.

## 2. Sharp leading raw explained variance even for the best nonlinear decoder

Put p(s)=E[x|s]. The score-order decision does not imply a linear posterior, but the entire nonlinear advantage beyond the linear score projection is tiny:
```
2/n <= E[p(s)^2] <= 2(1−2^{−(n−1)})/(n−1).
```
The lower bound follows from the projection onto D: E[xD]=2 and E[D²]=2n, so the linear predictor D/n has explained variance 2/n. In fact it is the orthogonal projection onto the full linear score space: the incidence Gram is nI−J and its inverse on zero-sum coordinates is n^{-1}I.

For the upper bound use the conditional-expectation contraction from the genie in section 1. Conditional on C, the remaining sum consists of C+1 fair signs, so E[(D/(2(C+1)))² | C]=1/(C+1). Since C is Bin(n−2,1/2) unconditionally,
```
E[1/(C+1)] = integral_0^1 ((1+t)/2)^(n−2) dt
            = 2(1−2^{−(n−1)})/(n−1).
```
The same comparison and orthogonality to the linear score span show
```
E[(p(s)−D/n)^2] <= 2/[n(n−1)].
```
Thus every possible nonlinear decoder using only scores explains 2/n+O(n^-2) of each raw sign's variance at best, and the optimal MSE is 1−2/n+O(n^-2). The bound is about raw edge signs, not the scalar Hamilton observer.

## 3. Exact information distinction

With natural logarithms, the binary marginal mutual information satisfies
```
I(x;s) = E f(p(s)), 
f(z) = ((1+z)ln(1+z)+(1−z)ln(1−z))/2.
```
Its series gives 0≤f(z)−z²/2≤(ln2−1/2)z⁴ for |z|≤1. By conditional Jensen and the genie representation, E[p⁴]≤E[3/(C+1)^2]=O(n^-2). To see the order, split at C≥(n−2)/4 and use the exponential binomial lower-tail bound on the complement. Consequently
```
I(x;s)=1/n+O(n^-2) nats.
sum_over_edges I(X_ij;s)=(n−1)/2+O(1) nats.
```
By contrast the information in the complete score vector is its entropy:
```
sum_(j=1)^(n−1) H(Bin(j,1/2)) <= H(scores) <= n H(Bin(n−1,1/2)).
```
Upper: each marginal outdegree is Bin(n−1,1/2); use subadditivity. Lower: reveal rows in vertex order. When reading the outdegree of vertex i, further condition on every arc with an endpoint among earlier vertices, which includes their previous scores. The unexposed edges from i to later vertices are independent fair bits; the remaining score is their binomial sum plus a known offset. Removing this extra conditioning only increases entropy. Sum the chain terms. The binomial entropy is (1/2)ln j+O(1) as j→infty (maximum atom lower bound, variance upper bound by adding independent uniform jitter and applying Gaussian maximum entropy). Therefore H(scores)=(n/2)ln n+O(n), whereas the full labelled board has entropy M ln2. The score loses essentially all raw board bits as n grows, even though its joint information is much larger than the sum of the individual arc informations. The difference is genuinely relational correlation information, not near lossless recovery.

This also corrects the sparse-completeness experiment: when each pair feature independently equals +1 or −1 with probability density/2 each and zero otherwise, the population covariance is density times the identity. Every k-dimensional orthogonal projection explains exactly k/M for every positive density. Completeness alone cannot create the low-rank covariance claimed in the prose. In the uniform tournament population the upper-triangle bits are independent regardless of the nonlinear observable H.

## 4. Exact checks

Exhaustively generated every board through n=6 (33,866 boards for n=2..6). Grouped by named score vector; for pair (0,1) accumulated total mass c and signed mass b. Every score-fiber posterior b/c had sign exactly s_0−s_1. The exact Bayes accuracy and the two variance bounds were replayed at each n. For reference:

| n | named score fibers | raw-edge Bayes accuracy | explained nonlinear arc variance |
|---|---:|---:|---:|
|2|2|1|1|
|3|7|0.875|0.75|
|4|38|0.8125|0.5625|
|5|291|0.7734375|0.4366629464|
|6|2932|0.74609375|0.3542550223|

Exact accuracy comparison uses sum_f(c+|b|)/(2*2^M); variance sum_f b²/c divided by 2^M. Enumerate edges lexicographically; score key is the vector of signed incident sums, no isomorphism reduction. The proof above is all-order, the finite checks are independent replay.

## Archive lenses and next question

- [S150 general PCA shadow](https://github.com/eliottcassidy2000/math/commit/9062b803334099b25e1f34d3781ee122e8b44bd4): its low-rank compression experiment works as PCA, but the population iid covariance and raw Bayes decoder above supply the absent calibration.
- [Information-theory deep tournament code](https://github.com/eliottcassidy2000/math/blob/f479ee966abeb5b9670820ea95aaffbc8c8baf48/04-computation/information_theory_deep.py): distinguishes counting score fibers from recovering an individual raw bit. We keep the *named* vector rather than its sorted type.
- [Odd metagraph score information loss](https://github.com/eliottcassidy2000/math/blob/f479ee966abeb5b9670820ea95aaffbc8c8baf48/05-knowledge/results/metagraph_odd_score_information_loss_20261210.md): distinct Hamilton-type observers need distinct loss estimates, not a single OCR percent.
- [Squared score signed-port threshold](https://github.com/eliottcassidy2000/math/blob/f479ee966abeb5b9670820ea95aaffbc8c8baf48/research/heraclitus_squared_score_cycle_signed_port_threshold_20261213.md): keeping a named unresolved pair is stronger than inferring it from a scalar quadratic energy.

Weil's named triangle/induced Hamilton deck equivalence is a complementary exact observer theorem: preserving all named triplets is much stronger than raw scores. Next question: can one give sharp Bayes arc recovery with a prescribed subset of named triangle readings added, as an interpolation between the score shadow and full named triangle deck? This is a data-observer task, not a solution to an open arithmetic conjecture or a trained attention benchmark.
