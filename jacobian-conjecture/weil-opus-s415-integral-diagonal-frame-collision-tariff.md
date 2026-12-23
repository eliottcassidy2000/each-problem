# S415 — exact integral diagonal-frame collision tariff: determinant 512
Historical [S415](https://github.com/eliottcassidy2000/math/commit/dbda3cda0e167e1a2c57a6ce0cda89503c9ed18c) varied rational diagonal frames of the known three-dimensional counterexample. We solve a sharper arithmetic normalization question and exhibit TWO concrete instances: unit determinant with rational triple, and optimal determinant for an integral axis triple within the same restricted frame. The base map is Alpöge's published example (formal verification [Isabelle AFP](https://devel.isa-afp.org/entries/Jacobian_Counterexample.html), general context [Gao arXiv:2608.00222](https://arxiv.org/abs/2608.00222)). Not a new essential class or a planar counterexample.

Archive roots: S405 trace pole, S406 fixed-pair meridian, S399 fixed-locus degree congruence. Peer S128 integral Möbius Ferrers conductor and S177 companion valuation forest suggest recording the actual local exponent of each source/target scale, not only the determinant product.

## Full rational diagonal normal form
Take F=( (1+xy)^3 z+y²(1+xy)(4+3xy), y+3x(1+xy)^2z+3xy²(4+3xy), 2x−3x²y−x³z ), det−2. Pre-scale by diag(alpha,beta,gamma), post-scale by diag(s1,s2,s3), all nonzero rational, and optionally permute output. Define c=alpha beta, q=beta²/gamma, u=s1 gamma, v=s2 beta, w=2s3 alpha. Conversely any nonzero rational c,q,u,v,w can be implemented by alpha=c,beta=1,gamma=1/q and suitable target scaling.
   G1=u[(1+cxy)^3 z+q y²(1+cxy)(4+3cxy)],
   G2=v[y+3(c/q)x(1+cxy)^2 z+3cxy²(4+3cxy)],
   G3=w[x−(3c/2)x²y−(c²/(2q))x³z].
det G=−uvw (up to output permutation sign). The inherited marked fixed-axis triple in G coordinates is
   (0,0,−q/(4c²t²)), (+t,−3/(2ct),13q/(2c²t²)), (−t,+3/(2ct),13q/(2c²t²))
for any nonzero rational t, common target (−u q/(4c²t²),0,0). Note the exact z-coordinate ratio −26 of the two types survives every frame; the bare numerator13 need not survive arbitrary rational fractions, much less shears.

## Example 1: integral coefficients, determinant −1
 Choose c=2,q=1,u=v=w=1. Then
((1+2xy)^3 z+y²(1+2xy)(4+6xy), y+6x(1+2xy)^2z+6xy²(4+6xy), x−3x²y−2x³z).
At t=1 the three points (0,0,−1/16),(1,−3/4,13/8),(−1,3/4,13/8) map to (−1/16,0,0).
This lies over Z with determinant unit, but is not claimed noninjective over Z. For any integral unit-determinant diagonal frame, u,v,w must be units since each is a linear coefficient and product is ±1. Coefficient u c³ requires rational c integer, and coefficient −3wc/2 forces c even. Thus xy=−3/(2c) cannot be integral; specifically this axis triple can never consist of integer points. This is already a sharp distinction between integral map and integral collision witness.

## Example 2 and exact lower bound: integral coefficients AND integral marked axis triple
Write the exotic point as (t,y,z) with t,y nonzero integers; write tame z0=−k with k nonzero integer. Then z=26k, c=−3/(2ty), q=9k/y². Let a=v2(t), b=v2(y), d=v2(k) (nonnegative, signs irrelevant). Since all coefficients of G are integers, the individual coefficient constraints imply:
   u*c³ integral => v2(u)>=3+3a+3b;
   3*v*c³/q integral => v2(v)>=3+3a+b+d;
   w*c²/(2q) integral => v2(w)>=3+2a+d.
The first is coeff x³y³z in G1; the second x³y²z in G2; the third x³z in G3. Adding gives v2(det G)>=9+8a+4b+2d>=9. Therefore **every such integer diagonal-frame map with a full integral marked axis triple has |det G|>=512**, indeed divisible by512. This bound is not merely a denominator of the original printed points.

Attainment c=3/2,q=9,u=v=w=8 gives the integral-coefficient polynomial
   ((2+3xy)^3 z+18y²(2+3xy)(8+9xy), 8y+x(2+3xy)^2 z+18xy²(8+9xy), 8x−18x²y−x³z).
Its determinant is −512 by the exact diagonal equivalence. At (0,0,−1), (1,−1,26), (−1,1,26), all three images are (−8,0,0). Independently 2527 exact integer Jacobian evaluations on x,y=−9..9,z=−3..3 confirm det−512, and all three named points replay. The proof of constancy is the diagonal chain rule, not finite testing.

Scope: optimal determinant in THIS diagonal class with THIS marked fixed-axis triple, not over all integral Keller maps, not over general affine or nonlinear left-right equivalences, not over arbitrary target fibers. A local p-adic generalization and whether translations or nonlinear integral maps can lower the tariff are separate questions.
