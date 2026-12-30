# Balanced norm cubic: explicit trace-zero parametrization of a singular residual locus

30 December 2026. Extends the [geometric irreducibility in the balanced guarded stratum](https://github.com/eliottcassidy2000/each-problem/commit/ca87267dab786115589b6a374c26df8bd99ce5ec) and [signed determinant plane](https://github.com/eliottcassidy2000/each-problem/commit/3d78e3ccbc90ad65969f82eec303c64f97349733). This constructs a *nonconstant-diagonal* singular positive-witness family over a cyclic marked chart, not a globally transitive Singer example.

Work over a characteristic-zero field E with cyclic cubic field K, and in equivariant split coordinates. Let V be symmetric with diagonal t_i and all offdiagonal entries one. Let A(z) be the zero-diagonal matrix with opposite entries z_i, J(z)=V A(z)V^T, P(z)=2diag(J(z))-J(z). Thus det P is twice Δ² N(z)-4 N(Bz), up to the stated nonzero factor normalization (directly, det P=2Δ² N(z)-4 N(Bz), Δ=det V). The signed determinant section is det P=0 and B is the unsigned cofactor map.

## 1. A quadratic parameter equation for a common dual polar vector

For a nonzero v∈K with conjugates (a,b,c), put S=a+b+c and F_i=(t_i-1)v_i+S. The condition v^T P(z)v=0 identically in z is exactly
    (V^T [2diag(v²)-vv^T] V)_ij=0   for i≠j.
Expanding, it is equivalent to the three equations
    (F_i-2v_j)(F_j-2v_i) = R_k = 2v_k(2v_k-S),
where k is complementary. This is a named pair identity; no determinant-zero surrogate is substituted.

The three R_i are nonzero: v!=0 in a field, and 2v=Tr(v) would imply v lies in E and then v=0. Eliminate F_2,F_3 as
    F_2=2a+R_3/(X-2b), F_3=2a+R_2/(X-2c), X=F_1.
The remaining quadratic is
    [2(a-c)(X-2b)+R_3][2(a-b)(X-2c)+R_2]
            -R_1(X-2b)(X-2c)=0.
Its leading coefficient is 2(a²-a(b+c)+2bc). This is nonzero: multiplication by a yields 2[2a³-S a²+2N(v)]; if a is not in E, comparison with its monic cubic minimal polynomial rules out vanishing (the constant coefficients would force N(v)=0); if a is in E then all three conjugates agree and the leading coefficient is 4a². Similarly neither X=2b nor X=2c can be a root: substituting reduces, up to nonzero factors, to this same leading-coefficient expression cyclically in b or c. Therefore no spurious denominator-zero branch is introduced.

**Discriminant identity.** The discriminant of that quadratic is precisely
    4 R_1 R_2 R_3 = 4 N(2v(2v-Tr(v))).
For a direct check expand A=2(a-c), B=2(a-b), L=R_3-2bA, M=R_2-2cB. The coefficients are AB-R_1, AM+BL+2(b+c)R_1, LM-4bcR_1. Subtract four times the leading times constant coefficient from the middle coefficient squared. Expansion gives
    -32abc(S-2a)(S-2b)(S-2c).
This equals the claimed norm. It is nonzero.

Hence this quadratic yields exactly two geometric triples (F_i). They are defined over K if and only if the displayed norm is a square in E: a scalar square in the odd-degree extension K/E is already a square in E. If they are defined over K the cyclic Galois permutation acts on this TWO-element solution set equivariantly, and must fix both (order three). The resulting t_i=1+(F_i-S)/v_i are therefore conjugates of an actual t∈K. This describes the full dual-basepoint parameter condition in the cyclic setting, before filtering t for total nonsingularity and physical conic guards.

## 2. Trace-zero gives an explicit second solution, besides the excluded constant one

For every nonzero trace-zero v, R_i=4v_i², so the discriminant is a square. The evident triple F_i=-2v_i gives t_i=-1, which fails total nonsingularity. The OTHER root of the quadratic is obtained by Vieta (if coefficients are A2,A1,A0, X=-A1/A2+2a). The displayed two formulas recover the other F_i and hence t_i over K. This is an explicit rational parameterization using the projective trace-zero line in K, not a numerical singularity guess.

For any such t that passes the required full-spark and conic guards, the common polar vector v produces an E-defined singular point on the residual plane: the E-linear map z→P(z)v takes its values in the codimension-one hyperplane orthogonal to v, hence has nonzero kernel. Choose nonzero z by exact linear solve. Then det P(z)=0, and if rank P(z)=2, its adjugate is proportional to vv^T, so all determinant derivatives vanish. If rank≤1 they vanish automatically. In the symmetric physical chart rank-one P(z) would give J=2diag(w²)-ww^T for a geometric w, hence M(w²)=2J and all g_i(w)=0 (diagonal comparison and V=V^T). This violates the triple-crossing guard. Thus the singular determinant point is rank two under the guards. Since the residual is integral by the balanced matching theorem, its singular point is unique, and x=-2Bz/Δ supplies an actual E-point on the original norm-trace chart. The E-to-Q descent problem for the marked quintic chart is a separate requirement.

## 3. An actual nonconstant cyclic arithmetic example

Take E=Q, K=Q(theta), theta³+theta²-2theta-1=0, the real cyclotomic cubic field. Set v=6theta²+3theta-9, whose trace is zero (Tr theta=-1, Tr theta²=5). Use the SECOND root as above. There is no need to adjoin any radical. At mod43 the conjugate theta labels in cyclic order are (8,19,15), so v=(12,21,10). The recovered t is (40,24,39). The physical guards have the following exact certificate:
    det V=15, det D=2,
    q coefficient rows ((27,29,30),(26,16,38),(40,8,15)),
    g opposite-entry polynomial B_j rows ((34,20,34),(5,19,30),(19,39,39)).
Here D_ji=V_kj V_lj, q=D^-1 z². The 3×3 unsigned cofactor map is
    ((34,40,25),(40,13,41),(25,41,15)),
with cofactor matrix ((19,38,25),(38,14,36),(25,36,3)), so it has full spark. The three g matrices (diagonal B_j and complementary mixed entry 1) have determinants 38,36,7; the three pair determinant-polynomial discriminants are 25,21,6. All ten degree-four Macaulay ranks for (g_0,g_1,g_2) and (g_j,g_k,q_i) are 15. All q diagonal coefficients and their coefficient-matrix minors are nonzero. These are exact characteristic-zero nonvanishing certificates by reduction. They may be checked with Gaussian elimination, multiplying each of three quadratics by the six degree-two monomials.

This example is a cyclic arithmetic geometric chart with the stated transverse/contact guards and genuinely nonconstant t. It demonstrates that singular, geometrically integral positive-residual cases are not confined to the constant t²=-2 branch. It does NOT establish that the globally transitive degree-15 node action over Q before quintic marking admits such a parameter, or that the produced marked point descends globally. That physical descent remains the next independent gate.

## Connections
[Binary-form discriminant](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723) retains the exact quadratic splitting class; [common residual cancellation](https://github.com/eliottcassidy2000/math/commit/08836a65ba777e55d5f52a18513974cb89139adc) motivates the named dual polar vector; [trace-double annihilator](https://github.com/eliottcassidy2000/math/commit/4ecaa7217669f154afe5fbe0a62bb9db40327cad) retains the trace-zero direction. The new quadratic norm read gives a constructive family, not just another local obstruction.
