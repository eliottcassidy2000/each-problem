# Corpus 90: shortcut coherence bases, weighted count, and first torsion obstruction

Reading receipt: original supplied conversation, lines 46155–46623, fully read. The four-stage tournament is transitive on S,E,D,I except for the return I→S. Its two shortcut triangles are temporal cycles, and its other two are comparison faces. Filling the latter gives a deformation retract to the temporal four-cycle. The claims below generalize that exact combinatorial model, not its proposed psychological interpretation.

## 1. Length-graded shortcut compilation

For n ordered sites 0,...,n−1 take every forward arc except the extreme arc, reversed as a temporal return. The ordinary n−1 path edges together with this return form the temporal loop. Each other forward arc i→j (j−i≥2, except (0,n−1)) is a shortcut. There are d=binom(n,2)−n shortcuts and exactly that many independent comparison relations are necessary to reduce the original cycle rank to one.

For each shortcut choose any intermediate vertex k strictly between i and j, and fill the comparison triangle (i,k,j). This gives

    product_{l=2}^{n−2} (l−1)^(n−l)

different marked banks. Every one collapses to the temporal loop: remove the triangles in decreasing length of their longest edge; at removal that longest edge belongs to no remaining triangle other than its own (all shorter-longest faces cannot contain it), so it is a free face. This proves literal homotopy equivalence and not just rank cancellation. It is an all-order version of the two intuitive shortcuts at n=4.

However, a minimal bank of transitive comparison triangles chosen without a length-graded rule need not be integrally coherent, even when the rational cycle rank is one.

## 2. Exact weighted count of rationally complete comparison banks

Remove the return edge temporarily and let G=K_n minus that edge. The ordinary path through all vertices is a spanning tree. The d shortcuts form an integral fundamental-cycle coordinate basis. For each available comparison triangle (any triple not containing both endpoints of the return) take its directed boundary vector in these coordinates. Let B be the d by number-of-triangles matrix of all such columns.

For every minimal bank of d faces, let D denote the determinant of its square boundary-coordinate matrix (absolute value is orientation independent). Then the exact weighted identity is

    sum over minimal banks D² = (n−2)^(n−4) n^((n−3)(n−4)/2),  n≥4.

Here a full-rank bank has integral residual H1 of order |D| on G, and adding the return arc adds a free Z factor. Thus the weighted count retains the squared integral obstruction; zero determinants stand for rank failures.

Proof by Cauchy–Binet: the left side is det(B B^T). Let Z(G) be the real cycle space embedded in the Euclidean full edge space. All directed triangle columns of K_n have up-Laplacian acting as n I on its cycle space: expanding the 3-site boundaries gives n I minus the vertex cut Laplacian. This follows directly by summing the incidence products (every edge is in n−2 triangles, each pair sharing a vertex contributes one signed term). Restrict to Z(G), the subspace of full cycles whose return coordinate is zero.

The removed triangles have boundary f_j=e_(0,j)+e_(j,n−1)−e_(0,n−1) for the n−2 internal vertices j. Their Gram matrix is 2I+J. For z in Z(G), the sum of inner products with f_j is zero by the zero net flow at each endpoint. The centered vectors f_j−average(f) lie in Z(G), have Gram 2(I−J/(n−2)), and span n−3 dimensions. Consequently the removed triangle operator restricted to Z(G) is exactly 2 times an orthogonal projection of rank n−3. The remaining up-Laplacian has eigenvalues n−2, multiplicity n−3, and n, multiplicity d−(n−3)=(n−2)(n−3)/2. Its determinant on Z(G) is (n−2)^(n−3)n^((n−2)(n−3)/2).

The Gram determinant of the integral fundamental-cycle basis of G equals the number of spanning trees of G (Cauchy–Binet for the fundamental cycle matrix). Here tau(G)=(n−2)n^(n−3), since the eigenvalues of its graph Laplacian are 0,n−2,n repeated n−2 times. Dividing the real determinant by this lattice Gram determinant gives precisely det(BB^T) and the displayed result. This accounts for the deleted return edge in the integral rather than merely real register.

## 3. First actual torsion is at seven sites

Enumerate every size-d bank and compute its integer determinant by Bareiss elimination. Coordinates: triangle i<j<k has +1 on shortcuts (i,j),(j,k), −1 on (i,k), dropping ordinary path edges; it never contains the return edge.

    n   available faces   d   rank failures   |D|=1   |D|>1
    4           2         2       0              1      0
    5           7         5       6             15      0
    6          16         9    7984           3456      0

All 11,462 banks in these three sizes were considered (1+21+11440). The full-rank counts exactly reproduce the weighted identity. At n=7, choose the following ten triangles among vertices 0..5:

    012 013 024 035 045 125 134 145 234 235

and four more comparison faces 126,136,146,156, where site 6 is the other return endpoint. This is a minimal bank of 14 faces, all transitive and none using the return pair (0,6). Bareiss elimination gives determinant −2. Accordingly the integral H1 of the filled temporal complex is Z⊕Z/2 even though its rational H1 is one-dimensional. The binary read has dimension two: the time loop plus a hidden mod-2 obstruction. The first ten triangles are the six-site projective-plane triangulation (every edge belongs to exactly two triangles), and the four additional faces collapse the new edges onto a leg. No geometric identification of the projective plane is needed for the order-two calculation.

This is the first possible n by the exhaustive smaller bank check. It propagates to all n≥7: insert a new interior site, connect it to all old sites, and use comparison triangles through the new site and a fixed internal anchor adjacent to every old vertex. This adds exactly one triangle per new edge other than the anchor edge, all triangles avoid the old return pair, and they collapse back to the old complex. Thus the rational shortcut rank alone does not force integral temporal coherence at any larger size either.

For n=7 the weighted count is 5³·7⁶=14,706,125; it is not an unweighted count because the displayed torsion bank contributes four. This is an explicit arithmetic distinction between a number of comparison paths and a system with a truly preserved history.

## Three archive lenses and peer connection

- [Earlier root gluing discriminant](https://github.com/eliottcassidy2000/each-problem/commit/e8e7d772dc76a11740eacf9a8c28b7961a2c3418) distinguishes rational gluing from integral seam data.
- [Deletion-contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e): deleting a literal pivot is stronger than zeroing its rank.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): the integral boundary inclusion carries information absent from dimension.
- Riemann's [path-complement critical group](https://github.com/eliottcassidy2000/each-problem/commit/5939512fc25d81c667d6a7847d9b348e76091388) similarly keeps the actual path marking before measuring its binary radical; here the all-triangle weighted determinant has an equally explicit one-edge-deletion factorization.

The next geometric question is to classify when a unimodular rank-complete comparison bank is actually collapsible, and to count the torsion-bearing ones at seven and higher orders. Neither arbitrary tournament path homology, Mac Lane coherence for unrelated operations, nor an arithmetic conjecture is claimed solved.
