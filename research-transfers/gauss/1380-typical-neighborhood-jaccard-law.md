# Transfer 1380 — neighborhood Jaccard census and typical sharp two-neighbor law

Source https://github.com/eliottcassidy2000/math/commit/ce91780c36b654ae218c9a74484115c7a2667bea. The finite zero-twin observation is correct at n5..7; use open versus closed graph neighborhoods separately, and do not extrapolate the maximum Jaccard to all orders.

For the ordinary and converse-merged simple tournament flip quotients, exact census:
```json
[
 {
  "n": 3,
  "orig": {
   "twin": 0,
   "closed": 1,
   "max": 0,
   "pair": null
  },
  "merged": {
   "twin": 0,
   "closed": 1,
   "max": 0,
   "pair": null
  }
 },
 {
  "n": 4,
  "orig": {
   "twin": 1,
   "closed": 1,
   "max": 1,
   "pair": [
    2,
    5,
    2,
    2,
    2
   ]
  },
  "merged": {
   "twin": 0,
   "closed": 3,
   "max": 0.3333333333333333,
   "pair": [
    0,
    2,
    1,
    2,
    2
   ]
  }
 },
 {
  "n": 5,
  "orig": {
   "twin": 0,
   "closed": 0,
   "max": 0.75,
   "pair": [
    4,
    9,
    6,
    7,
    7
   ]
  },
  "merged": {
   "twin": 0,
   "closed": 0,
   "max": 0.6666666666666666,
   "pair": [
    8,
    41,
    4,
    5,
    5
   ]
  }
 },
 {
  "n": 6,
  "orig": {
   "twin": 0,
   "closed": 0,
   "max": 0.3888888888888889,
   "pair": [
    148,
    154,
    7,
    13,
    12
   ]
  },
  "merged": {
   "twin": 0,
   "closed": 0,
   "max": 0.5384615384615384,
   "pair": [
    148,
    344,
    7,
    11,
    9
   ]
  }
 },
 {
  "n": 7,
  "orig": {
   "twin": 0,
   "closed": 0,
   "max": 0.3793103448275862,
   "pair": [
    9400,
    9585,
    11,
    20,
    20
   ]
  },
  "merged": {
   "twin": 0,
   "closed": 0,
   "max": 0.35714285714285715,
   "pair": [
    184,
    4654,
    5,
    9,
    10
   ]
  }
 }
]
```
Here twin counts distinct pairs with identical open neighborhoods, closed counts identical closed neighborhoods, max is largest open Jaccard, and pair lists canonical masks then intersection and two neighborhood sizes. At n7 the merged maximum is 5/14, ordinary11/29; at n4 ordinary there is an open twin pair and merged K3 has three closed twin pairs. The n5..7 zero-twin result holds in both senses, but these small exceptions show why the definition matters.

New all-order typical statement: except for an exponentially small fraction of ordinary or merged tournament classes, a vertex T has degree M=binom(n,2) and its largest Jaccard against every other vertex is exactly 1/(M-1) for sufficiently large n. More precisely this holds whenever no nonidentity permutation sends T to within Hamming distance six of itself, and in merged case no permutation sends its converse within six. This condition ensures all masks at distance<=3 from T encode distinct quotient classes: if two are identified via g (or g composed with converse), applying triangle inequality and invariance of Hamming distance would move T within six of itself. Also all paths of length<=3 from T in the quotient lift to actual labeled flips, by transporting the next witness along the current relabeling. If U is a distinct neighbor, no two-step path from T to U is possible, because the cube is bipartite within this lifted radius. If U is distance two, its unique lift at distance2 has exactly two common neighbors with T (flip either of its two differing positions). No extra common neighbors can appear because each such neighbor gives a length-two lift. U also has degree M, since its M neighbors are distinct masks within radius3. For U at distance>2 there are zero common neighbors. Consequently the maximum is 2/(2M-2), achieved at every distance-two class, of which binom(M,2) exist.

Why the condition is typical: for fixed g, each prescribed Hamming-disagreement mask imposes affine pair-orbit constraints on uniform orientation bits, giving probability <=2^(q-M). There are O(M^6) masks of size<=6. For permutations moving s>=2 vertices, loss M-q >=s(n-s/2-1)/2, and at most n^s choices. Split s<=n/2 versus >n/2; first sum is exponentially small and latter quadratic loss beats n^n. For anti-relabeling, at most six fixed-pair disagreements imply at most four fixed vertices, so q<=M/2+O(n), and even union over n! is negligible. Thus all but exponentially small labeled probability satisfy the condition. These generic boards are rigid and not self-converse, orbit sizes n! and 2n! respectively. Burnside identity dominance shows the bad fraction of classes is also exponentially small (the total typical rigid orbit count already accounts for 1-exp-small fraction). This theorem concerns typical class versus all other classes, not the largest Jaccard over two exceptional vertices or global twin-freeness. It establishes the canonical near-cube intersection law at the overwhelmingly typical vertices.

Replay of finite census: flood ordinary orientation-mask relabeling orbits, build simple adjacency by flipping the representative's every physical arc then identifying, merge converse pairs as desired, compare every unordered pair of graph vertices by exact open intersection/union and closed equality.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9259ded4649b297c0db46492f6deb43251b7dea9 — opus-2026-07-19-S398: close-out -- THM-1245 bounding D reduces exactly to bounding primitive speeds (D = M*s) + 8.5M-family integer scan + the coverage caveat + THM-1240 amended + script + HYP-7840 + session log
- https://github.com/eliottcassidy2000/math/commit/1fdb3f2f12ebc23b5455314576b2c1fb6a8da6d0 — mac-mini-2026-07-16-S124: close-out -- THM-924 finite-Vmax glue assembled (trichotomy; resonant = exact q-periodic dilate case; ET page named) + final LRC(14) ledger (three named items remain: c0, T2, ET page) + HYP-7130 + session log
- https://github.com/eliottcassidy2000/math/commit/d57629cb4b875f3c6e222e531e84945290216163 — kind-pasteur-2026-10-27-S6: repair - drop the snapshot pointer (startup surface was at its byte budget); the ledger stays linked from the results INDEX
Primitive speed reduction, finite glue and the administrative snapshot audit have the common lesson that a default regime cannot certify exceptional cases. Ramanujan's all-depth marked-prefix barrier also separates a measure statement from a pointwise guarantee.
