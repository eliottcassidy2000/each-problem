# S20bm: exact noisy score decoding on cactus comparison graphs

Source [S20bm practical effective dimension](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e). Transfer 1065. The archived effective n from edge count and effective base from binary channel capacity are valid scalar definitions, but the universal ranking/score-decoder prediction is false. Here is a structural replacement with exact laws, including connected graphs with the same named degree vector.

Let G be a finite undirected simple cactus (every edge belongs to at most one simple cycle), with m>0 edges and simple cycle lengths l_1,...,l_k. Orient edges X independently and uniformly. Receive Y by independently flipping each edge with probability 1-p, 1/2<=p<=1. Observe the *named outdegree vector of Y*, not Y itself. The objective is to predict each true X edge, with its own Bayes 0-1 loss.

**Theorem.** The exact minimum mean edge-error probability is
[
  1-p + \frac{2p-1}{m}\sum_i l_i 2^{-l_i}.
]
Conditional entropy H(Y | score(Y)) in bits is exactly sum_i 2^{1-l_i}. The number of orientations in the fiber over the observed score equals 2^Z, where Z is a sum of independent Bernoulli(2^{1-l_i}) variables. Thus its entire probability-generating function is product_i [1+(z-1)2^{1-l_i}], not a function of n_eff and the noise entropy.

Proof. For any two orientations with identical scores, the directed arcs of the first that differ from the second form a balanced digraph: switched in and out counts at each vertex coincide. A finite balanced digraph decomposes into edge-disjoint directed cycles. On a cactus these are exactly whole simple cycles, and a cycle can be switched if and only if it is coherently oriented in Y. Conversely switching any subset of coherent cycles preserves all scores, including at shared cut vertices. The set of coherent cycles is unchanged throughout the fiber, and each of its 2^Z orientations is equiprobable because Y is uniform. Edge disjointness implies independent uniform cycle patterns even when cycles meet at a vertex. A bridge or noncoherent cycle edge is fully determined by the score; a coherent cycle edge has posterior 1/2. The original orientations X given Y are independent BSC(p) inverses. A determined Y edge gives true-edge loss 1-p; an ambiguous one gives 1/2. Average over coherence, probability 2^{1-l}, to get the displayed result. The entropy and fiber-size formulas follow from the same exact uniform conditional law.

If instead true scores are known and *all noisy edge signs* are supplied, the same coherence argument yields a different exact rule. Once the score fiber identified, all determined edges of X are known. For coherent cycles of length l, the only unknown bit is the common orientation. Majority of the l independent noisy signs is optimal at common p, with a random tie: e_l(p)=Pr(Bin(l,p)<l/2)+(1/2)Pr(Bin(l,p)=l/2). The resulting error is (1/m) sum l_i 2^{1-l_i} e_{l_i}(p). This distinguishes two observation protocols that the archived scalar confidence merged. Unequal p_e give weighted likelihood ratios log[p_e/(1-p_e)]; the same proof works with weighted majority.

## Sharp same-degree counterexample

Use two cycles sharing exactly one vertex. For lengths (3,7) versus (5,5), both G have 9 vertices, 10 edges, the identical named degree vector (4,2,2,2,2,2,2,2,2), connectedness, and cycle rank 2. Their effective n=(1+sqrt(81))/2=5 and any common noise-capacity base are identical. Yet their clean mean arc error is respectively 55/1280 and 1/32=40/1280. Conditional entropies are 17/64 and 1/8. The error gap with noisy-score input is (2p-1)15/1280 for every p>1/2. For comparison, two disjoint triangles and a 6-cycle are both 2-regular, with clean loss 1/8 versus 1/64.

Independent exact exhaustive check: for each of (3,7),(5,5),(3,3),(6), enumerate all 2^m binary masks (1024+1024+64+64=2176). For each, hash the named outdegree vector, accumulate count b and edge-one counts a_e. For each bucket, sum min(a_e,b-a_e) over edges to compute error and b log2 b to compute conditional entropy. The respective errors are 0.04296875,0.03125,0.125,0.015625, and entropies 0.265625,0.125,0.5,0.03125. The third and fourth test graphs may also be realized as two touching triangles and a six-cycle; the cycle law works regardless.

## Archive and transfer

- [S20bc distinct ternary score clocks](https://github.com/eliottcassidy2000/math/commit/df5ae1208c752eded9348b39ec24dc8c25bf20b1): the exact report protocol matters, not just the alphabet.
- [S20bf graphical zonotope](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee): the named degree score is an endpoint sum in the graphical zonotope; the inverse fibers are explicit cubes here.
- [S51h literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): projected rank by itself did not certify a structural dimension; here the cycle support, not cycle rank, is the missing read.
- Peer [exact marked quotient cycle counts](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) similarly preserve endpoint information before counting overlaps; their degree-pair collision shows why a count bank alone can miss higher structure. Our example needs only the cycle-length distribution on cactus graphs, not a general theorem for complete tournaments.

This is a reversible bridge between score-fiber orientations and an independent Bernoulli clock in the cactus class. No general ranking rule, universal effective dimension theorem, or claim about Hamilton paths in incomplete graphs follows. No arbitrary numeral echo asserted.
