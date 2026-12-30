# Nonsplit relative Singer cofactor board still permits an inert-2 norm-plane obstruction

2026-12-30. Scoped counterexample to a proposed sufficient **graph section** construction, not a nonsoluble parent cubic or a counterexample to the full 15-node physical Galois branch.

The actual automatic-contact formula is [Cauchy's proof](https://github.com/eliottcassidy2000/each-problem/commit/b295686ce929edd44d93a7687df7cd3fc4a45544); the [descended linear graph gate](https://github.com/eliottcassidy2000/each-problem/commit/4fa29656cd0189e1be0d4d0427f59840e6f86327) requires a norm ratio. The cofactor relative squareclass condition and [six-cycle quadratic norm constraint](https://github.com/eliottcassidy2000/each-problem/commit/befdf75ae557d887f9059ddb4341b983bed832ae) are indispensable additional tests. The following example passes these relative tests in the **nonsplit** (not fully split) pattern, and the ambient cubic has a smooth point at the very prime that obstructs the proposed plane.

## Explicit arithmetic construction

E=Q, K=Q(zeta_7+zeta_7^-1), cyclic cubic; 2 inert by irreducibility of X^3+X^2-2X-1 modulo 2. In the three conjugate coordinates for each of x,z, take

    U = [[8,19,39],[39,8,19],[19,39,8]],
    det U = 48906 = 2*24453,
    cof U = circ(-677,49,1369)  (first-row convention),
    a_i=1, kappa=2/det U,
    D_{ji}=U_{rj}U_{sj} ({r,s} complement i),
    q=D^{-1}(z_i²), M=U^T O(q) U,
    B_i=M_{jk}, g_i=B_i+2z_jz_k,
    c=kappa*(sum_i z_i B_i+2N(z)).

Here O(q) has zero diagonal and opposite entries q_i. All the displayed maps commute with cyclic conjugation, so descend over E. Diagonal equations M_jj=2z_j² hold. The usual determinant expansion gives
N(g)−(sum_i z_i B_i+2N(z))²=det(M)/2=(det U)² N(q).
Thus c²+4N(q)=kappa² N(g). This is the actual discriminant identity for F=N(x)+sum_i x_i q_i+c; all nine contacts follow from the cited literal identity.

All entries and all 2x2 minors of U are nonzero. Over K the diagonal cofactor has class delta=[-677] (nonsquare, by reality of K), the off-diagonals are squares. Hence the cofactor diagonal relative test holds **before any gauge changes**, with exactly the nontrivial delta pattern. In the contact coefficients [-D_{rj}D_{sj}] using cofactor notation D here (distinct from diagonal map above), the matched coefficients have class [-1], the unmatched [-delta]. This is the specified absolute gauge as well. The six-cycle ratio is a quadratic norm from K(sqrt(delta)) by the cofactor identity, so no contradiction with the quadratic-norm test.

Let b(z) be the off-diagonal map of U^T O(z) U. The proposed graph x=-kappa*b(z) (equivalently rescale the off-diagonal map according to the cited graph convention) has residual condition
    N(z) = (2/(det U)^2) N(b(z)).
Indeed the polarized sum identity sum_i z_i B_i(z²)=sum_i b_i(z) q_i(z²) with b the opposite off-diagonal map is just cyclic contraction of the rank-one symmetric products; check termwise by interchanging the two complementary index pairs. Substitution cancels the trace and yields the displayed equation, as in the peer rank-two section.

At Q_2 a nonzero z in K_2 has nonzero field norm. Any nonzero b(z) has norm valuation divisible by 3, as does N(z). But v_2(2/(det U)^2)=-1; if b(z)=0 the equation is also impossible. Thus there is no nonzero Q_2 point on the proposed graph, regardless of the invertibility of b.

The ambient F, however, is smooth-locally soluble at 2. Set z=(1,1,1), S=8*19+19*39+39*8=1205; all q_i=1/S. The row sum of the opposite-entry map is 3151, so c=kappa*(3*3151/1205+2), a 2-adic unit. On the integral unramified cubic ring the reduction of F(x,1) is N(x)+Tr(x)+1. Choose a nonzero trace-zero x in F8. Its norm is 1, and the derivative is Tr((x^-1+1)dx), a nonzero linear form since x≠1 and the finite field trace pairing is nonsingular. Hensel gives a smooth ambient Q_2-point. No claim of solubility at every place or of global rational solubility.

## Exact geometric certificate

Reduce the rational chart modulo 43 (none of the required denominators vanish). The diagonal map, q-coefficient matrix, off-diagonal map b, and B-coefficient rows are respectively

    D = [[10,23,11],[11,10,23],[23,11,10]]
    Q = [[36,13,38],[38,36,13],[13,38,36]]
    L = [[31,39,28],[28,31,39],[39,28,31]]
    B = [[38,33,27],[27,38,33],[33,27,38]]

Q_i are diagonal forms, G_i have diagonal B row i and the one symmetric offdiag pair 1 opposite i. All q determinants=25, all G determinants=22. Every 2x2 Q minor is nonzero (unsigned complement matrix rows [28,38,30],[13,28,38],[5,13,28]). In det(G0+t G1), coefficients from constant through cubic are (22,39,19,22), discriminant 15; cyclicity gives all pair pencil discriminants. Degree-four Macaulay matrix ranks for (G0,G1,G2) and the nine (G_j,G_k,q_i) triples are 15/15. Thus the conics are smooth and pairwise simple on G, the three G have no common point, and no q vanishes on a pair G crossing, also in characteristic zero.

For the residual graph form N(z)−(2/48906²)N(Lz), coefficients in order z3³,z2 z3²,z2² z3,z2³,z1 z3²,z1 z2 z3,z1 z2²,z1² z3,z1² z2,z1³ are (15,14,41,15,41,13,14,14,41,15) modulo43. The three partial derivatives times all degree-two monomials have rank15. This certifies geometric smoothness, not merely absence of singular F43-points.

Reproduction of the exact ranks: enumerate exponent tuples (i,j,d-i-j), i=0..d,j=0..d-i. For each of the three input quadratics h and each degree-two exponent e, use row coeff(h*z^e) in degree4; eliminate mod43. For the residual form use h=partial_i of the coefficient list above. All ten quadratic triples and the derivative matrix have row rank15. Inverse and determinant computations are ordinary 3x3 modular arithmetic; the matrices above permit reproduction without a hidden seed search.

Conclusion: relative nonsplit cofactor board, its absolute contact class gauge, its quadratic six-cycle norm constraint, smooth discriminant contacts, cyclic equivariance and ambient smooth solubility at the obstructing inert prime are **jointly insufficient** for this proposed section. This does not certify the complete degree-five marked-triple descent or the full physical Singer action. The next required forcing step must exploit that global orbit or construct a different rational section. The general primitive-recursive cubic algorithm remains open.
