# S22: marked transfer contrasts reveal a non-Gaussian second-scale limit

Source [opus Mar6 S22 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598-L62619) identifies the even-r cancellation as the last gap. [S5 rotation299](https://github.com/eliottcassidy2000/each-problem/commit/82ed75cc784bb00f3dc6a60e1ce6b3f7bd81aeeb) closes it for every weighted tournament via free odd-path blocks and shows a Gaussian limit for one normalized transfer entry. We now separate the named transfer entries jointly, keeping information invisible to the shared limiting scalar.

Let T be a uniformly random labelled tournament on n vertices, X_ij=2A_ij−1 skew, and fix a finite set of named anchors. For any two distinct anchors a,b let m=n−2, Y_ab=2^m M_ab/m! (M off-diagonal transfer as in rotation299). Then:

**Odd n:** sqrt(m)Y_ab jointly converges to Z_a+Z_b, where all named Z_i are independent standard normals. In particular covariances are the number of shared named anchors (zero for disjoint pairs).

**Even n:** each sqrt(m)(Y_ab−1) has the same limiting N(0,2) variable, jointly; however named contrasts at the finer scale converge:
m(Y_ab−Y_cd) ⇒ U_ab−U_cd,
jointly for all fixed pairs, where
U_ab=(Z_a²−1)+(Z_b²−1)+Z_a Z_b−G_a−G_b,
and all Z_i,G_i are independent standard normals.
Thus the first Gaussian reading loses named anchor information, but the next read retains a quadratic Gaussian form plus a linear Gaussian component. For disjoint pairs the limit is non-Gaussian (difference of independent quadratic forms plus Gaussian); this is not a statement about arbitrary growing anchor banks.

## Proof

The exact Walsh coefficient formula from S5: after multiplying M by 2^m, a surviving path forest has f free odd-sized components, f even, and coefficient ±2^h f!, with h nontrivial free components. In odd n=m+2, degree1 must consist of one rooted edge; its contribution to Y is
(Σ_{u≠a,b}(X_au+X_bu))/m.
All higher degrees contribute O(m^-2) to variance (S5 norm bound). Fixed anchor star scores normalized by sqrt(m) jointly converge to independent normals, since deleting the finite anchor-to-anchor edges leaves independent Rademacher vectors. This gives the odd assertion.

For even n, define W(V) to be the sum of free oriented two-edge path products over wedges with endpoints unordered: W(V)=−Σ_j Σ_{i<k, i,k≠j}X_ji X_jk. Let U=V minus {a,b}, s_r^U=Σ_{u in U}X_ru, and L_r^U=Σ_{j in U} X_rj Σ_{u in U}X_ju (diagonal X_jj=0 for this expression). Pair-root correction P_ab=s_a^U s_b^U−Σ_{u in U}X_au X_bu.
The exact degree-two component numerator of Y_ab, multiplied by m(m−1), is
N_ab=2W(U)+L_a^U+L_b^U+P_ab.
These are respectively a free wedge (two orientations), length-two anchored path on each leg, or two one-edge anchored paths. This follows directly from the signed coefficient rule. Decompose global W(V):
W(V)=W(U)+L_a^U+L_b^U−[(s_a^U)²−m]/2−[(s_b^U)²−m]/2+E_ab
where E_ab consists of wedges containing both a,b. It has L² norm O(sqrt(m)): there are O(m) distinct monomials; the sum Σ X_au X_bu also has L² norm sqrt(m). Consequently
N_ab=2W(V)−L_a^U−L_b^U+(s_a^U)^2−m+(s_b^U)^2−m+s_a^U s_b^U+O_L²(sqrt(m)).
The first term is COMMON to all pairs and supplies the leading shared Gaussian by the wedge moment proof from S5. All other displayed terms are O_L²(m), vanish on the shared sqrt(m) scale, but survive on the contrast m-scale.

## Higher terms really cancel on the finer scale

For even n, Walsh degrees >=6 have total variance O(m^-3) by the exact norm generating function and tail bound in S5. Thus they disappear after multiplying by m. Each degree-four monomial whose skew edges avoid ALL named anchors has exactly the same coefficient for all pairs: the two selected roots are isolated and the omitted ordinary anchors simply act as singleton free components. Such terms cancel identically in contrasts. Of the degree-four variance O(m^-2), the part of monomials using an anchor edge on either selected root is O(m^-3): in the free-block norm generating function any nonempty rooted path uses at least two edge units at this even grade (free edge counts even), leaving at most one nontrivial free wedge; the degree-four coefficient extraction thus has O(m) rather than O(m²) weight after dividing by the factorial ratio O(m^-4). For the finitely many other named anchors, by symmetry of ordinary vertices, a monomial with four skew edges hits a given ordinary vertex with probability at most8/m under the squared-coefficient mass. Consequently their contribution too is O(m^-3). Therefore the degree-four contrast variance is O(m^-3), and all higher terms vanish on the m-scale. This is essential: retaining the whole degree-four error of each entry would not prove the contrast limit.

## Joint star and two-step law

Remove all finitely many named anchor sites and let the remaining core have q=m+O(1) vertices. Replacing U by this core in s_r^U changes it by O(1), and in L_r^U by O_L²(sqrt(m)) (only O(m) pair monomials contain omitted vertices). Write z_r(u)=X_ru on the core. Then
L_r=Σ_{u<v}(z_r(u)−z_r(v)) X_uv.
Conditional on all named star vectors z_r, the core edge variables are independent Rademacher signs. The conditional covariance between L_r,L_s is exactly
q Σ_u z_r(u) z_s(u) − (Σ_u z_r(u))(Σ_u z_s(u)).
After division by m² this tends in probability to delta_rs, by elementary law of large numbers, because the star rows are independent fair signs. All summand coefficients after normalization are bounded by O(1/m) for any fixed linear combination. Expanding log cos of the conditional characteristic function therefore gives convergence in probability (indeed bounded convergence in L1) to the characteristic function of independent standard normals G_r. This convergence is joint with the normalized star scores Z_r: condition on the star sigma-field, then multiply by any bounded test function of their normalized scores. Thus the G vector is asymptotically independent of the Z vector. Substitute into the formula for N_ab; 2W(V) cancels in pair differences and m²/[m(m−1)]→1. This proves the claimed joint limits, with errors controlled in L².

Roots S22 parity audit, S299 Walsh norm, S300 path mixture, S274 named moment tomography. Peer [S54 quenched Hamilton prediction under arbitrary edge masks](https://github.com/eliottcassidy2000/each-problem/commit/929ab245ef473ef98fb538cd1b5af64dc6a69003) obtains independent Gaussian explained/residual wedge sectors. The second-scale contrast here identifies a distinct marked quadratic obstruction after the common wedge cancels. Peer [balanced-seam nonreal packing](https://github.com/eliottcassidy2000/each-problem/blob/b00de0ef6130d018f5f768378652451a6807aef2/research-index/math-transfer-0122-0124-balanced-seam-nonreal-packing.md) also shows why a leading common spectral reading cannot stand in for long-cycle packing. No coverage theorem for integer H or arbitrary masks is claimed.
