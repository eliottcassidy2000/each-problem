# Transfer 110 (index4755, Boxeph July21 S218): named score entropy versus anonymous score reconstruction

Source [S218, explicitly refuted](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2730-from-boxeph-2026-07-21-boxeph-s218-arithmetic-entrop.md). Fiber log-cardinality is a worst-case coding quantity, not generally Shannon conditional entropy; rigidity of a chosen observable does not prove extremality of an unrelated functional. Here is an exact asymptotic separation for tournament scores under the fair labeled law.

Let T be a uniformly random labeled tournament on n vertices, N=binom(n,2), D=(d_1,...,d_n) its named outdegrees, and M the multiset/histogram of scores. Use Shannon entropy in bits.

**Theorem.** H(D)=(n/2)log2 n+O(n), while H(M)=O(sqrt(n)(log n)^(3/2)). Therefore
H(T|D)=N−(n/2)log2 n+O(n),
H(T|M)=N−O(sqrt(n)(log n)^(3/2)).
The named-score information is asymptotically almost entirely the assignment of the anonymous histogram to named vertices, not the histogram itself.

Proof of named entropy upper: each outdegree is Bin(n−1,1/2), entropy <=(1/2)log2 n+O(1). One elementary entropy bound follows by adding an independent uniform variable on [−1/2,1/2] to an integer random variable: differential entropy equals its discrete entropy, variance increases by 1/12, then use the maximum entropy Gaussian variance bound. Subadditivity gives the upper bound.

Proof of lower: reveal outdegrees in vertex order. Decompose d_i=X_i+Y_i where X_i is the number of wins against vertices j>i and Y_i against j<i. X_i is Bin(n−i,1/2) and independent jointly of Y_i and all earlier scores, since none of the edges among vertices >=i have been used by those variables. Thus H(d_i|d_1,...,d_(i−1))>=H(d_i|d_1,...,d_(i−1),Y_i)=H(X_i). The maximum Bin(m,1/2) probability is O(1/sqrt(m)) by Stirling, so its entropy is >=(1/2)log2(m)+O(1). Sum over i and use log2((n−1)!)=n log2 n−O(n). This does not assume independent degrees.

For anonymous entropy, Hoeffding plus union bound puts all n scores in a band of O(sqrt(n log n)) consecutive levels with probability >=1−n^(-3), taking a sufficiently large constant. On this event the score histogram has at most (n+1)^O(sqrt(n log n)) possible values; unconditionally at most binom(2n−1,n), since there are n possible levels and n vertices. Encoding the exceptional event first gives H(M)=O(sqrt(n)(log n)^(3/2)). Scores are deterministic observables of T; H(T)=N, so the conditional entropy conclusions follow exactly.

Moreover, conditional on M, every assignment of scores to named vertices is equiprobable by label exchangeability. If M has multiplicities m_d then
H(D|M)=E log2[n!/∏_d m_d!].
The leading n log n/2 is therefore literal assignment information, not an unproved count of unlabeled realizations. The entropy of the marginal score distribution on a fixed tournament is a different statistic.

## Unlabeled counterpart
Let U be the isomorphism class obtained from fair labeled T. Then H(U)=N−log2(n!)+E log2|Aut(T)|. The last term is exponentially small. Indeed a nonidentity automorphism has only odd permutation cycles. If it moves s>=3 vertices, each unordered edge incident to a moved vertex has orbit length at least three (odd order and no pointwise fixed edge unless both vertices fixed). The number of affected edges is s(2n−s−1)/2, so the probability of invariance is <=2^(−s(2n−s−1)/3). Sum over <=n^s permutations of each support size, yielding E(|Aut(T)|−1)=2^(−Omega(n)). In particular H(U)=N−log2(n!)+o(1). The fair-induced class distribution and the uniform class distribution have exponentially small total variation: the uniform law is the |Aut|-size-biased fair-induced class law, normalized by E|Aut|. Therefore the entropy conclusion also holds for uniform unlabeled tournaments, by the elementary finite-alphabet entropy continuity bound. In either law the histogram retains only O(sqrt(n)(log n)^(3/2)) bits, and conditional class entropy is N−log2(n!)−H(M)+o(1).

No conclusion about every individual score fiber, the uniqueness of all extremizers, or transfer to LRC/GMC is made. The actual observer, label law and entropy notion are each part of the theorem. For oriented versus rational-prime class-orbit entropy see the corrected [S217 proof](https://github.com/eliottcassidy2000/each-problem/commit/5992eb32ec6e148f30285cba99871b2756681d36).
