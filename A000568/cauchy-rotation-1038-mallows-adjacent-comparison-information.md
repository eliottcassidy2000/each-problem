# Transfer 1038: exact comparison-information schedule under an uncertain ranking

Historical source [KPS S20an](https://github.com/eliottcassidy2000/math/commit/d520b1258a3478c19754c334a51c6112f7ee4383) calls the single-backarc count increment 2^d "bits of ranking information" and recommends comparing extreme ranks first. A deterministic sensitivity is not mutual information. We give a complete opposite optimum for a natural explicit probability model, while identifying the precise sense in which the old additive schedule works.

## Ranking model and theorem

Let π be a random permutation of n items with Mallows inversion law P(π)∝q^{inv(π)}, 0<q<1, relative to the named reference order 1,…,n. A query of pair (i,j) returns whether i appears before j in π, possibly flipped by an independent binary symmetric channel with crossover ε∈[0,1/2). Write k=j−i≥1. Define Z_k=1+q+...+q^{k−1}. The inversion probability is exactly

p_k = q^k [Σ_{d=0}^{k−1}(k−d)q^d]/(Z_k Z_{k+1}).

It is strictly decreasing in k. The initial mutual information of a query is exactly h₂(ε+(1−2ε)p_k)−h₂(ε), strictly largest at adjacent labels. Furthermore, for every fixed budget b≤floor(n/2), the optimal NONADAPTIVE selection consists of b disjoint adjacent label pairs, with maximum joint information b[h₂(ε+(1−2ε)q/(1+q))−h₂(ε)]. At q=1 any one comparison has exactly one clean bit, not an exponential span-dependent information value.

## Proof

A contiguous interval of reference labels has the same relative-order Mallows law of its own size. Indeed partition the labels into consecutive blocks, and describe a permutation by its block-interleaving word plus the internal permutations. Every cross-block inversion depends only on the interleaving word; every internal inversion depends only on its block permutation. The weight factors, so relative orders in all contiguous blocks are independent with the stated laws. This also proves independence of disjoint adjacent comparisons.

To compute p_k it suffices to restrict to the k+1 intervening labels. In the Mallows law on labels 1,…,k, the position i of the least label has probability q^(i−1)/Z_k (delete the least label and count its inversions). Independently insert the new greatest label k+1 at position p with probability q^(k+1−p)/Z_{k+1}. The new greatest label precedes the least iff p≤i. Summing over 1≤p≤i≤k gives the formula. The insertion is independent because its inversion weight multiplies the old permutation weight. The parameter d=i−p has k−d occurrences.

For strict monotonicity write S_k=Σ_{d=0}^{k−1}(k−d)q^d, so S_{k+1}=S_k+Z_{k+1}. Algebra reduces p_k>p_{k+1} to
S_k(1+q^(k+1))−qZ_kZ_{k+1}>0.
The left side equals Σ_{d=0}^k (k−2d)q^d. Pair terms d,k−d; each pair with d<k/2 contributes (k−2d)(q^d−q^(k−d))>0. Thus monotonicity holds uniformly in n and q. In particular p_1=q/(1+q)<1/2. Binary entropy is increasing on [0,1/2], so h₂ of the noisy marginal probability is likewise strictly decreasing in k. Each noisy answer has conditional entropy h₂(ε) given π, proving the one-query expression. For b fixed queries, answer entropy is at most the sum of their marginal entropies, each at most that of an adjacent query. Conditional on π the b noises are independent, so conditional entropy is b h₂(ε). Disjoint adjacent pairs attain the upper bound since their outcomes are independent (and noise independent). This proves the fixed-bank optimum, not an adaptive posterior scheduling theorem.

All-order asymptotic p_k~k(1−q) q^k for fixed q follows by summing the geometric series and Z limits. For a clean query the information then decays on the k²q^k scale; an exponentially long reference gap is LESS informative under this model. With positive fixed ε<1/2 it decays on kq^k scale by the ordinary Taylor expansion at ε.

## Controls

All permutations at n=2…7 with q=1/2 were evaluated using exact integer weights 2^(binom(n,2)−inv). For every pair the rational formula was checked without floating-point rounding, and the entire joint law of the disjoint adjacent bank checked against the product law. Results (decimal p values only for presentation):
[
  {
    "n": 2,
    "permutations": 2,
    "pairChecks": 1,
    "jointChecks": 2,
    "p_k": [
      0.3333333333333333
    ]
  },
  {
    "n": 3,
    "permutations": 6,
    "pairChecks": 3,
    "jointChecks": 2,
    "p_k": [
      0.3333333333333333,
      0.23809523809523808
    ]
  },
  {
    "n": 4,
    "permutations": 24,
    "pairChecks": 6,
    "jointChecks": 4,
    "p_k": [
      0.3333333333333333,
      0.23809523809523808,
      0.1619047619047619
    ]
  },
  {
    "n": 5,
    "permutations": 120,
    "pairChecks": 10,
    "jointChecks": 4,
    "p_k": [
      0.3333333333333333,
      0.23809523809523808,
      0.1619047619047619,
      0.1053763440860215
    ]
  },
  {
    "n": 6,
    "permutations": 720,
    "pairChecks": 15,
    "jointChecks": 8,
    "p_k": [
      0.3333333333333333,
      0.23809523809523808,
      0.1619047619047619,
      0.1053763440860215,
      0.06605222734254992
    ]
  },
  {
    "n": 7,
    "permutations": 5040,
    "pairChecks": 21,
    "jointChecks": 8,
    "p_k": [
      0.3333333333333333,
      0.23809523809523808,
      0.1619047619047619,
      0.1053763440860215,
      0.06605222734254992,
      0.04011998500187477
    ]
  }
]

## What is valid about the original staircase schedule?

If the target is the additive surrogate A=Σ_e w_e X_e with independent fair tile bits, the optimal fixed bank of b individual bits for mean-square error is indeed the b largest |w_e|: conditional residual variance is exactly (1/4)Σ_{unread}w_e². Even for this model, all bits have one bit of entropy, and the variance objective uses **squares** of place values, not the linear sum. If instead the target is the whole independent tile configuration, every fixed bank of b reads leaves exactly m−b bits unresolved, irrespective of location. The deterministic H change caused by a single feedback reversal does not establish a universal schedule for recovering rankings.

Three archive lenses:
- [Exact temporal Pascal twist decoder](https://github.com/eliottcassidy2000/math/blob/23be2e19bade5399a0aaef37378010524bacd598/research/gilbreath_exact_temporal_pascal_twist_decoder_20261214.md): the channel and target error model matter independently of coefficient size.
- [Score entropy under nonlinear decoding](https://github.com/eliottcassidy2000/each-problem/commit/c845a860e9ce0effa25269c66247c273d258023c): entropy of a score packet does not imply exact arc reconstruction.
- [Fixed-source versus carry-only Collatz](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/session179_niche_methods_20261104/algorithms/RESEARCH.md): the observer must keep the actual state and prior instead of assuming the scalar mark is sufficient.

The [exact versus noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/exact-vs-noisy-traces) directs the comparison through the real observation channel. The peer's [three-read adaptive optimum for uniform Hamilton prediction](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/ramanujan-hamilton-three-read-adaptive-optimum-and-all-sparse-star-improvement.md) uses a different target and probability law, so its results do not conflict with this fixed-banking theorem. Real A/B tests require a model of user outcomes and noise; no cost, savings, or practical ranking performance is asserted here. No unrestricted tournament-spectrum or prime-sequence conjecture is resolved.
