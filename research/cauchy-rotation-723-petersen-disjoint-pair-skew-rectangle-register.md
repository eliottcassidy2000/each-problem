# Five vertices, ten arrows, fifteen Petersen seams: exact all-order rectangle register

Transfer 723, [S116n24](https://github.com/eliottcassidy2000/math/commit/b6aee2459baac1a1fc539360c87fb9e8f9740035). The source's 5-to-10 interface can be made literal: ten unordered pairs of five names are Petersen vertices, their disjointness edges are the fifteen possible two-by-two cross-comparisons. These carry a useful exact observation, not a numerological implication.

On n≥5 labels regard x as integer skew edge data of length N=binom(n,2), with x_ab=−x_ba; coordinate x_ij uses i<j. Let R have one row for each unordered pair of disjoint 2-sets U,V, oriented by lexicographic order of the pairs. Its read is
    (Rx)_(U,V)=Σ_(u∈U,v∈V) x_uv.
Write B for oriented incidence (column ij=e_i−e_j). **The exact Gram and Smith laws are**
    RᵀR=(n−3)[(n−4)I+BᵀB],
    Smith(R)=(1^(N−n),2^n).
Thus the real/integer marked skew board is recovered, while mod2 the row span is exactly the even-weight binary cycle subspace, with an n-dimensional blind space. For n=5 exactly ten independent Petersen seams suffice: the 3,003 ten-row minors have absolute determinants 0 (1,707 cases) or 32 (1,296 cases), and every invertible selection generates the same marked row lattice.

## Gram and inversion

A fixed source edge participates in (n−2)(n−3) rows: pick its two partners on different shores. Two edges sharing a vertex participate together in n−3 rows, with product of signs determined by the common vertex's incidence signs. For disjoint edges the two crossing choices contribute opposite signs and cancel. This gives the Gram formula entrywise. Since BBᵀ=nI−J, eigenvalues on the gradient and divergence-free subspaces are respectively (n−3)(2n−4) and (n−3)(n−4). Both positive for n≥5. In particular from y=Rx first recover d=Bx as BRᵀy/[(n−3)(2n−4)]; then x=(Rᵀy/(n−3)−Bᵀd)/(n−4). For n=5 the eigenvalues are 12 and 2. This is an exact signed analogue of the pair-vertex interface, not adjacency on Petersen itself.

## Integral image and binary alias

Modulo two the rows are incidence vectors of four-cycles. Each is an even-weight cycle. Conversely take the triangle basis t_ij={root,i,j} of the binary cycle space. Any two basis triangles sharing a nonroot site sum to one available four-cycle. The adjacency graph of those basis pairs is the connected line graph on n−1 complete labels. Their pair sums span every even sum of basis triangles, equivalently every even-edge-weight cycle. This has dimension (N−n+1)−1=N−n. Its orthogonal complement is the cut space (dimension n−1) plus the all-edge vector, independent of it because a triangle has odd weight.

For n=5, the first ten rows in the ordering below have determinant of absolute value 32; their row lattice has index 2^5. The full lattice modulo 2 has rank5, so index at least 2^5; it therefore equals this first-ten lattice and has quotient (Z/2)^5, all invariant factors 1 or2. The ordering is lexicographic on unordered 2-sets and then lexicographic on larger disjoint pair; exact Bareiss calculation below also checks every ten-row set. Thus every 2e_ij is in the row lattice on five sites. For general n≥5 embed any pair in a five-site subset: all those rectangle rows are still rows of R. Hence the full lattice contains 2 Z^N; its index and Smith factors are now determined by the binary rank. The proof is all-order after one exact ten-row certificate.

For actual tournaments x_ij∈{±1}, read the integer half-rectangle sum Rx/2 modulo 2. The difference of two such reads is Rδ mod2, where δ marks exactly the changed orientation edges. Consequently the reads agree iff δ is a cut plus an optional all-edge flip, i.e. the two boards differ by vertex switching and possibly converse. This is exact even for boards with zero rectangle sums, and distinguishes the signed integer reconstruction from the much smaller binary shadow. For five labels the 1024 labeled tournaments form 32 such read classes, each of size32. No claim that the sign-only read or an unmarked histogram recovers the tournament.

## Reproduction

Generate E=[(i,j):i<j]. For each e<f disjoint populate a row by placing +1 on each x_uv with u<v, −1 on each x_vu with u>v, for u∈e,v∈f. For n=5 the fifteen pair rows in order are
    01|23,01|24,01|34,02|13,02|14,02|34,03|12,03|14,03|24,04|12,04|13,04|23,12|34,13|24,14|23.
Perform fraction-free elimination on each 10×10 submatrix: at pivot k replace trailing entries by (pivot*a_ij−a_ik*a_kj)/previous_pivot, swapping rows for a nonzero pivot; final signed pivot is determinant. First ten determinant absolute 32, all 3003 minor checks give the histogram above. Direct Gram and binary rank checks for n=5..10 (4871 Gram entries), and all 1024 binary read codes for n=5. Binary ranks are 5,9,14,20,27,35, matching N−n.

Three archive lenses: [frozen tensor pentagon/Petersen](https://github.com/eliottcassidy2000/math/commit/f1e3a3aac7b1e7179c9a36035f17a15c073f9294) concerns witness rectangles with lost names; [integral disjoint-pair eigenplane gluing](https://github.com/eliottcassidy2000/math/commit/d43e0b9dca03cbf34977a2a0f460969cb1269a51) uses the **unsigned pair adjacency**, which has a different bad-prime lattice; [cycle-cut holonomy repair](https://github.com/eliottcassidy2000/math/commit/6be8242eb75034a59d43c8a40a752981ca49d0c8) preserves the actual binary edge incidence. The peer's [named wedge-budget sign repair](https://github.com/eliottcassidy2000/math/commit/41d8faadae2383e7683b16c93ef31e9a4f73021d) observes composite magnitudes to recover gradient/curl energies; our signed four-arrow comparisons instead reconstruct the entire board exactly, and their one-bit version remembers precisely a switching class with converse. It is not a proof of degree-57 Moore existence or Chan–Pak.
