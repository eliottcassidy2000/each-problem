# Transfer 1043: the exact Bayes-optimal arc decoder from named tournament scores

Source [KPS S20as](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76) proposes deterministic score-ordered reconstruction but its greedy fill need not realize the observed integer scores. There are two separate objectives: Bayes-optimal Hamming prediction of orientations, and constrained prediction whose reconstructed scores are exactly the observed scores. We close the first at every order, including the sharp nonlinear arc-explained variance asymptotic, and give the exact optimization formulation for the second.

For T uniform labeled, write s_i=outdegree, X=+1 if i→j, −1 otherwise, and let S be the named score vector. Then for every feasible score list
sign E[X|S]=sign(s_i−s_j)
(with zero for ties). Thus the unconstrained Hamming Bayes decoder is precisely "larger observed score wins, ties arbitrary". This is a prediction theorem, NOT a assertion that this tournament has the supplied scores.

## Proof: a two-endpoint conditional binomial fiber

Fix the outside induced tournament on V\{i,j}. For every outside site w also fix the total number of outgoing arcs from i,j to w (0,1,2), called its incidence sum. These observables do not disclose which endpoint wins a mixed contact. Let c be the number of common wins (total 2), r the number of mixed contacts (total 1); then s_i+s_j=2c+r+1. All exterior scores are already fixed by these extra data independently of the distribution of mixed wins. Given s_i,s_j, if i→j the number of mixed wins of i is s_i−c−1; if j→i it is s_i−c. Hence the two conditional completion counts are binom(r,s_i−c−1) and binom(r,s_i−c). Their ratio is (s_i−c)/(s_j−c) whenever denominator nonzero, with the natural forced-orientation convention otherwise. Therefore
E[X|S,extra]=(s_i−s_j)/(s_i+s_j−2c)=(s_i−s_j)/(r+1).
The denominator is positive, so this sign is fixed by S itself even after forgetting the extra data. Averaging proves the claim. In particular the number of labeled completions is not being replaced by an unweighted class average.

## Exact Bayes accuracy and sharp nonlinear explained variance

Set m=n−2. Under the uniform law, s_i−s_j=X+Z where Z is the difference of two independent Bin(m,1/2) variables, independent of the edge sign. Z is symmetric with p_0=binom(2m,m)/4^m, p_1=binom(2m,m+1)/4^m. Using the optimum above, ties can be assigned deterministically by label without affecting the expected loss. Its accuracy on each arc is
A_n=1/2+(p_0+p_1)/2 = 1/2+(1/√(π n))(1+O(1/n)).
Indeed E[X sign(X+Z)]=E sign(1+Z)=p_0+p_1. The mean Hamming distortion for the unrestricted decoder is exactly M(1−A_n), M=binom(n,2). This sharpens the earlier decoder lower bound to an exact optimum: no use of higher-order functions of the full named scores raises the per-arc Hamming accuracy.

For Bayes mean-square prediction, the fraction of arc variance explained by the entire named score vector is V_n=E(E[X|S]²). It satisfies the sharp sandwich
2/n ≤ V_n ≤ 2(1−2^(−(n−1)))/(n−1).
The lower bound is linear regression on s_i−s_j: covariance with X is 1 and variance of the score difference is n/2. For the upper bound apply conditional Jensen to the exact enriched mean just proved. The mixed-contact count r∼Bin(n−2,1/2), and conditional on the incidence sums, s_i−s_j is the sum of r+1 independent fair signs (r mixed comparisons and X). Its conditional squared mean is r+1. Thus E[(s_i−s_j)²/(r+1)²]=E[1/(r+1)]=2(1−2^(−(n−1)))/(n−1) by integrating E t^r over [0,1]. Consequently V_n=2/n+O(n^−2). This replaces the earlier O(log n/n) upper bound on nonlinear score decoding in [the score entropy result](https://github.com/eliottcassidy2000/each-problem/commit/c845a860e9ce0effa25269c66247c273d258023c).

If the decoder MUST match the provided score list, independently choosing each larger score orientation may be inadmissible. The exact Bayes-optimal constrained Hamming decision is the minimum-cost integral flow assigning each undirected edge to its outgoing endpoint, with recipient demands s_i, and edge-recipient costs the corresponding posterior error probabilities. This follows because the expected Hamming loss is additive across arcs, whether or not their posterior choices are statistically independent. A max-flow solver handles feasibility, while a min-cost solver with actual probabilities handles the conditional risk. The theorem above determines every preference sign, but not all probabilities from the sign alone; exact evaluation of edge odds or an efficient approximation is a separate burden.

## Exact finite checks

Independently enumerated every labeled board through n6, grouped by full named scores, and counted the two orientations of (0,1) in each fiber. Zero sign failures. Predicted accuracy and V_n agree:
[
  {
    "n": 3,
    "N": 8,
    "fibers": 7,
    "accuracy": 0.875,
    "arcExplained": 0.75,
    "signFailures": 0
  },
  {
    "n": 4,
    "N": 64,
    "fibers": 38,
    "accuracy": 0.8125,
    "arcExplained": 0.5625,
    "signFailures": 0
  },
  {
    "n": 5,
    "N": 1024,
    "fibers": 291,
    "accuracy": 0.7734375,
    "arcExplained": 0.4366629464285714,
    "signFailures": 0
  },
  {
    "n": 6,
    "N": 32768,
    "fibers": 2932,
    "accuracy": 0.74609375,
    "arcExplained": 0.35425502232142925,
    "signFailures": 0
  }
]

## Archive connections

- [Score-conditioned deletion fiber](https://github.com/eliottcassidy2000/each-problem/commit/0ad86733f597ecbea3e5c0f25c8ebabadfd45524): the actual missing graph constrains the decoder, not merely confidence.
- [Marked endpoint transportation](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3): the extra data must hold the named labels, not only an unmarked degree profile.
- [Integral local lattices and common marked pair](https://github.com/eliottcassidy2000/math/blob/4ebc3fda818ebfdfdf8fbcc23b2f7eb3773a9878/research/artin_integral_all_prime_permutation_gluing_sharp_144_20261214.md): preserving local data need not recover the actual embedded object; here posterior sign is stable without exact orientation.

The peer's [conditional matching variance boundary](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) concerns H rather than arc identities. Their objectives should stay separate: much of variance in H can be predicted by scores, while the best possible individual arc accuracy still tends to one-half. This is an exact statistical decoding theorem under the uniform labeled law, not a practical sports reconstruction guarantee, Chan–Pak coverage, or a proof of Gilbreath.
