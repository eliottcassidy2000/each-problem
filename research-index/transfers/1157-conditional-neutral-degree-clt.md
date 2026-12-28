# Archive pass 1157 — two-scale conditional neutral-degree CLT

Source [Opus March 22 S163](https://github.com/eliottcassidy2000/math/commit/cf5025f4cafbd7fac0a5ca6255f994eca2508bac), index 893/raw 894. The archive correctly reports lossless diff coding for slowly evolving matrices, not compression of arbitrary IID arrays. Its “97% structure” language cannot be transferred from Hamilton-count prediction to board reconstruction: for a uniform labeled n-tournament T with m=binom(n,2) independent arc bits, the entropy of its vector of scores R is at most n log2 n, so H(T|R)>=m-n log2 n. The residual index cannot typically be a fixed 3% of m bits. By contrast the marked *legal flip* alphabet is a real lower-dimensional conditional object, and we now determine its noise law.

## Rooted CLT

Use [pass 1156](https://github.com/eliottcassidy2000/each-problem/commit/be3d8c5d99af7b860e1b1dea58dc8266574ceed0) notation: R is the root score, Z=(2R-(n-1))/sqrt(n-1), g(z)=sqrt(2/pi)exp(-z²/2), and D is the number of incident score-multiset-neutral flips. Put mu(r)=E[D|R=r]. For any fixed K and any sequence r_n with |Z_n|<=K, conditional moments of

 W=(D-mu(r_n))/n^(1/4)

differ from those of N(0,g(Z_n)) by o(1), uniformly in r_n. Thus the conditional standardized law is normal, and jointly with the root score for a uniform board,

 (Z_n, (D-sqrt(n)g(Z_n))/n^(1/4)) => (Z, sqrt(g(Z))G),

where Z,G are independent standard normals. This is a Gaussian *noise* law around a non-Gaussian signal profile. The independence here concerns G and Z, not W and Z without standardizing.

### Direct moment proof, retaining the physical arcs

Fix the entire root row. Let I_i be the neutral flip indicator and p_i its conditional mean. For each fixed moment order k, expand E[(sum_i(I_i-p_i))^k] by partitions of the k occurrences into distinct marked neighbors. Condition further on all arcs among those distinct neighbors. The remaining score contributions for each are independent binomial variables, their required target differs from the marginal target by a bounded integer. Stirling (or the adjacent-binomial mass difference bound) implies uniformly for bounded Z:

  P(I_i=1|internal) = p_i+O_(K,k)(n^-1), p_i=n^-1/2 g(Z)+O_K(n^-1).

A marked neighbor occurring once therefore contributes a conditional centered moment O(n^-1). A neighbor occurring at least twice contributes O(n^-1/2). If a partition has s singleton blocks and r repeated blocks, its O(n^(s+r)) possible labels give total magnitude O(n^(r/2)), regardless of s. Since k>=s+2r, dividing by n^(k/4) makes every pattern vanish except partitions into pairs. In the pair case each factor is n^-1/2 g(Z)+O(n^-1), uniformly even after conditioning on the internal tournament. There are asymptotically n^(k/2) injective allocations per pair partition, so the limit at even k is (k-1)!! g(Z)^(k/2), and zero at odd k. Conditional moment determination by the normal law proves the claim, uniformly in bounded Z by a subsequence argument. Root-row averaging preserves the conclusion because mu only depends on R. The replacement of mu by sqrt(n)g(Z) costs O_K(1) by the exact mean formula. Tightness of Z removes K and proves the joint mixture limit.

## Several roots, asymptotically independent after standardization

Fix h roots, h independent of n, and condition on their entire rows. For an unmarked neighbor i, each root a's neutral test has a required outside-win target t_ai = r_a - q_ai - sum_{b != a}(1-q_bi), with q_ai=1 if root a beats i. In particular t_ai-t_bi = r_a-r_b-2(q_ai-q_bi). On the event that |r_a-r_b|>=3 for all distinct roots, these targets are distinct. The finite-root score vector converges to independent normals: conditioning on the finitely many root-root arcs leaves independent binomial contributions, with only bounded shifts. Hence the target-separation event has probability tending to one, as does the bounded-score event as K grows.

Expand mixed centered moments of the h residual degrees by blocks of repeated *neighbor labels*, retaining the root mark within each block. Ignore the at most h-1 root-root flip tests per root, a bounded perturbation. Conditional on the internal tournament among the neighbor labels, outside counts per neighbor are independent. Singleton factors are O(n^-1); arbitrary blocks of multiplicity>=2 are O(n^-1/2), since the success event for any of the finite roots at that neighbor has probability O(n^-1/2). The same partition bound kills singleton blocks and larger repeated blocks. If a size-two block carries two distinct root marks, its two indicators cannot both equal one by target separation, hence its centered conditional product is O(n^-1), not O(n^-1/2). Therefore only pairings *within each root* survive. The limiting mixed moments are exactly those of independent Gaussians with variances g(Z_a). Conditioning on the full root rows shifts each mean relative to mu(r_a) by only O_(h,K)(1): each marginal success probability has a bounded target/length shift costing O(n^-1), and only O(h) neighbor tests are removed.

It follows jointly that the h pairs (Z_a,(D_a-sqrt(n)g(Z_a))/n^(1/4)) converge to independent copies of (Z,sqrt(g(Z))G). In particular the empirical joint distribution also converges weakly in probability, by applying the two-root result to the variance of the empirical average of each bounded continuous test. This is a random-board statement, not a deterministic limit for all regular boards. It does not assert a rate in Kolmogorov distance.

## Moment replay at large n without sampling large boards

Use the exact conditional factorial moment formula from pass 1156, enumerate only the k<=6 marked internal tournaments (at most 2^15), combine identical sorted target shifts, then convert falling factorial moments to ordinary and central moments. Numerically evaluated in double precision (not an exact asymptotic certificate); standardized skew, fourth and sixth moments approach 0,3,15 in both center and one-sigma regimes:

[
  {
    "n": 101,
    "z0": 0,
    "mu": 7.958923738717882,
    "variance": 7.325543698546845,
    "skew": 0.31069064093229465,
    "kurt": 3.076564864319078,
    "sixth": 17.103508065808985
  },
  {
    "n": 101,
    "z0": 1,
    "mu": 4.89590395926951,
    "variance": 4.421252957717172,
    "skew": 0.3833454140515066,
    "kurt": 3.107363996963159,
    "sixth": 18.044328762474645
  },
  {
    "n": 401,
    "z0": 0,
    "mu": 15.947720785517177,
    "variance": 15.311900283731973,
    "skew": 0.23517916963933094,
    "kurt": 3.050310303054704,
    "sixth": 16.30786526757726
  },
  {
    "n": 401,
    "z0": 1,
    "mu": 9.70706272341494,
    "variance": 9.237102290914322,
    "skew": 0.2971671835908115,
    "kurt": 3.0783352217005464,
    "sixth": 17.056635540755305
  },
  {
    "n": 1601,
    "z0": 0,
    "mu": 31.910396043505962,
    "variance": 31.273975432636462,
    "skew": 0.1716842582780679,
    "kurt": 3.0282255166851857,
    "sixth": 15.7186073803244
  },
  {
    "n": 1601,
    "z0": 1,
    "mu": 19.3717734023135,
    "variance": 18.902984389508674,
    "skew": 0.21887166033614194,
    "kurt": 3.045406518382776,
    "sixth": 16.161149667336442
  },
  {
    "n": 6401,
    "z0": 0,
    "mu": 63.828271523685274,
    "variance": 63.19170150083937,
    "skew": 0.12328772526713781,
    "kurt": 3.0148873642319,
    "sixth": 15.375488281059226
  },
  {
    "n": 6401,
    "z0": 1,
    "mu": 38.722373462876696,
    "variance": 38.25387722585174,
    "skew": 0.15776988221620053,
    "kurt": 3.024266443898754,
    "sixth": 15.613360074470721
  }
]

The count formula and the physical-label partition proof, rather than numerical convergence, establish the theorem.

## Cross-theme consequences

Given true shared-board and neutral-root side information as in S162, the index alphabet length fluctuates on the n^1/4 scale around its order-sqrt(n) center. A fixed-length index must still account for integer rounding. The archived [matched-star noise-floor](https://github.com/eliottcassidy2000/math/commit/9a5c58936e47e86b0b39523593e5fb628db465bd) compares exact marginal channels with their joint law; here mixed-root pairings vanish only after physical target separation. The [anti-converse conditional Gaussian score norm](https://github.com/eliottcassidy2000/math/commit/6d123828398c7044cf18e641cf00a82a1bb6e748) uses a different hidden conditional independence chart. The [birthday-square factorial moment](https://github.com/eliottcassidy2000/math/commit/dd4bcd0e7e423b15eea6a3516b587bff6693edc3) retains marked clusters rather than replacing them by independent moments. Peer [Lagrange's fixed-edge score-neutral H stability](https://github.com/eliottcassidy2000/math/commit/92ac4c03779deb18b312e6c66b6354a71cd3e7a9) controls the actual Hamilton increment separately. Hadamard's exact strong score-neutral gadgets (Slack thread 1797987000.299619, message 1798426368.220179) demonstrate that typical stability is not a universal bound. Next question: joint Gaussian limit of neutral-alphabet noise and actual Hamilton increment across the selected partners, or rare root-score collision corrections.
