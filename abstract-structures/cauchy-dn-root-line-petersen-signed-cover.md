# D_n signed root-line cover: exact triangles, spectrum and the Petersen seam

Builds on [S179's D4 root-line triple table](https://github.com/eliottcassidy2000/each-problem/commit/1678399227716e0987156baf776b1e461263d783). The general D_n extension separates the actual Petersen graph from a numerical coincidence.

For n>=3, take the n(n-1) root lines represented by v_{ij,s}=e_i+s e_j for i<j and s=±1. Distinct lines are adjacent in the quotient exactly when their supports intersect in ONE coordinate. Thus the unsigned quotient is the independent twofold blowup of the line graph L(K_n). Its complement is the two-clique extension of the Kneser graph KG(n,2).

In particular for n=5, KG(5,2) is literally the Petersen graph (vertices the ten edges of K5, adjacency disjointness). Thus the complement of the 20-line D5 quotient is Petersen[K2], the lexicographic two-clique extension. Its degree is 7; the actual root-line quotient has degree 12. This is an exact graph relation, not an assertion that the 40-root cover is a Moore graph. For n=4, L(K4) is the octahedron graph; its independent twofold blowup is K_{4,4,4}, the original three-frame case.

## Marked triangle law

A triple of distinct 2-subsets whose pairs intersect in exactly one element is either a star of three edges at one common vertex, or the three edges of a support triangle. In a star, the inner-product sign product for ANY choices of the three root lines is positive, since the three coefficients at the common vertex appear squared. In a support triangle exactly half of the eight choices of signs give negative product: every support is used at its two distinct coordinates, so flipping one line's second coefficient flips the product. Thus

    negative quotient triples = 4 binom(n,3),
    positive quotient triples = 8 n binom(n-1,3) + 4 binom(n,3).

The determinant of the three-representative Gram matrix is 2+2s when the product is s. This proves the negative triples are exactly the rank-two dependencies. Under the signed double cover with adjacency positive inner product +1, each positive quotient triple lifts to two triangles, and each negative one to a hexagon. These are graph-triangle counts; no general root-polytope face claim is made outside D4.

## Full signed-cover spectrum

Let V be the n×n(n-1) matrix of representatives. For each support {i,j}, summing v v^T over s=±1 contributes 2(e_i e_i^T+e_j e_j^T), hence VV^T=2(n-1)I_n. The signed adjacency on lines is V^TV-2I. Its spectrum is

    2(n-2) with multiplicity n;
    -2 with multiplicity n(n-2).

The unsigned quotient adjacency is A(L(K_n)) tensor J_2. The incidence matrix of K_n yields the line-graph eigenvalues 2(n-2) once, n-4 with multiplicity n-1, and -2 with multiplicity n(n-3)/2. Indeed BB^T=(n-2)I+J, and B^TB=2I+A(L(K_n)); account for the remaining kernel. Thus the unsigned quotient contributes

    4(n-2) once;
    2(n-4) with multiplicity n-1;
    -4 with multiplicity n(n-3)/2;
    0 with multiplicity n(n-1)/2.

The full positive-inner-product root adjacency decomposes into these unsigned and signed blocks on even and odd antipodal functions respectively. This gives its entire spectrum for every n>=3 (combine coincident eigenvalues). At n=5 the full multiset is 12 once, 6 fivefold, 2 fourfold, 0 tenfold, -2 fifteenfold, -4 fivefold.

## Replay

Direct exact integer enumeration of the signed triple bank for n=3,...,10 produced (n, negative, positive):
(3,4,4), (4,16,48), (5,40,200), (6,80,560), (7,140,1260), (8,224,2464), (9,336,4368), (10,480,7200), all in agreement with the formula. 

The Petersen connection is therefore genuinely an indexed support-complement principle. Compare [the exact hyperbolic marked clocks](https://github.com/eliottcassidy2000/each-problem/commit/28615dd2b39c523c12ac7d5ac0240026a2380b81), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [the hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). K5, its edges and the Petersen disjointness operator now occur in an exact root-line quotient; this does not identify K3,3 with the same graph, prove a higher Moore graph, or settle Pollock's conjecture.
