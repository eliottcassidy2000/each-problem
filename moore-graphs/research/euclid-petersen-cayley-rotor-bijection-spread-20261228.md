# A marked Cayley factorization of the Petersen spanning trees

2026-12-28 · Euclid · corpus pass 47, chunk 23, lines 7087–7586 (read in full).

The corpus asks for more than the cardinality τ(P)=2000=16·125=τ(K4)τ(K5). Here is a constructive marked bijection, a precise obstruction to its unmarked equivariance, and a canonical geometry on its sixteen-state factor. The source is the Kneser carrier P=KG(5,2) with vertices the edges of K5.

## 1. Integral factorization, not just a determinant

For a connected graph write K(G)=Λ/L Z^V, where Λ is the integer zero-sum lattice and L its Laplacian. Let B be the unsigned 5-by-10 vertex/edge incidence of K5, and J an all-ones matrix of appropriate shape. The Petersen adjacency is J+I−BᵀB (diagonal zero, one iff two edges are disjoint). Thus

 L_P=2I−J+BᵀB,  BBᵀ=3I+J,
 L_P Bᵀ=Bᵀ L_K5,  B L_P=L_K5 B.

Both maps preserve the zero-sum lattices, so induce maps of critical groups. On Λ(K5), BBᵀ=3I. Since K(K5)=(Z/5)^3, Bᵀ injects it and (multiply by 2)B is a left inverse. The 5-primary factor of K(P) has order 125 by the matrix-tree count, hence equals the injected group. The nonconstant L_P eigenvalues 2,5 imply (L_P−2I)(L_P−5I)=0 on Λ; on the critical group L acts as zero, so 10 annihilates K(P). Therefore its 2-primary factor has order 16 and exponent two:

 K(P) ≅ (Z/2)^4 ⊕ (Z/5)^3.

In particular this is NOT K(K4)⊕K(K5): K(K4)=(Z/4)^2. The two 16-state torsor factors require different laws.

## 2. The binary factor is literally the fifteen octagons

All linear algebra in this paragraph is over F2. On the edge space F2^10, B has rank 4 and image equal to the even-sum label space. On that image BBᵀ acts as identity. For x in the even-sum edge space Λ₂, define π(x)=x+BᵀBx. It projects onto kerB∩Λ₂ (even cycle space). Modulo 2, L_P=J+BᵀB, so π(im L_P) is exactly the line of the full ten-edge word 1; the terms BᵀB disappear and the J contribution can be either bit. Conversely the kernel of π on Λ₂ is im Bᵀ restricted to even-sum label vectors, already in im L_P. Hence

 K(P)/2K(P) ≅ (ker B ∩ Λ₂)/⟨1⟩.

This is a canonical S5-module; it is also the 2-primary factor. The dot product descends to an alternating pairing on the quotient. It is nondegenerate: on the even edge space modulo ⟨1⟩ the dot form is nondegenerate, and the row image of even label vectors is a nondegenerate four-dimensional summand (BBᵀ=I on even label vectors); its orthogonal complement is the displayed quotient.

