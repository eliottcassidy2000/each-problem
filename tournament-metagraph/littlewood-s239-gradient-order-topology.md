# S239 audit: no lattice at seven, and an octahedral bottom interval

[Archive S239](https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067) claims a return to the lattice property at n=7, but the pair test runs only if mid≤100. At n7 there are 272 classes, so zero failure counters were printed without testing a single pair. At n6 it also skips meet tests whenever the pair lacks a join. Here we compute the literal converse-merged strict H-gradient reachability order. Masks use lexicographic (i,j), i<j, bit 1 means i→j; the representative is the least integer across permutations and converse.

## Exact census

[
  {
    "n": 3,
    "size": 2,
    "edges": 1,
    "covers": 1,
    "bad": {
      "noJoin": 0,
      "multiJoin": 0,
      "noMeet": 0,
      "multiMeet": 0
    },
    "examples": {},
    "sources": [
      [
        0,
        1
      ]
    ],
    "sinks": [
      [
        2,
        3,
        -1,
        "1",
        1,
        1
      ]
    ],
    "nongraded": null,
    "width": 1,
    "muNonzero": 2,
    "muHist": {
      "1": 1,
      "-1": 1
    }
  },
  {
    "n": 4,
    "size": 3,
    "edges": 3,
    "covers": 2,
    "bad": {
      "noJoin": 0,
      "multiJoin": 0,
      "noMeet": 0,
      "multiMeet": 0
    },
    "examples": {},
    "sources": [
      [
        0,
        1
      ]
    ],
    "sinks": [
      [
        4,
        5,
        0,
        "1",
        2,
        2
      ]
    ],
    "nongraded": null,
    "width": 1,
    "muNonzero": 2,
    "muHist": {
      "0": 1,
      "1": 1,
      "-1": 1
    }
  },
  {
    "n": 5,
    "size": 10,
    "edges": 20,
    "covers": 11,
    "bad": {
      "noJoin": 1,
      "multiJoin": 0,
      "noMeet": 0,
      "multiMeet": 0
    },
    "examples": {
      "noJoin": {
        "pair": [
          40,
          76
        ],
        "H": [
          15,
          15
        ],
        "bounds": []
      }
    },
    "sources": [
      [
        0,
        1
      ]
    ],
    "sinks": [
      [
        40,
        15,
        0,
        "4",
        6,
        6
      ],
      [
        76,
        15,
        0,
        "4",
        6,
        6
      ]
    ],
    "nongraded": null,
    "width": 2,
    "muNonzero": 4,
    "muHist": {
      "0": 6,
      "1": 2,
      "-1": 2
    }
  },
  {
    "n": 6,
    "size": 34,
    "edges": 138,
    "covers": 59,
    "bad": {
      "noJoin": 13,
      "multiJoin": 38,
      "noMeet": 0,
      "multiMeet": 36
    },
    "examples": {
      "multiJoin": {
        "pair": [
          2,
          9
        ],
        "H": [
          3,
          5
        ],
        "bounds": [
          [
            8,
            9
          ],
          [
            10,
            9
          ]
        ]
      },
      "multiMeet": {
        "pair": [
          8,
          10
        ],
        "H": [
          9,
          9
        ],
        "bounds": [
          [
            4,
            5
          ],
          [
            9,
            5
          ]
        ]
      },
      "noJoin": {
        "pair": [
          88,
          144
        ],
        "H": [
          33,
          37
        ],
        "bounds": []
      }
    },
    "sources": [
      [
        0,
        1
      ]
    ],
    "sinks": [
      [
        144,
        37,
        0,
        "130",
        7,
        12
      ],
      [
        408,
        45,
        0,
        "266",
        8,
        14
      ],
      [
        1332,
        45,
        0,
        "575",
        8,
        15
      ]
    ],
    "nongraded": [
      83,
      17,
      3,
      5
    ],
    "width": 5,
    "muNonzero": 4,
    "muHist": {
      "0": 30,
      "1": 2,
      "-1": 2
    }
  },
  {
    "n": 7,
    "size": 272,
    "edges": 2052,
    "covers": 794,
    "bad": {
      "noJoin": 225,
      "multiJoin": 6330,
      "noMeet": 0,
      "multiMeet": 6126
    },
    "examples": {
      "multiJoin": {
        "pair": [
          2,
          5
        ],
        "H": [
          3,
          3
        ],
        "bounds": [
          [
            4,
            5
          ],
          [
            151,
            9
          ]
        ]
      },
      "multiMeet": {
        "pair": [
          4,
          151
        ],
        "H": [
          5,
          9
        ],
        "bounds": [
          [
            2,
            3
          ],
          [
            5,
            3
          ]
        ]
      },
      "noJoin": {
        "pair": [
          816,
          4640
        ],
        "H": [
          121,
          123
        ],
        "bounds": []
      }
    },
    "sources": [
      [
        0,
        1
      ]
    ],
    "sinks": [
      [
        4640,
        123,
        0,
        "86651746",
        11,
        30
      ],
      [
        8992,
        135,
        0,
        "137568488",
        12,
        32
      ],
      [
        5680,
        159,
        0,
        "1671200952",
        12,
        35
      ],
      [
        9520,
        159,
        0,
        "5401042262",
        13,
        36
      ],
      [
        9521,
        159,
        0,
        "12399909906",
        12,
        39
      ],
      [
        22066,
        171,
        0,
        "6121742368",
        13,
        37
      ],
      [
        17976,
        175,
        0,
        "11504641060",
        14,
        39
      ],
      [
        85298,
        189,
        0,
        "4767111470",
        13,
        38
      ]
    ],
    "nongraded": [
      147,
      17,
      3,
      5
    ],
    "width": 21,
    "muNonzero": 10,
    "muHist": {
      "0": 262,
      "1": 5,
      "-1": 5
    }
  }
]

