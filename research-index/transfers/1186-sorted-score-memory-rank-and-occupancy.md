# Transfer 1186 — exact sorted-score memory rank, and its typical logarithmic scale

Source [Opus S192](https://github.com/eliottcassidy2000/math/commit/738d456140271628e9b95e05ff0d09a6d4c65432). The source's score counts at orders 7 and 8 are shifted (22 and 59 are the orders 6 and 7; the correct 7,8 counts are 59,167), and ordinary tournament automorphism groups cannot have even order even when n is even. Its conjectural 2/n spectral gap is replaced by the exact 4/binom(n,2) on the full ordinary orbit walk and sorted-score compression in [Transfer 1185](https://github.com/eliottcassidy2000/each-problem/commit/c0ee55f35e5fa07ae8e6029ee8e300bf1cbfdc60). Here we calculate precisely the hidden conditional memory of the sorted observer, rather than assuming the observer is Markov.

## I. The one-step observation uniquely reads score-level circulation

Let S be sorted outdegrees, m_a multiplicities of degree a. For T with that sorted score let W_ab count arcs from degree a to degree b. Off-diagonal variables satisfy W_ab+W_ba=m_a m_b; equal-degree arc counts are fixed. If an arc from degree a to degree b is reversed, histogram change is

  e_(a−1)−e_a + e_(b+1)−e_b.

Take its cumulative sum in score index j: the entire change becomes e_(a−1)−e_b. This is zero only when a=b+1. Otherwise it uniquely names the ordered pair (a,b). Therefore the conditional distribution of next sorted score given T is a *linear injective read of W on its feasible affine space*: a neutral change pools some counts, but for every unordered pair of different levels at least one directed count has its own nonneutral outcome; the other is recovered by complementing m_a m_b. This also proves that any genuine Markov lumping refining sorted score must refine (S,W). The claim is about the literal direction histograms, not merely the score distance or gap histogram.

## II. Exact conditional memory rank

At stationary time t, conditional on T_t, past and future neighbors are independent draws from that next-sorted-score distribution p(T_t). Thus the conditional joint probability matrix minus its marginal outer product is Cov(p(T_t)|S_t); its rank equals the affine span dimension of p(T) over the conditional fiber. By I this is exactly the affine dimension of W.

If the strong components of an actual representative have ℓ_i **distinct score levels** per component (singleton ℓ=1), then the sorted-score memory defect has rank
```
R_sorted(S) = Σ_i binom(ℓ_i−1,2).
```
The full joint matrix has rank 1+R_sorted by the same PSD and zero-sum argument as in Transfer 1185. Hence past and future are conditionally independent given a particular sorted score iff every SCC has at most two distinct score levels. In particular every regular or nearly regular board has zero rank at its current sorted score, even though the overall observed process is non-Markov.

Proof of rank: first fix a named arrangement of the score vector; varying the assignment of equal sorted scores only permutes coordinates and does not change the possible W arrays or their conditional weight. As shown in Transfer 1185 the literal variable edge vectors span all divergence-free directions inside their SCCs and have no intercomponent degrees of freedom. Score levels of different SCCs are disjoint: an earlier component beats every vertex of every subsequent component, placing its minimum score strictly above the maximum score in any subsequent component. Sum the signed oriented edge variables over each pair of distinct score levels. The resulting level flow is divergence-free. Conversely every real circulation on the complete graph of ℓ_i levels lifts to the full cycle space by selecting one representative vertex at each level and placing the level edges between them, in oriented coordinates. This suffices for surjectivity of the linear span even if the lift is not itself a single feasible difference: the complete literal span is already realized by differences via directed cycles. Thus its image dimension is binom(ℓ_i−1,2). All components are independent and have disjoint level sets, proving the formula. No assertion of an entire integer box in every fiber is needed.

For a sorted sequence the SCC boundaries can equivalently be read from the tight Landau prefix sums Σ_{j≤k}d_j=binom(k,2): such a prefix has no outgoing cross-arc, hence is an initial segment in the reverse SCC order. All SCC boundaries are tight and strong component interiors are not. So the rank is computable from the sorted score alone.

## III. Exact maximum and typical scale

For n≥3 the maximum sorted memory rank is binom(n−3,2) (zero at n=3,4). In a strong component of size k≥3 every internal degree is between 1 and k−2, so ℓ≤k−2. Summing the nonnegative quadratic bounds over disjoint components gives no more than binom(n−3,2) (merging sizes can only increase the bound; singleton components contribute zero). Equality is attained by reversing the extreme arc of the transitive tournament: it is strong and its sorted scores are 1,1,2,3,...,n−3,n−2,n−2 for n≥4. Thus there are exactly n−2 levels. By contrast the maximum **named** memory rank is binom(n−1,2); the maximal-rank difference is 2n−5 for n≥3.

A typical sorted score loses much more of the named state. For uniform random labeled T,
```
number of distinct scores L_n = (1+o_P(1)) sqrt(n log n),
R_sorted = (1/2+o_P(1)) n log n.
```
Meanwhile R_named=(1/2+o_P(1))n², so typical sorted memory rank is only (1+o_P(1))log n/n of the named one.

Proof: for a fixed vertex, d has Bin(n−1,1/2) law. By Stirling, uniformly for |a−(n−1)/2|≤c sqrt(n log n), the point probability is at least n^(−1/2−2c²+o(1)). Let N_a count vertices of that score. For two distinct vertices, condition on their shared arc; their remaining degree sums are independent Bin(n−2,1/2). If the two point probabilities of those remaining sums at a and a−1 are p,q, the joint probability both have score a is pq and the marginal is (p+q)/2, so their indicator covariance is −(p−q)²/4≤0. Hence Var(N_a)≤EN_a. For any c<1/2 the expected occupancy diverges uniformly in the indicated central band, and the probability a level is missing is ≤1/EN_a=o(1). By summing missing probabilities and Markov's inequality only an o_P(1) fraction of the central levels are absent. This gives L_n≥(2c−o_P(1))sqrt(n log n).

For c>1/2 all levels beyond this band contribute at most the number of vertices there. Hoeffding bounds its expectation by n^(1−2c²+o(1))=o(sqrt(n log n)); Markov bounds the outer count. Then L_n≤(2c+o_P(1))sqrt(n log n). Taking c→1/2 proves the first assertion. Random T is strong with high probability: a nontrivial uniformly oriented cut has probability 2^(−k(n−k)), and summing over both directions and k≤n/2 gives o(1). Therefore the single-SCC formula yields the ranks.

## IV. The first Markov refinement still fails at five sites

Using upper-edge bits in lexicographic edge order, bit 1 means smaller endpoint beats larger. Masks 28 and 41 have the same sorted scores (1,2,2,2,3), and the same lower-to-higher flow counts (W_12,W_13,W_23)=(1,0,1). Nevertheless the next (S,W) distribution differs. From mask 41 exactly two flips lead to the same sorted scores with flow (0,1,0); from mask 28 no flip does. Therefore retaining the entire one-step score transition law is not yet a Markov state. An exhaustive comparison for n≤4 found no such collision; n=5 is first. This precisely distinguishes a conditional memory rank from a sufficient multistep statistic.

## Replay
All 33,866 labeled tournament masks at n=2..6 grouped by sorted scores, exact modular rank of differences in the score-level flow coordinates matched the proven real upper bound in all 38 sorted fibers. Independent enumeration of sorted Landau sequences through 11 yields columns n | number of scores | maximum memory rank | zero-memory scores:
```
2 | 1 | 0 | 1
3 | 2 | 0 | 2
4 | 4 | 0 | 4
5 | 9 | 1 | 7
6 | 22 | 3 | 12
7 | 59 | 6 | 21
8 | 167 | 10 | 40
9 | 490 | 15 | 73
10 | 1486 | 21 | 128
11 | 4639 | 28 | 226
```

Three archive lenses:
- [Bit-level inductive engine S323](https://github.com/eliottcassidy2000/math/commit/6db2550ecf3e90d6779efebadcb0f1df9d253414) contains the corrected score sequence and tests a score transition observer.
- [Score-level voltage residual](https://github.com/eliottcassidy2000/math/commit/cab06554ac5711ede892e32aee8ce15748d2e8c3) separates a true walk from its compressed voltage; its fixed-backbone tiling weights are different from this full cube.
- [Two-port spectator occupancy collisions](https://github.com/eliottcassidy2000/math/commit/586fa18593aa5e6e10f88f04cd3d1fec8c250396) keeps literal locations and shows why a marginal histogram can miss the next refinement.
- [Strong quadratic score-circulation boxes](https://github.com/eliottcassidy2000/each-problem/commit/b3b4dda8e25f1165e355f2e7322a5b6e9ab15728) provide the peer structural register; here it measures the full conditional probability covariance, exactly even in a small or decomposable fiber.

Next: the n=5 collision makes the second refinement a joint score-flow transition deck rather than W. Is iterative color refinement starting at sorted score ever the whole ordinary tournament class partition? No assertion here that it is, or that these rank bounds settle the original conjectures.
