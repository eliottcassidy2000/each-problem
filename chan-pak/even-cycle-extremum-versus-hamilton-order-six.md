# The first six-vertex separation runs in both directions

For the cyclic interval tournament of order seven with a vertex deleted, and the two Hamilton-maximizing types at order six, the exact data are:

| Outgoing bit masks (vertices 0–5) | c3 | c5 | o2 | disjoint triangle pairs | P(u) | H |
|---|---:|---:|---:|---:|---|---:|
| 14,28,56,48,33,3 | 8 | 8 | 12 | 2 | 1+16u+2u² | 41 |
| 48,49,3,7,12,28 | 8 | 6 | 12 | 4 | 1+14u+4u² | 45 |
| 40,37,17,6,11,28 | 8 | 12 | 9 | 1 | 1+20u+u² | 45 |

Here o2 counts unordered triangle pairs sharing an edge. Thus c5+2o2 is 32,30,30. No single preference for *more* disjoint triangle pairs separates the cycle extremizer from both Hamilton maximizers: it sits strictly between them. Indeed neither maximizing type coefficientwise dominates the other or the cycle optimum. Their evaluations at activity 2 coincide, but the first maximizing type wins for activity u>2 and the second for 0<u<2. The cycle optimum is never above both: it loses to the second for u<2 and the first for u≥2.

A shared marker distinguishing both Hamilton-maximizing types is the **vertex-degree variance of the triangle incidence design**. In both maximizing types every vertex lies in four triangles; in the cycle optimum the vector is (5,4,3,3,4,5), squared deviation four. This is a small-order result, not a proposed all-even extremal theorem. It also follows from disjoint-pair accounting: with c3=8, disj3 = 28 − Σ_v binom(c3(v),2) + o2. The sum is 38 on the cycle optimum and 36 on the two Hamilton maximizers.

Replay: enumerate all 2^15 choices of arc orientations. Compute d(U,v)=Σ_(u→v) d(U−v,u) with singleton values one, then H=Σ_v d(V,v). This gives maximum 45 on 480 labeled orientations. For these compute directed cyclic triples and five-cycles using sequences beginning at their least vertex; for triangles test pairs by intersection size. Exactly 240 maximizers have the middle profile, 240 the last; each displayed mask has automorphism group of order three (check 720 permutations), so their orbits account for all 480. The order-seven deletion has the given masks by the +1,+2,+3 connection set. At order four the global Hamilton maximum and cycle-statistic maximum coincide, so order six is the first separating even order (order two is trivial).

The unique even cycle-statistic extremizer is independently covered by [Transfer 200–202](https://github.com/eliottcassidy2000/each-problem/commit/230c82253d5583ad8fb41cbe1fb41fd188a971a5). This note does not extend an H extremum beyond order six.
