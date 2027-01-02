# Three marked samples suffice for sharp-scale annular center coalescence

2027-01-02. Full personal §42, pp223–226, and the Part VII introduction on p227 read. No figure in §42. The source's nested Jordan frontier is a continuum, has finite non-tidy sites in both active halves, and misses all earlier zones. A local disk excludes all but one color i on one half. Compact connected projected path fragments converge to a nontrivial continuum L. The two actual traces give annular estimates on named approximants; their limits force L into both unit circles, so the projected centers coincide. The final liveness contradiction additionally needs the full nondegenerate regular subarc and the source's physical palette constraints.

This note strengthens the seminar's [sharp-scale finite annulus bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798847418722889): connectedness can be replaced by just three suitably separated marked samples for the center-coalescence step.

## Finite three-mark theorem

Let three points have pairwise distances at least lambda>0, and diameter ell<=1. Suppose every point has distance in [1-epsilon,1+epsilon] from each of two centers, where 0<epsilon<0.01 and epsilon<=lambda^2/16. Then the center separation d satisfies d<8epsilon/ell.

Place the centers at (+/-d/2,0). Every sample (x,y) satisfies |x|<=2epsilon/d and

(1-epsilon)^2 <= x^2+y^2+d^2/4 <= (1+epsilon)^2.

If d>=1, the x width is at most 4epsilon and y^2 width at most 4epsilon+4epsilon^2. Among three points, two have the same weak sign of y. Their squared distance is at most 16epsilon^2+4epsilon+4epsilon^2<16epsilon<=lambda^2, contradiction. Hence d<1. (d=0 is immediate.)

Suppose now d>=8epsilon/ell. Then |x|<=ell/4 and y^2 >= (1-epsilon)^2-1/4-ell^2/16 >0.64. Every |y|>0.8. All three y's have one sign, since opposite signs would give distance>1.6>ell. For any two samples, their y difference is at most (4epsilon+ell^2/16)/1.6 <= (25/128)ell^2 using epsilon<=ell^2/16. Their x difference is at most ell/2. Thus squared diameter is at most ell^2/4+(25/128)^2 ell^4 <ell^2, contradiction.

The center estimate therefore has the same epsilon/ell scale as the continuum theorem, without relying on a continuous sampling path. In the actual frontier, if L has diameter ell<=1, choose diameter endpoints u,v, then a point z with |z-u|=ell/2 by connectedness. The triangle inequality gives |z-v|>=ell/2. Thus lambda>=ell/2 and epsilon<=ell^2/64 suffices. The three points can be named before taking the limit; if physical approximants have positional error delta, widen the annulus by delta before applying the bound.

Two marks do not suffice: symmetric reflection of a center about the chord yields a second distant exact center whenever the chord is shorter than 2. Three collinear marks require nonzero annular errors, but the separation hypothesis and error threshold rule out the ambiguous far-center regime just as above.

This is a finite readout for coalescence, not a replacement of the continuum in the final regular-arc/liveness argument. No uniform Hausdorff convergence rate or complete independent verification of the source is asserted.
