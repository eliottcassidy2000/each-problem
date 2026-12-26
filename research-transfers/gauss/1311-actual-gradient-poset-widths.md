# Transfer 1311 — actual H-reachability poset widths
Source https://github.com/eliottcassidy2000/math/commit/ec5e8a40b0d2f65aef9543de7ad7050b71dd03cc (S228 claims the largest H-level is the width of the H-gradient poset and blue components are total orders). Orient each chosen edge from strictly smaller H to strictly larger H, excluding ties. Directed reachability defines a partial order; equal-H levels are antichains but do not exhaust antichains. Type preservation is transitive as a relation on all pairs, not as a claim that blue adjacency is transitive.

Exact independent replay n=3..7, converse-merged classes, all labeled orientations covered by full permutation+converse orbits. Representative H via subset/last-vertex DP. For each representative enumerate all one-arc flips, project by the exact orbit table, and filter by strict H and (when blue-only) same SC status. In descending H order, R(i)=union over outgoing i→j of {j}∪R(j). Use bipartite graph with two copies of the vertex set and edge i_L j_R iff j∈R(i), compute maximum matching by augmenting paths. Dilworth's theorem gives width=V−matching. Indeed any matching produces a chain cover by its ordered disjoint links, and any chain cover provides matching of consecutive links. The matching is maximum by absence of augmenting paths. Separate SC and NS runs also performed.

Stats arrays are [view,vertex count, maximum equal-H level, true antichain width]:
```json
[
 {
  "n": 3,
  "stats": [
   [
    "blue",
    2,
    1,
    1
   ],
   [
    "combined",
    2,
    1,
    1
   ],
   [
    "SC",
    2,
    1,
    1
   ],
   [
    "NS",
    0,
    0,
    0
   ]
  ]
 },
 {
  "n": 4,
  "stats": [
   [
    "blue",
    3,
    1,
    2
   ],
   [
    "combined",
    3,
    1,
    1
   ],
   [
    "SC",
    2,
    1,
    1
   ],
   [
    "NS",
    1,
    1,
    1
   ]
  ]
 },
 {
  "n": 5,
  "stats": [
   [
    "blue",
    10,
    2,
    4
   ],
   [
    "combined",
    10,
    2,
    2
   ],
   [
    "SC",
    8,
    2,
    3
   ],
   [
    "NS",
    2,
    1,
    1
   ]
  ]
 },
 {
  "n": 6,
  "stats": [
   [
    "blue",
    34,
    3,
    8
   ],
   [
    "combined",
    34,
    3,
    5
   ],
   [
    "SC",
    12,
    2,
    4
   ],
   [
    "NS",
    22,
    3,
    4
   ]
  ]
 },
 {
  "n": 7,
  "stats": [
   [
    "blue",
    272,
    8,
    41
   ],
   [
    "combined",
    272,
    8,
    21
   ],
   [
    "SC",
    88,
    4,
    26
   ],
   [
    "NS",
    184,
    7,
    15
   ]
  ]
 }
]
```
Combined widths 1,1,2,5,21; blue widths 1,2,4,8,41. At n=7 maximum H level is only 8, while true combined width is 21 and blue width 41. The blue poset is the disjoint sum of the SC and NS subposets, so its width adds exactly (26+15 at n7). The archive's complete component total-order claim is false even aside from the presence of SC/NS components: at n=7 the SC width is 26 although its underlying blue graph is connected.

The componentwise distinction mirrors Heraclitus's triple-repeat register, where union-component polynomials keep actual intersections and no pair totals suffice by themselves. Here actual reachability, not a scalar height histogram, is the missing relation. This is a finite census only; no extension to unrestricted H spectrum or Collatz descent.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ed00120838bb879a242405844129b98af4792bb1 — opus-2026-03-24-S331: concentric ring codec — 11:1 on center dot, 9.7:1 on gradients!
- https://github.com/eliottcassidy2000/math/commit/6d5860576e2f5fbf7fc3432b292ee075ffff7571 — mac-mini-2026-07-13-S89: session log -- synthesis of tournaments <-> LRC(14) last bit (4 proved meetings + proved severance), conc forbidden band HYP-6545, reflection
- https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e — opus-2026-10-17-S41: close - S38-S41 letter (ROOT energy ledger THM-4667 with clock_duality's scope repair, exact scan to 2^24, ideal ladder d <= 12, matching = termination, HYP-9288 log budgets; golden additive freedom HYP-9289, THM-4668 e Cartesian, product-coordinate contact families; Run C R1-R5 PASSED; audits MISTAKE-627)
