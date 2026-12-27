# Opus S58 transfer — regular noncirculant separation
Source [S58](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4) announces H=(462−tr(A^4))/2 at p7 for circulants, and p19 Paley-vs-interval counterexample. The [prior exact p19 census](https://github.com/eliottcassidy2000/each-problem/commit/8600b61700a90b72ba083909ad3200982f6ff134) already confirmed the latter. Here isolate the first scope break in the seven-site trace formula on regular tournaments.

All 2640 labeled regular 7-vertex tournaments give exactly three (fourth trace,H,c5,disjoint triangle pairs,c7) signatures:
|tr4|H|c5|D|c7|labeled count|
|---:|---:|---:|---:|---:|---:|
|112|175|28|14|17|720|
|96|171|36|10|15|1680|
|84|189|42|7|24|240|

In particular the intermediate trace board has *less* H than both interval and Paley, and violates the affine circulant formula (predicts 183, actual 171). Explicit row bitmasks: [100,97,82,7,11,28,56], bit j means arc i→j. Interval representative [112,97,67,7,14,28,56], Paley representative [100,81,74,35,13,22,56]. They are all regular. Exact checks enumerate all 2^21 orientations, filter outdegree 3, compute H by subset DP with all starting vertices; compute trace4 via walking four edges. Count c7 by rooted subset DP closure at 0. Counts of directed five-cycles and disjoint triangles from the [local deficit theorem](https://github.com/eliottcassidy2000/each-problem/commit/f894fc3396f245058a64cdf12d27a0c68266891d) and exact triangle census. The affine trace constraint fails because the available c7 varies, despite c5+2D=56 in every row; indeed the odd cycle-cover identity yields H=141+2c7. The observed affine relation on the two circulant classes never controlled the third regular class. This is a finite realization of the peer's [entropy vs scalar prediction distinction](https://github.com/eliottcassidy2000/each-problem/commit/95d1fd57b6a43fd58ec432a34f6c082eeb3ef480).

Scope: Paley max H among regular 7-vertex tournaments by exhaustive check; no assertion that every larger regular tournament is a circulant, that spectrum identifies H, or about all-order extremal behavior.
