# S690 — anti-involution Pfaffian is a smaller signed tournament determinant

Source [S690](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69095-L69100) studies the converse exchange of H±Pf. A marked anti-involution gives a sharper integral compression than the parity alone.

Let an even tournament on 2m labeled vertices have a marked anti-involution τ, and label its pairs in order (a_1,b_1,...,a_m,b_m) with τ(a_i)=b_i. There can be no fixed points: two fixed labels would require their arc to reverse itself. Let S be its skew adjacency in this order. For i<j put A=S_(a_i,a_j), C=S_(a_i,b_j). The entire cross block is [[A,C],[−C,−A]]. Define the m×m integer matrix B by

    B_ii = S_(a_i,b_i),
    B_ij = C−A,  B_ji=A+C   (i<j).

Then **Pf(S)=det B exactly**, with sign in the specified pair ordering. Each B diagonal is ±1. For every unordered pair of indices, one offdiagonal is ±2 and the other zero. In particular B is a signed, weighted directed tournament plus a signed diagonal.

Proof: use paired sum/difference columns p_i=e_(a_i)+e_(b_i), q_i=e_(a_i)−e_(b_i), ordered all p then all q. The two pure pairing blocks vanish by anti-invariance. The mixed block is −2B by direct calculation. The basis matrix has determinant (−2)^m (−1)^(m(m−1)/2), since the pairwise changes have determinant −2 and regrouping columns has the stated parity. The skew block Pfaffian is (−1)^(m(m−1)/2) det(−2B), hence division gives Pf(S)=det B. This determinant calculation over Q has no residual denominator because both factors of 2 cancel exactly.

**Inverse dictionary:** every choice of the ±1 diagonal and one oriented ±2 offdiagonal per pair reconstructs exactly one original anti-involution-invariant skew board. For instance A=(B_ji−B_ij)/2 and C=(B_ij+B_ji)/2 are both ±1. Thus this is a bijective marked compression, not just a statistic. There are 2^m 4^binom(m,2) such labeled boards for the prescribed pairing.

**Mod-8 phase:** determinant terms not using just the diagonal must contain a directed simple cycle of length at least 3, since no two-cycle occurs. They are all multiples of 8. Consequently

    Pf(S) ≡ product_i S_(a_i,b_i) (mod 8).

More precisely its entire determinant is a sum over disjoint directed cycle packs of the folded signed tournament, with one factor 2 per cycle arc and remaining diagonal factors retained. This supplies a literal paired low-bit phase register, not a claim that H or |Pf| determines the full board. Changing the order of the original names changes the usual Pfaffian sign, so the congruence is attached to the specified paired ordering.

For odd order 2m+1 and an anti-involution, the single fixed vertex can be deleted and the same compression applies to its rooted even skew minor. The arcs to the fixed vertex are opposite on every pair but are lost by that deletion (m additional independent bits). The statement does not force arbitrary self-converse boards to have a chosen mark, nor does the folded determinant compute the unweighted Hamilton count.

This shares the exact sum/difference coordinates of the paired Green-register discussion and the two-port contraction of [S682](https://github.com/eliottcassidy2000/each-problem/commit/8976ebfc3bf78453191a3d426f67ef2b6c363630); the fold is a different invariant from the proper history Catalan complex.
