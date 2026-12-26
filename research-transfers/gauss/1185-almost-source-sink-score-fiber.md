# Transfer 1185 — Exact odd almost-source/sink score fiber and triangle transport

Source: https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32 (KPS S20o). The claim that the inner is always regular is false: two distinct exception marks force a specific nonregular score. The following exact count replaces it.

Let m=2r+1≥3, n=m+2, k=r+1. Full scores are 1,k repeated m times,m; denote the unique low/high vertices b,a. If b→a, the inner core is regular and all other cross arcs are forced. If a→b, precisely one core vertex x beats a and b beats precisely one y. If x=y the core is regular. If x≠y the core scores are r−1 at x, r+1 at y, r elsewhere. Conversely these are all possible boards.

Write C for the number of named regular m-site boards and D for the number with the near-regular vector at two specified distinct marks. Total labeled count equals n(n−1)[(m+1)C+m(m−1)D]. In particular the return fraction is C/[(m+1)C+m(m−1)D].

## Exact transport law
In a regular board with x→y, let R_a count those with a two-step paths y→z→x. In a near-regular board with x→y, let D_a be the corresponding count. Then:
- The near-regular boards with y→x are exactly C/2: reverse y→x to get regular with x→y.
- D_a=0 for a<3; a D_a=(a−2)R_(a−1) for a≥3.

Proof: write b for the number of x→z→y paths. When x→y, s_y−s_x=a−b−1. Thus b=a−1 for regular, and b=a−3 for near-regular. Reverse the two arcs in one named x→z→y path in a regular board with a−1 return routes. It decreases x's score by one, increases y's by one, leaves z fixed, and increases the return-route count to a. Each near-regular board in the target class has exactly a inverse choices. Double counting proves the equation, with no unmarked multiplicity assumption.

Consequently D=C/2+Σ_{u≥2}(u−1)/(u+1) R_u, and C/2≤D<C. The exact labeled counts C,D and marked distributions from full core enumeration through m=7 are:

- m=3: C=2, D=1, reverse=1, R=[0,1,0], D_a=[0,0,0]
- m=5: C=24, D=14, reverse=12, R=[0,6,6,0,0], D_a=[0,0,0,2,0]
- m=7: C=2640, D=1720, reverse=1320, R=[0,240,840,240,0,0,0], D_a=[0,0,0,280,120,0,0]

At n=5 this gives 280 full boards, including 40 return boards. At n=7 it gives 17,808; at n=9 it gives 6,721,920. The branch fraction lies between 1/(m²+1) and 1/(m+1+m(m−1)/2), with the lower endpoint strict. No claim about global Hamilton-maximizing score classes or self-converse classification follows. The map is a marked two-arc repair, not a single flip preserving the full score vector.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d4b999bf2ed4c6f5fc425e934874fddc5b823879 — opus-2026-03-16-S90q: session close — verifications, n=6 classification, infrastructure
- https://github.com/eliottcassidy2000/math/commit/1ada0fa95fd02ae8369dc8b8120324a1d819184b — mac-mini-2026-07-08-S60: R2 CLOSED (k=12,13 tail a-priori rate C=19.1/18.7 pd0=101/65 via LEM-011) + R3 refines finite-Vmax glue to G_P∩Good_E intersection + j*=O(k) robust (hard search, AP proved); session log
- https://github.com/eliottcassidy2000/math/commit/f6a1bc16fbb6bc49222beb25337e4f60ec59b873 — kind-pasteur-2026-06-13-S1: LRC(14) - THM-497 (band-0 divisibility lemma + cardinality dichotomy PROVED: counting can never prove C'(14); two honest negatives - naive O(sqrt q) deficit bound fails, repo machinery does not transfer); HYP-2472..2476; band-2 ceiling refuted; reflection. Complements/credits codex covering-deficit route
The old homology classification cautions that a finite card is not an inductive law; shared-stratum glue motivates separating marks; the band-zero divisibility result motivates a double count rather than raw total.