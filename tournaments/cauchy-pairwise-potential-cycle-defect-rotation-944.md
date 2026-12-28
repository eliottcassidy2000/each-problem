# Transfer 944 — the exact universal pairwise-comparison obstruction

Source [S18x](https://github.com/eliottcassidy2000/math/commit/e153c5379bc859af42de03f032e61d63b7a22cd1) proposes a universal Cayley–Dickson analogy across eight domains. Pairwise comparisons do have an exact common algebraic obstruction, but it is a cycle/coboundary condition, not automatically a normed division algebra. Below are two universal quantitative forms.

Let W be any real skew matrix on n≥3 named sites, and approximate it by a potential difference W_ij≈u_i−u_j. All edge and cycle comparisons are literal; no probabilistic assumptions. Define c_ijk=W_ij+W_jk+W_ki for distinct i,j,k.

## The square-norm law

Set s_i=sum_j W_ij, and normalize sum u_i=0. The unique least-squares potential is u_i=s_i/n, since the residual R has zero row and column sums and is orthogonal to every gradient. The exact minimum squared residual in the unordered-edge Euclidean norm is
`
min_u sum_(i<j)(W_ij−u_i+u_j)^2
= sum_(i<j)W_ij^2 − (1/n)sum_i s_i^2
= (1/n)sum_(i<j<k)c_ijk^2.
`
For the last equality, expanding the triple squares counts each edge square n−2 times and their cross terms equal 2 sum_(i<j)W_ij²−sum_i s_i² by skew symmetry. In particular all triangle curls vanish iff W is a potential. The space of gradient-free edge degrees of freedom has dimension (n−1)(n−2)/2; the n−1 independent potentials carry exactly the complementary directions. This is a cochain decomposition for a simplex, not an assertion that the comparisons satisfy the Cayley–Dickson product.

For signed tournaments W_ij∈{−1,+1}, each directed triangle has curl magnitude 3, each transitive triple magnitude 1. If C is the directed triangle count, the exact squared error is (binom(n,3)+8C)/n. Even a transitive sign matrix is not numerically a potential when n≥3: sign transitivity and cardinal additivity differ.

## The optimal worst-edge law

Put δ(W)=min_u max_(i≠j)|W_ij−u_i+u_j|. Let M be the maximum of the absolute mean curl over simple directed cycles of length 2..n:
`
M=max_(cycles i_1…i_k i_1) |sum_a W_(i_a,i_(a+1))|/k.
`
Then δ(W)=M. Any potential telescopes on each cycle, proving the lower bound. Conversely the inequalities u_i≤u_j+W_ij+M are difference constraints on the complete directed graph. Every closed walk decomposes into simple cycles, so their edge lengths W_ij+M have no negative directed cycle (reverse cycles also occur). Introduce a new source with zero edges to all vertices; its shortest-path distances give a feasible potential, because each edge of length W_ij+M from j to i is respected. Both orientations of every inequality give the absolute bound. This constructs a potential by shortest paths.

Writing T=max |c_ijk|, the elementary sharp bounds are T/3≤δ≤(n−2)T/n. Upper: triangulate a k-cycle from its first vertex, making k−2 triangle curls with consistent signs; divide by k. Lower: use the maximizing triangle. Equality upper is given by W_ij=1 whenever i<j, −1 otherwise: the ascending cycle through all n vertices has sum n−2, T=1. Equality lower is given by a directed triangle with weights +1 in its cyclic direction and all other edges zero: T=3 and every edge has magnitude ≤1.

In particular a signed tournament has δ=1 precisely when it has a directed cycle; if transitive, δ=(n−2)/n (independent of its labeled order). The extremizing transitive potential has successive differences 2/n in the correct order. Thus scalar worst-edge loss detects only cyclicity, whereas the squared norm grades the full triangle count. More detailed structures require named cycle information.

## Consequences in distinct comparison systems

For positive multiplicative reciprocal ratios r_ij, log r gives exactly W. All loop products equal 1 iff ratios have a common scalar potential r_ij=v_i/v_j. More generally exp δ is the optimal uniform multiplicative distortion. This is a mathematical consistency model, not an empirical market or investment claim. A fixed real return or rating attached to each asset gives transitive ranking, not an arbitrage triangle. Majority comparisons of several rankings need not be transitive: e.g. ABC, BCA, CAB produce a directed triangle. Their weighted pairwise margin can be analyzed by either norm above. Unweighted protein contacts are symmetric relations rather than tournaments, and dependency trees incomplete directional relations; one must specify data and orientation before applying the theorem. Matrix/unitary composition remains associative even if a particular chosen encoding is nonassociative. The proposed analogies with music, ecological survival, neural performance, or consciousness are not established by these identities.

Prior lenses: the archived [score-square correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), the [literal boundary space](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), and the [normalized flipped-board cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). Peer [phase shared-register bound](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) is a structurally analogous distinction between local comparisons and global consistency. No claim that H=7 has an economic or biological counterpart.
