# S66 — complete all-order small-cycle stock through α1=15

Source [Kind-Pasteur S66](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). The archive's sampled α1=10 assertion cannot bound arbitrary ordinal sums. [Littlewood](https://github.com/eliottcassidy2000/each-problem/commit/bfad2fc0a9f5ccbc16ff7a23d14da9d7b5df17a9) already independently closes the line at 10. Extend to every α1≤15, including the next strict all-conflicting obstruction at 14.

From [S64 cycle floor](https://github.com/eliottcassidy2000/each-problem/commit/b9af8eaa61ff8920cd2612b2d012edc715c29456), every strong board of order n has α1≥floor((n−1)^2/4). Thus α1≤15 forces every nontrivial SCC to have order≤8. Since every directed cycle stays in a single SCC, α1 adds and the packing polynomials multiply. This is an all-order reduction, not an extrapolation of the order-eight census.

Exhaustively extend canonical representatives by all new vertex orientations, stable outdegree color refinement followed by within-color permutation minimization. Retain exactly the strong boards with α1≤15. Compute their full polynomials via rooted smallest-vertex DFS and subset packing recurrence. Census:
[
  {
    "n": 2,
    "classes": 1,
    "smallStrong": 0,
    "minStrongAlpha1": null,
    "maxStrongAlpha1": 0
  },
  {
    "n": 3,
    "classes": 2,
    "smallStrong": 1,
    "minStrongAlpha1": 1,
    "maxStrongAlpha1": 1
  },
  {
    "n": 4,
    "classes": 4,
    "smallStrong": 1,
    "minStrongAlpha1": 2,
    "maxStrongAlpha1": 2
  },
  {
    "n": 5,
    "classes": 12,
    "smallStrong": 6,
    "minStrongAlpha1": 4,
    "maxStrongAlpha1": 7
  },
  {
    "n": 6,
    "classes": 56,
    "smallStrong": 27,
    "minStrongAlpha1": 6,
    "maxStrongAlpha1": 20
  },
  {
    "n": 7,
    "classes": 456,
    "smallStrong": 13,
    "minStrongAlpha1": 9,
    "maxStrongAlpha1": 80
  },
  {
    "n": 8,
    "classes": 6880,
    "smallStrong": 5,
    "minStrongAlpha1": 12,
    "maxStrongAlpha1": 218
  }
]

Distinct strong stock with example adjacency masks (bit j indicates outgoing arc to j):
[{"n":3,"A":[2,4,1],"P":[1,1]},{"n":4,"A":[6,12,8,1],"P":[1,2]},{"n":5,"A":[14,28,24,16,1],"P":[1,4]},{"n":5,"A":[14,12,24,16,3],"P":[1,5]},{"n":5,"A":[22,12,24,17,2],"P":[1,6]},{"n":5,"A":[6,12,24,17,3],"P":[1,7]},{"n":6,"A":[30,60,56,48,32,1],"P":[1,8]},{"n":6,"A":[30,28,56,48,32,3],"P":[1,11]},{"n":6,"A":[30,60,24,48,32,5],"P":[1,9]},{"n":6,"A":[46,28,56,48,33,2],"P":[1,12,2]},{"n":6,"A":[46,60,24,48,33,4],"P":[1,9,1]},{"n":6,"A":[14,60,24,48,33,5],"P":[1,14,1]},{"n":6,"A":[46,28,24,48,33,6],"P":[1,14,2]},{"n":6,"A":[14,60,56,16,33,9],"P":[1,12]},{"n":6,"A":[46,28,56,16,33,10],"P":[1,12,1]},{"n":6,"A":[46,60,24,48,1,20],"P":[1,11,1]},{"n":6,"A":[30,44,56,16,34,9],"P":[1,13,1]},{"n":6,"A":[30,12,56,48,2,19],"P":[1,10,2]},{"n":6,"A":[30,12,56,16,2,27],"P":[1,6,1]},{"n":6,"A":[14,12,56,48,35,3],"P":[1,14,4]},{"n":7,"A":[62,124,120,112,32,64,17],"P":[1,13]},{"n":7,"A":[62,124,56,112,32,64,21],"P":[1,15]},{"n":7,"A":[62,28,56,112,32,2,55],"P":[1,14,3]},{"n":7,"A":[62,124,24,48,32,68,29],"P":[1,13,2]},{"n":7,"A":[62,124,24,112,32,4,53],"P":[1,9,3]},{"n":8,"A":[126,252,56,240,96,64,4,117],"P":[1,14,6]},{"n":8,"A":[126,252,120,48,224,64,8,109],"P":[1,15,5]},{"n":8,"A":[126,252,56,240,32,64,20,117],"P":[1,12,8]}]

For each t from 0 to15, recursively multiply every polynomial at t−a by each stock with α1=a>0, retaining distinct products. D_0={1}; the iteration is exact in both directions via ordinal sums, with singleton spectators arbitrary. Keep the minimum sum of component orders per polynomial.
[
  {
    "t": 0,
    "count": 1,
    "min2": 0,
    "max2": 0,
    "alpha2": [
      0
    ],
    "minOrder": 0,
    "minWitness": [
      {
        "P": [
          1
        ],
        "n": 0,
        "comps": []
      }
    ]
  },
  {
    "t": 1,
    "count": 1,
    "min2": 0,
    "max2": 0,
    "alpha2": [
      0
    ],
    "minOrder": 3,
    "minWitness": [
      {
        "P": [
          1,
          1
        ],
        "n": 3,
        "comps": [
          [
            1,
            1
          ]
        ]
      }
    ]
  },
  {
    "t": 2,
    "count": 2,
    "min2": 0,
    "max2": 1,
    "alpha2": [
      0,
      1
    ],
    "minOrder": 4,
    "minWitness": [
      {
        "P": [
          1,
          2
        ],
        "n": 4,
        "comps": [
          [
            1,
            2
          ]
        ]
      }
    ]
  },
  {
    "t": 3,
    "count": 2,
    "min2": 2,
    "max2": 3,
    "alpha2": [
      2,
      3
    ],
    "minOrder": 7,
    "minWitness": [
      {
        "P": [
          1,
          3,
          2
        ],
        "n": 7,
        "comps": [
          [
            1,
            2
          ],
          [
            1,
            1
          ]
        ]
      }
    ]
  },
  {
    "t": 4,
    "count": 4,
    "min2": 0,
    "max2": 6,
    "alpha2": [
      0,
      4,
      5,
      6
    ],
    "minOrder": 5,
    "minWitness": [
      {
        "P": [
          1,
          4
        ],
        "n": 5,
        "comps": [
          [
            1,
            4
          ]
        ]
      }
    ]
  },
  {
    "t": 5,
    "count": 5,
    "min2": 0,
    "max2": 10,
    "alpha2": [
      0,
      4,
      8,
      9,
      10
    ],
    "minOrder": 5,
    "minWitness": [
      {
        "P": [
          1,
          5
        ],
        "n": 5,
        "comps": [
          [
            1,
            5
          ]
        ]
      }
    ]
  },
  {
    "t": 6,
    "count": 9,
    "min2": 0,
    "max2": 15,
    "alpha2": [
      0,
      1,
      5,
      8,
      9,
      12,
      13,
      14,
      15
    ],
    "minOrder": 5,
    "minWitness": [
      {
        "P": [
          1,
          6
        ],
        "n": 5,
        "comps": [
          [
            1,
            6
          ]
        ]
      }
    ]
  },
  {
    "t": 7,
    "count": 11,
    "min2": 0,
    "max2": 21,
    "alpha2": [
      0,
      6,
      7,
      10,
      11,
      14,
      15,
      18,
      19,
      20,
      21
    ],
    "minOrder": 5,
    "minWitness": [
      {
        "P": [
          1,
          7
        ],
        "n": 5,
        "comps": [
          [
            1,
            7
          ]
        ]
      }
    ]
  },
  {
    "t": 8,
    "count": 17,
    "min2": 0,
    "max2": 28,
    "alpha2": [
      0,
      7,
      12,
      13,
      14,
      16,
      17,
      18,
      20,
      21,
      22,
      24,
      25,
      26,
      27,
      28
    ],
    "minOrder": 6,
    "minWitness": [
      {
        "P": [
          1,
          8
        ],
        "n": 6,
        "comps": [
          [
            1,
            8
          ]
        ]
      }
    ]
  },
  {
    "t": 9,
    "count": 23,
    "min2": 0,
    "max2": 36,
    "alpha2": [
      0,
      1,
      3,
      8,
      14,
      15,
      20,
      21,
      22,
      24,
      25,
      26,
      28,
      29,
      30,
      32,
      33,
      34,
      35,
      36
    ],
    "minOrder": 6,
    "minWitness": [
      {
        "P": [
          1,
          9
        ],
        "n": 6,
        "comps": [
          [
            1,
            9
          ]
        ]
      }
    ]
  },
  {
    "t": 10,
    "count": 33,
    "min2": 2,
    "max2": 45,
    "alpha2": [
      2,
      9,
      10,
      12,
      16,
      17,
      23,
      24,
      25,
      28,
      29,
      30,
      31,
      32,
      33,
      34,
      35,
      36,
      37,
      38,
      39,
      40,
      41,
      42,
      43,
      44,
      45
    ],
    "minOrder": 6,
    "minWitness": [
      {
        "P": [
          1,
          10,
          2
        ],
        "n": 6,
        "comps": [
          [
            1,
            10,
            2
          ]
        ]
      }
    ]
  },
  {
    "t": 11,
    "count": 44,
    "min2": 0,
    "max2": 55,
    "alpha2": [
      0,
      1,
      12,
      18,
      19,
      20,
      21,
      22,
      26,
      27,
      28,
      30,
      31,
      32,
      33,
      34,
      35,
      38,
      39,
      40,
      41,
      42,
      43,
      44,
      45,
      46,
      47,
      48,
      49,
      50,
      51,
      52,
      53,
      54,
      55
    ],
    "minOrder": 6,
    "minWitness": [
      {
        "P": [
          1,
          11
        ],
        "n": 6,
        "comps": [
          [
            1,
            11
          ]
        ]
      }
    ]
  },
  {
    "t": 12,
    "count": 64,
    "min2": 0,
    "max2": 66,
    "alpha2": [
      0,
      1,
      2,
      8,
      11,
      12,
      22,
      23,
      29,
      30,
      31,
      32,
      33,
      35,
      36,
      37,
      38,
      39,
      41,
      42,
      43,
      44,
      45,
      46,
      48,
      49,
      50,
      51,
      52,
      53,
      54,
      55,
      56,
      57,
      58,
      59,
      60,
      61,
      62,
      63,
      64,
      65,
      66
    ],
    "minOrder": 6,
    "minWitness": [
      {
        "P": [
          1,
          12
        ],
        "n": 6,
        "comps": [
          [
            1,
            12
          ]
        ]
      }
    ]
  },
  {
    "t": 13,
    "count": 85,
    "min2": 0,
    "max2": 78,
    "alpha2": [
      0,
      1,
      2,
      12,
      13,
      14,
      20,
      22,
      23,
      24,
      34,
      35,
      36,
      37,
      39,
      40,
      41,
      42,
      43,
      44,
      45,
      47,
      48,
      49,
      50,
      51,
      52,
      53,
      54,
      55,
      56,
      57,
      58,
      60,
      61,
      62,
      63,
      64,
      65,
      66,
      67,
      68,
      69,
      70,
      71,
      72,
      73,
      74,
      75,
      76,
      77,
      78
    ],
    "minOrder": 6,
    "minWitness": [
      {
        "P": [
          1,
          13
        ],
        "n": 7,
        "comps": [
          [
            1,
            13
          ]
        ]
      }
    ]
  },
  {
    "t": 14,
    "count": 120,
    "min2": 1,
    "max2": 91,
    "alpha2": [
      1,
      2,
      3,
      4,
      6,
      13,
      14,
      15,
      24,
      25,
      26,
      27,
      32,
      33,
      35,
      36,
      37,
      42,
      45,
      46,
      47,
      48,
      49,
      50,
      52,
      53,
      54,
      55,
      56,
      57,
      58,
      59,
      60,
      61,
      62,
      63,
      64,
      65,
      66,
      67,
      68,
      69,
      70,
      71,
      72,
      73,
      74,
      75,
      76,
      77,
      78,
      79,
      80,
      81,
      82,
      83,
      84,
      85,
      86,
      87,
      88,
      89,
      90,
      91
    ],
    "minOrder": 6,
    "minWitness": [
      {
        "P": [
          1,
          14,
          1
        ],
        "n": 6,
        "comps": [
          [
            1,
            14,
            1
          ]
        ]
      }
    ]
  },
  {
    "t": 15,
    "count": 157,
    "min2": 0,
    "max2": 105,
    "alpha2": [
      0,
      5,
      15,
      16,
      17,
      18,
      20,
      26,
      27,
      28,
      29,
      38,
      39,
      40,
      41,
      44,
      45,
      46,
      47,
      48,
      49,
      50,
      51,
      52,
      54,
      55,
      56,
      57,
      58,
      59,
      60,
      61,
      62,
      63,
      64,
      65,
      66,
      67,
      68,
      69,
      70,
      71,
      72,
      73,
      74,
      75,
      76,
      77,
      78,
      79,
      80,
      81,
      82,
      83,
      84,
      85,
      86,
      87,
      88,
      89,
      90,
      91,
      92,
      93,
      94,
      95,
      96,
      97,
      98,
      99,
      100,
      101,
      102,
      103,
      104,
      105
    ],
    "minOrder": 7,
    "minWitness": [
      {
        "P": [
          1,
          15
        ],
        "n": 7,
        "comps": [
          [
            1,
            15
          ]
        ]
      }
    ]
  }
]

The counts through t=15 are 1, 1, 2, 2, 4, 5, 9, 11, 17, 23, 33, 44, 64, 85, 120, 157. In particular the 33 at t=10 agree with Littlewood; t=14 has 120 polynomials and the sharp minimum α2=1, while at t=13 and15 the minimum is 0. The precise α2 spectrum can have holes even when many higher-degree polynomials share an α2 read (see tables). These are finite, all-order classifications under a bound on named single cycles, not evidence that every formal coefficient vector is realizable. The next threshold t=16 requires order-nine strong stock.

The component-budget proof is another instance of [Shannon's linear physical core](https://github.com/eliottcassidy2000/each-problem/commit/017c5429d786410fac496dadca5b703e13147594), but bounded α1 and bounded Hamilton birth are distinct conditions.
