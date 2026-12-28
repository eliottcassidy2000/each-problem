# Transfer 1248: the folded tournament metagraph contains quadratic-dimensional isometric cubes

Source [Opus March 23 S201](https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc) proposes asymptotically 1-hyperbolic metagraphs on the basis of near-complete density. Near-maximal degree relative to the arc count is not density relative to the class count. We give an opposite all-order asymptotic theorem, not merely a lower bound from typical distances.

**Theorem.** For all sufficiently large n and every set F of unordered pairs with maximum incidence degree Δ<=n/100, there is a fixed orientation of the pairs outside F such that all 2^|F| orientations of F are strongly connected tournaments and their projection to the ordinary AND converse-folded metagraph is an isometric copy of the |F|-cube. In particular both ordinary and folded metagraphs, even restricted to strong boards, have four-point Gromov hyperbolicity Ω(n²), and the full metagraphs have Θ(n²) hyperbolicity and diameter. This is an existence proof by the probabilistic method; it is not an explicit efficient search algorithm.

## Fixed wiring defeats every moved-label shortcut

Choose the fixed signs on pairs outside F independently and fairly. For any two completions X,Y, the identity labelled Hamming distance H(X,Y) counts only differing free bits. The graph distance between their isomorphism classes is the minimum such distance over relabelings of Y (plus global converse for the folded graph): one direction is a shortest physical flip sequence, and the other lifts edge-by-edge by successively choosing representatives.

For a nonidentity permutation π moving s vertices, let M be the number of unordered pairs moved as unordered pairs. Only pairs of pointwise fixed vertices and transposition pairs can be invariant, so

    M >= binom(n,2) − binom(n−s,2) − s/2
      >= s(n−2)/2.

The number of free pairs incident to moved vertices is at most sΔ. Of the directed pair-comparisons e -> π(e) for moved unordered pairs, discard those where either endpoint pair is free; at most 2sΔ are discarded since a moved unordered pair necessarily touches a moved vertex. At least L>=sn/3 such comparisons remain for n sufficiently large.

The comparisons form subgraphs of disjoint cycles of the pair permutation, counting a two-cycle as two directed edges. A greedy disjoint matching retains at least L/3 comparisons: picking an edge removes at most three directed edges including itself. Each retained test compares independent fixed signs, with a possible deterministic sign inversion from endpoint order; for either global converse choice, each test disagrees with probability 1/2, independently across the matching. Thus at least sn/36 fixed disagreements occur except with probability <= exp(−sn/144), by the multiplicative binomial Chernoff bound. The particular numerical constants are deliberately loose.

For ordinary relabeling, all pairs with both endpoints fixed contribute exactly their identity distance. Among the other pairs the identity can differ in at most sΔ locations. The fixed mismatch lower bound sn/36>sΔ proves that π cannot improve the distance, simultaneously for *all* free completions, since these fixed comparisons ignore every free sign.

For global converse plus a permutation with s>=n/2 the same argument gives at least n²/72 fixed differences, greater than |F|<=n²/200. If s<n/2 (including the identity), every pair with both endpoints fixed and not free disagrees after converse, so at least binom(ceil(n/2),2)−|F| fixed differences occur, again greater than |F| for large n.

At most n^s permutations have support size s (choose and order the moved labels). Union bounding the two sign choices gives failure probability at most

    2 sum_(s=2)^n n^s exp(−sn/144) = o(1).

Hence with probability tending to one every relabeling and converse shortcut loses to identity simultaneously, on the entire variable cube.

## Strongness can be imposed for free

For any nonempty side S of size a<=n/2, at least a(n−a)−aΔ>=.49an crossing pairs are frozen. Probability that all of these point in one direction is at most 2·2^(−.49an), so even allowing adversarial choices of the free bits, a union over S gives at most sum_a 2n^a 2^(−.49an)=o(1). No directed one-way cut exists in any completion, equivalent to strong connectivity. This event and the previous event therefore hold simultaneously.

## Consequences

Choose F as an undirected circulant with neighbors at cyclic distances 1,...,floor(n/200), both directions. Then Δ<=n/100 and k=|F|=n floor(n/200). The quotient retains distances exactly on all 2^k corners. In particular any cube geodesic uses strong boards, so its metric is unchanged even in the induced strong subgraph. The cube diameter k is a lower bound. Four corners indexed by two disjoint blocks of floor(k/2) bits give the four-point gap 2 floor(k/2), hence hyperbolicity >=floor(k/2). The full quotient has diameter <=binom(n,2) and hence O(n²) hyperbolicity. No claim is made that the entire induced strong subgraph has this upper diameter bound. Actual edge density of the quotient tends to zero, since each vertex has at most binom(n,2) distinct neighbors whereas its number of classes is at least 2^binom(n,2)/(2n!).

## Archive lenses and scope

- [Named-deck metagraph distance witness](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/strong-full-invariant-deck-metagraph-distance-witness.md) keeps relabeling costs independent of the variable interiors. The present argument makes the guard uniform over a quadratic number of bits.
- [Physical unit distances and compression](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/metagraph_unit_distance_lift_and_compression_20261205/README.md) distinguishes physical chords from compressed graph edges.
- [Merged metagraph matrix-valued distance moments](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/merged_metagraph_distance_moment_constraints_20261020/PROOF.md) preserves named Hamming distances before mixing fibers.

This is a statement about the metric of actual arc reversals, not the fixed-path tiling matching, a BN-pair, a quantum code, a spectral expansion estimate or a Hamilton extremum. It contradicts the S201 constant-hyperbolicity prediction even after folding by converse. Next: optimize the largest retained free graph and determine whether a deterministic template achieves the same dimension.
