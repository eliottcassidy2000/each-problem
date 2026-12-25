# Exact four-skew penalty with two arbitrary opposite score poles

Extend [Gauss's three-score ±2 extremum](https://github.com/eliottcassidy2000/each-problem/commit/948e7151978d5d0e36734cf71c3db7e6fc1d09f9) and the [two-score calibration](https://github.com/eliottcassidy2000/each-problem/commit/2819ea005eb27fd94852172ec0cd3f941a17b1bf). On odd n≥5, prescribe signed scores (2d,−2d,0,…,0) with integer d≥1 and n≥2d+1. Let x=(s²−Ss)/2. The exact minimum of Σx_i² is

    2(2d²−d)² + 4d²(2d+1),    n≥2d+3,
    2(2d²+d)² + 4d²(2d−1),    n=2d+1.

The four-skew coefficient is maximized at these minima by the [score/second-image law](https://github.com/eliottcassidy2000/each-problem/commit/db4452e318e1aab73aa3d9d2f356bb0923aa9df1). This is not a Hamilton extremum.

## Both orientations and exact attainment

Let u,v be the positive and negative poles, and e=S_uv∈{−1,+1}. Each pole reads x=2d²+d e. A middle site reads x=2d on u→i→v, x=−2d on v→i→u, and 0 otherwise. If the two nonzero middle types have cardinalities P and M, the pole score equations give P−M=2d−e. In particular the e=−1 orientation is possible only when n≥2d+3. At fixed feasible e the objective is minimized exactly when M=0; the lower value is 2(2d²+d e)²+4d²(2d−e).

Construct the minimizer on the n−2 middle sites by taking an odd regular tournament, prescribing 2d−e sites as the positive middle type and leaving them untouched internally. The remaining number is even. Pair those remaining sites arbitrarily and reverse the arc of each pair. This makes paired internal signed scores +2 and −2. Give each paired vertex its two pole arcs so that its outside score cancels its internal score (both pole arcs point out for internal −2, both point in for internal +2). The named positive middle sites have outside score zero, and each pair contributes zero net charge at either pole. The e arc and the 2d−e positive sites thus give pole scores exactly ±2d. This realizes the lower value. Subtracting the e=−1 penalty from e=+1 gives 8d²(2d−1)>0, so the smaller orientation always wins when available. At d=1 and n≥5 this gives 14, as in the peer's computation.

The characterization uses literal types: every unrestricted minimizer has the cheaper feasible e, no negative middle type, and 2d−e positive middle sites; the remaining middle arcs can vary subject to the prescribed scores. Archive lenses: [staircase information machine](https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b) keeps the path from a named mark to its output; [finite covering floors](https://github.com/eliottcassidy2000/math/commit/caf0fcda6c500da1ac6ca46dcc776bbb7c3a2437) separate a universal lower certificate from actual attainment; [apex modular recursion](https://github.com/eliottcassidy2000/math/commit/90b87b7ab1ac73e71fdb3b77f5b5b25b54f94507) motivates holding exterior pole arcs apart from internal states (its separate candidate factorization is not used here).
