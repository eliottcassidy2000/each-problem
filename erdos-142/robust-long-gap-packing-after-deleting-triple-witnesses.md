# Long-gap compression matchings tolerate many forbidden triples

Use the [single-compression hypergraph](https://github.com/eliottcassidy2000/each-problem/commit/17f187516f3186007f4cfd058d8bb3228f5f5acf) on an AP-free A⊂[0,N): an edge is a literal triple whose floor(x/q) coordinates form an AP of step at least J. Put s=|A| and b₀=r₃(q)·J·r₃(ceil(N/(qJ))). Its independence number is at most b₀. If any T named triples are forbidden, *every* maximal matching avoiding them leaves b sites satisfying
```
b ≤ inf_(0<p≤1) (b₀/p + T p²).
```
In particular, either b<3b₀/2 or 4b³≤27T b₀².

Proof: On the unmatched sites, every edge belongs to the forbidden list. Sample each site independently at probability p, then delete one vertex from every induced edge; the remaining independent size is at least the sample size minus the induced edge count. Hence p b−p³T≤b₀. For b≥3b₀/2 take p=3b₀/(2b) for the second form. No count or distribution of forbidden edges per site is needed.

## Consequence: many almost-perfect packings on the same near-extremizer

Generate successive greedy maximal matchings, forbidding only the literal triples used in any previous matching. After t rounds at most ts/3 triples are forbidden, so the next round leaves at most
```
max(3b₀/2, ((9/4)t s b₀²)^(1/3)).
```
The matchings are vertex-disjoint *within* each round and share no triples *between* rounds. The union of the rounds need not be a single matching. In the good dyadic shells with qJ≤2^(h/2−2) as in the [scale sandwich](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), b₀/s≤(1+o(1))r₃(q)/q uniformly for near-extremizers. By the [three-term progression density bound](https://arxiv.org/abs/2302.05537v6), the number of rounds may grow as any t=o((q/r₃(q))²) as q→∞, all with coverage (1−o(1))s. In particular the range of t is quadratic in the inverse fiber density, not linear as obtained by deleting the vertices of all forbidden triples.

Replay: 56,643 maximal-packing comparisons on every AP-free subset through N=14 for q=2,…,min(N,5), J=1,2,3, forbidding each physical edge by a seeded 37% sampling test; 6,197 comparisons had a nonempty forbidden list. This is a finite control for the deterministic proof, not a distribution assumption.

The triple defects can vary in and across rounds. The lemma does not control repeat use of pairs, certify a single signed seam, evaluate either signed mean, or prove the fixed-length asymptotic in [Erdős #142's dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
