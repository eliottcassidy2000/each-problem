# S6397: Full integral Smith form of binary hyperplane rank tomography

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fano_multiquadratic_twist_tomography_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

Let m≥2 and v=2^m−1. Index rows and columns of the hyperplane-point incidence matrix H by nonzero vectors of F2^m with H_gχ=1 iff g·χ=0. The source uses its rational inverse. Put s=2^(m−1)−1 and t=2^(m−2)−1. H H^T=(s−t)I+tJ, so |det H|=s·(2^(m−2))^((v−1)/2). We determine every Smith factor.

Index vectors by nonempty subsets. The monomial evaluation matrix Z_(g,S)=[S⊆supp g] is unimodular (subset zeta matrix with empty row/column removed). The parity expansion H_gχ=1+∑_{S nonempty}(-2)^(|S|−1)Z_gS Z_χS gives H=Z(D+c c^T)Z^T with D_SS=(-2)^(|S|−1), c_S=(-1)^(|S|+1); indeed Zc=1. At the full-set coordinate the diagonal pivot D+c² is odd, hence a unit over Z_2. Clearing its row and column leaves D_rest + [d_top/(1+d_top)] c_rest c_rest^T. The correction is divisible by 2^(m−1); every rest diagonal has valuation≤m−2. Factoring out D_rest leaves a matrix congruent to I mod2, so the 2-adic elementary divisors are exactly one extra unit plus the valuations |S|−1 over nonempty proper S. Thus the integer Smith list before odd factors is: 1 repeated m+1 times, and 2^j repeated binom(m,j+1) times for 1≤j≤m−2.

All odd factors lie in the last Smith entry: at any odd prime dividing s the relation H H^T≡2^(m−2)I+tJ has kernel of dimension one since 2 is a unit and row sum s²=0. The kernel of H^T is at most one-dimensional, and determinant is divisible by the prime; thus exactly one invariant factor is divisible by that prime. Multiplying the last displayed factor by s gives the full Smith form. For m=2 all three entries are units. At m=3 the Fano tomography list is (1,1,1,1,2,2,6); m=4 has five ones, six twos, three fours and one 28. This is an exact integral precision tariff for the rank weights, not recovery of rank from local traces.
