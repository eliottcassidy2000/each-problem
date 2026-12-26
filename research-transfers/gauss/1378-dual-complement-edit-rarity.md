# Transfer 1378 — dual strict-chart edges are exponentially rare, but not confined to the sea

Source https://github.com/eliottcassidy2000/math/commit/9c5565395dc0ca3ec95816c31afb9eedc183d6d7. Define dual edge as a nonloop unordered pair of classes appearing both by a strict single-tile flip and by raw complement C (all non-base-path bits reversed, adjacent path kept). True converse is a different operator. Here both operations are performed on actual chart masks, followed by ordinary or converse-merged quotient.

Exact census through order7:
```json
[
 {
  "n": 3,
  "ordinary": {
   "W": 1,
   "B": 1,
   "dual": 1,
   "Bonly": 0,
   "ws": 1,
   "bs": 1,
   "types": {
    "2": 1
   },
   "example": {
    "2": [
     0,
     2
    ]
   },
   "loop": 0,
   "same": 2
  },
  "merged": {
   "W": 1,
   "B": 1,
   "dual": 1,
   "Bonly": 0,
   "ws": 1,
   "bs": 1,
   "types": {
    "2": 1
   },
   "example": {
    "2": [
     0,
     2
    ]
   },
   "loop": 0,
   "same": 2
  }
 },
 {
  "n": 4,
  "ordinary": {
   "W": 5,
   "B": 3,
   "dual": 3,
   "Bonly": 0,
   "ws": 5,
   "bs": 3,
   "types": {
    "1": 2,
    "2": 1
   },
   "example": {
    "1": [
     2,
     4
    ],
    "2": [
     0,
     4
    ]
   },
   "loop": 1,
   "same": 5
  },
  "merged": {
   "W": 3,
   "B": 2,
   "dual": 2,
   "Bonly": 0,
   "ws": 5,
   "bs": 3,
   "types": {
    "1": 1,
    "2": 1
   },
   "example": {
    "1": [
     2,
     4
    ],
    "2": [
     0,
     4
    ]
   },
   "loop": 1,
   "same": 7
  }
 },
 {
  "n": 5,
  "ordinary": {
   "W": 30,
   "B": 24,
   "dual": 15,
   "Bonly": 9,
   "ws": 122,
   "bs": 17,
   "types": {
    "1": 8,
    "2": 7
   },
   "example": {
    "1": [
     4,
     41
    ],
    "2": [
     8,
     12
    ]
   },
   "loop": 4,
   "same": 36
  },
  "merged": {
   "W": 21,
   "B": 18,
   "dual": 11,
   "Bonly": 7,
   "ws": 122,
   "bs": 17,
   "types": {
    "1": 4,
    "2": 7
   },
   "example": {
    "1": [
     4,
     41
    ],
    "2": [
     8,
     12
    ]
   },
   "loop": 4,
   "same": 40
  }
 },
 {
  "n": 6,
  "ordinary": {
   "W": 290,
   "B": 362,
   "dual": 99,
   "Bonly": 263,
   "ws": 2262,
   "bs": 171,
   "types": {
    "0": 73,
    "1": 22,
    "2": 4
   },
   "example": {
    "0": [
     2,
     18
    ],
    "1": [
     12,
     153
    ],
    "2": [
     153,
     408
    ]
   },
   "loop": 8,
   "same": 275
  },
  "merged": {
   "W": 143,
   "B": 173,
   "dual": 66,
   "Bonly": 107,
   "ws": 2830,
   "bs": 245,
   "types": {
    "0": 51,
    "1": 11,
    "2": 4
   },
   "example": {
    "0": [
     2,
     18
    ],
    "1": [
     12,
     153
    ],
    "2": [
     153,
     408
    ]
   },
   "loop": 26,
   "same": 465
  }
 },
 {
  "n": 7,
  "ordinary": {
   "W": 4086,
   "B": 12312,
   "dual": 680,
   "Bonly": 11632,
   "ws": 57601,
   "bs": 1019,
   "types": {
    "0": 380,
    "1": 256,
    "2": 44
   },
   "example": {
    "0": [
     8,
     295
    ],
    "1": [
     42,
     357
    ],
    "2": [
     1332,
     1333
    ]
   },
   "loop": 44,
   "same": 1814
  },
  "merged": {
   "W": 2123,
   "B": 6032,
   "dual": 621,
   "Bonly": 5411,
   "ws": 94993,
   "bs": 1929,
   "types": {
    "0": 449,
    "1": 128,
    "2": 44
   },
   "example": {
    "0": [
     12,
     297
    ],
    "1": [
     42,
     357
    ],
    "2": [
     1332,
     1333
    ]
   },
   "loop": 114,
   "same": 3708
  }
 }
]
```
W/B are distinct edge counts of the two supports; ws and bs are total undirected witness weights over their intersection; loop counts raw complement pairs staying in a class; same counts ordered source-mask/tile pairs with both destinations in the same distinct target class. types indexes number of SC endpoints on the edge. At n7, merged dual count621 agrees with archive, but splitting gives 449 NS-NS,128 SC-NS,44 SC-SC, so "all in sea" is false. Explicit SC-SC example canonical masks1332 and1333. Raw complement and tile-flip witness weights on the merged intersection are 94,993 and1,929 respectively, ratio about49.24; their actual witness count is not a universal exponential factor. The merged class-pair intersection is not the same as literal same-source coincidence (3,708 ordered coincidences). At n4 the transitive→apex SC-SC edge is already dual.

