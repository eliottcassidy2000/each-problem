# Overlapping Hamming panels need at least (2/3−o(1))n reads to recover the Hamilton wedge exactly

Cycle pass 559, index 295, [Kind-Pasteur S107f](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5). This source's proposed grand energy formula fails beyond the initial small cases (even-block coefficients, not independent spectator choices); its degree-two read is correct. In the two-planted-path difference model the squared degree-two Walsh coefficients are constant on named wedges. The preceding [disjoint-panel study](https://github.com/eliottcassidy2000/each-problem/commit/48fb5d06cccdff7c5682c0966c342af3dc9b4436) left arbitrary overlapping exact reads open. This result concerns the degree-two polynomial, not exact recovery of the full Hamilton likelihood or its deterministic high-degree tail.

## Theorem

Let x range over all ±1 edge labels of K_n, and Q(x) = sum of x_e x_f over unordered distinct edge pairs sharing a vertex. A fixed bank of p arbitrary subsets P_i of edges reports their Hamming counts (overlap allowed, arbitrary nonlinear decoder). If the bank determines Q for every x, then for every integer 1 ≤ s ≤ n−3, a = n−s,

p ≥ a log(s+1) / min{ log(as+1), (1/2) log(2πe (as²/4+1/12)) }.

Logs are natural. For s = floor(n/log n), this gives liminf p/n ≥ 2/3. The n full-star counts give the upper bound n. Neither bound assumes Gaussian edge labels. The exact optimum between them remains open. This is a worst-case fixed-bank bound, not a bound on adaptive or approximate reads.

## Proof

Partition the vertices into A of size a≥3 and B of size s. Order B. In the cross rectangle encode an independent integer t_i ∈ {0,...,s} for each i in A by placing plus signs in the first t_i positions of its row, minus elsewhere. Leave every noncross edge free.

If two distinct words t,u gave identical panel counts on the cross rectangle, they would give identical full panel counts under *every common completion* of the noncross edges. Let z be the difference of the two sign arrays on the cross edges. Its incident row sum at i in A is h_i=2(t_i−u_i). For the outside edge ij within A, its coefficient in Q(x(t,y))−Q(x(u,y)), as a polynomial of the common outside signs y, is h_i+h_j (each term sharing i or j counted once). Outside-outside terms cancel, cross-cross terms are constant, and there are no other terms involving that particular outside sign. Exact recovery requires this linear polynomial to vanish on the whole outside cube, hence h_i+h_j=0 for every i≠j in A. Since A contains a triangle, all h_i=0 over the integers, contradicting t≠u. Thus the restricted panel transcript is injective on (s+1)^a words. The freely chosen completion is essential; comparing Q values on a single fixed completion would not establish injection.

Take the t_i independently uniform. The transcript entropy is a log(s+1). Each cross-panel count is a sum of a independent row counts, each in [0,s]. Its range has at most as+1 values; its variance is ≤ as²/4. For any integer random variable Y, adjoining independent uniform U∈[−1/2,1/2) gives differential entropy h(Y+U)=H(Y), and Gaussian maximal entropy gives H(Y)≤(1/2)log(2πe(Var(Y)+1/12)). Entropy subadditivity gives the asserted inequality, regardless of overlapping panels. As s=floor(n/log n), numerator=(1−o(1))n log n, denominator≤(3/2+o(1))log n. For the upper bound, d_v=∑_{e∋v}x_e is determined by a full star count and Q=(∑_v d_v²−n(n−1))/2.

## Replay

Exhaustively tested all unordered pairs of prefix words for a=3,4,5 and s=1,2,3: 592,070 pairs. In every case a named pair i,j has h_i+h_j nonzero; smallest observed absolute maximum was 2. Counts by (a,s): {"3,1":28,"3,2":351,"3,3":2016,"4,1":120,"4,2":3240,"4,3":32640,"5,1":496,"5,2":29403,"5,3":523776}. Illustrative finite lower bounds (n, maximizing s, unrounded bound, integer ceiling): [[10,2,3.5671536386424254,4],[20,4,7.3594686236947275,8],[100,15,41.67333531317603,42],[1000,97,475.70408527693183,476],[10000,669,5144.7864448610535,5145],[1000000,39112,558651.4820825723,558652]]. The asymptotic proof does not rely on finite floating-point bounds.

```js
for(let a=3;a<=5;a++)for(let s=1;s<=3;s++){
  const k=(s+1)**a;
  const words=Array.from({length:k},(_,u)=>Array.from({length:a},()=>{
    const t=u%(s+1);u=Math.floor(u/(s+1));return t;
  }));
  for(let u=0;u<k;u++)for(let v=u+1;v<k;v++){
    const h=words[u].map((x,i)=>2*(x-words[v][i]));
    if(!h.some((x,i)=>h.some((y,j)=>i!==j&&x+y!==0)))
      throw Error("unseparated prefix words");
  }
}
```

## Archive and peer connections

* [Edge-sum reconstruction and root sidecars](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/e_atlas_20261019.md): the nonbipartite observer here is the unobserved active clique; the triangle kills the alternating kernel.
* [Gilbreath connected bipartite online erasure gap](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/gilbreath-connected-bipartite-online-erasure-gap.md): the common completion is a physical adversarial context, not a scalar average. This proof does not claim an adaptive lower bound.
* [Habiro dyadic reciprocity witness Hamming weights](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/habiro_dyadic_reciprocity_witness_hamming_weights_20261210.md): named support projections and shortest witness differ from the aggregate read. Here the witness is an outside edge toggle.
* The earlier peer full-star upper bound and the [previous panel energy calculation](https://github.com/eliottcassidy2000/each-problem/commit/48fb5d06cccdff7c5682c0966c342af3dc9b4436) bound different quantities. This is a discrete exact-information lower bound, even allowing arbitrary analytic decoders.

Next: improve the 2/3 lower bound using the joint entropy of panel counts (rather than subadditivity), or construct a bank using fewer than n star counts.
