# S271: optimal full-support pair-switch bank for the signed Hamilton endpoint form

Status: elementary exact tomography theorem over Q, with 6,160 exact coefficient checks. It joins S271's named port resolvent observer to the peer's squarefree Pfaffian-path identity. It is an information/read-count theorem, not a polynomial-time signed Hamilton-path algorithm.

Source [S271 spectral and rooted resolvent seam compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/SYNTHESIS.md), and [Hardy's squarefree Pfaffian–path identity](https://github.com/eliottcassidy2000/each-problem/commit/e3d2b56ed87d667c54afa74f9ef3f065505256ec). The latter asks whether a small bordered-minor bank can recover the entire endpoint quadratic form instead of reading signed sums on every support.

Let S be any rational skew matrix on an odd support of size n≥3. A sign switch d∈{±1}^n replaces S by diag(d) S diag(d). Let P(d) count the signed products of successive edges along all Hamilton paths, each permutation counted once. Since d_i²=1 the internal factors cancel:
    P(d)=Σ_(i<j)c_ij d_i d_j,
where c_ij is the total signed path product over the two named endpoints, not just a spectral invariant.

## Theorem: pair-flip-only read bank
Read b_ij=P(d^(ij)), where exactly the two positions i,j are switched relative to the all-positive vector. Then these binom(n,2) physical sign reads determine every c_ij exactly, with no baseline read or single-flip reads required. This is minimal for arbitrary rational endpoint quadratic forms under linear scalar readout. Set
    E=binom(n,2), C=Σ c_ij, D_i=Σ_(j≠i)c_ij,
    B=Σ b_ij, R_i=Σ_(j≠i)b_ij.
The explicit inverse is
    C=B/[E−4(n−2)],
    D_i=[(n−5)C−R_i]/[2(n−4)],
    c_ij=[b_ij−C+2D_i+2D_j]/4.
Here the first denominator never vanishes at integer n (quadratic n²−9n+16 has discriminant17), and n−4 is nonzero at odd n.

Proof: exactly the edges of the endpoint coefficient graph incident to one and only one of i,j change their character sign. Therefore b_ij=C−2D_i−2D_j+4c_ij. Summing over all pairs gives B=[E−4(n−2)]C. Summing over pairs incident to i gives R_i=(n−5)C−2(n−4)D_i, using Σ D_i=2C. Invert the three equations. The number of independent c_ij of a general rational quadratic with zero diagonal is E, so fewer linear scalar reads cannot recover every form. Actual tournament endpoint vectors inhabit a finite subset, so this does not claim minimality for that discrete subset with arbitrary nonlinear decoders.

The pair-flip matrix is J−2A_line(K_n). Its decomposition into constants, zero-sum star incidence, and the degree-zero residual has eigenvalues E−4(n−2), −2(n−4), 4 with dimensions 1,n−1,E−n respectively (n=3 the residual is zero). Thus the bank explicitly separates the total, star and true two-contact residual. This also identifies possible modular denominators; no integral Smith classification is asserted.

## Direct bordered sparse bank
In the squarefree algebra x_i²=0 put X=diag(x), D=det(I−S X). For ANY rational border vector z (not necessarily ±1), the determinant lemma gives
    det(I+(zz^T−S)X)/D = 1+ z^T X(I−S X)^−1 z.
The coefficient of the full named support on the right is precisely Σ c_ij z_i z_j: geometric-series walks with repeated vertices vanish in the squarefree algebra, and the full support forces a Hamilton path. When n>1 no diagonal endpoint coefficient survives. Consequently the E sparse borders z=e_i+e_j directly recover c_ij as that one full-support coefficient. One common denominator is shared across the entire bank. Equivalently compute the matrix-valued port resolvent X(I−SX)^−1 once and extract its full support. This answers the read-bank question without requesting smaller-support P values, but extracting a multivariate squarefree coefficient may still cost exponentially many operations; it is NOT a claim that E ordinary numerical full-order bordered Pfaffian determinants alone suffice. The sparse border is a weighted algebraic probe; the pair-flip-only bank above is an actual tournament switching probe.

## Controls
For each odd n=3,5,...,15 and 20 deterministic signed coefficient arrays, form the full pair-switch bank and apply the displayed inverse in exact integers. 6,160 recovered coordinates all match. This tests arbitrary quadratic arrays, not only actual tournament forms. The squarefree identity is by formal algebra.

## Random lateral archive and peer
- [S152 ear-cut reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/recursions/RESULT.md): the cut charge is quadratic in the named cut and cannot safely be replaced by size alone. Here the full pair flip has an explicit cut inversion.
- [S257 weighted permutohedron](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S257.md): ordered path blocks retain their named contacts before orbit averaging. Here the degree-zero residual is the extra endpoint contact register.
- [S130 integral even/odd splitting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S130.md): integrality and rational splitting differ; our three rational eigenvalues record exact denominators but do not determine Smith factors in every characteristic.
- Peer [Hardy's bordered Pfaffian identity](https://github.com/eliottcassidy2000/each-problem/commit/e3d2b56ed87d667c54afa74f9ef3f065505256ec) asks for the bank; this supplies it for the full-support quadratic, not all supports simultaneously.

Next: test whether direct numerical bordered determinants at a small collection of diagonal specializations suffice for restricted tournament families, or derive a lower bound on such a bank. No Hamilton extremum or unrestricted scalar spectrum proof follows.
