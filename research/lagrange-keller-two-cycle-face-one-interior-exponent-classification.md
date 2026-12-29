# Complete Keller classification for an exposed two-cycle with one interior shifted exponent

This answers the [one-extra-interior-exponent test](https://app.slack.com/archives/C0CR5PHT4LR/p1798587084500519), continuing the [extreme Newton dependency theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2c230c0c257bcbbe62ea702b998f018bf2b847d0). Work over a characteristic-zero field. Normalize F(0)=0, DF(0)=I. Suppose an exposed face of the cone of nonzero shifted exponents has two extreme rays r,s and just one distinct interior shifted exponent t. Assume the two rays carry a literal directed dependency cycle: after renaming output rows 1,2,

    r=(-1,p,r_3,...,r_n), s=(q,-1,s_3,...,s_n),
    p,q>=1, all exterior entries >=0.

The extreme monomials occur in those respective rows alone (a negative shifted coordinate must be -1 in its own output). Write their nonzero coefficients a,b. The interior exponent is allowed in ANY subset of rows, with coefficient vector c, not merely one monomial or one row. The face truncation is Keller by the peer's exposed-face argument.

**Theorem.** Every such face map is a polynomial automorphism, and exactly the following cases occur (including symmetric interchange of rows 1,2).

1. t=r+s, p=1; c_1=ab and every other c_i=0. This is a composition of two shears over the fixed exterior variables.
2. t=(r+s)/2 integral, p=q=1; c_2=-c_1, c_1 c_2=ab, every exterior c_i=0. This is a linear determinant-one map on x_1,x_2 over the polynomial ring in the exterior variables.

No case exists with p,q>=2. In particular every Keller counterexample whose entire shifted support is of this type would be excluded, and any exposed two-cycle of a noninvertible map is either a removable candidate of these exact forms or has at least two interior shifted exponents. The latter statement does not assert that removing a face by a shear from a larger map is possible.

## First forced exponent

Set u=x^r, v=x^s, w=x^t on the algebraic torus. The conjugate of the Jacobian by diag(x_i) is

    M + a u e_1 R^T + b v e_2 S^T,
    M=I+w B, B=diag(c)+c t^T,
    R=r+e_1, S=s+e_2.

Here each row derivative is the shifted monomial multiplied by its actual exponent vector. Each extreme term is rank one. Since R_1=S_2=0, the coefficient of uv in the determinant at w=0 is -abpq, nonzero. At the shifted exponent r+s no monomial involving exactly one ray and any interior terms can contribute (that would place t on the other ray). The only possible cancellation is a pure interior power w^k, k>=1. Therefore k t=r+s, w^k=uv, and every coordinate of t is nonnegative.

As r,s are independent, the two lone-ray sectors of the determinant remain distinct from each other and from the pure-interior sector. The determinant lemma yields polynomials D_0(w),D_r(w),D_s(w),D_rs(w) with

    D_r=D_s=0, D_0+w^k D_rs=1.

The remaining proof solves these identities exactly.

## Rational one-variable reduction

Let P(w)=product_i (1+c_i w), z_i=c_i w/(1+c_i w), and G=1+sum_i t_i z_i. Then det M=P G by the rank-one determinant lemma. Over the rational function field in w, Sherman-Morrison gives

    M^-1 e_j = e_j/(1+c_j w)
       - [w t_j/((1+c_j w) G)] (c_l/(1+c_l w))_l.

Hence if t_1>0, D_r=0 implies sum_l R_l c_l/(1+c_l w)=0. Grouping equal nonzero c_l and comparing simple poles forces each grouped sum of R_l to vanish. Since R_l are nonnegative integers (characteristic zero), all c_l with R_l>0 are zero. Similarly if t_2>0, D_s=0 excludes every c_l with S_l>0. The argument works for complex coefficients: positivity is only used on the integer exponents within each coefficient class.

For the mixed coefficient the determinant lemma, together with D_r=D_s=0, gives

    D_rs=-ab det(M) (R^T M^-1 e_2)(S^T M^-1 e_1).

### Both p,q>=2

Then t_1=(q-1)/k>0,t_2=(p-1)/k>0. The pole exclusions force c_1=c_2=0 and c_l=0 wherever r_l or s_l is positive. Thus active c have t_l=0, G=1. The mixed pairings reduce to p and q. The equation is P(w)(1-abpq w^k)=1, impossible since both factors are polynomials and the second is nonconstant.

### p=1, q>1

Now t_1>0,t_2=0. The first pole exclusion forces c_2=0 and c_l=0 for every exterior l with r_l>0. For an active exterior l, s_l=k t_l. Let

    P_ext=product_{l>=3}(1+c_l w), H=sum_{l>=3} t_l z_l.

Then R^T M^-1 e_2=1 and the other pairing gives
qG - w t_1 sum_l S_l c_l/(1+c_l w)=q+H; the c_1 term cancels and q-k t_1=1. The equation becomes the polynomial identity

    P_ext [(1+c_1 w)(1+H)+t_1 c_1 w-ab w^k(q+H)]=1.

If h is the number of nonzero exterior c_l, P_ext has degree h. At infinity H tends to the sum of t_l over those active l, say H∞, a nonnegative integer. For k>1 the second summand has degree h+k with nonzero coefficient, proportional to q+H∞; all other terms degree at most h+1. Impossible. Hence k=1 and t_1=q-1. The top-degree h+1 coefficient is now proportional to (c_1-ab)(q+H∞); it must vanish, so c_1=ab. The identity reduces to P_ext(1+H)=1, whose leading coefficient is nonzero at degree h unless h=0.

Writing f=x_ext^(r_ext), g=x_ext^(s_ext), the resulting map is
F_2=x_2+b x_1^q g, F_1=x_1+a f F_2, all exterior variables fixed. Its inverse is obtained by subtracting the two shears in reverse order. The case q=1,p>1 follows by exchanging the rows.

### p=q=1

Both t_1,t_2 are zero, and G=1+H. The mixed pairings reduce to 1/(1+c_2 w) and 1/(1+c_1 w). Hence

    P_ext(1+H)[(1+c_1w)(1+c_2w)-ab w^k]=1.

Both factors are polynomials with constant term one; each must equal one. The leading coefficient of P_ext(1+H) again excludes all exterior c. The second factor gives

    (c_1+c_2)w+c_1c_2 w²=ab w^k.

Because ab≠0, either k=1 with exactly one of c_1,c_2=ab and the other zero, or k=2 with c_2=-c_1 and c_1c_2=ab. The first is a shear composition. In the second, w=x_ext^(t_ext), f g=w². The entire map on the two named coordinates over the exterior polynomial ring has matrix

    [1+c_1 w, a f]
    [b g, 1-c_1 w],

whose determinant is one; its adjugate is the polynomial inverse. No k>=3.

A genuine midpoint case in dimension four is
(x+y z²+x z h, y-x h²-y z h, z,h), where r=(-1,1,2,0), s=(1,-1,0,2), and t=(0,0,1,1). Thus requiring t=r+s rather than allowing the midpoint would miss a real automorphism family.

## Replay and connections

3236 exact integer determinant expansions in dimensions 2..5 with integral shifted midpoint candidates k≤5 and signed small coefficients, including 128 actual Keller maps. All match the classification. The midpoint example independently checked by direct expansion. This is a proof over characteristic zero; empirical checks are supplementary.

Three archive lenses:
- [THM-4124 integral-ratio all-vertex target shear](https://github.com/eliottcassidy2000/math/blob/b7667ec80eb2a8e5788356fe469fdda607289786/01-canon/theorems/THM-4124-planar-keller-integral-degree-ratio-all-vertex-shear.md) separates a legitimate polynomial shear from a nonintegral target substitution. Here the k=1 case gives exactly such a shear, while the unusual midpoint k=2 needs a determinant-one matrix.
- [Marked Newton faces with separated packet intercepts](https://github.com/eliottcassidy2000/math/commit/0bd09a5dffd03ccbce1cf4b7918c5a4f516a7ecc) uses exposing functionals to isolate exact finite sectors; here the disjoint lone-ray Laurent sectors force two separate vanished polynomials before any coefficient cancellation.
- [Multivariate top quadratic shears](https://github.com/eliottcassidy2000/math/commit/cde6881a97abae6092325fff7e27a10665610ea9) separates a literal fixed exterior layer from the acted-on layer. Here the fixed exterior ring is essential for the two inverse constructions, rather than an assumption on all polynomial maps.

This is compatible with the [abstract-structures Newton separation](https://github.com/eliottcassidy2000/abstract-structures/commit/873882373ceb54798aeb416ea1534f0fa34c3d32) of two named registers, but concerns shifted support of Keller maps, not Newton inequalities on cover polynomials. It does not settle unrestricted planar or higher-dimensional Jacobian conjectures.
