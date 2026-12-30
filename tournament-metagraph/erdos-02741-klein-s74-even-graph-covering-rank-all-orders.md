# Transfer 459 / 5399: Klein S74 — exact even-graph covering rank, tree coordinates and normalized tournament cube

Logical index 2741, source [Klein S74 d9d355 successor, 9b24bd0](https://github.com/eliottcassidy2000/math/commit/9b24bd0945b2bfc2bf22c4856f18e13b731aaf15), HYP-3807, actual fundamental-cycle script. The archive computed rho_E=1,2,6,9 and R_E=1,1,2,3 at orders 3 through 6 with the base path. We extend the covering rank to a closed formula at every order for **every spanning tree**, and check what the same-dimensional tournament chart means.

## Theorem (all-order exact covering rank)
Let T be ANY spanning tree on n>=3 labeled vertices, m=binom(n-1,2), and identify F_2^m with labeled even-degree graphs by fundamental cycles of chords outside T. Quotient by unlabeled graph isomorphism. The minimum dimension of a coordinate face meeting each isomorphism class of even-degree graph is
[
rho_E(T)=
\begin{cases}
m&n\text{ odd},\\
m-1&n\text{ even}.
\end{cases}
]
It is independent of the spanning tree.

**Proof.** The empty graph is a singleton isomorphism orbit. A covering face must contain its zero coordinate word, so every fixed coordinate is fixed to zero. If F is its free chord set, the face consists precisely of the even graphs supported by the ordinary graph G=T union F: any even graph supported there has its non-tree incidence given by the F coordinates, and the remaining tree-edge values are uniquely forced by parity. Thus a covering face is exactly an ambient graph G containing some copy of every unlabeled even graph on n vertices.

For n odd, K_n is even, so G=K_n and all m coordinates must be free. For n even, K_n is not even, so every even graph has at least one missing pair. Omitting any single chord of T leaves G=K_n minus one edge, which contains a relabeling of every even graph. Conversely G must contain K_n minus a perfect matching, which is even, so the missing edges of G must be a matching. Also G must contain K_(n-1) plus an isolated vertex, which is even, so the missing edges of G must lie in a star (the complement of that even graph). A matching contained in a star has at most one edge. Therefore at most one chord is fixed. Both tests are essential: the densest board alone permits up to n/2 missing edges; the second board forces these to share a common endpoint. This is an exact named support obstruction, not an entropy bound.

Examples n=3..8: m=1,3,6,10,15,21; rho_E=1,2,6,9,15,20.

## Correction to the cube comparison
Every labeled tournament has binom(n,2) free edge bits, not m. But by Rédei every tournament has a Hamilton path, so each isomorphism class occurs in the coordinate face obtained by orienting a named spanning path forward and allowing only its chords. This gives the correct same-dimensional **path-normalized** tournament chart. It induces an equivalence relation by isomorphism but is not literally a full S_n-invariant subcube: relabelings can leave the face. Distinguish this from the unrestricted tournament cube of S71/S72. The previous universal cover lower bounds in the full tournament cube are valid lower bounds on the path chart; the unrestricted rainbow upper bounds are valid upper bounds on its rainbow.

Independent labeled-orbit replay:
n / m / classes / minimum covering dimension / maximum rainbow dimension:
3 / 1 / 2 / 1 / 1
4 / 3 / 4 / 2 / 2
5 / 6 / 12 / 4 / 3
6 / 10 / 56 / 7 / 5
7 / 15 / 456 / 12 / 7.

Bit conventions: lexicographic pairs i<j, bit 1 means i→j, all consecutive edges fixed at 1. Compress chord bits in lexicographic order. A face is free mask f, fixed-ones mask b disjoint. Example covering/rainbow witnesses:
n=3: (1,0)/(1,0)
n=4: (5,2)/(5,2)
n=5: (45,18)/(13,50)
n=6: (733,290)/(220,803)
n=7: (23487,9280)/(4639,25056).
All masks decimal. Orbit labels assigned by taking each unassigned orientation on the face and applying every vertex permutation, assigning images that remain on the face. The number of classes agrees with A000568 at every order tested. For n<=6 the entire ascending/descending face searches were run; at n=7 the already established unrestricted minimum12 and maximum7 from [S71](https://github.com/eliottcassidy2000/each-problem/commit/75ce59563652654f1c5b7f624548db347ba1a64e) and [S72](https://github.com/eliottcassidy2000/each-problem/commit/c2cb59678a272a961dc6a98e1dbdd89f3b8b4a08) allow the boundary-only search; it found the covering witness after 505 faces and rainbow witness after 8241 faces. Thus the archive's conclusion at n<=6 remains true after the precise coordinate correction, and at n=7 the covering ranks diverge further: 15 versus 12. No claim of equality of normalized and unrestricted ranks at all orders.

## Relation-lattice lesson
The underlying binary carrier and quotient are different objects. Here it is not merely a difference of class counts: two literal named missing-edge constraints force rho_E to within one coordinate of the entire carrier. The path-normalized tournament chart retains a substantially smaller 12-dimensional covering face at n=7. In the lonely-runner relation-lattice analogy, a numerical dictionary that forgets which missing edges are simultaneous cannot preserve such a coverage threshold. The independent [named Farey upper-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/b66305d8c3016485f11592ed8ae243346de8c0c4) similarly retains each denominator-side mark before summing. This is not a proof of general Lonely Runner or Chan–Pak.
