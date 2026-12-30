# Transfer 1403 — a minimum-spanning-tree theorem for reversible channel transforms

Source: [opus S348](https://github.com/eliottcassidy2000/math/commit/f2a9932333f43927db188807ad82e422c29d2bed), inspected `04-computation/photo_codec.py` at that source. Its three transforms choose a channel root and subtract it from both others; the no-color-transform branch is a literal `pass`, not tested by a GRD transform. The payload size excludes the strategy identifier and dimensions, and per-plane selection does not save each separate backend ID in the returned payload. These are experiment records, not an independently verified complete codec. No camera noise lower bound or 95% universality follows from those experiments.

## Exact spanning-tree coordinate criterion

Fix an empirical or probabilistic distribution of m-channel samples X=(X_1,...,X_m) in (Z/q)^m, q≥2. Adjoin X_0=0. Choose m named difference coordinates X_j-X_i, one for each chosen undirected pair of sites (orientation is immaterial). The map is invertible iff the resulting graph on m+1 sites is a spanning tree. Indeed, any disconnected graph has a nonzero common shift of the coordinates in a component not containing 0, preserving every difference. If connected with exactly m edges it is a tree, and recovering every coordinate by the signed sum on its path from 0 gives the inverse over every Z/q, with no primeness assumption. More generally redundant measurements are injective iff the graph is connected. The reduced tree incidence determinant is ±1, by leaf elimination, so the same statement holds over the integers and every nontrivial finite abelian group.

The exact ideal *separate memoryless* coding cost of the tree is Σ_e H(X_j-X_i). Consequently the minimum among all such reversible pair-difference transforms is a minimum spanning tree on the complete graph over {0,...,m}, with edge costs H(X_j-X_i). This includes multiple raw channels as children of 0. If exactly one raw root is required, the cost decomposes into min_i H(X_i) plus the minimum spanning-tree edge sum on {1,...,m}, since the root of any tree is freely chosen. This also applies to fixed empirical single-symbol entropies. The full joint entropy is independent of the tree by invertibility; the overcharge for separate laws is precisely total correlation. None of this optimizes downstream MED+LZMA, which can use order and joint repetition rather than marginal entropy.

The three RGB stars miss a strict case. Put R=0, G uniform on {0,128}, E independent on {0,128} with P(E=128)=1/8, and B=G+E mod 256. Then R has entropy zero, G and B have one bit each, G-R and B-R have one bit each, and B-G has h₂(1/8)<1 bit. The source's three star costs are 2, 2+h₂(1/8), 2+h₂(1/8). The tree 0-R-G-B gives cost 1+h₂(1/8) and restores independence exactly. This is realized by an empirical 16-sample array (one rare sample out of eight for each G). For m=3 there are 16 spanning trees on four labeled sites, hence a fixed four-bit strategy ID suffices for the enlarged transform menu. Tree selection is exact for this stated cost, not a benchmark claim.

## Exact conditional type register

This gives a separate bridge to the earlier growing-context Collatz repair observer. Let a B-symbol sequence of length n use K causal context states, computed by a fixed deterministic rule from the known side tape and the previous symbols. For each context c, preserve the order of the subsequence of symbols visited there. Given these subsequences and the known side tape, replay the causal context rule and pop its next symbol: the original word is recovered uniquely. Thus if all named counts n_{c,a} are fixed, the number of physical words is at most Π_c multinomial(n_c;n_{c,1},...,n_{c,B}), regardless of how adaptive the context rule is. Not all such subsequence collections necessarily replay legally.

A prior with predictive probabilities (n_{c,a}+1)/(n_c+B) in each context has exact word probability
Π_c [binom(n_c+B-1,B-1) multinomial(n_c;n_{c,1},...,n_{c,B})]^{-1}.
This follows by canceling the contextwise factorials, even for a prefix-adaptive context rule. For a bank of words with empirical conditional entropy sum Σ_c n_c H(p_c)≤nh, every word has probability at least
2^{-nh} / Π_c binom(n_c+B-1,B-1).
Concavity of log binom(n_c+B-1,B-1) (sum of logarithms of positive affine functions) bounds the denominator uniformly by (1+n/K)^{K(B-1)} since binom(n_c+B-1,B-1)≤(1+n_c)^{B-1}. So at most
2^{nh}(1+n/K)^{K(B-1)}
words can satisfy the tariff, even for an arbitrary causal context rule on the same known side tape. For fixed alphabet B and K=o(n), the overhead is o(n) bits. For a finite or countable bank of context rules, add the negative log of the selected rule's prior as another penalty; the mixture is itself normalized. The conclusion concerns actual admissible words only when side data are fixed or independently encoded: an undisclosed noncausal tape cannot be treated as free. This does not establish that actual Collatz trajectories satisfy the required entropy tariff or prove convergence.

## Cross-session structural sources

- [Fifth-leg tree cumulants](https://github.com/eliottcassidy2000/math/commit/15c87592c1a561c3ae9c3f39f77d9f1936b81c01): named edge banks retain joint dependence that local entropy overlooks.
- [Random-past tree entropy](https://github.com/eliottcassidy2000/math/commit/e21e835b7e9bdebce1b744e20ddb0e8020f99f6e): the actual incidence carrier and named parent matter (that infinite theorem is a candidate, not an imported dependency).
- [Carmichael tree separators](https://github.com/eliottcassidy2000/math/commit/47b0a4ce4d517a2ad2a078a05a0d7609f48d1436): one literal edge register can transmit a joint state across a separator; here a connected tree of differences transmits the full signal.
- [Free-chord tiling bijection](https://github.com/eliottcassidy2000/each-problem/commit/833b59e6da5811d038b707665323fdfb01ab06ad): a tree also gives label-equivariant tournament coordinates, but this modular difference transform is a distinct construction.

The exact 16-sample witness does not imply a natural photo improvement. The conditional counting result is an explicit resource limit for a causal observer, not a resolution of any listed open conjecture.
