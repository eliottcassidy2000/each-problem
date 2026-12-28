# Transfer 1214 — the black-rib incidence has a localized parity tripod

Source [Kind-Pasteur S20cr](https://github.com/eliottcassidy2000/math/commit/5f34fe224e005b81c6c37dc9d700604a84bd05e6): spine/ribs/bulk, black bipartiteness and odd-black walk vanishing. Same-status adjacency is not transitive as a relation on edges: equal type is transitive, existence of the third edge is not guaranteed. We retain exactly the folded simple graph's bipartite block rather than the tiling-line colors.

Let B have one row for each SC class, one column for each non-SC converse pair, and B_ij=1 iff the pair is adjacent to the SC class by one physical arc reversal. This is a 0–1 matrix, not a weighted line-incidence or boundary matrix. Using the exact folded graphs through eight, integer unit-pivot elimination gives:

| order | shape | nonzero Smith factors | cokernel |
|---|---|---|---|
|5|8×2|1²|Z⁶|
|6|12×22|1¹²|0|
|7|88×184|1⁸⁵,2|Z² ⊕ Z/2|
|8|176×3352|1¹⁷⁶|0|

At n7 this gives rank 86 over Q or any odd characteristic, 85 over F₂. At n8 full row rank over every field, despite the absence of a single degree-one NS column. These are exact local-to-global distinction tests, not consequences of the bipartite spectrum alone.

## Compression theorem, for any black incidence matrix

For a general 0–1 incidence matrix, form a graph on its row names with each weight-two column as an edge. In Z^rows modulo those columns, e_u+e_v=0 on each such edge. A connected bipartite component contributes one free cyclic factor, with signs given by its bipartition. A connected nonbipartite component contributes Z/2 (an odd cycle forces 2e=0); isolated vertices are free. This follows by reducing along a spanning tree, then evaluating remaining edges. Every remaining column descends to the signed sum of its row occurrences in each component, reduced modulo the order-two relation where applicable. Thus the entire cokernel is computed from the small chart of component generators and higher columns. This does not suppose that matching structural rank equals integer rank.

At order eight the column-weight histogram is {"0":2506,"2":748,"3":11,"4":78,"5":1,"6":8}. The 748 weight-two columns yield one component of 172 rows plus four isolated rows. The giant component has an odd cycle. A spanning tree supplies 171 unit pivots. After its contraction, choose a root sign convention for each component. The nonzero higher-column vectors (plus odd-cycle relations) specialize to the following small set:
```json
[[-1,0,0,0,0],[-2,0,0,0,0],[-1,1,0,0,0],[2,0,0,0,0],[-3,1,0,0,0],[-3,0,0,0,0],[-4,0,0,0,0],[3,0,1,0,0],[4,0,0,0,0],[-1,0,0,1,0],[3,0,0,0,1],[1,0,0,1,0],[-1,0,0,0,1],[1,0,0,0,0],[3,0,0,0,0]]
```
Their span is all Z^5: a ±unit on the giant coordinate and a vector with unit on each isolated coordinate are present. This gives an explicit 176-unit certificate, independent of guessing rank from the degree counts. There is a row-saturating matching of size176 but no private degree-one neighbor.

## A literal parity tripod at order seven

Use least lex upper-arc mask with bit 1 reversing the natural arc, then minimum over converse. The entire F₂ left kernel has the following three basis supports:
```
[1592,9336,9784], [17976], [85298].
```
The two singleton supports are precisely zero rows. For the three-row support, every nonzero column has exactly two ones there, with the full restricted bank
```
101: 817,1336
110: 568,1329,5682
011: 5234,5240.
```
It follows that the three named rows sum to zero mod2 yet are rationally independent (the three pair vectors have determinant ±2). The integral reduction leaves exactly two residual columns, both ±2 on the same surviving coordinate, verifying the unique order-two Smith factor. This is a localized parity obstruction, not only a difference of ranks mod2 and mod odd. At n8 the higher-column chart removes all such obstructions.

Replay: take the exact folded adjacency and SC indicators from transfers1204/1209 (a folded class is SC iff its ordinary-converse fiber has size one). Build B using only edges between the two types. Sparse unit-pivot elimination as in transfer1204 gives unit ranks2,12,85,176 at n5–8; the residual matrix is zero except at n7, where its only two nonzero entries are 2 in the same row. Maximum intermediate absolute integer coefficient by order 1,4,25,20. Independently reduce the transpose over F₂, choose free variables in lex representative order, and recover the left-kernel supports above; direct restriction of B to the three masks yields the displayed columns. All checks are finite-exact. No all-order full-rank assertion.

Three archive lenses: [S20cr black bipartiteness](https://github.com/eliottcassidy2000/math/commit/4a3070c6181a821b4c3d3d3c8adafbe9d9b1424f) defines the partition; [S27 perpendicular tile families](https://github.com/eliottcassidy2000/math/commit/536eea2ac430b1e9766359d1f20490a98d98c0e6) keeps the source coordinate separate from skip, whereas here the named row relation rather than geometry is decisive; [S229 bilateral black structure](https://github.com/eliottcassidy2000/math/commit/f83a4ea25a7a4171bdb760b80309778974e73230) studies degrees, which cannot expose the tripod's torsion. The peer's folded H2 cokernel has different 2-primary lines in a different chain model; here the obstruction is a literal adjacency block cokernel.