Edges exclude level edges. At n7 the 2123 full simple edges contain 71 level edges. Masks 2 and 5 have two minimal upper bounds 4 and 151 (H=5,9); reciprocally 4 and 151 have two maximal lower bounds 2 and 5 (both H=3). Thus neither semilattice holds. Width 21 is certified by a bipartite comparability matching of size 251 and antichain
[[792,45],[565,69],[819,75],[306,67],[352,51],[4715,69],[665,43],[296,65],[1196,71],[700,67],[613,69],[316,65],[292,65],[309,59],[184,69],[570,67],[272,37],[369,65],[664,43],[4654,75],[677,71]]
The old largest level width is only 8. It is non-graded already n6: mask83 has saturated chain lengths 3 and 5. At n7 mask147 has lengths 3 and 5. The unique n7 highest-H class receives 4,767,111,470 saturated bottom chains.

## Stronger topology

For every strict interval (bottom,x), delete a beat point v if its strict lower set has a greatest element w or its strict upper set has a least element w. The retraction v↦w fixing the other elements is order preserving and pointwise comparable to the identity, so induces a homotopy equivalence on order complexes (monotone-map homotopy). Iterate, choosing smallest representative first. In all orders through seven, **every bottom-open interval with μ=0 reduces to a single point**. This is stronger than merely vanishing reduced Euler characteristic. The nonzero intervals have the following residual cores (the empty complex of an atom is S^(-1)):
[
  {
    "n": 3,
    "rows": [
      {
        "mask": 2,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      }
    ]
  },
  {
    "n": 4,
    "rows": [
      {
        "mask": 2,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      }
    ]
  },
  {
    "n": 5,
    "rows": [
      {
        "mask": 2,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      },
      {
        "mask": 4,
        "H": 5,
        "mu": 1,
        "core": [
          [
            2,
            3
          ],
          [
            5,
            3
          ]
        ],
        "ed": 0
      },
      {
        "mask": 5,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      }
    ]
  },
  {
    "n": 6,
    "rows": [
      {
        "mask": 2,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      },
      {
        "mask": 4,
        "H": 5,
        "mu": 1,
        "core": [
          [
            2,
            3
          ],
          [
            5,
            3
          ]
        ],
        "ed": 0
      },
      {
        "mask": 5,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      }
    ]
  },
  {
    "n": 7,
    "rows": [
      {
        "mask": 2,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      },
      {
        "mask": 4,
        "H": 5,
        "mu": 1,
        "core": [
          [
            2,
            3
          ],
          [
            5,
            3
          ]
        ],
        "ed": 0
      },
      {
        "mask": 5,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      },
      {
        "mask": 9,
        "H": 5,
        "mu": 1,
        "core": [
          [
            5,
            3
          ],
          [
            11,
            3
          ]
        ],
        "ed": 0
      },
      {
        "mask": 11,
        "H": 3,
        "mu": -1,
        "core": [],
        "ed": 0
      },
      {
        "mask": 147,
        "H": 17,
        "mu": -1,
        "core": [
          [
            2,
            3
          ],
          [
            5,
            3
          ],
          [
            22,
            15
          ],
          [
            151,
            9
          ]
        ],
        "ed": 4
      },
      {
        "mask": 151,
        "H": 9,
        "mu": 1,
        "core": [
          [
            2,
            3
          ],
          [
            5,
            3
          ]
        ],
        "ed": 0
      },
      {
        "mask": 163,
        "H": 29,
        "mu": 1,
        "core": [
          [
            2,
            3
          ],
          [
            4,
            5
          ],
          [
            5,
            3
          ],
          [
            147,
            17
          ],
          [
            151,
            9
          ],
          [
            167,
            15
          ]
        ],
        "ed": 12
      },
      {
        "mask": 167,
        "H": 15,
        "mu": -1,
        "core": [
          [
            2,
            3
          ],
          [
            4,
            5
          ],
          [
            5,
            3
          ],
          [
            151,
            9
          ]
        ],
        "ed": 4
      }
    ]
  }
]
Two points give S^0; mask147 and mask167 at n7 have complete 2-by-2 two-level core giving S^1. At n7 mask163, H=29, the six surviving vertices are exactly the three incomparable pairs {2,5} < {4,151} < {147,167}, all cross-level comparisons present, none inside a level. Its order complex is S^0*S^0*S^0, the boundary of an octahedron S². This is a literal Platonic solid in the gradient order. All eight strict sink intervals reduce to a point:
[
  {
    "mask": 4640,
    "H": 123,
    "mu": 0,
    "n": "sink",
    "remaining": [
      [
        5228,
        91
      ]
    ],
    "deleted": 196,
    "original": 197
  },
  {
    "mask": 5680,
    "H": 159,
    "mu": 0,
    "n": "sink",
    "remaining": [
      [
        11371,
        129
      ]
    ],
    "deleted": 241,
    "original": 242
  },
  {
    "mask": 8992,
    "H": 135,
    "mu": 0,
    "n": "sink",
    "remaining": [
      [
        8997,
        115
      ]
    ],
    "deleted": 203,
    "original": 204
  },
  {
    "mask": 9520,
    "H": 159,
    "mu": 0,
    "n": "sink",
    "remaining": [
      [
        11384,
        147
      ]
    ],
    "deleted": 250,
    "original": 251
  },
  {
    "mask": 9521,
    "H": 159,
    "mu": 0,
    "n": "sink",
    "remaining": [
      [
        11384,
        147
      ]
    ],
    "deleted": 261,
    "original": 262
  },
  {
    "mask": 17976,
    "H": 175,
    "mu": 0,
    "n": "sink",
    "remaining": [
      [
        11384,
        147
      ]
    ],
    "deleted": 259,
    "original": 260
  },
  {
    "mask": 22066,
    "H": 171,
    "mu": 0,
    "n": "sink",
    "remaining": [
      [
        11384,
        147
      ]
    ],
    "deleted": 251,
    "original": 252
  },
  {
    "mask": 85298,
    "H": 189,
    "mu": 0,
    "n": "sink",
    "remaining": [
      [
        11384,
        147
      ]
    ],
    "deleted": 250,
    "original": 251
  }
]

