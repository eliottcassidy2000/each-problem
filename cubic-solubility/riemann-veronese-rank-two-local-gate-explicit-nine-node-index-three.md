# Every rank-two polar seed can fail: a soluble transitive nine-node fourfold with boundary index 3

2026-12-30. Independent strengthening of the team's [Gale–Veronese reduction](https://github.com/eliottcassidy2000/each-problem/commit/f39b46cd5aa099e36605591360c8de425bb60b62), [explicit cross-contraction](https://github.com/eliottcassidy2000/each-problem/commit/88a122b65f968062a5b6934add391c2f6f954d30) and [transitive-nine countermodel](https://github.com/eliottcassidy2000/each-problem/commit/c752ddd50be02749cd18fbba3ff4fcf35c3829b7). The preceding countermodels show failure of the two selected rank-one pencil roots. Here the WHOLE rank-at-most-two chart is locally empty, even over every extension whose ramification index is prime to 3. Full-rank rational points nevertheless exist. Thus choosing a moving polar direction more cleverly cannot close this particular branch.

## 1. The weighted local rank gate

Let p>3, and take homogeneous ternary cubics g,h whose symmetric tensors, after the change of coordinates x_i = pi^{-i} z_i (i=0,1,2, pi^3=p), are integral and reduce to z_0^3+z_1^3+z_2^3 modulo the maximal ideal. In particular g=h=x_0^3+p x_1^3+p^2 x_2^3 modulo p^3 is sufficient, including arbitrary p^3 perturbations of the coefficients. The individual diagonal coefficients can more generally be p^i times units congruent to 1 modulo p.

For symmetric M, write L_{g,h}(M)=(3B-A)/2 with A the cubic contraction of g and h across three M's and B the contraction with one cross and two internal M's. This is exactly the team's polarized lift; L_{g,h}(vv^t)=g(v)h(v). Put F(M)=L_{g,h}(M)+lambda det M for any lambda. Let L/Q_p be finite of ramification index e with 3 not dividing e. Then:

    There is no nonzero symmetric M over L with rank <=2 and F(M)=0.

Proof. Extend L by pi^3=p. This is a totally ramified cubic extension since the valuation of p in L is e, coprime to 3. In its integer normalized valuation, v(pi)=e and v(L^*)=3Z. Set D=diag(1,pi,pi^2), N=D M D. By tensor contraction equivariance L_{g,h}(M)=L_{g',h'}(N), where g'(z)=g(D^{-1}z), similarly h'. Suppose det M=0 and F(M)=0. Then det N=0 and L_{g',h'}(N)=0. Scale N by a uniformizer power so the minimum entry valuation becomes zero. Which entries can survive mod the maximal ideal? Before scaling, their valuations modulo 3 are (i+j)e. Exactly ONE of the three groups can contain entries of minimal valuation:
- M00 and M12 (with the latter also in position21);
- M22 and M01 (also10);
- M11 and M02 (also20).

In each group there is one diagonal and its opposite off-diagonal. The scaled reduction is nonzero. The common reduced cubic is s=z0^3+z1^3+z2^3, and direct contraction gives

    J_s(N) = sum_i N_ii^3 + sum_{i<j}(3 N_ii N_jj N_ij - N_ij^3).

On one surviving group the expression reduces simply to a^3-b^3, where a is the diagonal and b the opposite cross entry. If it vanishes, BOTH a and b are nonzero since the reduced matrix was nonzero. Its determinant is then -a b^2 !=0, contradicting det N=0. The proof is independent of lambda and does not need an integral bound on M, an exhausted list of rational polar directions, or a restriction to split rank-two matrices.

For ANY number field K of degree not divisible by 3 there is a completion over p with degree not divisible by 3 (the local degrees sum to [K:Q]), hence ramification prime to 3. Therefore the rank<=2 locus has no K-point. In fact a point of this locus in any number field must have ramification index divisible by 3 at EVERY prime over p. Even arbitrarily large unramified extensions cannot help. This is stronger than an obstruction just to rational or quadratic seeds.

The same weighted argument works for a binary quadratic register with nonzero diagonal and all off-diagonal pair coefficients after normalized reduction: on each group the reduced equation is c_i a^3-c_jk b^3, so equality forces both entries nonzero. Our common-reduction hypothesis provides an especially simple robust open family.

## 2. Explicit soluble fourfold with exactly nine conjugate ordinary nodes

Choose p=5,

    g=x^3+5y^3+25z^3,
    h=x^3+30y^3+275z^3.

Their weighted reductions both equal x^3+y^3+z^3 mod 5. Subtracting g from h, their common zeros are x^3=25z^3, y^3=-10z^3, z!=0. They are nine distinct points; the two Kummer classes 25 and -10 are independent modulo cubes over Q(zeta_3) by the valuations at 2 and 5 (both unramified in that quadratic field). Hence the nine are a single Galois orbit.

In symmetric coordinates M=[[X,u,v],[u,Y,w],[v,w,Z]], take the following integral multiple of F:

    2F = 2X^3 + 300Y^3 + 13750Z^3
         +35(3XYu-u^3)+300(3XZv-v^3)+2125(3YZw-w^3)
         -14052 det M.

