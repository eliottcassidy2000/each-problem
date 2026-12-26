# Transfer 1691 — Exact Farey micro-staircase cell count and last failed sampling denominator

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60020 and the archived lonely_runner_k13_microstaircase_s363.py. Write m=n−1, n≥3. The full patterns b_i=floor(n frac(iα)), i=1..m, are the n translated copies of the Farey cells of order m, scaled by 1/n.

Indeed write α=(j+t)/n, 0≤j<n, 0≤t<1. Then b_i=(ij+floor(it)) mod n. Every event is at a Farey rational of order m in t, and each successive cell changes at least one bin. Within one j the floors are nondecreasing and each varies by at most i−1<n, so the entire cell pattern never repeats. Across j the first bin pins j. Thus the number of distinct patterns is exactly n Σ_{q≤m} φ(q), with φ(1)=1. Widths are 1/(n b d) for consecutive Farey denominators b,d. The smallest equals 1/[n m(m−1)] (the adjacent denominator pair m,m−1 occurs in both directions). The largest equals 1/(nm).

## Exact final missing grid denominator
Let A=n(n−1)(n−2), and r0=n−1 for even n, n−2 for odd n. Then the last positive integer sampling denominator p for which some half-open pattern cell has no α=k/p is exactly A−r0. Every larger p hits all cells.

For p≥A all cell widths are at least 1/p, so coverage holds. For p=A−r with 1≤r≤r0, any cell whose Farey denominators are not {m,m−1} has b d≤m(m−2), or smaller; its reciprocal width at most n m(m−2)<A−r. Hence only the narrowest cells matter. Write one as [l,h), with Al=L integral and Ah=L+1. The p-grid misses it iff ceil(pl)≥ph, equivalently floor(rl)+1≤rh, i.e. an r-grid rational lies in (l,h]. No interior rational with denominator r≤m is possible: after the rescaling nα−j its reduced denominator is at most r and a strictly interior point would contradict Farey adjacency of order m. Thus only the right endpoint h=(jd+c)/(nd) can be hit. Its reduced denominator is nd/gcd(jd+c,n), at least d. For d=m, gcd(d,n)=1, there is a j making jd+c divisible by n and denominator then m. For d=m−1=n−2, this is possible iff gcd(n,d)|c, and since c is coprime to d, iff n odd. If n even, d=n−2 cannot achieve denominator d, and every reduced denominator is at least 2d≥m (n≥4). Both directions of the extremal Farey pair occur. Thus the least possible r of a right-endpoint hit is r0, proving both the final failure and the strict upper guarantee.

This concerns grid coverage of every microcell, not whether a specific obstruction vector requires all cells or whether any actual lonely-runner instance lifts to the abstract cells.

## Exact census
By testing each p≤A with ceil(p·l)<p·h on every cell, the first and last failures / prime coverage values are:
[
  {
    "n": 10,
    "cells": 280,
    "cap": 720,
    "first": 430,
    "last": 711,
    "firstp": 673,
    "lastp": 677
  },
  {
    "n": 14,
    "cells": 812,
    "cap": 2184,
    "first": 1414,
    "last": 2171,
    "firstp": 2053,
    "lastp": 2111
  },
  {
    "n": 15,
    "cells": 960,
    "cap": 2730,
    "first": 1665,
    "last": 2717,
    "firstp": 2617,
    "lastp": 2689
  },
  {
    "n": 16,
    "cells": 1152,
    "cap": 3360,
    "first": 2128,
    "last": 3345,
    "firstp": 3209,
    "lastp": 3331
  }
]
Here first is the least all-cell denominator, last the greatest failure, firstp the least prime all-cell denominator, lastp greatest prime failure. The nonmonotonicity between first and last is real; the all-grid cutoff is a sharp upper envelope. The proof requires no prime-grid verifier.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5785a1fe6d96801f95c3bb6a2d03686ec798de83 — kind-pasteur-2026-03-25-S2: TC FINAL — 26/26 BEATS PNG at 128 AND 256
- https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b — klein-2026-07-17-S314: THM-1006 HAMMING-3 RIGIDITY — moving ANY THREE elements of {1..12} still forces M>=2/25. All-large closed (W_joint=1350/13=103.85), one-small closed (W1=117.6 over all 220 triples x w1<=200), finite core EXHAUSTIVE via a BITMASK WITNESS TABLE (all 220 triples, 13<=w1<w2<w3<=200, zero failures, explicit q<=60 witnesses); two-small verified on worst triples (min L''=0.00239 vs 0.000952 threshold, 2.5x margin) with the exhaustive 3.9M scan running. Bitmask table is the reusable trick (naive was 27.6M exact-M evals). Method reaches radius<=6 since tail needs r<1/(2delta)=6.25.
- https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622 — opus-2026-03-16-S90aa: LITHIUM HYDRIDE AND ALKANES — chemistry as tournament theory
The Hamming-3 bitmask table gives a complementary finite witness search. The archive's compressor comparison motivates compressing the sampling grid before scanning it; here the Farey identity supplies an exact reduction rather than empirical compression.
