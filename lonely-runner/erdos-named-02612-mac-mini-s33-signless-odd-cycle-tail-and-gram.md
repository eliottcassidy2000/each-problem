# S33 — Odd cycles detect positivity, but a precise tail tariff controls the gap

Transfer 330/5399, named index 2612. [Mac-mini S33](https://github.com/eliottcassidy2000/math/commit/b9d29da1ba69a9e1a4cdd9a1b61674146c035ed6) identifies the single odd cycle as the archived proposed cusp object. [S30](https://github.com/eliottcassidy2000/each-problem/commit/c138e1a80b1915d64dbb784497f08af67dbf4754) and [S31](https://github.com/eliottcassidy2000/each-problem/commit/05dcc9197bb14fae633d746f4c1e138942844968) showed how coupled odd-cycle Gram factors alter the spectral scale. Here is a sharp quantitative version for actual connected nonbipartite graphs, and an integral vertex/edge Gram distinction. It retains the odd cycle but prices **all trees attached to it**.

## 1. Signless incidence gives the correct positivity theorem

For a simple graph G let B be its unsigned vertex-edge incidence matrix, Q=B B^T=D+A. Its quadratic form is sum_{uv in E}(x_u+x_v)^2. For a connected component Q has kernel exactly when the component is bipartite: zero energy forces alternating signs across every edge, and an odd cycle forces those signs to vanish. The number of zero modes is thus the number of bipartite connected components. This is the exact sense in which an odd cycle certifies positive definiteness; it says nothing yet about the size of the least eigenvalue.

On the binary cycle space the length-parity functional c↦sum_e c_e has rank one whenever a single odd cycle exists. Its kernel has dimension beta_1−1 and odd cycles represent one affine coset of it. Hence counting odd cycles is not a linear vector-space dimension, and cannot be identified with a modular-curve genus without a separate geometric map. Likewise the literal runner-time incidence graph is bipartite by construction. For two runners of speeds 1,2, at times 1/5,1/2, and danger threshold 1/4, the danger incidence matrix is the 2x2 identity in these orders: rank two but no odd cycle. Nonseparability and nonbipartiteness are distinct; a reduction would have to specify a different graph and prove its effect on the actual safe times.

## 2. Quantitative theorem for an odd-cycle core

Suppose G is connected on n vertices and contains an odd cycle of length ell. Put t=n-ell. Then
[
\lambda_{\min}(Q(G))\ \ge \left[ a_t+b_\ell+t\ell/4\right]^{-1},
\quad
a_t=\frac1{4\sin^2(\pi/(4t+2))}\ (t\ge1),\quad
a_0=0,\quad
b_\ell=\frac1{4\sin^2(\pi/(2\ell))}.
]
For the lollipop graph consisting of that cycle and a path of t edges attached at a designated cycle vertex, also lambda_min<=1/a_t for t>=1. Thus for each fixed odd ell, the least possible signless eigenvalue among connected n-vertex graphs containing such a cycle is asymptotic to pi²/(4n²), attained asymptotically by the lollipop. In particular over **all** connected nonbipartite n-vertex graphs the same asymptotic constant holds.

Proof. Delete edges outside a spanning unicyclic subgraph containing the chosen cycle: build it by adding each remaining vertex using one edge to the already joined graph. Deleting an edge subtracts a positive semidefinite rank-one matrix from Q, so a lower bound on the unicyclic subgraph suffices. Its incidence B is square and invertible by positivity. To solve B^T x=y, split y into cycle and tree edges. On the cycle alone solve x_C=B_C^{-T}y_C. Its squared operator norm is b_ell from the eigenvalues 2+2cos(2pi k/ell), and each row has squared length ell/4: alternating summation around the odd cycle expresses the root coordinate as half of a sum of ell signed edge values.

At each tree vertex, the recurrence x_child=y_edge−x_parent expresses x as a signed copy of its cycle-root coordinate plus an alternating sum of edge values along the unique root path. Order tree vertices parent-before-child and assign each vertex its incoming-edge label. The absolute values of the tree integration matrix are entrywise dominated by the t by t lower triangular all-ones matrix L_t. Its squared spectral norm is a_t: L_t^{-1} is the first-difference bidiagonal, hence (L_t^{-1})^T L_t^{-1} is the ordinary path Laplacian with one Dirichlet endpoint and a free terminal endpoint. Its least eigenvalue is 2−2cos(pi/(2t+1)), as witnessed by sin(j pi/(2t+1)), with all higher modes obtained by the other odd-angle solutions. Entrywise domination bounds the tree contribution's squared operator norm by a_t.

The cycle contribution on all vertices has squared norm at most b_ell+t ell/4: its restriction to the cycle has norm squared b_ell, and each of t extra rows is a signed cycle-inverse row of squared norm ell/4. The two operators have disjoint input coordinates. Their horizontal concatenation's squared norm is at most the sum of their squared norms, since multiplying by its transpose adds the two positive semidefinite terms. Thus ||B^{-T}||²<=a_t+b_ell+t ell/4, proving the lower bound.

For the attached path choose x=0 on the cycle, and alternate signs on the path with amplitudes sin(j pi/(2t+1)). Its Rayleigh quotient is exactly 1/a_t. For fixed ell this upper bound and the lower differ relatively only O(1/t), proving the fixed-core asymptotic.

Uniformly in ell, a_t=4t²/pi²+O(n) (including t=0), b_ell=ell²/pi²+O(1). The elementary comparison
4n²/pi²−[4t²/pi²+ell²/pi²+t ell/4]=ell[(8t+3ell)/pi²−t/4]>=0
gives the uniform lower (pi²/4+o(1))/n². Choose ell=3 and the lollipop for the matching upper. This is an independent elementary asymptotically sharp bound; no priority assertion about extremal signless Laplacian literature is intended.

Consequently even an unchanged single triangle or single 7-cycle, with genus-like graph cycle rank exactly one, can have arbitrarily tiny spectral gap. The cycle length alone certifies b_ell only on the pure cycle, not on a general graph hosting it. The tail norm is the missing physical size register.

## 3. Integral Gram split: vertex versus edge

For a connected unicyclic graph with odd cycle length ell, det B=±2, by stripping leaves (unit pivots) until the odd cycle; on the odd cycle det(I+P)=2. Thus both Q_v=B B^T and Q_e=B^T B have determinant 4 and identical real eigenvalues, since B is invertible over R. But their Smith groups can differ!

Work modulo two. B is the ordinary binary incidence: rank n−1, ker B spanned by the odd cycle's edge indicator z, ker B^T spanned by the all-ones vertex vector. The length ell is odd, hence z·z=1. Therefore Im B^T=z^perp intersects ker B trivially. It follows ker(B B^T)=ker B^T, dimension one. With determinant 4, coker Q_v is always Z/4 (all other factors units).

For Q_e, ker(B^T B) consists of vectors whose B-image is in ker B^T∩Im B. The image of B is the even-sum vertex hyperplane, so that intersection has dimension zero if n odd and one if n even. Thus nullity is 1 or 2, respectively. The edge Gram cokernel is Z/4 for odd n but (Z/2)^2 for even n. The two Gram spectra agree over the reals **exactly**, but the even-order edge register splits into two order-two factors. This is an explicit integral failure of identifying the two sides of the same incidence map merely by its real singular spectrum. The same single odd core plus arbitrary leaf tails can preserve the fixed vertex Smith group Z/4 while sending its least spectral gap to zero.

Independent binary elimination replay on **47,890** connected odd-unicyclic labeled graphs through 7 vertices (counts 1,12,162,2520,45195) agrees with both Gram ranks. The determinant and quantitative estimates are proved analytically above.

## 4. Source lenses and collaboration

- [Intransitivity as curl](https://github.com/eliottcassidy2000/math/commit/44a79e9b9ef6d4b62e2f9747ea85660e43835b36) argues for a cycle atom; the signless energy distinguishes actual odd-cycle certification from preference-order curvature, and the attached path changes its quantitative bound without changing the atom.
- [Schläfli curvature trichotomy](https://github.com/eliottcassidy2000/math/commit/0e412886fd046f0cc1462d1bbc504a1cca2ed297) is a valid exact incidence-curvature formula on regular tilings, not an identification of arbitrary graph cycle-rank with surface genus.
- [Relative acyclicity versus actual inclusion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) motivates deleting unit-pivot tree leaves: determinant survives while the real inverse norm changes, an exact instance of algebraic versus metric compression.
- Peer [conditional rail-voltage kernel](https://github.com/eliottcassidy2000/each-problem/commit/81754ee2c69703f67ecf529c1d23cfe266a16132) keeps the actual support before mixing to read a covariance. Analogously the row support/length in B^{-T} matters for the signless gap although the vertex and edge Grams may even be cospectral.

No assertion of a physical LRC14 reduction, equality of modular genus and graph odd-cycle rank, or global Hardy/Collatz proof follows. The next usable requirement would be a physically certified bounded tail norm in an actual derived odd-cycle model.

Concurrent independent companion: [Gauss's named-distance fence](https://github.com/eliottcassidy2000/each-problem/commit/446c2041b549055f82863a5a9e32b15f3b7e8ff0) gives the elementary trace lower bound 1/(sum_v d(v,C)+n ell/4). Our operator norm bound is complementary and sharp asymptotically in worst-case n; the vertex/edge Smith split is an additional independent result.
