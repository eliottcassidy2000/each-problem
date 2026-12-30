# Reciprocal cusp as an exact arithmetic Green kernel: sharp Tauberian limitation

Source [S394 hyperbola/triangle counterterm](https://github.com/eliottcassidy2000/math/commit/b3072e26ec194b654ea54ccd9bf7e8c59b0d9765): p(x)=min(x,1/x) is the one-sided cancellation of a reciprocal pole. We extend the same kernel to the Gauss circle and Dirichlet divisor summatory functions and identify exactly the extra local mark needed to recover a Hardy-scale bound.

## Exact Green identity

For alpha>1, put K_alpha(e^u)=exp(-alpha|u|), i.e. min(x,x^-1)^alpha. It is reciprocal invariant, with Mellin transform 2alpha/(alpha²-s²) on |Re(s)|<alpha. In distribution form

    (alpha² - d²/du²) K_alpha(e^u) = 2alpha delta_0.

For nonnegative coefficients a_j with A(X)=sum_{j<=X} a_j = O(X log(2+X)), define

    F(X)=sum_{j>=1} a_j min(j/X,X/j)^alpha.

The series converges. Writing u=log X and D=d/du, we have the exact distributional identity

    (alpha²-D²) F(e^u) = 2alpha sum_j a_j delta_(log j).

Thus the derivative has a downward jump of exactly 2alpha a_j at each marked integer. Integrating from minus infinity (where both F and its derivative decay) gives an exact inverse, with right derivative to include the endpoint atom:

    A(e^u) = (alpha/2) integral_{-infty}^u F(e^v) dv - (1/(2alpha)) D_+F(e^u).

This is the reciprocal-cusp counterpart of the signed jump lattice: the function and its named first derivative, not just its mean mass, determine the arithmetic summatory function.

## Circle and divisor main terms

For the background A_0(X)=C X log X+D_0 X (possibly C=0), smooth it using the same Stieltjes transform (signed density on (0,infty)). Put B=2alpha/(alpha²-1), B'=4alpha/(alpha²-1)². Then

    F_0(X)=X[B(C log X+C+D_0)+C B'].

Indeed integrate in log-coordinate x=e^u with the density e^v(C v+C+D_0); the two kernel integrals are B and the derivative B' of 2alpha/(alpha²-beta²) at beta=1.

For the lattice-point count with X equal to squared radius, A_0=pi X (the origin is a harmless constant), so F_0=pi B X. For the divisor function A_0=X log X+(2gamma-1)X, F_0=B X(log X+2gamma)+B'X. These are literal shared kernel identities, not a claim that the two unsmoothed discrepancies coincide.

## What a smoothed Hardy bound transfers, and what it does not

For 0<theta<1, A(X)-A_0(X)=O(X^theta) implies F(X)-F_0(X)=O(X^theta), by integration by parts: the derivative of the log cusp is bounded by alpha exp(-alpha|u-v|), integrable against exp(theta v). The part at X<1 causes no problem since A_0 decays there. If both F-F_0 and its right log derivative have the same O(X^theta) bound, the exact inverse above transfers the bound back to A-A_0.

But from only F-F_0=O(X^theta), nonnegativity alone gives the weaker bound

    A(X)-A_0(X) = O(X^((1+theta)/2) sqrt(log(2+X))),

with no square-root log loss when C=0. Here is the direct proof. Let R(u)=F(e^u)-F_0(e^u). Distributionally R''=alpha²R+2alpha A_0'(e^u) e^u - 2alpha sum a_j delta_(log j), where A_0' denotes derivative in X. Thus on [u-1,u+1], R'' is bounded ABOVE by L=O(e^u(1+u)), or O(e^u) when C=0. The function R(v)-L(v-u)²/2 is concave locally, giving upper/lower one-sided derivative bounds from left/right secants. Consequently

    |D_+R(u)| <= O(e^(theta u)/h + L h),   0<h<=1.

Choose h=e^((theta-1)u/2)/sqrt(1+u), or without the square root for C=0; substitute in the exact inverse (the integral of R is O(e^(theta u))). This proves the stated bound. A small smooth discrepancy alone cannot be substituted into a sharp unsmoothed estimate.

## Sharp obstruction for generic nonnegative integer data

The exponent loss in the C=0 case is real, even for integer coefficients. Start with a_j=1 and background A_0=X. At widely separated X_l=4^l set L_l=floor(X_l^((1+theta)/2)). For the first L_l successive integer coefficients starting at X_l, set a_j=2; for the next L_l, set a_j=0. Outside these disjoint blocks keep 1. Ignore finitely many small l so all blocks are disjoint.

The difference A(X)-floor(X) is then a triangular (staircase) hump of height L_l inside each block and zero outside. At each peak it is at least a constant times X_l^((1+theta)/2), so no better exponent holds globally.

On the other hand Stieltjes integration by parts bounds the smoothed contribution of each block by a constant times

    (L_l²/X_l) * exp(-alpha |log(X/X_l)|).

Indeed the hump height is <=L_l, its support in log-coordinate has length O(L_l/X_l), and the kernel derivative on that support is bounded by a constant times the displayed exponential. The product L_l²/X_l is O(X_l^theta). Summing this geometric sequence weighted by the exponential cusp yields O(X^theta) for alpha>theta. The background floor count differs from X by O(1), whose smoothed contribution is O(1). Therefore the smoothed error bound really holds even while the unsmoothed error attains the upper exponent.

This explicitly isolates the missing local derivative information for the circle/divisor direction. For example a cusp-smoothed O(X^1/4) error alone can only force the generic O(X^5/8) unsmoothed exponent. The construction is synthetic, not a claim that r_2 or d has such humps, and neither Hardy nor a zero-free-region statement is proved. It demonstrates why stable logarithmic renormalization or a multiplicative Mellin identity must retain a marked endpoint/variation theorem to yield an actual arithmetic discrepancy.