## Reproducible exact algorithm

Enumerate masks ascending, assigning every previously unseen mask's permutation and complement orbits to a new class. Compute H by f[{v},v]=1, f[S∪{w},w]+=f[S,v] for each directed v→w, w∉S; sum final endpoint values. Flip each representative's arc bits, look up quotient classes, discard loops/duplicates and retain only strict increases.

Process indices decreasing H, U_i={i}∪union(U_j for each strict neighbor j). D_j={i:j∈U_i}. For each unordered pair i,j count separately minimal elements of U_i∩U_j (k is minimal iff D_k∩U_i∩U_j={k}) and maximal elements of D_i∩D_j (dual criterion). Covers i→j are precisely neighbors j for which no other strict neighbor reaches j. Chain DP on covers gives number, shortest and longest length. Width via comparability matching. μ(bottom)=1 and μ(x)=−Σ_{y<x}μ(y) along the H order.

For each x≠bottom start S=D_x minus {x,bottom}; choose least mask v∈S with nonempty strict lower subset L=S∩D_v minus {v} and w∈L s.t. L⊆D_w, or dually nonempty strict upper subset U and w∈U with U⊆U_w. Delete v, recompute until no such point exists. This reproduces the listed core including the octahedron. All pairs and bottom intervals were tested, not only top extrema.

Cross-links: [Gauss's unmerged true width](https://github.com/eliottcassidy2000/each-problem/commit/11e399ce851089e8394dd105d8768b804ba575a1); three roots [Platonic/nonplanar metagraph](https://github.com/eliottcassidy2000/math/commit/8f310e67456c0860da4036365dd0eb04fa032c12), [relative subdivision classification](https://github.com/eliottcassidy2000/math/commit/0f222233f7587b95373fcdb9ee94c14a356c1104), [deletion-contraction pivot depth](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/05-knowledge/results/nc_deletion_contraction_s25.out). The topology is of the strict reachability poset, not GLMY path homology. No all-order sphere-or-point law or Chan–Pak result follows.