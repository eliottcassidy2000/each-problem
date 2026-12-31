# S505: exact all-scale midpoint phase chart for the two hard first-even ladders

Read actual [S505](https://github.com/eliottcassidy2000/math/commit/81c3913665ff6e7ffb2659d7450b149e242f1cd3) code and output, and S502 selected_time_and_gap and phase_tournament. The archived HYP-1969 dyadic plateau is true up to isomorphism, but not always as a named phase tournament. In fact every positive multiple of the odd parent is now classified.

Let n=14 or 18, B={1,…,n−1} minus n/2−1, d a positive multiple of n/2. The physical speeds are {1}∪dB. At threshold 1/n the base good set has exactly two longest positive components, related by reflection:
* n14: [29/168,27/154] and [127/154,139/168], first midpoint α=643/3696.
* n18: [73/198,107/288] and [181/288,125/198], first midpoint α=2345/6336.

Finite certificate: use denominator n·lcm(B), sort all endpoints (nk±1)/(nq) mod1 for q∈B; test each consecutive open interval midpoint by min(qx mod1,1−qx mod1)≥1/n, merge adjacent good intervals, compare widths. This gives precisely the above pairs (and any isolated points do not affect maximal length). The prior all-scale clipping theorem (e31a7cbd7f551c38ffab49e2164e940f3fa666e5) ensures no partial boundary interval: both physical clipping endpoints project to bad points. Therefore first largest midpoint (the source's stable sorted max selection) is
* d multiple n: t=1/n+α/d, base phase α;
* d odd multiple n/2: t=1/n+(1/2−α)/d, base phase 1−α.

Every scaled pair has fixed orientation in each of the two parity regimes; only the spare 1 moves. On its monotonically decreasing path the only walls are the positions qα mod1 and their antipodes (replace α by 1−α in the odd regime). A wall w>1/n is met at d=(t numerator correction)/(w−1/n). Literal rational comparison gives all positive crossings d≥n/2:
| n | parity of d/(n/2) | base q | wall | d crossing |
|---|---|---|---|---|
|14|even|12|27/308|643/60|
|14|odd|8|25/231|1205/136|
|14|odd|11|29/336|241/11|
|18|even|7|575/6336|2345/223|
|18|even|11|41/576|2345/99|
|18|odd|12|31/528|823/20|

None is an admissible multiple. Consequently the n14 even ladder is literally constant from d=14; n18 even ladder is literally constant from d=36. At n18 d=18 versus d=36, exactly the edge between spare 1 and scaled base q=11 reverses. Their contacts to all other vertices agree (direct check of the fixed phases and tie convention), so swapping those two vertices is an isomorphism. Likewise the n14 odd boards at d=21 and d≥35 differ by one edge but have the same H; direct DP suffices for the H assertion, without claiming an isomorphism.

Exact finite DP on representatives (state (visited,last), add unused out-neighbors; integer values fit exactly below 2^53) gives the entire all-multiple-scale sequence:
| n | scales | H |
|---|---|---:|
|14|7|22168229|
|14|even multiples of 7|17826951|
|14|odd multiples of 7 ≥21|20021407|
|18|9,27|117137481061|
|18|even multiples of 9|102405804217|
|18|odd multiples of 9 ≥45|115642276825|

All ten representative runs were independently replayed. Thus the dyadic plateau is established at all heights, and the larger scale family has a second stable H phase on the odd rail. The scalar H does not recover the named phase board, much less the anchored endpoint debt. This is a restricted-family result, not unrestricted Lonely Runner.
