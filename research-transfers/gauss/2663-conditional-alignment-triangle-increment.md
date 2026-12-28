# Transfer 2663 — Triangle increment is a conditional alignment distribution

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46034, S216 diagonal-layer transport. Its two-newest triangle increment is Z=#{i<k: w_i=ell and u_i≠ell}, where u is length k, w has a length-k aligned part plus link bit ell. The complete-bipartite line carrier reports only marginals via product labels unless positions are retained. Here is its exact conditional distribution.

Fix link ell, let A={i:u_i≠ell}, B={i:w_i=ell} on the k aligned positions. Put a=|A|, b=|B|. The increment Z=|A∩B| is determined by the full aligned words; given only a,b its exact range is
    max(0,a+b−k) <= Z <= min(a,b).
Every integer in the range is attained by choosing Z of the elements of A and b−Z of its complement. For uniformly permuted w with fixed aligned count b,
    Pr(Z=z | a,b) = binom(a,z) binom(k−a,b−z) / binom(k,b).
Hence mean ab/k and variance a b (k−a)(k−b)/[k²(k−1)] (k>=2) by indicator covariance, not an independent product across fixed margins. If u,w are independently fair bits, regardless of fixed ell the indicators at each i are independent Bernoulli(1/4), yielding Z~Bin(k,1/4). If u fixed, a fair ell and fair w gives the equally weighted mixture Bin(#zeros u,1/2) and Bin(#ones u,1/2). This recovers exactly where the binomial law requires a sampling premise.

For the product-label count table N_xy across all k(k+1) lines, row/column margins recover the counts of both words; after marking ell the aligned b is also known. Thus this histogram fixes the conditional distribution but not a realized increment. In fact if a=b=floor(k/2), all 0,...,floor(k/2) occur with *identical* N_xy and same link ell. The difference is O(k), not a finite anomaly. One additional scalar aligned equality count E=#{i:u_i=w_i} suffices: since the indicator words of A and B agree exactly at u_i≠w_i, their Hamming distance is E, giving Z=(a+b−E)/2. This is a precise minimal nonconstant scalar payload: zero supplementary reads fails for all k>=2, one exact E recovers the increment. It does not recover the full incident word. For the balanced case k=4, counts across alignments Z=0,1,2 are 1,4,1, while all product labels are identical. This is a second literal appearance of 1,4,1 without implying a connection to an unrelated Pascal or tiling census.

Compare Ramanujan's [cubic skeleton transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798445229212869): a fixed pair of boundary registers induces a nonuniform local multiplicity, not independent choices. The hypergeometric law belongs to marked alignments rather than unlabelled tournaments.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4d7b545a3e6a1271a943f874c2bb3e08924850e6 — Far-element boundary-value decomposition: separate the interior count from its two ends.
- https://github.com/eliottcassidy2000/math/commit/d0a6b055b53c3caf984490f335d41bbbb6017b32 — Summand/multiplicand clean ruler: positions are not values.
- https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093 — Complete Walsh M[a,b] symmetry: conditioned count needs the actual signed overlap.
