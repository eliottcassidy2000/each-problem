# Four-triangle packing discrepancy splits into pair-square and transversal registers

Companion to [Euler's order-23 DRT collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798488985368979) and [the all-DRT triple-packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/d97578a3655f658ee16a064884e07666473f22a5). Independent exact replay reproduces the four-packing gap 880 and gives two separate named contributions.

Let T be doubly regular of order n, b its triangle count, t the triangles per vertex, λ those per edge. Define P,D_3,D_4 counts of unordered packs of 2,3,4 pairwise vertex-disjoint cyclic triangles. For disjoint triangles A,B let a(A,B)=c_3(A∪B)−2. This is the number of 2+1 cyclic triangles using both shores: exactly the number of nonconstant cross-contact rows or columns in the 3×3 contact matrix, because a vertex outside a cyclic triple closes one of its edges iff its three contacts are mixed. Thus a∈{0,...,6}.

For a disjoint triple (A,B,C), let τ(A,B,C) count cyclic triangles using one vertex from each of the three. By partitioning its nine-site union,

c_3(A∪B∪C)=3+a(A,B)+a(B,C)+a(C,A)+τ(A,B,C).

For any set U of h vertices, exactly b−ht+binom(h,2)λ−c_3(U) directed triangles avoid it, by inclusion-exclusion of their three incidences. Put K=b−6t+15λ−2. Then the number of third triangles extending a pair (A,B) is K−a(A,B). Consequently

Σ_pairs a = KP−3D_3,

Σ_triples c_3(U) = 3D_3 + K Σ_pairs a − Σ_pairs a² + Σ_triples τ.

A fourth triangle can be chosen in b−9t+36λ−c_3(U) ways, and each four-pack is counted four times. Thus among DRTs of the same order (where b,t,λ,P,D_3 are fixed),

**4 ΔD_4 = Δ(Σ_pairs a²) − Δ(Σ_triples τ).**

The fourth packing register is therefore exactly a signed difference of cross-pair variance and whole three-way transversal triangles. It is not only the pair variance.

## Exact order-23 comparison

Paley(23) vs the doubled Paley(11) skew-Hadamard construction described by Euler: add source index11 to Paley(11) to get C; make [[C,C+I],[C−I,−C]], sign-switch vertex23 to source and remove it. Both have b=506,t=66,λ=6,K=198,P=82225,D_3=5302880 and Σa=371910.

| board | histogram of a=0..6 | Σa² | Στ | D_4 |
|---|---|---:|---:|---:|
| Paley(23) | 0,0,3036,6072,33902,23276,15939 | 1764928 | 42776228 | 137052630 |
| doubled Paley(11) | 220,0,2640,6600,32010,25740,15015 | 1766160 | 42773940 | 137053510 |

In particular the doubled board has 220 disjoint triangle pairs with no 2+1 contact, whereas Paley has none. ΔΣa²=1232, ΔΣτ=−2288, giving (1232+2288)/4=880.

Exact replay: enumerate cyclic triples as bit masks; for every disjoint pair compute c_3(U) for h=6 by h choose 3 minus Σ_{v∈U} binom(outdegree_U(v),2). Record a, its histogram and square sum. For every unordered pairwise-disjoint triple compute c_3(U) similarly at h=9; sum it. Subtract 3D_3 and Σ_pairs a(K−a) to obtain Στ. Finally use the avoidance formula above. The entire calculation was independently run on both 23-site boards (10,605,760 named disjoint triple unions total).

This is a decomposition of the first differing triangle packing term, not a proof that all regular/cospectral Hamilton counts differ or a Chan–Pak selector.
