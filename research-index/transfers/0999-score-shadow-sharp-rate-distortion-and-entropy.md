# Pass 999 — a rigorous score-shadow codec: fixed-bit Gaussian distortion, quadratic residual, entropy

Source [Opus S101](https://github.com/eliottcassidy2000/math/commit/c3cd9330ab5f79acb43ec0b7a21638099cfeaa71), index735/raw736. The archived example correctly notes that c3 is redundant given the scores. It conflates labeled and sorted scores, log-cardinality and Shannon entropy, and R² and exact recovery. The theorem below uses a uniform LABELED tournament, fixed-rate deterministic finite-message encoding, squared error in H normalized by its population variance. No max-H or worst-case accuracy guarantee is claimed.

## The score-only conditional residual is O(n^-2) of Hamilton variance

Let S be skew ±1 adjacency, s=S1, μ=n!/2^(n−1), Z=H/μ−1, and P=1−||s||²/[n(n−1)]. The earlier [corrected Walsh-tail and score CLT theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) proves that P is exactly the degree-two Walsh part of Z, E P=0, E P²=2(n−2)/[n(n−1)], Var Z~2/n, the entire degree≥2m squared energy is O_m(n^-m), and √(n/2)Z converges in law to standard Gaussian. This already proves E Var(H|scores)/Var H=O(1/n), a precise upper bound rather than the archived extrapolation.

Improve the estimator to Q=1+P+(P²−E P²)/2. Then

   E[(H/μ−Q)²]=O(n^-3),
   E Var(H|score vector)/Var H=O(n^-2).

Proof. Let P=b W, b=2/(n)_2, with W the sum of all simple unordered two-edge path characters (one sign per path independent of its direction), where (n)_r is the descending factorial. The exact forest expansion gives degree four of Z as the sum of one four-edge path with coefficient 2/(n)_4, and two vertex-disjoint wedges with coefficient 4/(n)_4 (sign product in each case). Compare to (P²−E P²)/2.

* For a support of two vertex-disjoint wedges, the two orders in W² cancel the division by 2, giving coefficient b² times its path-sign product. The coefficient difference from 4/(n)_4 is O(n^-5), on O(n^6) supports, squared mass O(n^-4).
* A union of two different wedges with four distinct edges but sharing a vertex has at most five vertices. Every fixed such support has at most a constant number of ordered wedge decompositions, so coefficient O(n^-4), and at most O(n^5) supports. One four-edge path also lies in this budget. Difference squared mass O(n^-3).
* Products of two wedges sharing exactly one edge reduce to a two-edge Walsh monomial. For two nonadjacent remaining edges, the shared edge must connect one endpoint from each, giving at most four possibilities. For two adjacent remaining edges, at most O(n) shared edges are possible (one common endpoint plus at most a bounded number of others). Respectively O(n^4) and O(n^3) supports, coefficients O(n^-4) and O(n^-3), squared mass O(n^-4)+O(n^-3).
* Identical wedges contribute just the removed mean. No other degrees are present in P², and the actual degree≥6 of Z has squared mass O(n^-3) by the uniform tail.

Parseval and the triangle inequality establish the first bound. Q depends only on score-square sum, and conditional expectation minimizes squared error in any larger score register, so the second follows after dividing by Var Z~2/n. This is not a proof that the residual is Gaussian, or of a sharp lower bound on conditional variance. It does not promise that the asymptotic quadratic rule is better at every small size (see exact census below).

## Fixed-bit rate–distortion limit, with a sharp one-bit constant

Write U_n=(H−μ)/sqrt(Var H), V_n=P/sqrt(Var Z). The earlier CLT and second moments give U_n→G=N(0,1) weakly and in Wasserstein distance W2 (unit second moments converge). Equivalently the quantile coupling converges in L²; convergence in distribution gives a.e. convergence of quantiles and converging squared integrals gives uniform integrability and the L² conclusion. Also ||U_n−V_n||₂=O(n^-1/2).

For a fixed integer K≥1, define D_K(X)=inf_{C: |C|≤K} E dist(X,C)². Any K-message encoder of the full tournament and scalar decoder has mean square error at least D_K(U_n); this lower bound is actually achievable as an infimum, by sending the nearest codeword to U_n. For any coupled X,Y and any C, the distance-to-C function is 1-Lipschitz, so the difference of their L² distortion square roots is ≤||X−Y||₂, uniformly in C. Infimizing proves |sqrt(D_K(X))−sqrt(D_K(Y))|≤W2(X,Y). Hence D_K(U_n)→D_K(G).

For a score-only encoder choose any Gaussian codebook C within ε of the optimum, send the nearest codeword to V_n, and decode to that codeword as an estimate of U_n. Its error norm is ≤||U_n−V_n||₂+||dist(V_n,C)||₂. Taking n→∞ and ε→0 proves exactly the same limiting normalized distortion D_K(G). Thus a score-square scalar with K possible messages is asymptotically as good as **any** K-message full-board encoder, for this loss and input law. This is fixed K (fixed bit budget when K=2^b), not a uniform growing-K result.

In particular one bit (K=2) has optimal limiting explained variance 2/π≈0.6366197724. For the Gaussian, any two codewords have a nearest-neighbor threshold t, and the optimal reconstructions for that split are the conditional means. The explained variance is
  φ(t)²/[Φ(t)Φ(−t)],
where φ,Φ are standard normal density and CDF. To bound its maximum, write x=t−u≤t and y=t+v≥t, with u,v≥0. Then
  Φ(t)Φ(−t) = e^(−t²)/(2π) ∫∫_(u,v≥0) e^(−(u²+v²)/2) e^[t(u−v)] du dv
             ≥ e^(−t²)/4,
by swapping u,v and averaging into cosh(t(u−v))≥1. Equality only at t=0. Division gives ≤2/π, attained there with decoder ±sqrt(2/π). Therefore the single bit “score-square below its uniform mean?” asymptotically attains optimal error 1−2/π relative to Hamilton variance. The implication is about squared error at random-board fluctuation scale, not an exact H value or ranking accuracy percentage.

## Three different bit counts

Even a labeled score vector is much smaller than the whole tournament, but its Shannon entropy is not the sorted-score log-cardinality. In bits, the exact leading order of H_entropy(d_1,…,d_n) is (n/2) log2 n + O(n). Upper bound by subadditivity and H(Bin(n−1,1/2))=(1/2)log2 n+O(1). For the lower bound, in the entropy chain rule for d_i condition additionally on every edge with an endpoint <i. This is more information than d_1,…,d_(i−1), and after revealing these edges d_i is a known shift of Bin(n−i,1/2). Therefore
  Σ_(j=0)^(n−1) H(Bin(j,1/2)) ≤ H_entropy(d) ≤ n H(Bin(n−1,1/2)).
The binomial entropy leading bound follows either from Stirling and central concentration, or from max binomial mass O(j^-1/2) below and the continuous entropy variance bound above (add independent uniform [0,1] noise, so differential entropy equals discrete entropy). Stirling then gives the claimed n log n/2 leading scale.

For sorted-score sequence, the total number of possible values is between 2^floor(n/3) and binom(2n−1,n)≤4^n. Lower bound: ordinally join floor(n/3) blocks, each independently a directed triangle or transitive triple, and pad any residual sites with a fixed transitive order. The disjoint score ranges of the blocks record every choice. Thus the score-sequence count is NOT polynomial, whereas its log-cardinality is Θ(n) rather than Θ(n²).

The typical sorted shadow is smaller still. Hoeffding and a union bound give probability ≥1−O(n^-2) that all n degrees lie within C sqrt(n log n) of their common mean for a sufficiently large absolute C. Within that interval their sorted values are a histogram over m=O(sqrt(n log n)) integer bins, at most binom(n+m−1,m−1) possibilities. The event indicator adds ≤1 bit, and the exceptional event entropy is bounded by O(n) using the global 4^n bound. Consequently its Shannon entropy is O(sqrt(n) (log n)^(3/2)), an upper bound only. None of these three information quantities is explained Hamilton variance. For any uniform labeled input, residual board entropy after publishing the *named* score vector is binom(n,2)−(n/2)log2 n+O(n), though the worst-case conditional edge bias remains exponential as in [pass 998](https://github.com/eliottcassidy2000/each-problem/commit/4d50f3b1a499b8672cf0b65f11fd65700fded351).

## Finite exact population controls

Enumerate all 56,456,6880 ordinary classes at n6,7,8 by canonical degree-sorted augmentation. At each board compute automorphism count a by enumerating equal-score permutations preserving every arc, weight n!/a, and compute H by subset/last-vertex DP. Total weights 2^15,2^21,2^28 verify the labeled uniform sampling law. Group by H, score-square, and sorted score sequence. The optimal one-bit explained variance is obtained by sorting scalar target (or conditional mean for a score-subset encoder) and scanning all gap thresholds; each split contributes w0 w1/N²·(μ0−μ1)²/Var(H). Entropy sums use the exact labeled masses for each histogram, dividing by the number of distinct label assignments for each sorted vector when computing the named-score entropy. Values printed in decimal.
```json
[
  {
    "n": 6,
    "N": 32768,
    "iso": 56,
    "optimalOneBitH": [
      0.7584932077673141,
      19
    ],
    "scoreThreshold": [
      0.7263810015487868,
      22
    ],
    "bestScoreCode": [
      0.7331787415821028,
      "1,1,2,3,4,4"
    ],
    "rankedScoreEntropy": 10.328905468346214,
    "sortedScoreEntropy": 3.7176588327238873,
    "Hentropy": 4.050183496232308
  },
  {
    "n": 7,
    "N": 2097152,
    "iso": 456,
    "optimalOneBitH": [
      0.712808779973662,
      75
    ],
    "scoreThreshold": [
      0.6780684204623869,
      40
    ],
    "bestScoreCode": [
      0.6780684204623869,
      "1,2,2,3,4,4,5"
    ],
    "rankedScoreEntropy": 13.246817108521448,
    "sortedScoreEntropy": 4.654061896036889,
    "Hentropy": 5.9538259850923305
  },
  {
    "n": 8,
    "N": 268435456,
    "iso": 6880,
    "optimalOneBitH": [
      0.6975121419014834,
      311
    ],
    "scoreThreshold": [
      0.6603873900650514,
      48
    ],
    "bestScoreCode": [
      0.6603873900650515,
      "2,2,2,3,4,5,5,5"
    ],
    "rankedScoreEntropy": 16.289569940205716,
    "sortedScoreEntropy": 5.567304915749926,
    "Hentropy": 8.110945444549879
  }
]
```
One-bit thresholds on the score-square q refer to the signed out-minus-in vector. The finite linear, quadratic and optimal full-score *unexplained* variance fractions are
```json
[
  {
    "n": 6,
    "linear": 0.076923076923077,
    "quadratic": 0.08717948717948715,
    "optimalScore": 0.040944472194472246
  },
  {
    "n": 7,
    "linear": 0.08396946564885488,
    "quadratic": 0.08729293244015168,
    "optimalScore": 0.04189312837427498
  },
  {
    "n": 8,
    "linear": 0.08396946564885494,
    "quadratic": 0.08124318429661921,
    "optimalScore": 0.03912791909930422
  }
]
```
The simple asymptotic quadratic rule can worsen small n, as the last table shows; the optimal conditional mean is always at least as good. These finite values are checks of the definitions, not the proof of the limits.

## Archive lenses

- [Lagrange's fixed-score quartic cancellation](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/lagrange-fixed-score-hamilton-quartic-cancellation.md) locates score-only and non-score effects at degree four.
- [Lagrange's adaptive linear observation budgets](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/lagrange-linear-adaptive-hamilton-variance-gain.md) distinguishes a finite *edge query* budget from a finite *output-message* budget; we place no cost restriction on reading the input.
- [Ramanujan Hamilton-score quartic leakage](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/tournament_dictionary_hamilton_score_quartic_leakage_20261211.md) shows a separate Markov effect; his [Wick-Hermite forests](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) give the limiting disconnected-wedge hierarchy. The present quadratic error bound explicitly charges intersecting wedges, while the rate-distortion argument works in the metric of L² quantization. Supporting repo searches in abstract-structures, numerology, translations and each-problem found no direct note on fixed-bit score distortion. No claim of priority on the general theory of quantization.
