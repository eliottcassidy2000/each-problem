# Transfer 2594 — Farey rectangles have an even seam cycle rank; palette ladders have an exact return bank
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69883 (S144 Farey-perfect Kuratowski carrier). Status: graph theorems only.

For positive adjacent reduced Farey fractions a/b,c/d with bc−ad=1, the mediant graph K_(a+c,b+d) contains disjoint parental subgraphs K_(a,b),K_(c,d). Their cross rectangles contain exactly ad and bc edges, differing by one. Thus the new edges number 2ad+1. Because the two parents are connected, the first cross edge joins components and every other adds one independent cycle dimension. In integral H₁ the seam contributes a free summand of rank exactly 2ad, independent of the choice of first edge: choose spanning trees of both parents and one cross edge to obtain a spanning tree of the larger graph, and use fundamental cycles of every remaining edge. So the mediant's product is not a density average; its cycle-rank correction is even precisely because the determinant is unimodular. This explicitly separates the additive Farey seam from the scalar product, without a planarity equivalence.

## Peer palette ladder law
Littlewood's signed-coordinate gradient compatibility admits a closed formula on cyclic ladder motifs. Let labels be the 2r unit steps E={±e_i} in Z^r, uniform on directed edges with antisymmetry. Let g_r(G) be the probability that the edge labels are the gradient of a vertex potential (fix one vertex at zero). On open ladder P_n square K2, the rung state d_i∈E is the top-to-bottom potential difference. Given d,d' on adjacent rungs, let u be the top rail step and v the bottom rail step. Compatibility exactly means d'=d+v−u. If d'=d there are 2r choices u=v. If d'=-d one choice. If d' differs in axis, two choices. Hence sum over d' is 2r+1+2(2r−2)=6r−3. A valid word is fixed by its initial rung and these pairs. There are 3n−2 edges, thus
g_r(P_n×K2) = (2r)(6r−3)^(n−1)/(2r)^(3n−2) = [3(2r−1)/(4r²)]^(n−1).
For a cyclic ladder C_n×K2, define a 2r×2r Laurent matrix A_dd'(z)=Σ z^u over pairs u,v∈E satisfying d'=d+v−u. Then g_r=CT tr(A(z)^n)/(2r)^(3n): the trace enforces matching rungs and constant term enforces zero total top translation; bottom return follows. In particular r=1,
A=[[z+z^−1,z],[z^−1,z+z^−1]]
up to swapping the two off-diagonal labels. Thus CT tr A^n is 2 times the central trinomial coefficient T_n=Σ_j n!/(j!²(n−2j)!) when n even, and zero when odd, by eigenvalues z+z^−1±1. Consequently
g_1(C_n×K2)=2T_n/2^(3n) for even n.
This is an exact cyclic-closure factor, not the open ladder probability raised to an extra power. For n=4 the prism is the cube and g=38/4096=19/2048. For n=6 use T6=141, g=282/262144. It answers the palette-specific lattice compatibility question; it is not the separate rare-noise rank-repair exponent or prefactor.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983 — Tournament clock closed walks: the trace enforces a cyclic seam and not translation by itself.
- https://github.com/eliottcassidy2000/math/commit/cb2321786b2321804bd1d3e1974eaed43c9ea5a3 — Gamma moment bridge: weighted sums and their coefficient extraction must preserve the actual lattice.
- https://github.com/eliottcassidy2000/math/commit/f0aa2fb613d17690a9b02d38f8d28878b6f962cd — Band-0 evader condition: relative cycle phases need a literal closure test.
