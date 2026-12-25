# Transfer 628 — reciprocal rapidity is a graph code: exact cycle-mean repair and cut-distance correction

Historical [S116h7](https://github.com/eliottcassidy2000/math/commit/206b76381ad5a065446211de58dd78f744934327) notices that mutual base-rapidity products are 1/4. This identity is algebraic, not evidence for transcendental independence. In particular log_pi(phi) is irrational, rather than open as stated in the archive: a nonzero rational equality would make a nonzero integer power of pi algebraic and hence pi algebraic. For e versus pi the source provides no proof of a rational relation or its exclusion. Numerical near-misses do not resolve those questions.

For bases b_i>1 put R_ij=2*rapidity_{b_i}(b_j)=log b_j/log b_i. Then R_ij R_ji=1, but the converse is false for n>=3: the full positive reciprocal matrix must also have product R_ij R_jk R_ki=1 on every triple. The exact matrices are rank one, R_ij=w_j/w_i where w_i=log b_i. Their logarithms are gradients y_ij=u_j-u_i with u_i=log w_i. Fixing one u removes the arbitrary common scale of log bases.

## Theorem 1. Exact noisy repair
Let G be a connected finite undirected simple graph of available pair readings, store both orientations with y_ji=-y_ij. For data y, define
 E(y)=min_u max_{ij in G}|y_ij-(u_j-u_i)|.
Then
 E(y)=max_C |sum_(ij in C)y_ij|/|C|,
where C ranges over simple directed cycles in the bidirected graph (including the zero-sum two-edge backtracks). If G is a tree, the value is zero.

Proof: every cycle sum telescopes for a gradient, so the right hand side is a lower bound. Let d be that bound. The constraints u_j<=u_i+y_ij+d in both directions are exactly |u_j-u_i-y_ij|<=d. On every oriented simple cycle the sum of weights y_ij+d is nonnegative. All closed walks decompose into simple cycles; thus there is no negative closed walk. Add a zero-cost source to all vertices and take shortest-path distances u_j. All difference constraints are satisfied. This constructs a minimizer. For real positive reciprocal data one obtains exact multiplicative repair: if E=d then the optimal uniform factor is exp(d).

The test can be carried out without logs when reading rational R_ij and candidate multiplicative tolerance B>=1: feasibility is equivalent to 1/B^|C|<=product_C R_ij<=B^|C| for all cycles. Exact pairwise reciprocity alone is not sufficient.

## Theorem 2. Triangle versus pentagon and larger checks
On the complete graph K_n, n>=3, let tau=max over triangles |sum y|. The sharp bounds are
 tau/3 <= E(y) <= (n-2)tau/n.
The lower bound is a triangle witness. Every k-cycle decomposes by triangulation from a named root into k-2 directed triangles, so its mean is at most (k-2)tau/k. The upper bound is attained by y_ij=t>0 for i<j and -t for i>j: every triangle sum is ±t, and the increasing Hamilton circuit has sum (n-2)t. The lower bound is attained when n=3, and for any n>=3 by placing an oriented triangle circulation of edge weight tau/3 on three named vertices and zero elsewhere; every triangle has absolute sum at most tau and the maximum edge error at zero potential is tau/3. Thus the number of sites determines the sharp conversion factor, not merely a triangle count.

On a chordless five-cycle, no triangle tests exist and an oriented unit circulation has E=1. The pentagon is an independent necessary gate when its chords are unavailable. More generally, cycle rank |E|-|V|+1 is exactly the dimension of the signed inconsistency register; tests against a basis of fundamental cycles suffice for exact consistency but their unweighted maximum need not equal the optimal repair error. This is a literal sparse-graph analogy to triangle versus pentagon checks, not a statement about Mac Lane coherence in arbitrary categories.

## Theorem 3. Exact adversarial correction
Assume the underlying measurements are exact gradients, except for up to s arbitrarily corrupted unordered edge readings. The necessary and sufficient condition to reconstruct the potential differences uniquely from every such received word is edge connectivity lambda(G)>=2s+1 (nontrivial connected G).

Proof: the least Hamming distance of two distinct gradients equals lambda(G). Their potential difference is not constant; take a nontrivial threshold subset of vertices, across whose cut every edge has a nonzero gradient difference. Conversely the indicator of a minimum cut gives a gradient supported exactly on that cut. If lambda<=2s, partition the differing coordinates between two codewords into two banks of size <=s, giving a received word compatible with both. If lambda>=2s+1, the triangle inequality precludes this. A direct decoder: choose a root and 2s+1 edge-disjoint paths to each target (edge Menger theorem); at most s paths have corrupted readings, so the majority of their signed path sums is exactly u_target-u_root. This works over real logs or over a multiplicative abelian group by taking path products, provided nonidentity potential differences across the selected cut can be chosen. One error thus needs three-edge connectivity; K4 is the first complete graph that suffices. For erasures only, the corresponding threshold is lambda>=s+1.

## Exact controls
Enumerated all 27 ternary edge banks on K3 and all 729 on K4, plus 729 fixed ternary words on K5 (remaining entries zero), totaling 1,485. Integer cycle sums give p/q=max absolute cycle mean; shortest-path distances with integer edge weights q*y_ij+p satisfy every constraint |d_j-d_i-q*y_ij|<=p. All triangle fences pass. The increasing-orientation construction gives both signs of the sharp upper bound for each n. The proof is all-order; the finite checks are supporting controls.

## Prior work
- [Ordered height transport cycle-mean and overlap](https://github.com/eliottcassidy2000/math/commit/1c31cc8e117bdb5286a22fdee2985dd8a6c8cdea) finds an exact critical cycle rate in a different assignment model. Here cycle mean is precisely a minimax measurement error, and the profile of all cycles is needed for sparse observation.
- [Reciprocal pure/mixed charge](https://github.com/eliottcassidy2000/math/commit/6d73f804b94fe2dad4a0712d74e8b7da074e4b05) retains marked mixed rectangles rather than anonymous support; in the present graph the analogue is the oriented curl, which is invisible to reciprocal single-edge checks.
- [Beyond rapidity](https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd) distinguishes the lens from its underlying object. The potential scale is a gauge while the ratios and their cycle syndromes are observable.
- [Peer marked arithmetic range-reduction sidecar](https://github.com/eliottcassidy2000/math/commit/6d39d533ac8c022c98596783a25b3aeb8a6065d1) retains dyadic projective determinant valuations through a real-coordinate change. Likewise an unmarked rapidity table is insufficient unless its named constraints and robustness are kept; the graph-code statement quantifies which missing or wrong edges can be corrected.

Search across each-problem, abstract-structures, translations, numerology for “cycle mean reciprocal rapidity” returned no direct hit. These are elementary difference-constraint and cut-code deductions, not claimed as new general theorems of graph theory. No transcendental independence, Collatz, or unrestricted Gilbreath result is asserted.
