# Transfer 891 — exact cyclic-triangle Gram complement, and a sharp SCC certificate

Historical source [S92m](https://github.com/eliottcassidy2000/math/commit/198c46274a5e29c487ed14f95ea9618e5fea6798). Its program calls the matrix of individual transitive-triangle boundaries GLMY d2, tests ranks at six primes and computes a Gram determinant. That neither tests the whole path chain complex nor proves all-prime torsion-freeness in all degrees. The [existing integral anchored-triangle presentation](https://github.com/eliottcassidy2000/each-problem/commit/81ee589ce2a1c0d4537686c0cb94cbd0fcbe1656) already proves H1^path free for every tournament. We recover more information about the actual matrix used in this archive, separately from homological torsion.

Orient each edge of the complete graph by the tournament, and put B=ordinary incidence on edges, D=matrix of boundaries of transitive triangles, U=matrix of boundaries of directed cyclic triangles. Give each oriented edge length one. On the edge space let Z=ker B, dim r=binom(n−1,2).

**Exact complement.** DD^T+UU^T+B^TB=nI. This is the ordinary full-simplex up/down identity. It follows by checking diagonal entries (n−2 triangles plus two endpoints per edge) and the cancellation of off-diagonal entries for adjacent edges; nonincident pairs are zero. Both triangle images lie in Z, where B^TB=0. Thus the transitive-triangle Gram operator on Z is nI−UU^T, and on Z^perp it is zero.

Writing G=U^TU, the exact generating determinant is
    det(I+t DD^T)=(1+nt)^r det(I−tG/(1+nt)).
Indeed apply the determinant lemma on Z. This is an exact weighted-interface read of the complement, valid at every order; multiplicities and zero eigenvalues must be retained. In particular every nonzero eigenvalue of DD^T lies in (0,n]. If rank is R, its pseudo-determinant (product of nonzero eigenvalues) is ≤n^R≤n^r. For n≥3 equality with n^r holds precisely when U=0: if U≠0 its squared Frobenius norm is positive and either rank drops or an eigenvalue is strictly below n. Therefore the transitive tournament uniquely maximizes this Gram pseudo-determinant, exactly n^binom(n−1,2). This is a metric-volume fact, not torsion or Hamilton extremality.

The source's det(D^TD) is zero whenever columns are dependent; the actual pseudo-determinant is generally nonzero. From the characteristic polynomial compute elementary symmetric coefficients by k e_k=sum_{i=1}^k (−1)^{i−1}e_{k−i} tr((DD^T)^i), e0=1. Its last nonzero coefficient is the pseudo-determinant. Exact enumeration at order five:
```
row masks; H; transitive triangle column count; rank; pseudo-det; ordinary det(D^TD)
0,1,3,7,15; 1; 10; 6; 15625; 0
4,1,2,7,15; 3; 9; 6; 6250; 0
8,1,3,6,15; 5; 8; 6; 1875; 0
10,0,3,6,15; 3; 9; 6; 6250; 0
16,1,3,7,14; 9; 7; 5; 1125; 0
18,0,3,7,14; 5; 8; 6; 1875; 0
20,1,2,7,14; 9; 7; 6; 500; 0
22,0,2,7,14; 3; 9; 6; 6250; 0
24,1,3,6,14; 11; 6; 5; 400; 0
16,9,3,5,14; 15; 6; 5; 450; 0
18,8,3,5,14; 13; 6; 6; 125; 125
24,17,3,6,12; 15; 5; 5; 125; 125
```
Thus 125 really occurs twice, but the other ten classes' pseudo-determinants are not zero. The 56-class n6 bank has 29 distinct pseudo-determinants, minimum 29808 at masks (50,40,3,5,14,28), and maximum 60466176=6^10 at the transitive class. The unit-pivot census for the actual individual transitive-boundary matrix yields all nonzero Smith factors 1 on all 56 six-site classes and all 456 seven-site classes (ranks 9:10,10:46 at six and 14:31,15:425 at seven). Moreover the all-order free H1 presentation already proves saturation: killing transitive triangles in the integral complete-graph cycle space leaves one generator per edge-sharing component of cyclic triangles, with anchors killing generators, since every four-set has at most two cyclic triangles and their tetrahedron relation is equality. Hence no torsion in coker D at any order. This is not a proof of higher GLMY torsion-freeness; a pseudo-determinant larger than 1 is consistent with a primitive image lattice.

## Separate exact SCC witness tariff

The source also recalls the K3 conflict-component obstruction. There is a useful sharp certification budget behind it. Connect vertices if they occur in a common directed triangle. The components of this triangle hypergraph are exactly the strongly connected components of a tournament (including isolated singleton vertices).

To prove this, take a directed triangle and an external vertex. If its contacts to the triangle are mixed, some arc goes from a vertex it beats to one beating it, yielding a crossing directed triangle. Therefore an external vertex sees every triangle in a different hypergraph component uniformly. Propagating through shared vertices makes the contact uniform on the whole component. Applying in both directions gives uniform orientation between components. The quotient is triangle-free, hence transitive. Each connected union of strong triangles is strong and the quotient has no return paths, proving the assertion. Every odd-cycle conflict component is likewise exactly one nontrivial SCC's cycle family: each SCC has a connected family of directed triangles by vertex overlap, and every other directed cycle in it intersects one of those triangles. This uses vertex overlaps, unlike the edge-sharing H1 presentation.

There is a sharp triangle-certificate width for a strong n-vertex tournament, n≥3. The minimum number of triangles whose union is connected and spanning lies between ceil((n−1)/2) and n−2. Lower bound: the first triangle gives three vertices and later triangles in connected order can add at most two. Upper bound: repeatedly choose a triangle intersecting the present union and containing a new vertex; existence follows from connectedness. Starting from a triangle, at most n−3 additions are needed. Both bounds attained for each n. To attain the lower bound, take one distinguished vertex r and disjoint pairs forming triangles with r; when n even, add one more vertex in a triangle on r and a previously used vertex. Orient all remaining arcs arbitrarily. To attain the upper bound, use the transitive chain 1→2→...→n with only the long arc 1→n reversed: all cyclic triangles consist exactly of {1,i,n}. Every middle vertex needs its own triangle.

This separates the minimal vertex-overlap certificate from the edge-sharing homology anchor, and does not claim a new proof of H=21 absence. H=7's obstruction already follows from the archived K3-component theorem and later bounded-H census; the tetrahedral tariff and Gram-complement formula are independent exact extensions.

Three archival lenses: [K3 component impossibility](https://github.com/eliottcassidy2000/math/commit/de96db54e60d3e7ed8309006dba7e8be9b5f1e0d), [actual triangle overlap rank-one bound](https://github.com/eliottcassidy2000/each-problem/commit/e40b3d3619e1922a596273815f41d79056d0495c), [bounded-H ordered SCC grammar](https://github.com/eliottcassidy2000/each-problem/commit/d96030e6e62ffff787c48927895119ef4142a136). The peer [named Petersen line-critical split](https://app.slack.com/archives/C0CR5PHT4LR/p1798474011579659) is the analogous warning that a real Gram norm and a marked integral kernel are different registers. No general torsion/forbidden-H equivalence or chromatic-homotopy implication established.
