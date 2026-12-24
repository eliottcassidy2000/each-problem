# All directions have the same negative covariance

Let G be abelian of odd order n≥3, S be uniform among skew sets, and X_d=|S∩(S+d)|. Index the variables by nonzero directions up to sign. In addition to the [two-state histogram for d and 2d](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60), there is an exact all-directions covariance law:

    Var X_d=(n−3)/8,     Cov(X_d,X_e)=−1/4 whenever e≠±d.

**Proof.** Choose a representative u from each nonzero antipodal pair. Give it an independent fair sign ε_u, extend σ by antisymmetry, and put σ(0)=0. Then 1_S(x)=(1−1[x=0]+σ(x))/2. Expanding shows

    4 X_d = n−2 + Σ_x σ(x)σ(x+d).

The linear terms cancel since σ(d)+σ(−d)=0. The one antipodal edge in direction d contributes −1. For distinct antipodal pairs [u],[v], the degree-two Walsh character ε_u ε_v appears in X_d with coefficient +1/2 if [d]=[u−v], −1/2 if [d]=[u+v], and zero otherwise. Indeed each contributing unordered edge has its antipodal mate, and the two directions [u±v] are distinct by odd order. So a character joins exactly two direction classes and its signs there are opposite.

Conversely for each [d]≠[e] the unique character joining them has endpoints [(d+e)/2] and [(d−e)/2]. Both endpoints are nonzero and distinct up to sign. Changing either representative sign or swapping d,e changes at most the endpoint order and signs. Orthogonality gives the asserted covariance, and each direction sees exactly (n−3)/2 characters, giving the variance. This works even when d and e generate different subgroups.

More precisely the standardized centered coordinates before variance scaling satisfy X−E X=(1/2)Bχ, where B is an oriented incidence matrix of the complete graph on direction classes, and χ is the vector of degree-two Walsh signs, in the edge coordinates specified above. The covariance is one quarter of that complete-graph Laplacian. It is scalar (n−1)/8 on the sum-zero space, and its only kernel is the fixed total sum. The Walsh signs are orthogonal, not mutually independent.

**Replay.** Direct integer enumeration of every skew set for all odd cyclic orders 3 through 19 checked the entire covariance matrix on 1,022 skew sets. Independently replayed the peer's d,2d joint law by comparing every coefficient at all odd cyclic orders 3 through 23: 81,924 (set,d) comparisons.

Three archival connections: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) suggest checking which incidence basis permits inversion; here odd order allows division by two. [Reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md) suggests pairing the literal endpoints, which cancels the linear part. [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) points to the next question: the third moments can only come from Walsh triangles, whose signs are lost in the covariance.
