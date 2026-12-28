# Aligned tournament layers: first two Burnside correction scales

Extend the exact channel F_n(r,s) of [Session 89](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session89_consecutive_tournament_pairs_20261028/README.md), for fixed integers r≥1 and s≥0 independent tournament layers and binary vertex marks. Let M=binom(n,2). Then as n→∞,
n! F_n(r,s) / 2^(rM+sn)
= 1 + 2 binom(n,3) 2^[−r(2n−4)−2s]
  + 24 binom(n,5) 2^[−r(4n−12)−4s]
  + 40 binom(n,6) 2^[−r(4n−14)−4s]
  + O_{r,s}(n^9 2^(−6rn)).

Proof: Burnside's sum over permutations has zero fixed sets if a permutation contains an even cycle (an antipodal edge is reversed). For an odd-cycle permutation with support k and c moved cycles, each fixed outside vertex contributes k−c to the lost independent edge choices. On the moved support, no unordered edge is fixed: either both endpoints fixed or they are interchanged, impossible. Since its order is odd, every such edge orbit has size≥3. Hence total edge deficit D≥(k−c)(n−k)+(2/3)binom(k,2)≥k(2n−k−1)/3. Attribute deficit is k−c.

The support-three type is one 3-cycle, giving edge deficit 2n−4 directly and 2 binom(n,3) permutations. The support-five type is a 5-cycle, deficit 4(n−5)+8=4n−12, count 24 binom(n,5). Support six consists of two 3-cycles, deficit 4(n−6)+10=4n−14, count 40 binom(n,6). All support between 7 and 9 have k−c≥6 (c≤k/3 with c≡k mod2), hence their total is O_{r,s}(n^9 2^(−6rn)). No support 1,2,4 survives.

For 10≤k≤n/10 and n sufficiently large, D≥0.63kn. At most n^k permutations have support k, so summing n^k 2^(−0.63rkn) over k≥10 is O_r(n^10 2^(−6.3rn))=o(n^9 2^(−6rn)). For k>n/10, the bound is Ω(n²), and even n! possible permutations contribute o(n^9 2^(−6rn)). Nonnegative s cannot increase the tail. This proves the expansion with literal support-specific counts.

For r=2,s=1 the first nonidentity multiplier is 2 binom(n,3) 2^(−4n+6), so joint aligned pairs become asymmetric more rapidly than a single layer. These are weighted Burnside corrections, not probabilities of a unique stabilizer: the sum counts each fixing permutation separately. No new all-order counting formula or unrestricted class-generation algorithm is claimed.
