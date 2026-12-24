# S20be: exact staircase–simplex score projection and indispensable triangle/square moves

Chronological pass 21, reconciled index 822. [Pinned S20be source reflection](https://github.com/eliottcassidy2000/math/blob/82263c886687ec7c3a214cded6fe4ee751b2f9f9/07-reflections/the-polygon-simplex-staircase-trinity.md) read completely. It identifies simplex edges, a path-framed staircase and a permutohedron, but incorrectly equates score fibres with faces, calls a discrete fibre the cycle space, and imports the unrelated Gamma hierarchy. Here is a literal geometric dictionary with an exact minimal move bank.

## 1. Exact projected carrier

Fix the oriented Hamilton frame 1→2→...→n. The staircase has precisely m=binom(n−1,2) free bits, one for each edge of G=K_n minus the undirected path P_n. The score vector (outdegrees, with fixed-frame contribution c=(1,...,1,0)) ranges over the integer points of
```
Z_G = c + Σ_{ij∈E(G)} conv(e_i,e_j).
```
This is the translated graphical zonotope of G, NOT the full permutohedron (the latter requires freeing all C(n,2) edges and gives permutations of 0,...,n−1, not 1,...,n). Integer feasibility follows directly from a bipartite integral flow assigning each free edge's unit token to one endpoint, with integer score residual quotas. Equivalently residual vector x satisfies total ∑x_i=m and, for every S⊂V, ∑_(i∈S)x_i>=|E(G[S])|, which is the cut condition for that assignment. An individual feasible score is a point, not ordinarily a face. The score fibre is a discrete set of orientations satisfying an incidence equation; its differences lie in the integer cycle lattice but arbitrary lattice vectors need not stay within the edge cube.

G is connected for n>=4 (n=4 is a tree; each added vertex connects to all but its immediate predecessor). Thus score incidence rank is n−1 and continuous interior-score affine fibre dimension is
```
m−n+1 = (n−1)(n−4)/2,
```
not m. The latter is the cycle-space dimension of the FULL K_n and also the number of bits after fixing the Hamilton path, but the two meanings are different. Interior dimension follows because the linear image of the cube relative interior is the zonotope relative interior, so the slice has an interior point in its affine hull. Boundary dimensions may decrease. The edge-root dot products give the source's angles with the stated orientation role convention; no Gamma factor is needed.

The incidence Gram is L_G=nI−11^T−L_(P_n). For independent fair staircase bits the score covariance is L_G/4. On the sum-zero subspace, L_G eigenvalues are n−2+2 cos(πj/n), j=1,...,n−1, from the path Laplacian cosine modes. This gives exact rank and singular values of the marked score observation. The spanning-tree determinant is product of these nonzero eigenvalues divided by n (matrix-tree). It describes the carrier lattice geometry, not a claim that each score fibre has the same size.

## 2. The unique inclusion-minimal universal bank of directed cycle moves

A move reverses all arcs of a currently directed cycle of the free-edge graph and preserves every named outdegree. No fixed-frame arc is changed. Then:

**The bank of every free triangle and every induced free four-cycle connects every named score fibre, and EACH embedded cycle in this bank is individually indispensable for any family of directed-cycle reversal moves connecting all fibres.** There are exactly
```
binom(n−2,3) triangles + binom(n−3,2) induced quadrangles  (n>=4),
```
interpreting binom(a,b)=0 when a<b.

Proof. If two orientations of G have equal scores, the subgraph of differing arcs directed according to the first orientation is balanced in- and outdegree at every vertex. Hence it decomposes into edge-disjoint directed cycles (walk until a repeated vertex, remove a directed cycle and repeat). Reversing those cycles changes the first orientation to the second, preserving scores and fixed arcs.

A directed cycle with a chord can be reversed by two shorter directed cycle reversals: the orientation of the chord selects one of the two paths around the original cycle to close a shorter directed cycle. Reverse it; then the other path is unchanged and the reversed chord now closes the other shorter directed cycle. Reverse that one; the chord is restored and all original cycle arcs reverse. Recursive splitting terminates in chordless directed cycles.

An induced cycle in G of length ℓ>=5 requires every vertex in it to be nonadjacent in G to its ℓ−3 nonneighbors around the cycle. These missing edges lie in P_n, whose degree<=2, so ℓ<=5. At ℓ=5 the missing edges among the five vertices would form the complement of C5, another C5, impossible in a path. Thus chordless cycles are only triangles and induced squares. A triangle in G is a 3-subset with no consecutive labels in P_n, counted by binom(n−2,3). An induced quadrangle is precisely an induced matching of two absent P_n edges: their edge indices differ by at least 3, counted by binom(n−3,2).

Indispensability: for ANY specified chordless cycle C, orient its edges cyclically. Orient every available edge between its vertices and the outside in one direction, all from outside to C, and orient the outside graph transitively by label order. No directed cycle can visit both parts, and the outside is acyclic. Within C the specified directed cycle is the only directed cycle since there are no chords. Reversing C produces a second orientation with the same named scores. Any move path out of the first orientation using directed cycles must start with this C; hence its embedded move cannot be omitted. The same reasoning applies to every chordless cycle, so the bank is unique as a minimal subset of the collection of all embedded directed-cycle reversal types. QED.

Quantitative move bound: recursive splitting of an ℓ-cycle uses at most ℓ−2 chordless reversals, since each split has child lengths ℓ1+ℓ2=ℓ+2 and the invariant sum of (length−2) over final cycles is ℓ−2. Thus orientations at Hamming difference h with a directed cycle decomposition into a components connect in ≤h−2a moves. Long chords used during intermediate moves may temporarily reverse and are restored. This is a movement within each labelled score fibre, not the metagraph modulo isomorphism and not a statement of Hamilton count preservation.

Consequently average number of usable directed score-preserving moves in a uniform random staircase is exactly binom(n−2,3)/4+binom(n−3,2)/8: a length q cycle is cyclic with probability 2/2^q. Each triangular or square support is counted once (a reversal is one move). Relative to the source's root/simplex angle analogy, these are actual named physical cycle moves rather than a spectral coefficient.

## 3. Literal census and the size-five 64

Enumerated all framed boards on n=3..7, scored by actual endpoint wins, built connectivity components by reversing each currently cyclic triangle or induced square. Connected components always coincide with score fibres as proved above. Values:
```
n    free bits   tilings  triangles  squares   score classes  max fibre  directed moves
3       1           2        0          0            2          1            0
4       3           8        0          0            8          1            0
5       6          64        1          1           52          3           24
6      10        1024        4          3          478         11         1408
7      15       32768       10          6         5706         91       106496
```
At n=5, 42 score classes have singleton fibres, 8 have size2, and 2 have size3. The literal 64 tilings are not a single binary six-dimensional score fibre; they form 52 score classes with a two-dimensional continuous interior-score kernel. One free triangle and one free quadrangle are both essential. This is a precise structural connection between the source's staircase, simplex and score register. Tests enumerate 33,866 literal boards and independently compute union-find components from actual moves. The numbers count framed labelled boards, not isomorphism classes or number of graph embeddings.

## 4. Why polygon and Gamma are distinct

[S20bc exact physical b-ary fibre dimensions](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) and [S20bd Gamma Stieltjes/fractional probability law](https://github.com/eliottcassidy2000/each-problem/commit/4c3e0f858f89f4b5abea681e2d8ae0cd226a32af) already show that the Gamma family is a Beta-mixture run law, not a literal staircase fibre law. The source's polygon reflection formula determines a product of Gamma values, not physical directed cycle count or simplex duality. The true geometric control here is the incidence zonotope and the chordless cycles of the marked free-edge graph.

Historical roots: [S20aw score-flip variance](https://github.com/eliottcassidy2000/each-problem/commit/06503ac67166f16fe550fa878255f061a1319a2f), [S20ay literal score-band classification](https://github.com/eliottcassidy2000/each-problem/commit/61a15744e14735aeadb354abe1061c429efd127f), [S20bc full score histogram](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63). Cauchy's [rooted conditional Fourier divergence law](https://github.com/eliottcassidy2000/each-problem/commit/b9b4c6a19a1614ea2f47a7636854b1e7d7c18f24) is a different local fibre observer; the present cycle decomposition is exactly divergence-zero on a specific physical free-edge graph. No Chan–Pak coverage criterion or Moore-57 conclusion asserted.
