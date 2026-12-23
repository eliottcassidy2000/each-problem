# Tournament resolutions give the whole reciprocal-use polynomial

Source: [math Session 234](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/README.md), which separates unweighted semicomplete path counts from weighted tournament resolutions.

For a loopless semicomplete digraph D with b reciprocal pairs, let a_k count Hamilton paths using exactly k of those pairs and put F_D(t)=Σ a_k t^k. Independently retain one uniformly chosen orientation on each reciprocal pair. A named path using k such pairs survives with probability 2^(−k): a vertex-distinct path uses an unordered pair at most once. Thus E H(T)=F_D(1/2).

**A complete read bank.** Instead retain both orientations with probability s and otherwise choose one uniformly, independently for each pair. Denote the resulting semicomplete digraph by D_s. A used arc is retained with probability (1+s)/2, so E H(D_s)=F_D((1+s)/2). With b+1 distinct rational s in [0,1], interpolation exactly reconstructs every reciprocal-use count a_k. This is a formal expectation over a finite product space, not an approximate Monte Carlo count.

Equivalently, if one retains exactly j named reciprocal pairs as double and resolves the rest uniformly, then the contribution of a path using k is

    (1/binom(b,j)) Σ_t binom(k,t) binom(b−k,j−t) 2^(−k+t).

This expectation depends only on k, not where the used pairs are. The b+1 exact-size averages also determine F_D: each independent-s average is their binomial mixture, and the b+1 binomial polynomials binom(b,j)s^j(1−s)^(b−j) form a basis of degree ≤b by their distinct orders of vanishing at 0.

For the source's 21-path example with one reciprocal pair and resolved totals 17 and 19, the equations are a_0+a_1=21 and 2a_0+a_1=36. Exactly 15 paths avoid the reciprocal pair and six use it; the orientation-specific contributions are two and four. This is more information than the tournament totals alone, which supply only one average. The finite read bank does not imply an isomorphism or transfer the tournament omissions to semicomplete digraphs.
