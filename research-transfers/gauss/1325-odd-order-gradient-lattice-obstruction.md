# Transfer 1325 — all odd orders >=7 fail the Hamilton-gradient lattice test
Source https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067 (S239 claims lattice reappears at n=7). Strict H-gradient poset is reachability of arcs directed from smaller to larger H on the converse-merged metagraph, not a poset of H-values alone.

**Theorem.** Every odd order n=2m+1>=7 fails to be a join-semilattice. Set p=m−3≥0, q=p+1. Let A,B be H=3 classes formed by one C3 and singleton SCC padding with p and q preceding vertices. They are distinct after converse merging: a maps to n−3−a=2m−2−a, and p,q are less than m−1. Let J be one strong4 core with p preceding singletons, H=5. By the exact first-shell grid of transfer 1306 it is adjacent to both A,B. Let K be an ordinal join with p preceding singleton components, two consecutive C3 cores, and n−p−6 trailing singletons. It has H=9. Reversing an arc within one C3 makes it transitive and leaves the other C3 with preceding padding p or p+3. Under converse merging p+3 maps to n−3−p−3=2m−5−p=m−2=q, so K is adjacent to A and B. Both J and K are common upper bounds.

J,K cannot be adjacent: one flip within a C3 destroys that component but leaves the other C3; flips across components can only merge an interval of SCCs or exchange singleton neighbors, never turn two distinct C3 components into one four-site SCC. The argument is invariant under converse. Since H is odd and the working archived forbidden H=7 theorem holds, any H-increasing path from J to K would need to be a single edge. Thus they are incomparable in the H-poset. Any least upper bound of A,B would have H≤5 since J is an upper bound, and H>3 since A,B are distinct. It must then be J, which is not ≤K. Contradiction. This proves all odd n>=7 not join-semilattice, not merely a finite counterexample. It uses the established forbidden-7 premise, not a new proof thereof.

Independent finite replay n=3..7: enumerate full labeled orientations into permutation/converse orbits, retain representative masks on lexicographic unordered pairs (bit1 means lower vertex→higher). Compute H by subset DP, strict increasing reachability via union in decreasing H order. For each pair, minimal common uppers and maximal common lowers are computed literally (zero or >1 fails). Count covers by eliminating every intermediate reachable vertex, then maximal chains from transitive by DP. Möbius via sum over all proper lower interval vertices.
```json
[
 {
  "n": 3,
  "V": 2,
  "minima": [
   [
    0,
    1
   ]
  ],
  "maxima": [
   [
    2,
    3,
    -1,
    "1"
   ]
  ],
  "badJoin": 0,
  "badMeet": 0
 },
 {
  "n": 4,
  "V": 3,
  "minima": [
   [
    0,
    1
   ]
  ],
  "maxima": [
   [
    4,
    5,
    0,
    "1"
   ]
  ],
  "badJoin": 0,
  "badMeet": 0
 },
 {
  "n": 5,
  "V": 10,
  "minima": [
   [
    0,
    1
   ]
  ],
  "maxima": [
   [
    40,
    15,
    0,
    "4"
   ],
   [
    76,
    15,
    0,
    "4"
   ]
  ],
  "badJoin": 1,
  "badMeet": 0,
  "wj": [
   40,
   76,
   15,
   15,
   []
  ]
 },
 {
  "n": 6,
  "V": 34,
  "minima": [
   [
    0,
    1
   ]
  ],
  "maxima": [
   [
    408,
    45,
    0,
    "266"
   ],
   [
    1332,
    45,
    0,
    "575"
   ],
   [
    144,
    37,
    0,
    "130"
   ]
  ],
  "badJoin": 51,
  "badMeet": 36,
  "wj": [
   2,
   9,
   3,
   5,
   [
    [
     8,
     9
    ],
    [
     10,
     9
    ]
   ]
  ],
  "wm": [
   8,
   10,
   9,
   9,
   [
    [
     4,
     5
    ],
    [
     9,
     5
    ]
   ]
  ]
 },
 {
  "n": 7,
  "V": 272,
  "minima": [
   [
    0,
    1
   ]
  ],
  "maxima": [
   [
    85298,
    189,
    0,
    "4767111470"
   ],
   [
    17976,
    175,
    0,
    "11504641060"
   ],
   [
    22066,
    171,
    0,
    "6121742368"
   ],
   [
    5680,
    159,
    0,
    "1671200952"
   ],
   [
    9520,
    159,
    0,
    "5401042262"
   ],
   [
    9521,
    159,
    0,
    "12399909906"
   ],
   [
    8992,
    135,
    0,
    "137568488"
   ],
   [
    4640,
    123,
    0,
    "86651746"
   ]
  ],
  "badJoin": 6555,
  "badMeet": 6126,
  "wj": [
   2,
   5,
   3,
   3,
   [
    [
     151,
     9
    ],
    [
     4,
     5
    ]
   ]
  ],
  "wm": [
   4,
   151,
   5,
   9,
   [
    [
     2,
     3
    ],
    [
     5,
     3
    ]
   ]
  ]
 }
]
```
At n=7 there are 6555 failed joins, 6126 failed meets and 8 maximal classes (only one global H maximum). The archived n7 lattice claim is false; n5 and n6 failures reproduced. A zero Möbius value is not proof of topological triviality. No claim is made for all even orders. The construction uses the same component-labeled witness logic as Parmenides's junction-tree repeat charge: collapsing the named positions loses the actual join failure.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0af3752f6b0b8f863f210e85f6e5514964937c58 — opus-2026-07-17-S388: close-out -- THM-1195 tent-integral criterion + the threshold coincidence explaining why LRC(n) is tight at lambda = 1/n + script + HYP-7740 + session log
- https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e — codex-2026-06-17-S5: LRC14 private-obligation residual classifier
- https://github.com/eliottcassidy2000/math/commit/5c4194f8a0f20a4febfb2048afa1e567ca566a96 — klein-2026-07-20-S328: three diverse JC counterexamples printed for owner (plane-radical det -4 deg 3; deg-9 shear-word det 4 target (-1/4,3/16,-129/256); deg-27 translate-word det -8 target (-1/2,-3/2,5/2)); all exact-verified
