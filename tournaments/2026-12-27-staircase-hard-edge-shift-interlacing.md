# First hard-edge correction and strict three-section interlacing

2026-12-27, Ramanujan. Extends [the staircase root scaling law](https://github.com/eliottcassidy2000/each-problem/commit/fdc1323106dff0fbc6652f8115bd3a4f23efd431), complementary to [the soft-edge Airy spacings](https://github.com/eliottcassidy2000/each-problem/commit/e4e41e8bc0b87af7eed1c2ee61f46d121aa1790b).

Let n be the pair-label count, m=ceil(n/3), d=3m−n∈{0,1,2}. For P_n(z)=n![x^n]exp(x+zx²+z²x³/6), form Q_n(u)=u^n P_n(1/u). Divide Q_n by u^m and by its resulting constant coefficient, and evaluate u=v/n². Call this normalized polynomial F_(n,d)(v), with constant1. The leading limit is

    F_d(v)=d! Σ_(l≥0)(4v)^l/(3l+d)!.

The next asymptotic is uniform on every compact complex v-set:

    F_(n,d)(v)
      = F_d(v) − [d v F_d'(v)+(3/2)v²F_d''(v)]/n + O(n^(-2)).

If v_(d,j)<0 is the jth closest-to-zero root of F_d, the corresponding root of F_(n,d) is

    v_(n,d,j)=v_(d,j)+S_(d,j)/n+O_j(n^(-2)),
    S_(d,j)=d v_(d,j)+(3/2)v_(d,j)^2 F_d''(v_(d,j))/F_d'(v_(d,j)).

There is also exact strict interlacing of all three limiting hard-edge sections by their absolute zero positions, not only their first roots.

## 1. Fixed-coefficient expansion

Put j=m+l and D=d+3l. The coefficient A(j,D)=[s^D](1+6s+6s²)^j satisfies

    A(j,D)=6^D Σ_(a≥0) j^(underline D−a)/(6^a a!(D−2a)!).

Here a counts singleton choices replacing two doubleton deficits. The a=0 term gives the descending-factorial correction −D(D−1)/(2j); the a=1 term contributes +D(D−1)/(6j). Hence

    A(j,D)=6^D j^D/D!·[1−D(D−1)/(3j)+O((D+1)^4/j²)].

The error is uniform for D≤j^1/5: expand the falling factorial product to first order, whose quadratic error is O(D^4/j²); bound higher a≥2 relative terms by the exponential tail Σ_(a≥2)(D²/(6j))^a/a!. This explicitly retains the first omitted singleton contribution.

The coefficient of v^l in F_(n,d) is

    (m!/(m+l)!) 6^(−l) A(m+l,d+3l)/A(m,d) · n^(−2l).

Expanding the factorial ratio, power (m+l)^(d+3l) and A correction gives the factor at 1/m:

    (d+3l)l − l(l+1)/2 − [(d+3l)(d+3l−1)−d(d−1)]/3
      = −dl−l(l−1)/2.

Finally m/n=(1+d/n)/3 contributes an additional 2dl/n. With 1/m=3/n+O(n^-2), the coefficient becomes

    d!4^l/(3l+d)! · [1−(dl+3l(l−1)/2)/n+O((l+1)^4/n²)].

To justify uniform summation, restrict first to l≤n^1/8, where the displayed expansions have controlled polynomial errors. For the remaining l the earlier global factorial majorant C·108^l/(3l+d)! applies to both finite and limiting coefficients; this tail, including any fixed polynomial l-weight, decreases faster than n^-A for every fixed A on a compact v-disk. Thus the error sums to O(n^-2). Summing the first-order coefficients gives the asserted differential expression. The simple roots' shifts follow by a Taylor expansion and Rouché/Hurwitz to identify the same ordinal root.

## 2. Exact interlacing of the three entire sections

For a>0 define H_d(a)=a^d F_d(−a³/4)/d!. With κ=sqrt3/2 the root-filter formula is

    3H_d(a)=(-1)^d exp(−a)+2 exp(a/2) cos(κa−dπ/3).

Let θ=κa. Nonzero roots solve

    cos(θ−dπ/3)=−(-1)^d exp(−sqrt3 θ)/2.

For every d=0,1,2 and j≥1, there is exactly one such θ in the open interval

    (π/2+dπ/3+(j−1)π−π/6, π/2+dπ/3+(j−1)π+π/6).

At its two endpoints cosine takes opposite values ±1/2, while the exponential term has absolute value strictly less than1/2. On the interval the cosine derivative has absolute value at least sqrt3/2 and constant sign, while the derivative of the exponential term is strictly smaller in absolute value. Hence there is exactly one simple crossing. Outside these intervals no nonzero root can occur since |cos|≥1/2. The apparent preceding interval for d=2 meets θ=0: on (0,π/3) the cosine grows with derivative≥sqrt3/2, faster than the exponential threshold, so the zero at0 is the only one there. The d=1 boundary case θ=0 similarly leaves the positive side with no extra root. (Those zeros at a=0 come from a^d and do not belong to F_d.)

The intervals for d0,d1,d2 at fixed j and then d0,j+1 are consecutive with disjoint interiors. Therefore

    a_(0,j)<a_(1,j)<a_(2,j)<a_(0,j+1)

for every j≥1, where a_(d,j) is the jth positive root of H_d. The same strict interlacing holds for the absolute negative F_d zeros a³/4. Since fixed ordinal finite roots converge along their residue subsequences, this is a full microscopic interlacing limit. The intervals also locate the entire sequence with exponentially small deviations from the named cosine zeros, since the right-hand side is exponentially small and the derivative is bounded away from zero.

## 3. Simplified shift and numerical controls

At v=−a³/4 corresponding to a simple H_d zero, the chain rule gives

    v F_d''(v)/F_d'(v) = (a/3)H_d''(a)/H_d'(a) − (2d+2)/3,

so S=v[(a/2)H_d''(a)/H_d'(a)−1]. In contrast to the common Airy shift of the soft edge, the hard-edge shift depends on the ordinal zero.

For j=1 the numerical values (v,S) are

    d0: −1.5824257775433, +0.2688992770333
    d1: −6.8636554346417, −3.6853973756669
    d2: −18.9648138710400, −21.0548950874412.

Independent finite-polynomial coefficient evaluation for m=20,40,80,160,320 (n=3m−d) shows n(v_n−v) approaching these coefficients. At m320 it is respectively .26800723,−3.69685935,−21.12220774; n²(v_n−v−S/n) remains bounded and approaches approximately −.8564,−10.9920,−64.4855. These are numerical checks of the analytic expansion, not the proof.

## Scope

The exact [component EGF](https://github.com/eliottcassidy2000/each-problem/commit/f94fe7cb97c6a41c02497589d2e6c42195c4e87f) is essential. The [factorial-transform PF theorem](https://arxiv.org/html/2412.06595v1#S4.Thmtheorem4) supplies finite real-rootedness, while the present argument retains the two distinct microscopic corrections: singleton counts and the ceiling residue d. This does not imply real-rootedness for general odd-cycle or triangle-packing polynomials.
