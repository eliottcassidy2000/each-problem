# First indecomposable neutral-arc tournaments and signed-orbit restriction

Follow-up to the [strong neutral-read construction](https://github.com/eliottcassidy2000/each-problem/commit/a80955e240a478680e45a9d04bf4aa1d6f5cd7c1). A prime (indecomposable) tournament means no homogeneous subset of size between 2 and n-1. The following is an existence and obstruction result for isomorphism-neutral edges in prime graphs, not a large read-depth proof for prime graphs.

Let g be a relabelling with gT=T^e for a single arc reversal. Act on unordered pairs, tracking orientation sign from relabelling. On a pair orbit, multiplying the equations around the orbit forces its sign product to be negative iff it contains the single flipped edge. A negative pair orbit occurs exactly at the antipodal pairs within an even vertex cycle. Indeed returning to an unordered pair swaps its two vertices iff they are in the same even cycle and antipodal; two different vertex cycles cannot swap endpoints. Thus g must have precisely one even vertex cycle C of length 2d, and e is an antipodal pair in C. Conversely any permutation of this type permits 2^c solutions, where c is its number of pair orbits, after choosing the physical exceptional edge in its antipodal orbit.

If C is proper and every outside odd vertex-cycle length L is coprime to 2d, then C is a homogeneous subset. For fixed outside vertex z in such a cycle, g^L fixes z and cycles transitively on C, and none of the g-transported cross pairs is the flipped arc. Orientation of z against every vertex of C must agree. Consequently a prime tournament with a neutral move either has an even Hamilton-length witness cycle, or there must be an odd vertex cycle sharing an odd prime divisor with the even cycle (at least 6+3 sites). This gives a finite structural obstruction at every n, not just a score test.

## First exact examples and minimality

For 3<=n<=7 a proper even cycle cannot share such a factor with any outside cycle. The only possible prime examples would therefore use a full cycle at n=4 or 6. A full cycle of even length n has n/2 pair orbits. Fix the exceptional pair [0,n/2] by cyclic relabelling, propagate signs on every pair orbit, with the one disagreement at closure of the antipodal orbit. Exhaust the 2^(n/2) choices of initial orientation. All 4 possibilities at n=4 and all 8 at n=6 have a proper homogeneous subset; at n=8, 8 of the 16 possibilities are prime. The following exact replay data include n=8 and the first odd possibility n=9 using g=(012345)(678):
[
  {
    "n": 4,
    "orbs": 2,
    "numprime": 0
  },
  {
    "n": 6,
    "orbs": 3,
    "numprime": 0
  },
  {
    "n": 8,
    "orbs": 4,
    "numprime": 8,
    "first": {
      "mask": 1,
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          5
        ],
        [
          0,
          6
        ],
        [
          1,
          2
        ],
        [
          1,
          6
        ],
        [
          1,
          7
        ],
        [
          2,
          3
        ],
        [
          2,
          7
        ],
        [
          3,
          4
        ],
        [
          4,
          5
        ],
        [
          5,
          6
        ],
        [
          6,
          7
        ]
      ],
      "e": [
        0,
        4
      ],
      "A": [
        [
          0,
          0,
          1,
          1,
          1,
          0,
          0,
          1
        ],
        [
          1,
          0,
          0,
          1,
          1,
          1,
          0,
          0
        ],
        [
          0,
          1,
          0,
          0,
          1,
          1,
          1,
          0
        ],
        [
          0,
          0,
          1,
          0,
          0,
          1,
          1,
          1
        ],
        [
          0,
          0,
          0,
          1,
          0,
          0,
          1,
          1
        ],
        [
          1,
          0,
          0,
          0,
          1,
          0,
          0,
          1
        ],
        [
          1,
          1,
          0,
          0,
          0,
          1,
          0,
          0
        ],
        [
          0,
          1,
          1,
          0,
          0,
          0,
          1,
          0
        ]
      ],
      "neutral": [
        {
          "edge": [
            0,
            4
          ],
          "p": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            0
          ]
        },
        {
          "edge": [
            1,
            5
          ],
          "p": [
            3,
            0,
            5,
            2,
            7,
            4,
            1,
            6
          ]
        },
        {
          "edge": [
            2,
            6
          ],
          "p": [
            1,
            6,
            3,
            0,
            5,
            2,
            7,
            4
          ]
        },
        {
          "edge": [
            3,
            7
          ],
          "p": [
            7,
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ]
        }
      ],
      "d": [
        4,
        4,
        4,
        4,
        3,
        3,
        3,
        3
      ]
    }
  },
  {
    "n": 9,
    "orbs": 7,
    "numprime": 48,
    "first": {
      "mask": 8,
      "edges": [
        [
          0,
          4
        ],
        [
          0,
          5
        ],
        [
          0,
          6
        ],
        [
          1,
          5
        ],
        [
          1,
          7
        ],
        [
          2,
          8
        ],
        [
          3,
          6
        ],
        [
          4,
          7
        ],
        [
          5,
          8
        ],
        [
          6,
          8
        ]
      ],
      "e": [
        0,
        3
      ],
      "A": [
        [
          0,
          1,
          1,
          1,
          0,
          0,
          0,
          1,
          1
        ],
        [
          0,
          0,
          1,
          1,
          1,
          0,
          1,
          0,
          1
        ],
        [
          0,
          0,
          0,
          1,
          1,
          1,
          1,
          1,
          0
        ],
        [
          0,
          0,
          0,
          0,
          1,
          1,
          0,
          1,
          1
        ],
        [
          1,
          0,
          0,
          0,
          0,
          1,
          1,
          0,
          1
        ],
        [
          1,
          1,
          0,
          0,
          0,
          0,
          1,
          1,
          0
        ],
        [
          1,
          0,
          0,
          1,
          0,
          0,
          0,
          1,
          0
        ],
        [
          0,
          1,
          0,
          0,
          1,
          0,
          0,
          0,
          1
        ],
        [
          0,
          0,
          1,
          0,
          0,
          1,
          1,
          0,
          0
        ]
      ],
      "neutral": [
        {
          "edge": [
            0,
            3
          ],
          "p": [
            1,
            2,
            3,
            4,
            5,
            0,
            7,
            8,
            6
          ]
        },
        {
          "edge": [
            2,
            5
          ],
          "p": [
            5,
            0,
            1,
            2,
            3,
            4,
            8,
            6,
            7
          ]
        }
      ],
      "d": [
        5,
        5,
        5,
        4,
        4,
        4,
        3,
        3,
        3
      ]
    }
  }
]
For explicit validation of primeness, exhaust each proper subset of size >=2, checking whether every outside vertex has uniform orientation toward it. For each exact neutral edge in the table, the displayed permutation carries the original orientation to its single-edge reversal. Completeness of the neutral edge lists for those two founders follows by searching all degree-block bijections to the reversed board, checking internal pair orientations incrementally. The first prime neutral tournament has n=8; the displayed prime eight-site example has neutral graph a four-edge matching, and the nine-site example has a two-edge matching. Thus prime neutrality is possible, but the long-path obstruction by transitive modules does not automatically survive.

The all-order necessary condition also separates the n=9 (six plus three) mechanism from the n=8 full-cycle mechanism. Three archival lenses: [signed descent and paired cycle signs](https://github.com/eliottcassidy2000/math/commit/569e22137775ca4147f87dd43ec8de94b07aa126), [one moved module prime-power deck cutoff](https://github.com/eliottcassidy2000/math/commit/844b40190a5d0bd4697c9482c6ad2b6d188187a5), [S243 near-automorphism count](https://github.com/eliottcassidy2000/math/commit/e828e155366f53bd5aa2c817ff08ed9d57c5ac9b). The peer strong-family proof uses modules; the exact signed-orbit obstruction here identifies what new cycle type is needed after excluding modules. Next: can one build long neutral paths without adjacent twins or prove their length bounded on prime tournaments?
