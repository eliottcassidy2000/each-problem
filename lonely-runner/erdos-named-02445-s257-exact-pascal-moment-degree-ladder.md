# S257: exact truncated Pascal-moment dual, sharp finite degree ladder and scissors split

Source [S257 Pascal pair-mass](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-three-equivalence-shadows-pascal-pair-mass-codex-s257.md). [Exact archived sector-miss model](https://github.com/eliottcassidy2000/math/blob/2bd6dc35df587a24408a7a000dfed0cfb2fd4e98/04-computation/lrc14_degree2_LP_closes_k10_kps.py); [HYP-3092](https://github.com/eliottcassidy2000/math/blob/2bd6dc35df587a24408a7a000dfed0cfb2fd4e98/05-knowledge/hypotheses/HYP-3092-cap-is-pair-normalized-pascal-mass.md). The finite dips in cap values do NOT coincide with the degree where the moment LP closes; there is a concrete degree-2 counterexample at k=10 even with zero cap dip.

## General exact dual
For a random integer T∈{0,...,m}, given its first d≤m binomial moments, let U_d be the largest possible mass at zero among all distributions with these moments. Then
 U_d = min over R of E[∏_(a∈R)(a−T)/a],
 where R⊂{1,...,m}, |R|=d, and:
 * if d is even, R is a union of d/2 disjoint adjacent pairs;
 * if d is odd, R has (d−1)/2 disjoint adjacent pairs plus the terminal m (none uses m).
The number of dual candidates is C(m−r,r) for d=2r, C(m−1−r,r) for d=2r+1. At d=m it is exactly the indicator T=0.

Proof: finite LP duality minimizes E[P(T)] over polynomials of degree≤d with P(0)≥1, P(t)≥0 on t>0. Normalizing P(0)=1 cannot increase the objective. This polyhedron in d real coefficient dimensions has no line, since a line polynomial would vanish at zero and all m positive nodes. Its finite attained minimum has a vertex optimum. A vertex has d independent active evaluations at distinct positive nodes (Vandermonde), so P is exactly the product with those d roots. P starts positive at zero, changes sign at each root; each negative open gap must contain no grid node, and the final negative tail in odd degree requires endpoint m. Conversely these root configurations are feasible vertices. This gives the exact moment optimum, not merely one polynomial certificate. All expectations depend only on the d binomial moments. No matrix inversion or rounded LP needed.

## S257 physical Pascal deck
For each E={0}∪(k−1)-subset of {1,...,14}, T(x)=7−|{floor(7 e x) mod 7:e∈E}|. The literal cells are cut by j/(7e), e=1..14; there are 448 cells in one period and common denominator 2522520. Count the seven sector-bit masks at each cell midpoint. The number of physical configurations at k=8,9,10,11 is 3432,3003,2002,1001, the actual Pascal row whose latter three are the source constants. The companion caps are 2243/5880,1979/4004,55/91,66/91. Apply the general exact dual at every degree1..6; integer cross multiplication throughout.

```json
[
  {
    "k": 8,
    "num": 3432,
    "degree": [
      {
        "d": 1,
        "viol": 3432,
        "max": [
          25897,
          35280
        ],
        "E": [
          0,
          2,
          4,
          6,
          7,
          8,
          10,
          12
        ],
        "root": [
          6
        ],
        "hat": [
          645216,
          768768,
          522522,
          282711,
          183183,
          90090,
          30030
        ]
      },
      {
        "d": 2,
        "viol": 28,
        "max": [
          2189,
          4410
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "root": [
          3,
          4
        ],
        "hat": [
          825396,
          616044,
          429000,
          267696,
          204204,
          128700,
          51480
        ]
      },
      {
        "d": 3,
        "viol": 2,
        "max": [
          2729,
          6615
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "root": [
          2,
          3,
          6
        ],
        "hat": [
          825396,
          616044,
          429000,
          267696,
          204204,
          128700,
          51480
        ]
      },
      {
        "d": 4,
        "viol": 0,
        "max": [
          2633,
          7350
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "root": [
          1,
          2,
          4,
          5
        ],
        "hat": [
          825396,
          616044,
          429000,
          267696,
          204204,
          128700,
          51480
        ]
      },
      {
        "d": 5,
        "viol": 0,
        "max": [
          1222,
          3675
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "root": [
          1,
          2,
          4,
          5,
          6
        ],
        "hat": [
          825396,
          616044,
          429000,
          267696,
          204204,
          128700,
          51480
        ]
      },
      {
        "d": 6,
        "viol": 0,
        "max": [
          481,
          1470
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "root": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "hat": [
          825396,
          616044,
          429000,
          267696,
          204204,
          128700,
          51480
        ]
      }
    ],
    "viol3": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      [
        0,
        2,
        4,
        6,
        8,
        10,
        12,
        14
      ]
    ]
  },
  {
    "k": 9,
    "num": 3003,
    "degree": [
      {
        "d": 1,
        "viol": 3003,
        "max": [
          9223,
          11760
        ],
        "E": [
          0,
          2,
          4,
          6,
          7,
          8,
          10,
          12,
          14
        ],
        "root": [
          6
        ],
        "hat": [
          1019304,
          605748,
          413985,
          231231,
          149292,
          77220,
          25740
        ]
      },
      {
        "d": 2,
        "viol": 30,
        "max": [
          1333,
          2352
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "root": [
          3,
          4
        ],
        "hat": [
          1049763,
          560274,
          347490,
          236808,
          167310,
          115830,
          45045
        ]
      },
      {
        "d": 3,
        "viol": 0,
        "max": [
          26083,
          52920
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "root": [
          2,
          3,
          6
        ],
        "hat": [
          1049763,
          560274,
          347490,
          236808,
          167310,
          115830,
          45045
        ]
      },
      {
        "d": 4,
        "viol": 0,
        "max": [
          3259,
          7350
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "root": [
          1,
          2,
          4,
          5
        ],
        "hat": [
          1049763,
          560274,
          347490,
          236808,
          167310,
          115830,
          45045
        ]
      },
      {
        "d": 5,
        "viol": 0,
        "max": [
          12373,
          29400
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "root": [
          1,
          2,
          4,
          5,
          6
        ],
        "hat": [
          1049763,
          560274,
          347490,
          236808,
          167310,
          115830,
          45045
        ]
      },
      {
        "d": 6,
        "viol": 0,
        "max": [
          2447,
          5880
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "root": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "hat": [
          1049763,
          560274,
          347490,
          236808,
          167310,
          115830,
          45045
        ]
      }
    ],
    "viol3": []
  },
  {
    "k": 10,
    "num": 2002,
    "degree": [
      {
        "d": 1,
        "viol": 2002,
        "max": [
          1808,
          2205
        ],
        "E": [
          0,
          2,
          4,
          5,
          6,
          7,
          8,
          10,
          12,
          14
        ],
        "root": [
          6
        ],
        "hat": [
          1210209,
          630630,
          295581,
          169884,
          113256,
          77220,
          25740
        ]
      },
      {
        "d": 2,
        "viol": 15,
        "max": [
          66757,
          105840
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "root": [
          3,
          4
        ],
        "hat": [
          1272557,
          472758,
          272415,
          207350,
          157300,
          100100,
          40040
        ]
      },
      {
        "d": 3,
        "viol": 0,
        "max": [
          45253,
          79380
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "root": [
          2,
          3,
          6
        ],
        "hat": [
          1272557,
          472758,
          272415,
          207350,
          157300,
          100100,
          40040
        ]
      },
      {
        "d": 4,
        "viol": 0,
        "max": [
          37,
          70
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "root": [
          1,
          2,
          4,
          5
        ],
        "hat": [
          1272557,
          472758,
          272415,
          207350,
          157300,
          100100,
          40040
        ]
      },
      {
        "d": 5,
        "viol": 0,
        "max": [
          5981,
          11760
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "root": [
          1,
          2,
          4,
          5,
          6
        ],
        "hat": [
          1272557,
          472758,
          272415,
          207350,
          157300,
          100100,
          40040
        ]
      },
      {
        "d": 6,
        "viol": 0,
        "max": [
          8899,
          17640
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "root": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "hat": [
          1272557,
          472758,
          272415,
          207350,
          157300,
          100100,
          40040
        ]
      }
    ],
    "viol3": []
  },
  {
    "k": 11,
    "num": 1001,
    "degree": [
      {
        "d": 1,
        "viol": 1001,
        "max": [
          29737,
          35280
        ],
        "E": [
          0,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          10,
          12,
          14
        ],
        "root": [
          6
        ],
        "hat": [
          1428570,
          501501,
          230373,
          161304,
          97812,
          77220,
          25740
        ]
      },
      {
        "d": 2,
        "viol": 0,
        "max": [
          508,
          735
        ],
        "E": [
          0,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          10,
          12,
          14
        ],
        "root": [
          3,
          4
        ],
        "hat": [
          1428570,
          501501,
          230373,
          161304,
          97812,
          77220,
          25740
        ]
      },
      {
        "d": 3,
        "viol": 0,
        "max": [
          14377,
          22680
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "root": [
          2,
          3,
          6
        ],
        "hat": [
          1466751,
          366938,
          236522,
          189046,
          135135,
          92092,
          36036
        ]
      },
      {
        "d": 4,
        "viol": 0,
        "max": [
          26603,
          44100
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "root": [
          1,
          2,
          4,
          5
        ],
        "hat": [
          1466751,
          366938,
          236522,
          189046,
          135135,
          92092,
          36036
        ]
      },
      {
        "d": 5,
        "viol": 0,
        "max": [
          103231,
          176400
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "root": [
          1,
          2,
          4,
          5,
          6
        ],
        "hat": [
          1466751,
          366938,
          236522,
          189046,
          135135,
          92092,
          36036
        ]
      },
      {
        "d": 6,
        "viol": 0,
        "max": [
          3419,
          5880
        ],
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "root": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "hat": [
          1466751,
          366938,
          236522,
          189046,
          135135,
          92092,
          36036
        ]
      }
    ],
    "viol3": []
  }
]
```

**Sharp degree needed for this finite physical deck:** k8:4, k9:3, k10:3, k11:2. At k8 the only two cubic failures are the 8-term AP and its double. At k9 degree3 closes all 3003. At k10 degree2 FAILS on 15/2002, so the fact that the cap equals the pair-Pascal mass does not prove that degree2 suffices. In particular E={0,...,9} has physical q distribution
 [1272557,472758,272415,207350,157300,100100,40040]/2522520.
 Its first binomial moments 10523/8820,4811/3528 admit an alternative distribution on {0,3,4} with masses 66757/105840,3757/13230,1003/11760, respectively. The zero mass exceeds cap55/91 while the physical mass is 8899/17640. The degree2 upper polynomial with roots3,4 attains that alternative mass, certifying actual LP optimality. This is an explicit obstruction to a universal pair-only proof using just these two moments, not a counterexample to the covering bound. The degree3 maximum on the bounded k10 deck is45253/79380<55/91. A degree-4 gap at k8, degree-3 at k9 and k10, rather than the cap dip alone, is the actual finite proof-cost register.

## Equal scalar mass, different scissors
On these same physical cells retain the component lengths of the open interiors with T=0, coalescing adjacent safe cells. At k8 the two configurations
 E1={0,1,2,4,5,6,8,12}, E2={0,1,4,9,10,11,12,13}
 have exactly equal q0=210210/2522520=1/12, but 7 versus18 coalesced components, and longest lengths60060/2522520=1/42 versus27720/2522520=1/91. All these are sector-full sets, not original-time lonely arcs. Same cardinal k, same safe measure, different geometry and moments. The largest component count separations on the finite deck are 11,13,10,13 at k8,9,10,11. Exact records:
```json
[
  {
    "k": 8,
    "distinct": 2919,
    "coll": {
      "key": 210210,
      "lo": {
        "E": [
          0,
          1,
          2,
          4,
          5,
          6,
          8,
          12
        ],
        "h": [
          210210,
          1114113,
          663663,
          225225,
          189189,
          90090,
          30030
        ],
        "n": 7,
        "maxl": 60060
      },
      "hi": {
        "E": [
          0,
          1,
          4,
          9,
          10,
          11,
          12,
          13
        ],
        "h": [
          210210,
          831096,
          878220,
          382774,
          120120,
          72380,
          27720
        ],
        "n": 18,
        "maxl": 27720
      }
    },
    "max": 11
  },
  {
    "k": 9,
    "distinct": 2873,
    "coll": {
      "key": 395538,
      "lo": {
        "E": [
          0,
          1,
          2,
          3,
          4,
          5,
          7,
          10,
          12
        ],
        "h": [
          395538,
          1243242,
          451308,
          190476,
          126126,
          85800,
          30030
        ],
        "n": 15,
        "maxl": 51480
      },
      "hi": {
        "E": [
          0,
          2,
          5,
          7,
          8,
          9,
          10,
          12,
          14
        ],
        "h": [
          395538,
          873301,
          818103,
          225082,
          113256,
          71500,
          25740
        ],
        "n": 28,
        "maxl": 28028
      }
    },
    "max": 13
  },
  {
    "k": 10,
    "distinct": 1981,
    "coll": {
      "key": 512655,
      "lo": {
        "E": [
          0,
          1,
          2,
          3,
          5,
          6,
          8,
          9,
          10,
          14
        ],
        "h": [
          512655,
          1235091,
          427570,
          152152,
          97812,
          71500,
          25740
        ],
        "n": 23,
        "maxl": 45045
      },
      "hi": {
        "E": [
          0,
          1,
          5,
          6,
          7,
          8,
          10,
          11,
          12,
          14
        ],
        "h": [
          512655,
          1258608,
          407355,
          152490,
          97812,
          67860,
          25740
        ],
        "n": 33,
        "maxl": 36036
      }
    },
    "max": 10
  },
  {
    "k": 11,
    "distinct": 998,
    "coll": {
      "key": 952926,
      "lo": {
        "E": [
          0,
          1,
          2,
          4,
          5,
          6,
          9,
          10,
          11,
          12,
          14
        ],
        "h": [
          952926,
          938236,
          260832,
          179114,
          97812,
          67860,
          25740
        ],
        "n": 26,
        "maxl": 85800
      },
      "hi": {
        "E": [
          0,
          2,
          3,
          4,
          5,
          7,
          8,
          9,
          11,
          12,
          13
        ],
        "h": [
          952926,
          923450,
          298342,
          145152,
          105630,
          69300,
          27720
        ],
        "n": 39,
        "maxl": 72765
      }
    },
    "max": 13
  }
]
```
The two-moment keys themselves have counts3431,3003,2002,1001 on the four decks; no differing q0 at the same pair-moment key in this small bounded bank. Thus the obstruction above is genuinely a moment-relaxation obstruction, not an unsupported claim that the physical deck has a pair-moment collision. This keeps equinumerosity, measure, and exact moment relaxation distinct.

Reproduction: cut all integers j in [0,7e] using the common D, sort unique edges; on each cell (a,b) integer in D units sector_e=floor(7e(a+b)/(2D)) mod7. OR the k masks, count missing bits, add b−a to hist. For each d enumerate all adjacent pairs/root patterns and minimize Σ hist[t]∏(a−t)/(D∏a) by integer cross multiplication. Scan all 9438 choices of E. Coalesce T0 cells for the scissors record. The bounded nature of the deck is explicit.

Three historical roots: S257 pair-normalized Pascal (the actual 1001/2002/3003 bank), [S233 middle-level median closure](https://github.com/eliottcassidy2000/each-problem/commit/c755482eba05c7bb10feda491a9f513807a9e506) (higher closure differs from the original level), [S248 CRT marginal-null cubes](https://github.com/eliottcassidy2000/each-problem/commit/10feebc7be88c1db9ea91571d2c2834a387f3f5a) (joint counts can hide higher distinctions). Peer Fermat's just-reported fixed-center Pollock count likewise distinguishes physical configurations from abstract feasible moment addresses. Here the explicit abstract distribution passes moment constraints but does not describe the observed physical histogram. Neither all-height cap extremality nor unrestricted LRC14 is settled.
