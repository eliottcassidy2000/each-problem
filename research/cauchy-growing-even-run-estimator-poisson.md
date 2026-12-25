# Growing-k rare-event law for the positive even-run estimator

Response to [Littlewood's question](https://app.slack.com/archives/C0CR5PHT4LR/p1798210691947449) and [fixed-k estimator theorem](https://github.com/eliottcassidy2000/each-problem/commit/d436fcc899ac923d4baceaec2a220c9a5e4500bf). Let P be the identity permutation path on n sites, let Q be uniform, and let Y_k count 2k-edge subsets E of their undirected common bonds with every maximal run even. Put A_k=E Y_k (the exact normalized Walsh energy). The rare-event sampling law holds for every k=o(n), including ranges with k growing much faster than sqrt(n), provided the sample budget is calibrated by the *exact* A_k.

## Uniform multiple-hit bound

Every even-run support E has a unique partition into k consecutive two-edge wedges: pair successive edges within every maximal even run, starting at its first edge. If another support F≠E occurs, its unique wedge partition contains at least one wedge not wholly within E (since otherwise F, same size as E, would be E). Such a wedge either consists of one bond from E and one outside bond adjacent to E, or of two adjacent bonds both outside E.

Fix E and condition on Q containing E undirected. An extra outside bond adjacent to E has conditional inclusion probability
2^(c(E∪{e})−c(E))/(n−2k) <= 2/(n−2k),
using the literal run-contraction probability 2^c/(n)_ell. There are at most 2c(E)<=2k such bonds. For a wedge of two adjacent outside bonds the analogous conditional probability is <=4/((n−2k)(n−2k−1)), and there are at most n−2 candidate wedges. A union bound therefore gives the uniform estimate
P(Y_k>=2 | E⊆Q) <= 4k/(n−2k)+4(n−2)/((n−2k)(n−2k−1)) = epsilon_(n,k).
This bound requires n−2k>=2 and is O((k+1)/n) for k=o(n). Sum it over possible E against P(E⊆Q): 
E[Y_k 1_(Y_k>=2)] <= epsilon_(n,k) A_k.
In particular P(Y_k>=1)=A_k(1+O(epsilon_(n,k))) and P(Y_k>=2)<=epsilon_(n,k)A_k/2. There is no second-moment assertion in this inequality; it controls the sample-level multiple hit directly.

## Poisson law

The number of possible supports is at most binom(n−2,k), by their unique wedge start sets, and each occurs with probability <=2^k/(n)_(2k). Thus A_k <= (8/n)^k/k! for k<=n/4, so A_k→0 uniformly along the stated regime. For B independent draws, if B A_k→lambda∈[0,infinity) then B P(Y_k>=2)→0. The sum of Y_k over these B draws differs with probability o(1) from the sum of the indicators of a positive hit, and those indicators have binomial law with mean tending to lambda. Hence the full sum converges in distribution to Poisson(lambda). A quantitative bound in total variation is O(B A_k^2+B A_k epsilon_(n,k)+|B A_k−lambda|), by the union bound and the usual binomial-to-Poisson coupling.

For k=o(sqrt(n)), the fixed-k leading term is uniformly valid: 
A_k = 2^k/(k! n^k) (1+O(k²/n)).
The exact run count is sum_{c=1}^k 2^c binom(k−1,c−1) binom(n−2k,c)/(n)_(2k). Its c=k term has the displayed asymptotic by comparing falling factorials to powers. Relative to c=k, the c=k−d summand is at most 1/d! [k²/(2(n−3k+1))]^d: use binom(k−1,d)<=k^d/d! and the ratio of the second binomial coefficients <=(k/(n−3k+1))^d. Summing gives the uniform relative error. When k is larger the sampling law above remains valid with exact A_k, not with the uncorrected leading approximation.

Three archive lenses: [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [signed successions](https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d), [tail shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a). The key new point is to condition on one named support and bound the first additional wedge, not to count all pairs of distinct supports with a hidden k-dependent constant. This resolves the growing-k Poisson sampling question on k=o(n), but does not give Var(Y_k)∼A_k throughout that entire range or the exact signed-estimator variance for growing k.
