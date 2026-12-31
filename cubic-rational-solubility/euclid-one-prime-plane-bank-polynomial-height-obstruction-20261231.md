# A one-prime diagonal for height-bounded plane banks on smooth cubic surfaces

2026-12-31. This strengthens the [fixed finite plane-bank obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798690406153219). No new general cubic rational-solubility algorithm is claimed.

**Theorem.** For each integer H>=20 there is an explicit primitive-recursive construction of a smooth cubic surface X over Q, with an affine rational point, such that X has no rational point on any rational plane whose primitive integer defining coefficients are bounded by H. One can take the coefficient height C of an integral cubic equation less than 1218(H+1)^5. Every rational point on X has primitive projective coordinate height at least ((H+1)^4-1)/(4H)>H^3/4. Thus there are soluble smooth cubic surfaces with least rational point height >= c C^(3/5) for an absolute c>0. The latter is a lower bound, not an upper height bound.

## One prime marks all planes at once
Put B=H+1 and P=(1,B,B²,B³). For any nonzero vector a with |a_i|<=H, let k be its largest nonzero index. Then |a_k B^k|>=B^k while |sum_(i<k)a_i B^i|<=H(B^k-1)/(B-1)=B^k-1. Hence a·P is a nonzero integer with absolute value <=H(1+B+B²+B³)=B^4-1. Bertrand's postulate gives a prime B^4<p<2B^4. Consequently every such plane avoids P modulo the **same** prime.

Over F_p let L_1=x_1-Bx_0, L_2=x_2-Bx_1, L_3=x_3-Bx_2. Their common kernel is the line through P. Identify F_p³ with F_(p³) via any polynomial basis, obtained by choosing a monic irreducible cubic by finite search. Define f=N_(F_(p³)/F_p)(L_1,L_2,L_3), a homogeneous cubic. Its only projective F_p zero is P, since a field norm is zero exactly at zero. If an integral lift F of f vanishes exactly at P and is smooth in characteristic zero, every primitive rational point Q on F reduces to that projective point and cannot lie on any plane of the bank. No CRT over the number of planes is necessary.

## Height-efficient exact lift
All 20 degree-three monomials M have value B^k at P for 0<=k<=9. Each exponent occurs: it is a sum of three integers from 0..3. Choose a representative M_k for each exponent. Lift f coefficientwise into [0,p-1] to get F_0. Since F_0(P) is a multiple of p, put K=F_0(P)/p. It satisfies 0<=K<20B^9. Expand K=d_0+d_1B+...+d_9B^9 with 0<=d_i<B for i<9 and 0<=d_9<20. Set F_1=F_0-p sum d_i M_i. This has F_1(P)=0 exactly, same reduction f, and coefficient height <=pB (since B>=21). This digit correction improves a naive substitution with coefficients of order pB³.

For every nonrepresentative monomial M of exponent k use M-M_k, giving ten kernel vectors. Use the additional nine M_(k+1)-B M_k for 0<=k<9. They form a rational basis of the dimension-19 space of cubics vanishing at P: the first group removes nonrepresentatives, then the latter group is independent by triangular elimination. Each has coefficient height at most B. Vary
    F=F_1+p sum_(j=1)^19 t_j G_j,  t_j in {0,...,32}.
The discriminant of the four quadratic partial derivatives has total degree 32 in the original coefficients, and is nonzero as a polynomial on this affine space. To see nonvanishing, the smooth cubic z0²z1+z1³+z2³+z3³ vanishes at e0, and the unimodular triangular L-coordinate substitution sends P to e0. Over characteristic zero its partials have no nonzero simultaneous zero. A nonzero polynomial of individual degree <=32 cannot vanish everywhere on the 33-point product grid (induction in number of variables). Thus some grid choice is smooth. The elementary finite search using resultants is PR and has coefficient bound
    C<=pB(1+32*19)=609pB<1218B^5.
Dividing out the content, if desired, cannot increase C. The geometric zero set is unchanged. The solution P is affine since x0=1.

## Lower point-height bound
Let Q be any rational point with primitive coordinates v_i and R=max|v_i|. The (H+1)^4 vectors a in {0,...,H}^4 have integer dot products a·v in an integer interval of length at most 4HR. If (H+1)^4>4HR+1, two dot products collide. Their difference is a nonzero relation with coefficients bounded by H, so after removing its gcd it defines an excluded plane containing Q. Hence (H+1)^4<=4HR+1 and R>=((H+1)^4-1)/(4H)>H³/4. As C<1218(H+1)^5 and H+1<=21H/20, this gives
    R > (1/4)(20/21)^3 (C/1218)^(3/5).
Unbounded H yields unbounded minimal point height, so this family cannot be represented by finitely many fixed equations of bounded C.

## Scope and extension
This is an elementary polynomial-height obstruction to coefficient-dependent banks if their plane coefficient radius grows too slowly, specifically if one attempts a universal bound o(C^(1/5)) for the smallest plane with a rational point. It does not rule out arbitrary PR bounds, and the source's supplied-point procedure remains unaffected. A sufficiently fast-growing coefficient-dependent bank could include a plane through P. The height of the smallest plane meeting X(Q) and the smallest actual rational point are different registers; the latter exponent follows from a separate pigeonhole argument.

Three relevant archive lenses (the source's marked Bézout is complementary):
- [Ferrers triprime antichains](https://github.com/eliottcassidy2000/math/commit/27c7649673b46b265476145366a9f014ed260681): a narrow arithmetic band forbids comparable labels; here the signed radix inequality prevents any bounded linear label from hitting P.
- [Gaussian Kraft correction](https://github.com/eliottcassidy2000/math/commit/8d4a02018554c45cab275739ca6c928b48462311): an exact digit register rather than a coarse height loss is critical; the base-B correction pays only order pB.
- [Countable Frobenius bit graph](https://github.com/eliottcassidy2000/math/commit/4bb5d9861cf5ae3a202c99df613eab1aa4d8bedb): avoiding all finite projections does not itself resolve an infinite object; here a single prime diagonal handles the prescribed finite bank simultaneously, with no assertion about the unrestricted search.
