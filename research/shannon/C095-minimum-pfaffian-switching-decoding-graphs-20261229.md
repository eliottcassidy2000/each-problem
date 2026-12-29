# Corpus C095 lines 41185–41685: every minimum matching-register decoder

Source: residual signed matching ambiguity x_ij=s_i+s_j+c over F2 on n=2m even vertices; a (2m−1)-gon plus an isolated point decodes it. The marked forest with sizes 4,5,6 has 120 good root choices and discriminant 120; a square-sum mediator repairs the missing coordinate. We generalize the graph of physical comparison reads, not the scalar Mac Lane pentagon.

## Full classification of decoders
Assume n=2m>=4 and the complete signed perfect-matching register is given. Its residual flips are x_ij=s_i+s_j+c, with matching-product constraint Σ_i s_i+m c=0. Simultaneous complement of all s leaves x unchanged; the (s mod constants,c) description is otherwise injective at n>=4. Therefore the ambiguity is an (n−1)-dimensional vector space.

Let G be the graph of named physical arc reads. A surviving ambiguity has s_i+s_j=c on every measured edge.

- If G contains an odd cycle, c=0. The spins are constant on each connected component, and the one remaining equation is Σ components (size mod2)*spin=0. After removing global complement, full decoding is possible iff G is connected, or it has exactly two components both of odd size.
- If G is bipartite (including isolates), choose one bipartition on each component, with side size b_i. Every solution is an arbitrary component spin plus c on the selected side. Mod global complement, there are (#components) free bits before the single matching constraint. Thus full decoding iff G is connected and its bipartition sizes b,n−b satisfy b+m odd. A disconnected bipartite graph cannot suffice even if the parity constraint kills c.

These conditions classify arbitrary physical read banks, without assuming a fixed spine. In particular n−1 reads are necessary by rank (also for adaptive worst-case: follow the all-zero transcript), and sufficient by taking either an odd (n−1)-polygon plus isolate or a spanning tree of the proper parity.

## All minimum read sets
With exactly n−1 edges, full decoders are precisely:
1. spanning trees whose bipartition size is opposite parity to m;
2. two components of odd order, one containing exactly one cycle of odd length and the other a tree.
No connected cyclic graph has n−1 edges, and a two-component graph with n−1 edges has exactly one cycle. A star succeeds iff m even (n divisible by4); a path never succeeds, since its halves both have size m. At n≡2 mod4 one may use a double-star with bipartition sizes 2,n−2. The source's odd polygon is only one special type of the second family, not the sole efficient decoder.

Exact number of labeled minimum banks:
 (1/2) Σ_{1<=b<n, b+m odd} C(n,b)b^(n−b−1)(n−b)^(b−1)
 + Σ_{u odd,3<=u<n} C(n,u) U_u (n−u)^(n−u−2),
where U_u=Σ_{ell odd,3<=ell<=u} C(u,ell)(ell−1)!/2 · ell u^(u−ell−1).
Tree size1 contributes 1. The first sum uses the bipartite matrix-tree formula and divides by 2 because the bipartition is unordered. In the second choose the designated unicyclic component, its odd cycle, and a forest attaching the remaining vertices to the ell cycle roots (rooted forest number ell u^(u−ell−1)); the other component is any tree. For n4 the first term is 4 (stars), the second 4 (triangles+isolates); total8, among 20 banks of 3 edges. No ambiguity from multiple cycles at this budget. Individual path/odd cycle marks can therefore be compared using exact parity-and-component data rather than an unmarked determinant.

Archive lenses: [pentagonal decoding theorem](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pfaffian_pentagon_boundary_20261129/DECODING.md), [marked tournament reassociation](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md), [cut-cycle charts](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5). Peer [minimum bicycle repair](https://github.com/eliottcassidy2000/each-problem/commit/c9e16b18837ffaa69706991b9dd89ae57e6416a6) has a different base observer (cut/cycle ambiguity); its n−2 parity forest is not the n−1 perfect-matching decoder. Both need component parity but this chart retains the global c bit and bipartition tariff. No Chan–Pak or Mac Lane equivalence is claimed.
