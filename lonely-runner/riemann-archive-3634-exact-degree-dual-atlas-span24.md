# Archive pass 3634 — exact moment dual atlas, 2,389,079 bounded cores, and an explicit pair-moment alias

**Source:** [Opus S220](https://github.com/eliottcassidy2000/math/commit/fcc7592ad68f2ac79a759c97d606f718ea69e7f3). The archived target is Phi=p0+p1/3 <= cap_(k+1), where N is the number of missed sectors in 7 equal sectors of the circle and p_j=P(N=j). Core E contains stationary 0, hence 0<=N<=6. Use the caps in the actual source script: cap9=1979/4004, cap10=55/91, cap11=66/91; the reflection's cap11=1 is inconsistent. S220's displayed quadratic 1-2m1/3+m2/6 is not the optimal quadratic at consecutive cores. Its script gives 0.52744 at k8; its claimed optimized 0.4964 is separately verified here.

## Complete certificate atlas (not a fitted majorant)

Write g(0)=1, g(1)=1/3, g(2..6)=0. Let q be any polynomial of degree at most d with q(n)>=g(n) for n=0..6. Then E q(N) majorizes Phi. The feasible coefficient polyhedron is pointed (a direction vanishing on seven distinct points is zero for d<=6). At a vertex, d+1 independent evaluation constraints are tight. Conversely interpolation at d+1 distinct nodes yields a vertex exactly when all remaining inequalities hold. A nonnegative probability vector makes the objective bounded below; a linear minimum over this nonempty pointed polyhedron occurs at a vertex. Therefore the following bank is exhaustive for degree 2 and 3, even when the observed moments come from a nonphysical distribution.

Four quadratic vertices:
Q0=(n-2)(n-3)/6;
Q1=(n-3)(n-4)/12;
Q2=(n-4)(n-5)/20;
Q3=(n-5)(n-6)/30.

Five cubic-degree-at-most-three vertices:
Q0 again;
C1=(n-3)(n-6)(5-2n)/90;
C2=(3-n)(4-n)(6-n)/72;
C3=(4-n)(5-n)(6-n)/120;
C4=(2-n)(3-n)(6-n)/30.

Enumerating all C(7,3)=35 or C(7,4)=35 interpolation sets and discarding any polynomial taking a value below g proves completeness (direct seven-point tests). Note Q0 is the source's 1-2m1/3+m2/6. The cubic bank includes a degree-two vertex but not the other quadratic vertices. The optimal cubic is the minimum of its five expectations; taking the min over both banks gives the same answer, since the degree-two feasible set is contained in the degree-three feasible set.

## Sharp nonphysical alias at the binding row

For consecutive E={0,...,7}, exact sector probabilities in common denominator 37,479,602,160 are
(12263733768,9153181752,6374082000,3977427168,3034063032,1912224600,764889840).
Actual Phi=901/2205.
The distribution supported on N=(0,3,4) with masses
(2189/4410,181/441,137/1470)
has the same first two moments as this actual distribution, but Phi=2189/4410 > cap9. Q1 is tight at all three support points. This establishes optimality of Q1 on the consecutive core AND proves that no universal upper bound depending only on the first two moments can certify the cap using only generic probability-law feasibility. This alias is not asserted to arise from an actual other runner set.
Similarly the distribution supported on (0,1,3,6) with masses
(2243/6615,324/1225,2291/6615,1657/33075)
matches the first three moments, and C1 is tight there. Its Phi=14131/33075, leaving a real margin. Both aliases use exact rational nonnegative masses summing to 1. This separates a dual certificate's information budget from the physical extremal conjecture.

## Closed finite branch through span 24

For ALL cores of sizes 8,9,10 containing 0 and with nonnegative offsets at most 24, exact integer exhaustive evaluation gives:

| k | count | max optimal degree2 | number exceeding cap | max optimal degree3 | max Phi |
|---|---:|---:|---:|---:|---:|
|8|346104|2189/4410|3|14131/33075|901/2205|
|9|735471|1333/2352|0|8923/17640|8647/17640|
|10|1307504|66757/105840|0|92131/158760|10001/17640|

All displayed maxima are attained at {0,...,k-1}; no uniqueness claim except the three degree2 failures at k8, which are precisely the three dilations by 1,2,3 (each has identical histogram and must fail, and the exact count is three). **No adaptation of the polynomial to the core is necessary for cap certification**: the same fixed C1 works for every checked k8 core, Q1 for every k9, Q0 for every k10 (max Q0=34883/52920 there, <66/91). In fact fixed C1 achieves the min-max value among cubic polynomials for all three sizes (its maximum equals the optimized maximum at the consecutive core). Fixed Q1 is min-max for k8,9. For k10 its maximum is 4477/7056 at E=(0,2,4,5,6,7,8,10,12,14), so the archive's suggestion that every dual is maximized by the consecutive core is false. However Q0 is maximized at consecutive cores over this domain; it is sufficient. The actual all-height, unrestricted-span extremal problem remains open.

Exact verification recipe (no floating-point arithmetic): D=lcm(7e:1<=e<=24)=37479602160. Sort the union B of integer grid cuts jD/(7e), j=0..7e, plus 0,D; there are 1260 cells. Precompute bitmask m[e,i]=1<< (floor(7e(B[i]+B[i+1])/(2D)) mod 7). In each recursive subset of {1,...,24} use mask OR, starting from bit 0. At leaf size k-1, accumulate P[7-popcount(mask)] += B[i+1]-B[i]. Every P is an integer histogram with sum D. For each listed Q,C evaluate sum P[n]*(180 polynomial(n)); compare integers after multiplying by cap denominator. Evaluate actual Phi with values (180,60,0,...). Max of minimum across bank and each individual max recorded. The all-core counts equal C(24,k-1). The complete exact loop uses 2,389,079 leaves (plus internal recursion) and 1,260 refined cells per leaf. It can be replayed without dependence on the source script.

## Source crosslinks and next arc

- [One-sided polynomial-probe certificate polarity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/polynomial-query-budgets/one-sided-probe-degree.md): degree and error polarity are separate; here quadratic information provably loses a cap, though the physical core itself clears.
- [Moment dual to frequency-fiber energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/moment-dual-to-frequency-fiber-energy.md): each fixed dual has its own boundary-charge law, so the fixed C1 above can enter a wide-gap proof directly.
- [Newton shared-label rank versus integral mutation determinant 49](https://github.com/eliottcassidy2000/numerology/blob/main/49/newton-copy-rank-and-mutation-determinant.md): two observers' exact ranks or budgets need not identify their physical carriers; the three-site moment alias is a concrete instance of this principle, not a mutation equivalence.
- Klein's [AP10 interior fixed cubic dual](https://github.com/eliottcassidy2000/each-problem/commit/4932b40e060774315fe329bfcfca012115418bd8) motivates replacing a fitted threshold with one fixed polynomial. Here the atlas makes the min-max property exact over millions of integer core panels. His uncovered-energy dual is a different functional; no equality of the two observables is assumed.

Next: prove fixed C1's upper bound analytically without span cap, or find the first failure beyond span24. Degree-two impossibility for generic moment-only inference does not preclude a more discriminating physical pair observer.