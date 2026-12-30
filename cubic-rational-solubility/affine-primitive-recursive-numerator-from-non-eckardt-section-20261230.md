# Primitive-recursive affine witness height from a smooth 18-variable leading section

**Updated source audit (30 Dec 2026):** Bernert, [Theorem 4](https://arxiv.org/pdf/2310.02039), identifies a computational mistake in the older Browning–Dietmann–Elliott numerical bound cited below, and supplies a stronger 14-variable bound. The explicit tangent geometry remains valid; use the [Bernert–Kollár replacement](https://github.com/eliottcassidy2000/each-problem/commit/2e3a4167c58d0c3bb3a02db89869881b3db025fe) for corrected constants and improved 14-reduced-variable/15-smooth-leading cutoffs. The original numerical BDE exponent below is historical and should not be relied upon.

Let f be a rational polynomial of degree exactly three, let F be its homogenization with integer coefficients, and let C(X)=F(X,0) be its leading cubic. Suppose C admits a smooth 18-variable rational linear section. Then f has a rational solution, and a primitive-recursive function of f bounds the integral projective coordinates of a solution with nonzero homogenizing coordinate. This strengthens the [earlier denominator-only theorem](https://github.com/eliottcassidy2000/each-problem/blob/7caf126c32eee9c6c72b299771e386dec9d95405/cubic-rational-solubility/affine-leading-cubic-fixed-denominator-smooth-section-20261230.md) on a smaller smooth-section class. In particular, if n≥18 and the projective singular dimension s of C satisfies n−s≥19, with s=−1 for smooth C, this gives an unconditional primitive-recursive positive algorithm. No smoothness assumption on F is made.

The argument combines a uniform least-zero theorem for *homogeneous* cubics and an elementary tangent construction off the marked hyperplane. It does not assume the affine circle-method error constants are uniformly effective.

## 1. A finite exceptional locus

Work first in exactly 18 leading variables. Write X={C=0} in projective 17-space, assumed smooth. For P in X write g=gradient C(P), H_C=Hessian C(P), and let E consist of points where the symmetric bilinear form defined by H_C vanishes on the whole affine tangent hyperplane T_P={w:g·w=0}. This is the locus of points with identically vanishing tangent quadratic term.

The Gauss map of X is the morphism given by the partial derivatives of C; smoothness ensures no common base point. Its pullback of O(1) is O_X(2). This ample line bundle has positive degree on every projective integral curve, so the morphism has finite fibers. The differential of the Gauss map sends a tangent vector w to H_C(P)w modulo the line spanned by g. If P is in E, H_C(P)w annihilates T_P and is a multiple of g, so that differential vanishes. A positive-dimensional irreducible component of E would contain a curve on which the differential vanishes identically, forcing a constant map in characteristic zero. This contradicts finiteness of the fibers. Therefore E is finite.

The equations defining E are C=0 and, for all i,j,k,
```
(g_k e_i−g_i e_k)^T H_C(P) (g_k e_j−g_j e_k)=0 .
```
They have degree at most five in P, and at any smooth point a nonzero g_k makes the listed vectors span its tangent hyperplane. Multiplying the cubic by all degree-two monomials if needed makes the common zero set an intersection of quintics. The standard projective Bézout degree bound is |E|≤5^17: take 17 generic linear combinations of the quintics, successively cutting each positive-dimensional component outside the finite common base locus, and apply Bézout to the resulting zero-dimensional intersection. This bound does not presume that E is reduced.

## 2. Make the homogeneous least-zero theorem avoid E

Set T=17·5^17. The T+1 projective hyperplanes
```
x_1 + t x_2 + ... + t^17 x_18 = 0,  t=0,...,T
```
cannot each meet E: a fixed geometric point makes a nonzero degree-at-most-17 polynomial in t, so lies in at most 17 of these hyperplanes. At least one of the hyperplanes therefore avoids E, and each hyperplane has a rational basis in which the section is an arbitrary homogeneous cubic in 17 variables.

If all these sections are tried, one yielding a nonzero rational P outside E is guaranteed by [Browning–Dietmann–Elliott, Least zero of a cubic form, Theorem 2](https://arxiv.org/pdf/0907.5261). This theorem gives a least nontrivial integral zero at height at most c H_section^360000 with an effective absolute constant c, and applies without a nonsingularity hypothesis on the section. The statement is for 17 variables inclusively: their proof explicitly sets the dimension to exactly 17.

For coefficient height H≥1 of F, set L=18(1+T)^17 and H'=1140 H L³. Substituting x_1=−Σ_(i≥2) t^(i−1) x_i bounds the coefficient height of a section by H' (there are binom(20,3)=1140 leading cubic monomials). Choose a fixed integer K at least the effective absolute constant c of the theorem and set B=L K(H')^360000. A bounded search over all integer P of height≤B satisfying C(P)=0 and the explicit E-test finds a suitable P. It need not identify which hyperplane avoided E. We have not extracted a numerical K from the analytic paper's effective constants; the claimed primitive-recursive function exists with this single fixed natural parameter, independent of the input. No unbounded computation of K as a function of f is involved.

## 3. Lift the tangent point into the affine chart

Embed P as (P,0). Let k be an index with g_k≠0, set h=∂_Z F(P,0), and put
```
W = (−h e_k + Σ_(i≠k) λ_i (g_k e_i−g_i e_k), g_k),
   λ_i ∈ {0,1,2}.
```
Then ∇F(P,0)·W=0 and W_Z=g_k≠0. By homogeneity,
```
F(W+t(P,0)) = F(W) + t A,
A = ∇F(W)·(P,0).
```
The cubic term is zero and the coefficient of t² is the tangent condition. The homogeneous quadratic part of A as a polynomial in λ is half the leading Hessian bilinear form restricted to T_P, in the listed basis. Since P∉E it is nonzero. (Over characteristic zero a symmetric bilinear form is zero exactly when its quadratic form is zero.) Hence the grid {0,1,2}^17 contains a choice with A≠0, by the univariate degree bound successively in each variable. This yields the actual integral projective point
```
R = A W − F(W)(P,0),  R_Z=A g_k≠0, F(R)=0 .
```

For an explicit common coordinate bound, there are binom(21,3)=1330 homogeneous degree-three monomials in 19 variables. Set G=3990 H B², W_*=35G. Then each g_i and h has magnitude≤G; every coordinate of W has magnitude≤W_*. Also |F(W)|≤1330 H W_*³ and |A|≤3990 H W_*² B (sum the degree-three multipliers over monomials). Thus
```
||R||_infty ≤ 5320 H W_*³ B.
```
Division by the nonzero coordinate R_Z gives a rational solution. The order of operations is bounded: enumerate P within its PR box, test the finite E-equations, then test the fixed tangent grid. Alternatively enumerate projective R in the final PR box and test both equations F(R)=0 and R_Z≠0. The box controls both numerators and a common denominator; the PR dependence on H is polynomial with a large fixed exponent and fixed constant K.

## 4. Extend the section test to arbitrary arity

As in the denominator-only theorem, the full-row-rank Macaulay test on the 18-variable restriction C(AU) detects a smooth section. The gradient quadrics in 18 variables generate all degree-19 monomials when smooth, by the regular sequence Hilbert series (1+t)^18. The Macaulay row count is R_0=binom(36,19) and every matrix entry is a polynomial in A of degree at most three. If any smooth rational section exists, one maximal minor is a nonzero polynomial in A of degree at most 3R_0. Therefore a smooth section is found within the integer grid {0,...,3R_0}^(18n). Non-injective A would produce a projective singular point, so every successful section is injective.

When n−dim Sing(C)≥19, Bertini gives such a smooth 17-plane section, avoiding the singular locus by dimension and meeting the smooth locus transversally. This is also immediate for n=18 and smooth C, by the identity section. Apply the preceding bound to the coefficients of f(AU), then multiply the 18 numerators by A; the height grows by at most 18·max(1,||A||_infty). All bounds and computations are primitive recursive in n and the original coefficients. Failure of the smooth-section test is not evidence of insolubility.

This is an unconditional partial witness theorem for affine cubics. It uses a homogeneous height theorem only in fixed dimension and an explicit algebraic transfer to the affine open; it does not give a primitive-recursive proof of the full rational-solubility decision problem or of the missing low-rank/singular classes.
