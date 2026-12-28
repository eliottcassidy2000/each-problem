# Transfer 2659 — Universal single additive-error repair for the raw skew matrix bank

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45961, S212 matrix/coding/optimization expansion. Extend the [optimal raw bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798444652855829) and [odd-error logarithmic repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798444760994809). The latter does not correct even additive errors. For arbitrary real skew L and endpoint nuisance g, give a simple n-extra-phase construction that corrects **one arbitrary nonzero additive error, of either sign and any magnitude**. No logarithmic optimality claim.

For old vertices 1..n, use contact s,d with s_i in {0,±1}, d_i in {0,±1}, one nonzero per site; physical response R=−s^T(g+Ld). Assign each unordered edge a tail i→j (only bookkeeping). All edges to n have tail i<n. Orient remaining n−1 vertices as a balanced tournament (cyclic, arbitrary tie directions when even) so each outdegree including the edge to n is at least3 for n>=6. Keep baseline b_i=−g_i−Σ_j L_ij for i<n, with s=e_i,d=+1 elsewhere. For assigned edge i→j let p_ij=b_i+2L_ij, its singleton-flip response. Then for any additional physical phase with s_n=0,
    R = Σ_{i<n} s_i b_i + Σ_{i→j} c_ij (p_ij-b_i),
    c_ij=[s_i(1-d_j)-s_j(1-d_i)]/2.
This is direct substitution, using skewness to group edge terms. It defines a matrix A mapping raw vector x=(b,p) to extra readings.

Choose n extra phases. First n−1: s=e_u, d=-1 on all other sites. Last: s_i=1 for i<n, d_n=-1. Their columns in A are:
* For internal edge probe p_ij: e_i-e_j (in R^n).
* For edge p_in: e_i+e_n.
* For baseline b_i: (1-outdeg_i)e_i + Σ_{i→j,j<n} e_j; its coordinate n is zero.
* An error in an extra phase itself has syndrome column e_i.
All probe columns have support exactly 2; every baseline column has at least 3 nonzeros, and a unique largest absolute entry at its own i (value at least2), so baseline columns occupy distinct projective lines. Probe support pairs are unique, and extra-error columns have support 1. Therefore all columns in [A|I] are nonzero and pairwise nonproportional. Verified 91,675 normalized column receipts n=6..80.

If raw/extra readings are (x',y'), compute syndrome y'-Ax'. It is zero if clean, −δ A_col if one raw coordinate has error δ, or δ e_j if an extra coordinate has error δ. The unique projective line locates the error regardless of sign and magnitude, then any nonzero coordinate gives δ. Correct that one coordinate and recover all L entries. This removes the parity restriction; it handles any single real additive error in the response model. The proof does not promise that all augmented physical tournaments remain strong or that n extra phases is minimal. Unlike the odd-error logarithmic construction, this simple design completely separates columns rather than using parity to locate an error. Next: logarithmically many phases whose edge and baseline columns are projectively distinct.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 — Obstruction-space analysis: distinguish projective kernel directions.
- https://github.com/eliottcassidy2000/math/commit/30d14e883cb3223135d07ace0bb471739cb49918 — Transition edge orbit structure: keep named edge probes before quotienting.
- https://github.com/eliottcassidy2000/math/commit/ab93cb20a2fb33724246f770295df09cca4d352c — Planar algebra ladder: explicit invariant channels, not just a count of dimensions.
