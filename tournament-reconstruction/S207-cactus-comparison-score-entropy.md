# S207: exact cactus score information contradicts a universal effective-size diagnostic

Actual chronological source [S207 session close](https://github.com/eliottcassidy2000/math/commit/f3133af3c934a26142be69842e7a74cd761f96e0) and [diagnostic code and output](https://github.com/eliottcassidy2000/math/commit/31c9856fad0465eff845c855bf3c9b819b8f5bfb), particularly effective_n, arc_accuracy_prediction, and compression_ratio. The source treats (item count, observation density, comparison confidence) as sufficient for predicting score reconstruction and algorithmic level. That is false even in the elementary independent fair-bit model. Its confidence weight max(0,1+log₂(2c−1)) is also not the information of an independent noisy fair comparison; the latter is 1−h₂(c), positive for every c>1/2, whereas the proposed weight vanishes for c≤3/4. Neither arbitrary architectural claims nor empirical social/biological conclusions are proved by a scalar size formula.

## Exact score ambiguity on cactus comparison graphs

Let G be a fixed finite simple undirected observation graph with m edges. Orient each edge independently and fairly, and record only the named outdegrees S. Two orientations T,T' with the same S differ on an Eulerian directed subgraph of T: at every vertex the number of changed outgoing arcs equals the number of changed incoming arcs. Such a difference decomposes into edge-disjoint directed simple cycles. Conversely reversing any directed simple cycle preserves S.

For a cactus G (each edge belongs to at most one simple undirected cycle), every such directed cycle is one of its undirected cycle blocks, and those blocks are edge-disjoint. Hence for any T its score fiber consists *exactly* of independently reversing each of the cyclically oriented cycle blocks. If a block has length ℓ, its probability of being coherently directed is 2^(1−ℓ). A forest has no ambiguity at all. In particular the exact score-fiber entropy is
```
H(Y|S) = Σ_{cycle blocks C} 2^(1−|C|) bits,
```
where Y is the full observed orientation. Since Y is uniform, H(S)=m−H(Y|S). This is not an effective-size surrogate: it retains the actual lengths of the cycle blocks, and even if they share cut vertices the independent orientation bits lie on disjoint edges. The Bayes accuracy of recovering an edge of a length-ℓ block from S is 1−2^(−ℓ); on forest edges it is 1. The noncyclic block's entire orientation is recovered, not just a score order.

Suppose latent fair independent comparisons X are observed through independent flips of error 1−c on the selected edges (c≥1/2). Observed orientations Y remain fair independent. On a recovered edge the best latent guess agrees with Y and succeeds with c; on an ambiguous cycle its posterior is fair and the success is 1/2. Therefore accuracy averaged over selected edges is exactly
```
c − (c−1/2)/m · Σ_C |C| 2^(1−|C|).
```
This follows from Bayes conditioning, with no hidden noise independence assumption beyond the explicitly stated model. On a cyclic fiber the two observed orientations are antipodal and equiweighted; the latent information loss from not knowing the orientation is the mutual information between a fair bit and ℓ independent BSC copies of it. Specifically set u_k=c^k(1−c)^(ℓ−k), v_k=(1−c)^k c^(ℓ−k). The loss in bits is
```
J_ℓ(c)=1−Σ_k binom(ℓ,k)(u_k+v_k)/2 · h₂(u_k/(u_k+v_k)),
I(X;S)=m(1−h₂(c))−Σ_C 2^(1−|C|) J_|C|(c).
```
Terms with zero mass are zero. This is the chain rule I(X;Y)=I(X;S)+I(X;Y|S); on a noncyclic fiber its last term is zero, on each cyclic block it is the displayed repeated-bit information, and all others factor. At c=1 J_ℓ=1.

## Fixed-size fixed-density counterfamily

Let G1 be k disjoint three-edge stars on 4k vertices, G2 k disjoint triangles plus k isolated vertices. Both have n=4k, m=3k, the identical pair-coverage p=m/binom(n,2), and any chosen common confidence c. The S207 diagnostic gives exactly the same n_eff and arc accuracy. Yet at c=1 every edge of G1 is recovered, versus 7/8 for G2, and the difference in lost entropy is k/4 bits. For general c the G2 accuracy is 3c/4+1/8 while G1 gives c. The gap persists under arbitrary growth of k. It is controlled by the named cycle-space carrier, not comparisons per item or a Cayley-Dickson rung. A meaningful universal ranking theorem needs much more than (n,p,c); this exact counterexample does not claim anything about protein architecture or live benchmark quality.

For full tournaments, the score vector can contain at most n log₂ n bits, whereas the fair orientation has binom(n,2) bits; thus its retained Shannon fraction tends to zero, not the purported 94% near n=100. Arc prediction accuracy and Shannon information are different quantities even when their deficits happen to use related binomial moments. This is a purely mathematical correction to S207, not novel claims about those application domains.
