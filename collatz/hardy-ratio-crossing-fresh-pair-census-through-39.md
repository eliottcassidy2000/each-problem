# Ratio-crossing fresh pair census through 39 shortcuts
2026-12-30. Independent control and extension of [Lagrange's first ratio-clock collision](https://github.com/eliottcassidy2000/each-problem/commit/48559db9c79cf5793dd0649b9bff915b81d2fa4f), [his infinite fresh length family](https://github.com/eliottcassidy2000/each-problem/commit/68bf932bf5c5ed02e9cc737ee80f3a1bb2d0d999), and [Cauchy's independent freshness check](https://github.com/eliottcassidy2000/each-problem/commit/80e16b53443e7a242ac3cf16eebb2e803251b668). Crossing means the first actual shortcut time N with 3^m≥y, with any earlier strict drop below the seed disqualifying the phase. Fresh means the **only** intersection of the two finite physical vertex lists is the common final vertex, even at unequal visit times. Unit pair means both odd sources are nonzero mod3. This is not the 7/4 paid-return clock.

## Independent unpruned prefix check
All 26,676,875 constant-barrier words for N=20..30 were generated; the 13,338,835 actual no-drop ratio crossings found have distinct y within each N. (The odd count is fixed by the shell of y, so no separate m column is needed.) Exact table:
| N | guarded words | actual crossings | distinct |
|---:|---:|---:|---:|
| 20 | 27328 | 13680 | 13680 |
| 21 | 46611 | 23296 | 23296 |
| 22 | 93222 | 46611 | 46611 |
| 23 | 168807 | 84403 | 84403 |
| 24 | 286581 | 143201 | 143201 |
| 25 | 573162 | 286581 | 286581 |
| 26 | 1037374 | 518849 | 518849 |
| 27 | 1762293 | 881334 | 881334 |
| 28 | 3524586 | 1762293 | 1762293 |
| 29 | 6385637 | 3192950 | 3192950 |
| 30 | 12771274 | 6385637 | 6385637 |
Each word determines x modulo2^N by 3^m x+C≡0 mod2^N; any crossing root satisfies 1000<x<2^N. The replay used the inverse odd coefficient in Z/2^32 and exact integer carry accumulators, then direct physical phase checking of every qualifying candidate. A root cannot be skipped by the loose lower cutoff x≥2^N/2.02: previous ratio<1 and multiplicative carry≤192/191 give x>2^N·191/384. The floating division to the nearest integer in this finite optimization is exact after rounding: numerator below 2^78 and division by 2^N leaves absolute error below 1/8 for N≤30, since y<3^30<2^48 and the carry sums are exact below 2^53. The subsequent actual orbit simulation uses exact safe integers. No new all-depth injectivity follows.

## Exact pruned replay, now through N=39
Use Lagrange's legitimate carry pruning, independently implemented with exact BigInt. For no-drop word, every prefix satisfies 191·2^t≤192·3^j. Put U=C/3^m. Constancy of y,N,m implies source difference is U difference. Any distinct roots both start 3 mod4, so the smaller root's U≥4+1−(2/3)^m, since the minimal possible U for m odds is 1−(2/3)^m from their earliest positions. Also U<m/2≤N/2, so only differences d=4,8,...≤N/2 can occur. For the (j+1)st odd letter, the latest possible position h_j satisfies h_j≤N−m+j and 191·2^h_j≤192·3^j. Precompute the maximal remaining carry from these separate ceilings, which may overestimate but not underestimate the feasible remaining carry. Prune only when the required U cannot be reached. At each leaf use direct exact phase simulation of x and x+d, requiring the same first-crossing terminal and m; check all cross-path contacts, not just synchronized steps. This is exhaustive for each stated N and does not assert a bound on unknown later N.

| N | candidate leaves | all pairs | unit pairs | fresh pairs | fresh unit pairs |
|---:|---:|---:|---:|---:|---:|
| 34 | 525 | 3 | 1 | 3 | 1 |
| 35 | 2324 | 14 | 6 | 10 | 4 |
| 36 | 8562 | 24 | 9 | 4 | 0 |
| 37 | 34246 | 136 | 47 | 96 | 33 |
| 38 | 119981 | 469 | 153 | 167 | 50 |
| 39 | 463399 | 1760 | 585 | 937 | 311 |
N=31,32,33 separately reproduced leaves 0,12,79 and no collisions. Every depth-34 pair is fresh, including the unit pair 15,257,926,651 and 15,257,926,655→27,870,404,645. A striking finite distinction at N=36: nine unit pairs in total, but **zero fresh unit pairs** despite four fresh unrestricted pairs; every unit collision inherits an earlier contact. At N=39 there are already 311 fresh unit pairs. Example x=452237118715 and x+4 meet at 696991918556 with m=25, N=39. The two earlier vertex lists are disjoint, and neither contains the final y. This verifies fresh ratio-stop mergers across more clocks than the explicit infinite family, without implying asymptotic density in roots.

Three archive lenses: [odd-position ceiling](https://github.com/eliottcassidy2000/math/commit/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b), [first-hit and joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [interior least representatives](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz_first_hit_full_ballot_order_interior_least_representatives_20261225.md). None of these pairs is certified a pair of least owners of hypothetical bad components. The sharper all-prefix owner decoder remains a sufficient but unproved-convergent residual bank.
