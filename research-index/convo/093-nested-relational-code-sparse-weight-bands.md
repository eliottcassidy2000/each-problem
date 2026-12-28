# Corpus 93 — exact low-weight bands and the nested relational information register

Read lines 47567–47917 (9,393 UTF-16 units) of the fixed source. This final passage concerns nested capabilities and increasingly restrictive relational arrangements. Its dimension binom(n-1,2) is exact for the complete binary triangle-comparison register modulo vertex switching. The following theorem quantifies that register's *structured error weights* rather than interpreting abstract strategy labels as empirical states.

## A low-weight hierarchy beyond the first two weights

Let x be a binary vector on unordered edges of K_n and define y_{abc}=x_ab+x_bc+x_ac in F2. The kernel is the cut space; each triangle vector in the image is determined by its rooted triangle bank, and has exactly one representative with all edges incident with the root zero. Define W(y) to be the number of nonzero triangles. Prior exact classification of first/second weights: [complete triangle XOR syndrome](https://github.com/eliottcassidy2000/math/commit/c64d40c963a5960605bbae81877c6edfdc401c5b). Here we give an all-fixed-K extension.

**Theorem.** Let K>=1 and n>=K²+K+3. Every triangle word with W<=K(n-2) comes from a unique edge set E of size k<=K. Conversely every set E of size k<=K gives one such word. The weights for each k lie in the disjoint bands
```
k(n-k-1) <= W <= k(n-2), 0<=k<=K.
```
Both endpoints are attained: at the lower endpoint by an isolated k-edge star, at the upper by a k-edge matching. For k>=2, only stars give the lower endpoint and only matchings the upper (up to relabeling). In the zero band take the empty graph. Consequently the total number of low-weight words is exactly sum_{k=0}^K binom(binom(n,2),k). The full distribution within band k is a finite graph-type polynomial in n with the following explicit formula:
```
sum_{[G]: |E(G)|=k, no isolated vertices}
 (n)_(|V(G)|)/|Aut G| times z^[k(n-2)-2 sum_v binom(deg_G(v),2)+4 c3(G)].
```
In this expression c3(G) is the undirected graph triangle count, not a directed-tournament cycle count.

Proof. Given W<=K(n-2), average over root vertices: some root touches at most floor(3W/n)<3K nonzero triangles. Its root gauge has r<=3K-1 marked edges. Inclusion-exclusion inside each triangle gives
```
W=r(n-2)-2 P+4 T,
P=sum_v binom(deg(v),2), T=triangles(E).
```
Here P<=binom(r,2), so W>=r(n-r-1). If r>=K+1 and r<=3K-1, the concave function r(n-r-1)-K(n-2) attains its minimum on this interval at an endpoint. At n=K²+K+3 its value at r=K+1 is 1; at r=3K-1 it is 2K[(K-2)^2+1]-3>0 for K>=1. Increasing n increases both expressions. Thus r<=K. Two different edge sets with <=K edges cannot have the same syndrome: their symmetric difference would be a nonempty cut of size at least n-1>2K. Conversely W<=k(n-2) because every triangle with odd parity contains at least one marked edge. This proves the bijection. Adjacent bands are disjoint since
```
(k+1)(n-k-2)-k(n-2)=n-k²-k-2>0
```
for k<K. Equality at the lower bound requires all pairs of edges incident and T=0, hence the graph is a star (for k>=2 a triangle is the only other pairwise-intersecting possibility and has T>0). For the upper bound use P>=3T: 2P-4T=0 requires both T=0 and P=0, hence a matching. The stated n ensures space for both endpoints. Grouping unique sets by the graph on their nonisolated vertices gives the enumerator.

### The third band explicitly

For K=3, n>=15, weights and multiplicities:
| Weight | Nonisolated edge graph | Multiplicity |
|---|---|---:|
|3n-12|3-star|n binom(n-1,3)|
|3n-10|4-vertex path|12 binom(n,4)|
|3n-8|triangle OR two-edge path plus disjoint edge|binom(n,3)[1+3 binom(n-3,2)]|
|3n-6|3-edge matching|15 binom(n,6)|

Thus keeping the level k and the scalar weight still cannot distinguish the two middle graph types at 3n-8. Direct enumeration of all binom(105,3)=187,460 three-edge sets at n=15 gives weight 33:5460, 35:16380, 37:90545, 39:75075. This is a finite check; the band theorem does not depend on it.

## Exact one-new-perspective conditional register

Suppose the old triangle information on n vertices is fixed. Gauge its old arcs once, and let x_i be the unknown marks on the n new incident edges. A triangle through the newcomer reads x_i+x_j plus the already fixed old arc mark. The unknown vector x is taken modulo global constant; there are exactly 2^(n-1) extensions. Thus the difference between two possible extensions is exactly a cut in K_n, of size t(n-t) when the differing vector is supported on t vertices. The first nonzero weight is n-1 and all weights, with multiplicity, follow by taking t<=n/2 and binom(n,t) except that the central t=n/2 multiplicity is halved. This is an exact hierarchy of new named constraints, not a count of strategies by itself.

If only selected new triangles are read, define G on the old labels with an edge ij for each such read. They determine x modulo one global constant iff G is connected; otherwise there are exactly 2^(c(G)-1) extension ambiguities. This follows because x and x' agree on the queries precisely when their difference is constant on each component of G. Consequently n-1 chosen triangle reads are necessary and sufficient, with equality exactly spanning-tree reads. Under up to r erased reads, a fixed bank is sufficient iff removing any at most r edges from G leaves it connected. This is a literal coordination threshold (edge connectivity r+1), distinct from the total dimension of the original full cube. The read must know the old arc gauge or equivalently subtract the known affine offsets. For unknown old triangle information the conditional result cannot be treated as a full-bank decoder.

## Archive and problem connections

- [First/second triangle weights](https://github.com/eliottcassidy2000/math/commit/c64d40c963a5960605bbae81877c6edfdc401c5b): the new result extends the two layers to every fixed K, with exact embedding multiplicities.
- [Binary comparison seam](https://github.com/eliottcassidy2000/math/commit/ffecbdc7f88ae19111e8cf8f399b0c11022ce207): the quotient coordinates require physical coherence of the triangle constraints.
- [Petersen cut surgery](https://github.com/eliottcassidy2000/each-problem/commit/7a3762b862e62578757e41b0f819b5aee3423bb6) illustrates a distinct but related nested-construction problem where adding a named constraint need not mean independent new memory.
- [Petersen seven-point repair](https://github.com/eliottcassidy2000/math/blob/main/research/m05-petersen-tournament-seam-code-and-seven-point-torsion-repair.md): this gives another finite seam where literal configuration removes ambiguity rather than merely increasing bit count.

The user seeks an actual eight-level strategy sequence from minimal axioms. The dimension and sparse bands certify a general relation hierarchy; they do not pick eight particular levels or imply a behavioral selection law. Nor does a binary triangle code produce Hamilton-spectrum coverage or prove Collatz. The next mathematical question is the influence of sparse triangle errors on an invariant such as H, including the class-collision obstruction under switching.
