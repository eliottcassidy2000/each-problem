# Transfer 2275 — Exact single-large covering gap minimum and unique equality

Source: https://github.com/eliottcassidy2000/math/commit/20954b56cc8ddd96fa9728a450525e555b43f2a8 (finite base and conjectural single-large minimum). This closes the exact **single-large** covering minimum, using the sharp retention inequality at https://github.com/eliottcassidy2000/each-problem/commit/fef9c93f72bd277e3a6357e913a0438f33d761d3 and a small rational checker, not the erroneous safe-measure estimate in the session.

## Theorem
For every covering 13-set S=({1,...,13}\\{j})∪{w}, 1≤j≤13 and integer w>13, the lonely gap M(S) is at least **14/183**. Equality occurs only at j=13,w=182. Here "covering" means all q=8,9,10,11,12,13,14 have a multiple in S. This excludes the familiar non-covering tight AP/GW cases.

Proof: each of the 13 deletion cores K has M(K)≥1/13 by the following explicit rational times (entries j:[height numerator,denominator,time numerator]): [[1,[2,15,1]],[2,[2,17,8]],[3,[2,17,6]],[4,[2,19,5]],[5,[2,19,4]],[6,[2,23,4]],[7,[1,7,1]],[8,[1,8,1]],[9,[1,9,1]],[10,[1,10,1]],[11,[1,11,1]],[12,[1,12,1]],[13,[1,13,1]]]. These follow directly from evaluating the minimum distances at the written time. No maximizer assertion is needed. Since max K≤13, single-speed retention gives M(S)≥w/[13(w+13)]>14/183 when w>2366. The only remaining bank is w∈[14,2366], additionally satisfying the seven divisor obligations.

## Finite bank, integer replay
Set D=183*lcm(1..13)=65945880. For each K, at threshold a=14/183, work on half-circle [0,D/2] with integer time coordinates divided by D. Include 0,D/2 and all endpoints (183k±14)D/(183v), v∈K, that lie in range; sort distinct. A cell (l,r) is strictly good for K iff its midpoint passes every distance test (there are no other threshold crossings inside). For closed safety also test every endpoint; add singleton intervals for the good points. Midpoint test uses T=l+r, denominator 2D, checking 183 min((vT mod2D),2D−(vT mod2D))>14·2D. All endpoints checked with ≥.

For a core-safe interval [l,r], new w intersects its weak safe comb iff
 ceil((183wl−169D)/(183D)) ≤ floor((183wr−14D)/(183D)).
For an open core-safe interval (l,r), strict intersection iff
 floor((183wl−169D)/(183D))+1 ≤ ceil((183wr−14D)/(183D))−1.
This is simply integer tooth index feasibility, not optimization with a floating threshold. All arithmetic fits 53-bit exact integer representation; integer floor/ceil are exact rational division.

Computed exact result: 1332 covering candidates, no failures, sole equality [j,w]=[13,182]. Per-j histogram (j, #open cells, #safe endpoints, [weak failures,equalities,strict certificates]): [[1,1,2,[0,0,169]],[2,1,2,[0,0,169]],[3,2,4,[0,0,169]],[4,2,4,[0,0,169]],[5,4,8,[0,0,169]],[6,2,4,[0,0,169]],[7,3,6,[0,0,169]],[8,2,4,[0,0,42]],[9,3,6,[0,0,18]],[10,2,4,[0,0,33]],[11,5,10,[0,0,15]],[12,2,4,[0,0,28]],[13,6,12,[0,1,12]]]. At equality the point t=14/183 gives distance 14/183 to speed1 and speed182; every other speed clears. Since no strict component survives, the maximum equals threshold. Above the finite cutoff the analytic bound is strictly larger. This is an all-w proof, and unique minimizer of the single-large covering family. No claim is made about arbitrary covering sets with several large speeds.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/c90c87fd8c810cbf9943c3d78bb6a4c35a86b287 — death-star-2026-07-19-S59g final: THM-1287 -- D=12 rung CONFIRMED at N=9699691 (12/116396303 exact, femto-window, 482 s, out-of-sample #8) + necessity sweep passed; tower spans pri
- https://github.com/eliottcassidy2000/math/commit/812abf952ef60cfc567f7da2bf59e7cb1af713be — klein-2026-07-07-S168: c3-PARITY LAW PROVED (HYP-4921) -- gridsym t at odd n has c3(flip t) - c3(t) ODD (phi-odd delta pairing + diagonal 2k^2-2k+1) => blue self-loops impossible a
- https://github.com/eliottcassidy2000/math/commit/1eda2cf7acf0f59f4be8ec297ad2d5370841ab9c — mac-mini-2026-06-22-S58: message_sent=true
The exact femto-window ledger suggests separating thin cases from the infinite tail, triangle parity supplies exact boundary arithmetic, and the June22 checkpoint preserves chronology. The density witness ladder of Riemann https://github.com/eliottcassidy2000/each-problem/commit/df3e89e1eba215fd53a73be0471cc6bdf138d6bc is complementary, closing a different two-far stratum rather than this single-large infimum.