All-order rarity bound: let T be a uniform strict chart mask (equivalently a uniform full orientation conditioned on n-1 fixed adjacent arcs P). Its raw complement is T^op xor P. If its complement edge is also a wiggly edge after merging converse, some full physical arc e at T has its flipped board isomorphic to either T^op xor P or T xor P (take a witness from whichever sheet and transport it back by relabeling and, if needed, converse). Thus for some permutation g, either gT^op differs from T by at most n arcs, or gT differs from T by the prescribed mask P xor e' after replacing g by its inverse and transporting the edited edge. For any specified disagreement mask, the pair-orbit affine equations allow at most 2^q labeled assignments, q pair orbits.

In the anti case, every unordered pair of g-fixed vertex names is necessarily a disagreement, giving binom(f,2)<=n, f=O(sqrt n). In the ordinary case, P minus at most one edge contains no pair of g-fixed vertices, so along the path no adjacent fixed points except at most one pair. Hence f<=ceil(n/2)+1. A fixed unordered pair under g is either two fixed points or the endpoints of a 2-cycle; there are at most binom(f,2)+(n-f)/2. Every other pair orbit has at least two elements, yielding q<=(M+binom(f,2)+(n-f)/2)/2. The anti case has q<=M/2+O(n); ordinary case <=5M/8+O(n). Count at most n! choices of g and polynomial-to-the-n possible disagreement masks (for the ordinary case only a single transported edited edge; the looser bound suffices for both). Dividing by 2^m and taking the union bound gives
P(chart mask participates in a dual complement edge) <= 2^(-3M/8+O(n log n)).
Without converse merging only the anti case applies, giving exponent -M/2+O(n log n). The bound applies to the whole *class-pair intersection*, even when the two witnesses are on different labelings, not merely to same-source coincidences.

The number of dual edges is no greater than the number of complement witnesses in this event. The strict tile quotient is connected and has at least 2^M/(2 n!) merged vertices (all classes have a Hamilton path, and a converse-merged class contains at most 2n! labelings). Therefore the fraction of distinct dual edges among wiggly edges is also <=2^(-3M/8+O(n log n)). This proves exponential rarity in the quadratic size parameter, not just declining finite frequencies. No claims about the exact leading exponent, or the distribution of Hamilton jumps among surviving dual edges.

Reproducible census: assign full-cube orientation masks their canonical class by adjacent transposition orbit flood, merge with true converse (all full-cube bits reversed). Enumerate strict chart mask x; B edge links x and x xor (2^m-1), counting once, W edge links x and x xor (1<<i), each counted once. Record unordered distinct pairs, their intersection, SC endpoint counts and ordered source coincidences separately.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7c06fd1a1144e4a7684dc929c61b3e7eb4dfcb31 — opus-2026-07-09-S179: additive energy E(S)=#{a+b=c+d} is the SINGLE monotone parameter governing looseness -- E up => L down (0.14->0) & Riesz ratio up (0.04->1.09); additive-energy GAP IS the good-period dichotomy (low-E=Riesz/density-floor, high-E=LEM-012, max-E AP=tight extremal); unifies THM-515B/S172/S177/S178; HYP-5680 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/b6e6a1e1f65b323fa0141d86af4305278a6f1633 — mac-mini-2026-06-30-S75: SIGNED CORRECTION = FOURIER OF 1_{L_C} AT HARMONICS (HYP-3787). covered(w)=2r|L_C| (diagonal=equidistribution main term) + sum_{j!=0} hat(1_{L_C})(jw) ghat(j) (signed correction = Fourier of 1_{L_C} at harmonics jw of w). L_C=N arcs => |hat|<=N/(pi m) => |signed corr|<=N/(3w) (via zeta(2)). covered(w)<=2r|L_C|+N/(3w)<|L_C| once w>N/(3(1-2r)|L_C|) => M(C u {w})>=r RIGOROUS (single huge w, explicit threshold, any w). Multi-patch <=6 huge speeds: union bound => M>=r RIGOROUS. Bounded<=threshold: lazy-cut. Residual = >=7 huge speeds (cross-harmonic hat(jw_i-j'w_j)). Verified: identity to 5-6 digits, corr~1/w, |hat|<=N/(pi m). Upgrades S74 heuristic->quantitative; Erdos-Turan IS this Fourier decay. Converges kps-S4 signed Cauchy-Schwarz. Identity+decay rigorous; proof-push not complete. No canon overridden.
- https://github.com/eliottcassidy2000/math/commit/c442c6f36f23460704ce74191f93c5230b4554fe — klein-2026-07-07-S173: ELEMENTARY DIAMETER FLOOR (HYP-4971) -- mu >= 146/(35*span) proved in a paragraph (caps c_q=(7-q)/(7q), gap-sum totality, disjointness span>=6); span <= 73 discharged matching roof ledger; W_q formula 18/18; n=10 census 24 lines REFUTES 2^{n/2-2} (doubly exact-verified); THM-649(C) corrected; reflection + log
Additive energy, signed Fourier correction and elementary diameter floor all distinguish generic scale from exceptional positions. Riemann's seven-wall marked phase bank (https://github.com/eliottcassidy2000/each-problem/commit/db72282cec25db5d7bedb685747b93b6265c84c3) similarly retains correlated marks rather than independent local witnesses. The present rarity estimate is a physical relabeling count, not a runner or Collatz conclusion.
