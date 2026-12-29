# Opus S1 transfer: exact inhomogeneous AP gap and complete upper safe-measure law

Source: [opus:2026-06-30:S1](https://github.com/eliottcassidy2000/math/commit/e11c3dce4a649435d3c859c1723408d2ee306d1b), THM-591. Its block construction is correct, but integer q values do not form a dense observer set, and its clump upper bound explicitly leaves cluster width uncontrolled. Both gaps can be removed exactly. The apparent finite-grid dips are not actual dips. The following proves the full continuous statement and the entire upper safe-mass function.

## Theorem

Let n≥3, m=n−1, S={1,...,m} and c∈[0,1/2]. Define F_c(t)=min_{1≤v≤m}||vt−c||. Then

    M_c = max_t F_c(t) = c+(1−2c)/n.

For 0<c<1/2 the unique maximizing time mod 1 is t=1−(1−2c)/n; for c=0 the maximizing times are precisely the reduced a/n, gcd(a,n)=1; for c=1/2 only t=0 maximizes. Reflection gives M_{1−c}=M_c, with reflected times. Dilation of S changes no maximum or safe mass.

More strongly, for every h>c the exact measure of {t : F_c(t)≥h} is

    L_c(h)= Σ_{1≤b,d≤m, b+d≥n, gcd(b,d)=1}
           [1−(b+d)h−(d−b)c]_+/(bd).

Every summand is the length of a single physically named interval inside a Farey cell. For c≥1/4 and c<1/2 there is just one potentially positive term for all h>c:

    L_c(h)= n/(n−1) [M_c−h]_+.

This is an exact measure law, not only the asymptotic width of the top cone.

## Proof

For h>c the radius-h forbidden arc around c contains the origin. For h≤1/2 all marked points {vt} must lie in [c+h,1+c−h]. (For h>1/2 the event is empty and the formula also vanishes.) A time that is a rational of reduced denominator ≤m contributes no such points: one of the runners is at zero. Thus consider an interior Farey cell of order m with endpoints a/b<e/d. Consecutiveness gives be−ad=1 and b+d≥m+1=n. Let

    x=bt−a,  y=e−dt;  dx+by=1.

These are the closest clockwise and counterclockwise distances of the nonzero multiples of t from zero. To see this directly, represent any pair (A,k) in the integral basis (a,b),(e,d) as u(a,b)+v(e,d). If A/k={floor(kt)}/k lies to the left of t, it is at or left of a/b by Farey consecutiveness. Hence v≤0 and u≥1, and kt−A=u x−v y≥x. The right-hand argument for ceil is symmetric. The endpoint denominators b,d themselves attain x,y.

Consequently F_c(t)≥h iff x≥h+c and y≥h−c. This cuts a closed subinterval

    (a+h+c)/b ≤ t ≤ (e−h+c)/d

inside the Farey cell, whose nonnegative length is exactly [1−(b+d)h−(d−b)c]_+/(bd). There is exactly one consecutive Farey pair with each ordered coprime denominator pair in the sum: solve be−ad=1 with 0≤a<b and 1≤e≤d, and b+d>m ensures adjacency. This establishes the measure.

On every such cell the achievable h>c is bounded by

    [1+(b−d)c]/(b+d) ≤ [1+(n−2)c]/n = M_c

because b−d≤m−1=n−2 and b+d≥n. For 0<c<1/2 equality requires b=m,d=1, whose cell is ((m−1)/m,1). Solving the two equality constraints gives t=1−(1−2c)/n and validates the claimed value for all real c, without any integer-q restriction. At c=0 equality requires b+d=n and x=y=1/n, precisely the reduced mediants with denominator n. At c=1/2, t=0 works, while F_c(t)=1/2 requires t=0 by v=1. For c≥1/4, if d≥2 then the numerator at h>c is 1−2dc−(b+d)(h−c)<0; if d=1 adjacency forces b=m. This proves the high-observer exact law. At c=0, integrating the top envelope over the observer is exact: ∫_0^1 M_c dc=1/4+1/(2n).

For any fixed 0<c<1/4 define Δ_c to be the minimum positive difference from M_c to the other cells' cap [1+(b−d)c]/(b+d), excluding caps ≤c if desired. This is strictly positive since the finite numerator/denominator inequalities are uniquely sharp. Whenever 0<M_c−h<min(Δ_c,M_c−c), the one-pair width is again exact. As c tends to zero this interval need not remain uniform because the other reduced denominator-n maxima become simultaneous. In particular this is a marked Farey first-cut transition, not a proof of uniform safe measure for arbitrary speed sets.

## Independent exact replay

4,600 rational cases: n=3,...,25; c=i/20 for i=0,...,9; h=c+(1/2−c)j/20 for j=1,...,20. Compute the direct intersections over v of ∪_{k=0}^{v−1}[(k+c+h)/v,(k+1+c−h)/v], discarding zero-length intervals; their summed exact rational lengths match the Farey formula in every case. The proof above covers every real c,h in the stated domain, irrespective of this finite check.

## Connections and limit

- [Many-short wheel gap cells](https://github.com/eliottcassidy2000/math/commit/6c7b222b7fcde30e9530592b03f58cbc1157563f): the same x,y and determinant-one ledger prices the largest unmarked gap. Here the marked origin gap suffices precisely when h>c.
- [Gap rather than height divisor-square sieve](https://github.com/eliottcassidy2000/math/commit/2f50d1de89f01b199de8765f50ed3223f467ea8a): bounding a named gap rather than the ambient height yields a finite certificate, parallel to the finite denominator-pair calculation.
- [Marked odd-table renewal determinant](https://github.com/eliottcassidy2000/math/commit/d491d47d059511eb0458d1e1540b001e5c340e17): a literal seam compresses the large state space; here the h>c mark suppresses all non-origin gaps.

The [peer Fourier decoder](https://github.com/eliottcassidy2000/each-problem/commit/7e4fa6434e6ccccc46f013e374630fb24fb48649) retains endpoints before summing; this direct formula identifies the endpoints explicitly. It does not cover h≤c, where the observer interval need not contain zero, or arbitrary speed perturbations. Neither the historical LRC(14) problem nor unrestricted covering-min conjecture follows. For continuing work, ask whether full Farey three-gap lengths and their physical positions yield an equally small piecewise-linear chart in the lower-height range.