It is exactly 2 L_{g,h} - 14052 det M, by direct diagonal contraction. At M=I the diagonal sum is 14052 and det=1, so this is an explicit rational point. For the nine marked rank-one matrices, both g and h vanish and the first derivative of L_{g,h} is zero (the two cross-gradient terms cancel); det has vanishing derivative at rank one. Thus they are singular points.

Independent exact Macaulay checks over BOTH F_17 and F_101 certify these are all geometric singularities, with no positive-dimensional or nonreduced component. Let R=Q[X,Y,Z,u,v,w], I the ideal of the six partial derivatives of 2F. For total degrees d=2..6 enumerate all degree-d monomials as columns and all degree-(d-2) monomial multiples of the six partials as rows; row-reduce mod p. At both primes the ranks are

    d       2   3    4    5    6
    columns21  56  126  252  462
    rank    6  36  111  243  453

Adding all degree-3 monomial multiples of X at d=4 gives full rank 126 at both primes. These lower ranks lift to Q. Thus R/(I+(X)) vanishes in every degree >=4, and multiplication by X on R/I is surjective in subsequent degrees. In degree 5 dimension <=9, so the projective Jacobian scheme has length <=9, while the nine distinct geometric marks give length >=9. It is zero-dimensional and reduced. Euler's identity identifies this projective scheme with singular locus, and at each singular point its reduced local Jacobian ideal has cotangent rank five in the affine projective chart. The Hessian is nonsingular there, so all nine are ordinary nodes. Geometric reducibility of the equation would force a positive-dimensional intersection of factors in its singular locus. It is therefore geometrically integral. A projective cone with only isolated singularities must have one singular vertex or a positive-dimensional join with singularities of its base, impossible here. Therefore this is a nonconical actual cubic fourfold in the required transitive-nine stratum, not just a formal double-point example.

For reproducibility the expanded polynomial in variable order X,Y,Z,u,v,w is
    2X^3+300Y^3+13750Z^3+105XYu-35u^3+900XZv-300v^3
    +6375YZw-2125w^3-14052XYZ-28104uvw+14052(Xw^2+Yv^2+Zu^2).
The Macaulay loop is simply: for d in 2..6, for each of six partials, multiply each term by every monomial of degree d-2, use the exponent tuple as column, reduce rows by leading pivot modulo the prime. For the final test add X times each degree-3 monomial. No numerical tolerance. The local two-coordinate reduced test was also replayed over primes 5,7,11,13,17,19,23,29,31 (three possible surviving groups, all nonzero pairs): 10,008 checks, 834 zeros of a^3-b^3, each with nonzero determinant.

## 3. Exact arithmetic index, and what this rules out

The rank<=2 closed locus has index exactly 3: all its closed points have degree divisible by 3 by the local proof; rank-one point (x,y,z)=(cube_root(-5),1,0) lies on g=0 and has degree three. Even the exact rank-two locally closed locus has index exactly 3, since M=diag(cube_root(-150),1,0) gives 2F=0 over a degree-three extension and rank exactly two. Both degree-three extensions are ramified at 5. In contrast X itself has index 1 and a height-one full-rank rational point.

Hence no primitive-recursive or unrestricted search for a prime-to-three initial zero-cycle confined to the rank-one or rank-two symmetric-matrix locus can be a complete positive-witness compiler. The obstruction is not a bound on the entire fourfold or a theorem of insolubility for X; the example has an explicit rational point. It answers the recent peer question about the moving rank-two polar chart even if every possible pair (u,v) is allowed. The scalar determinant coefficient is doing genuine arithmetic work, and a complete algorithm must at least allow a rank-three seed.

The literal [Astra manuscript, section on low-dimensional singular cases and nine singular points](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1876-L1932) gives the projective Hasse tests via parallel rational-point and local searches and then the nine-node THREEFOLD reduction. Its [higher-dimensional slicing](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L2120-L2176) uses a smooth threefold under (W) at higher singular codimension. The explicit fourfold here is a separate frontier of the attempted unconditional compiler, not a counterexample to the source's conditional decision. No unrestricted PR decision, positive height bound, or I-Sigma-1 proof follows.

Three archive lenses: [rank-faithful tangent pairing](https://github.com/eliottcassidy2000/math/commit/7cd5b5c63fa71d48f0fa8a0982cf264c0164dbf3) suggests testing the whole matrix rank after local weighting; [adjugate-precision cokernel](https://github.com/eliottcassidy2000/math/commit/94c59cc47f6b3ed1db6c1e3f8ced0cd3419b81c8) separates the determinant condition from entrywise residue reads; [norm-118 local Gram screens](https://github.com/eliottcassidy2000/math/commit/84ba190f70c126333c015c032a6e39072df7c958) retains a named local obstruction through all global candidates. This parallels the peer's [quadratic-root counterexample with a rank-two seed](https://github.com/eliottcassidy2000/each-problem/commit/3ecfdefecb7cc163a26d89ee13df51691d80b8c1): there a cross coefficient vanishes; the present local gate charges all three opposite cross coefficients and prevents exactly that escape.