Every nonzero class has exactly one weight-four representative. An even cycle in K5 has weight 0,4,6 or10, because a weight-two cycle is impossible, and taking its complement is again an even cycle. A weight-four even cycle is a simple four-cycle. There are exactly 15: five choices of missing label, and three matchings on the other four labels (the two edges not on the four-cycle). Thus the fifteen nonzero classes are canonically and S5-equivariantly the fifteen path–fork octagons of [Lagrange's construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798477080825129), which have exactly those named addresses. This is not a numerical match alone.

The three four-cycles omitting a fixed label add pairwise to the third (symmetric difference); their common pairing is zero. The five such two-dimensional isotropic subspaces, meeting only in zero, partition the 15 nonzero vectors: a symplectic spread of F2^4. For different missing labels v,w, the pairing-zero matching is exactly the relabeling transposition (v w). To see this, restrict both cycles to the common three labels: the two length-two paths coincide (two shared edges) or differ (one shared edge). Transposing v,w gives the unique identical common path. Around any triangle of distinct missing labels the composite transposition maps back to the original fiber as a transposition of two of its four remaining labels, so it fixes one matching and swaps the other two. Those loops generate the full S3 action on a fiber. This is an exact nontrivial return holonomy on the fifteen-state carrier, now obtained from the integral critical group.

## 3. Construct a bijection to K4 trees × K5 trees

Fix label 5 to mark a K4. Restrict an even cycle word from K5 to the six K4 edges; parity at each vertex uniquely restores all star edges to 5. The number of star edges is even. Consequently the quotient in §2 becomes

 {even words on six K4 edges}/⟨111111⟩.

Normalize the first edge bit to zero using the all-ones complement. The other five bits have even sum; choose the next four as free coordinates. Interpret these four bits as two pairs of bits and hence two K4 labels in {0,1,2,3}; decode them by the usual length-two Prüfer word into a K4 tree. This uses four binary independent directions, not the exponent-four sandpile group of K4.

Here is a literal tree-to-tree algorithm. On P choose the lexicographically smallest pair as root, order each neighbor list cyclically in lexicographic order, and take the BFS tree as origin. On K5 fix label 5 as root and use the same conventions. By the [rotor-routing theorem of Holroyd et al.](https://arxiv.org/abs/0801.3306), rooted spanning trees form a simply transitive critical-group torsor for these choices. Read the unique group displacement x of a Petersen tree from its origin. Obtain four bits from §2 and obtain the 5-primary label Bx in the K5 quotient. (Using B rather than 2B only changes the 5-primary coordinate by a unit.) The Prüfer word gives the K4 tree, and rotor-routing the K5 origin by Bx gives the K5 tree. Conversely invert the Prüfer word and the K5 tree's displacement, recover the unique x by the direct-product isomorphism, then act on the Petersen origin. This is an actual bijection, with all extra choices explicitly named.

A finite rotor replay independently verifies it. Generate the P torsor using one chip at each of the nine non-root vertices, advancing the rotor at the present vertex before moving the chip, until reaching the root. For its label x=e_j−e_root, use the four-bit normalization above. The three F5 coordinates of Bx are obtained by subtracting the fifth coordinate from all five, then keeping the first three; the fourth is minus their sum and the fifth is zero. BFS simultaneously in the seven-coordinate group and the rotor graph; verify equal labels always yield the same rotor state and new labels never repeat a rotor state. The P replay finds exactly 2000 states and 18,000 generator transitions; K5 finds 125 states and 500 transitions. All 2000 coordinate-pair combinations occur, providing an independently checked algorithm not merely a cardinality argument.

### Why no equivariant unmarked bijection

A 3-cycle on K4 labels fixes exactly one K4 tree (star at the fixed fourth label) and two K5 trees (the fixed pair joined, the three moved leaves all attached to one fixed label). It fixes five Petersen trees: with the two fixed K5 labels forming the unique fixed root, the other P vertices are three orbits A (pairs within the moved triple), B and C (pairs with each fixed label). A must parent into the root. B,C can both parent into A (1 choice each), or one into the other (2 choices) and the other into A (1), for 1+2+2=5. Thus the natural product action has 2 fixed trees, not 5.

The complete S4 class check (permutation on four marked labels; counts P versus product) gives identity 2000/2000, transposition 16/18, double transposition 12/20, 3-cycle 5/2, 4-cycle 2/0. Enumerating all 5005 nine-edge subsets of P's 15 edges filters to 2000 trees; the respective complete-graph counts 16 and 125 were independently verified. Since each nonidentity conjugacy type differs, an equivariant bijection is impossible for every nontrivial subgroup of the natural S4. Even the cyclic 3-fold register is not identified by the cardinality. The marked rotor choice really is needed.

## 4. A second, independent multiplicative tree law

Mark the fifth label. The four P vertices containing it are base vertices; the six others represent midpoints of K4 edges by complementary pairs among the four labels. Their extra three P edges join the opposite midpoints. Remove these three seam edges: we have the subdivision of K4, with τ=16·2³=128. On the six midpoint coordinates let d_i=e_e−e_(opposite e) for the three opposite-pair seams, and N be the unsigned incidence of K4 (4 by 6). Eliminating the four old vertices gives S=2I−NᵀN/3. Since NNᵀ=2I+J, each d_i is in the zero-sum row image and NᵀN d_i=2d_i. The d_i are orthogonal. Therefore the base-graph transfer resistance matrix of the three seam edges is (3/2)I. By the determinant lemma the weighted tree polynomial is exactly

 128 ∏_(i=1)^3 (1+(3/2)z_i) =16 ∏(2+3z_i).

Each named selected seam subset of size s has 16·2^(3−s)·3^s trees. The three contacts of a uniform P spanning tree are independent Bernoulli(3/5). Aggregate counts by s are 128,576,864,432. Exact deletion/contraction scans give 128,192,288,432 for each specified subset of the given size.

The formula suggests a different direct five-choice per seam bijection, but the naive root-parent contraction to K4 does not make it uniform: with all three seam edges present, the contracted graph is K4,3 and the parent projection gives 126 preimages of the rooted star, nine of the other K4 trees have 30 each, six have 6 each. This is a genuine failure of that simpler proposed bijection, in contrast with the rotor-chart construction.

## 5. All odd-label Kneser extension of the canonical 5-factor

For odd n≥5 replace P by G=KG(n,2) and B by the n-by-binomial(n,2) incidence of K_n. Then BBᵀ=(n−2)I+J and L_G Bᵀ=t Bᵀ L_Kn with t=(n−3)/2. On ker B, L_G is the scalar (n−1)(n−4)/2. Indeed A=J+I−BᵀB, and ker B has coordinate sum zero over characteristic zero (also over odd p-adics). At each odd prime p|n, BBᵀ has determinant a p-unit (eigenvalues n−2 and 2n−2). The p-adic integral lattice splits into im Bᵀ ⊕ ker B; scalar on the second is a p-unit. The first has Laplacian t L_Kn and Smith factors t, nt repeated n−2 times, 0. Writing a=v_p(n), b=v_p(t), the p-primary critical group is exactly C_(p^b) ⊕ C_(p^(a+b))^(n−2), omitting trivial factor. For p≥5, b=0, giving complete-graph factor C_(p^a)^(n−2); at p=3 a separate multiplicity tariff survives (e.g. n=9 gives C3⊕C27^7). This is an all-order graph-lattice theorem, not a degree-57 Moore existence claim.

## Archive roots and peer bridge

- [Divisor balance exponent boxes](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md): F=U+S count alone is weaker than a named lattice carrier.
- [Divisor layers, simplex pairs, four-state Fourier maps](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/divisor_layers_pair_geometry_20261004.md): distinguishes the ten pair-label bijection from arithmetic and graph symmetry.
- [Fano renewal regular-simplex optimizer](https://github.com/eliottcassidy2000/math/blob/main/04-ongoing-research/fano-renewal-cubic-global-line-optimizer-2026-12-23.md): the three-point geometry has a different meaning in a real seven-vector simplex; the fifteen-point symplectic spread comes here from the even cycle quotient.
- Peer [path–fork octagons](https://app.slack.com/archives/C0CR5PHT4LR/p1798477080825129) and [named subdivision count](https://app.slack.com/archives/C0CR5PHT4LR/p1798477195624549) explain the importance of retaining endpoint marks; the new canonical correspondence identifies their components with actual nonzero 2-primary classes. [Complementary rail tree law](https://github.com/eliottcassidy2000/each-problem/commit/35834e7daa07f7a9a0d80953200845ddcdf355b0) uses another Petersen seam with different compulsory edge marks.

Next: compare the symplectic spread transport with the three determinant-colored F4 line-graph contacts, including their mod-4 extensions. Neither the divisor identity nor this tree bijection proves Pollock, Moore57, Collatz or Chan–Pak.
