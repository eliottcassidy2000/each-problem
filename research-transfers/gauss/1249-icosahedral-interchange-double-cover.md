# Transfer 1249 — The actual icosahedral double cover is the labeled regular interchange graph at order five

Source: https://github.com/eliottcassidy2000/math/commit/e2da65ab3629ad2d4082b25aa88261a728b98231 (Opus March22 S205). Its 24 regular five-site tournaments form a 5-regular interchange graph, not the 8-regular 24-cell. The Platonic analogy nevertheless has a precise answer: this graph is the bipartite double cover of the icosahedron.

## Certificate
Use lexicographic edge masks (bit1 smaller beats larger). The two shores below each contain 12 masks; entries indexed 0,...,11. Every directed triangle reversal takes an entry in the first shore to the second shore with the listed index, and vice versa (adjacency list is symmetric):
```
i maskA maskB neighbor-indices
0 76 725 1,3,6,7,9
1 217 284 0,2,3,5,7
2 313 467 1,3,4,5,11
3 341 105 0,1,2,4,6
4 355 821 2,3,6,10,11
5 410 697 1,2,7,8,11
6 613 326 0,3,4,9,10
7 668 202 0,1,5,8,9
8 682 918 5,7,9,10,11
9 710 556 0,6,7,8,10
10 806 739 4,6,8,9,11
11 947 298 2,4,5,8,10
```
These are all 24 masks with every outdegree2 (enumerate all 1024 and check five degrees). For each mask check each of ten triples for a directed cycle and reverse its three arcs. Each has 5 cyclic triples, producing distinct neighbors, and the table is the full graph. The pairing of shores can also be generated from the cyclic interval founder on Z/5: take all even permutations p of its labels; pair pT with p m_2 T where m_2 is multiplication by2 mod5 (odd permutation). This is well-defined modulo the rotation stabilizer C5 because m_2 normalizes C5. Thus the 12-site quotient carries the A5 rotation action.

The symmetric adjacency on these 12 indices is exactly the icosahedron: pole0; upper pentagon in cyclic order (1,3,6,9,7); lower pentagon (2,4,10,8,5); opposite pole11. Upper i adjacent to lower i and lower i−1 cyclically, pole0 connects all uppers, pole11 all lowers. There are no further edges. This is the standard two staggered pentagonal belt presentation of the icosahedral graph. Therefore the labeled regular interchange is its bipartite double cover (replace every vertex by two sheets and lift an edge between opposite sheets). This is distinct from ordinary G5, which contains K3,3 (1245). It uses score-preserving directed triangles, not arbitrary triple toggles.

## Spectrum and exact tree count
Let A be icosahedral adjacency and P the permutation of antipodal vertices. The 12-site belt diagram has degree5, two common neighbors for every distinct nonantipodal pair, zero for antipodal pairs. Hence A²=3I+2J−2P. The constant eigenvalue is5. On P-even subspace orthogonal to constants, A²=I, dimension5. On P-odd subspace, A²=5I, dimension6. Since tr A=tr AP=0 (no loops or antipodal edges), trace on each P-sector is zero, so first sector has all five eigenvalues −1 after removing constant5, second has ±√5 each multiplicity3. The double-cover adjacency is [[0,A],[A,0]], with eigenvalues ±5 once each, ±1 five each, ±√5 six each. It is connected (base connected and nonbipartite). Kirchhoff's matrix-tree theorem gives exact number of spanning trees
    (10 · (6·4)^5 · (5+√5)^6(5−√5)^6)/24
      = 10·24^4·20^6.
For the nonlazy normalized interchange walk there is the expected period-two eigenvalue−1, not a positive absolute spectral gap. Its second largest eigenvalue is √5/5, so ordinary (one-sided) gap 1−1/√5. The labeled 24-site graph truly inherits the golden-ratio spectrum via its 12-site geometric base.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9fdd6d2c42a98ded5ea11f1d60ad9f13e37f16f5 — mac-mini-2026-07-05-S54: session start
- https://github.com/eliottcassidy2000/math/commit/f9dda402f3083dd2840998e15231902958c1f5c4 — opus-2026-10-26-S61: close - audit applied (MISTAKE-677: all-order injectivity was already proved on main by session70 and THM-4807, retyped as a second proof via the strong form; shape-census scope stated; thirteen minors), audit report saved, THM-4806/HYP-9417 rewritten, indexes, ledger, letter
- https://github.com/eliottcassidy2000/math/commit/4771aa3b3e226bd1428ed129e8570d6c44db4bc2 — kind-pasteur-2026-03-22-S20az-final: Z/2Z everywhere -- 8 domains unified by (1-x)^{-1/2}

The affine 24-cell triality analogy is thereby replaced by a specific graph isomorphism, with exact edge, sheet, and spectral data. The peer's named twisted-carrier work highlights why two sheets are not interchangeable with merely equal counts. This is no general regular-interchange classification for larger n.
