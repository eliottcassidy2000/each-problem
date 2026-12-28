# S241b — essential loops need not traverse the full Hamilton landscape

Source [Opus S241b](https://github.com/eliottcassidy2000/math/commit/a307e869e3b269ec9aed366120d5fda2a4e37b1b), which found two nonbounding spanning-tree fundamental cycles in the folded order-five flag complex and observes both pass through H=1. That is true of the displayed cycles, but fails as an invariant of their classes. Its SC flag means self-converse, not strongly connected (even the transitive board is called SC). The topological flag complex also is not the ordinary geometric orbit space of the cube: the signed-permutation action preserves its center and straight-line contraction to that center is equivariant, so the literal geometric cube quotient is contractible.

The earlier [H-sublevel persistence census](https://github.com/eliottcassidy2000/each-problem/commit/d6bacb209be8d6d0a9acfd5f834a920884c95b32) gives birth/death bars of the lower-star filtration. Here we instead measure the image of the H1 of every closed **two-sided height window** in the final complex, and the images of the self-converse/strongly-connected subcomplexes.

Let Y_n be the flag complex of the ordinary simple flip graph folded by converse. For a vertex subset S let I(S)=image H1(Y_n[S];F2)→H1(Y_n;F2). Exact results:
[
  {
    "n": 5,
    "betti": 2,
    "self": 2,
    "strong": 1,
    "excludeTransitive": 2,
    "minWidth": 12,
    "win": [
      [
        3,
        15
      ]
    ],
    "minPositive": 6,
    "pos": [
      [
        9,
        15,
        1
      ]
    ],
    "levelRank": []
  },
  {
    "n": 6,
    "betti": 15,
    "self": 1,
    "strong": 7,
    "excludeTransitive": 15,
    "minWidth": 42,
    "win": [
      [
        3,
        45
      ]
    ],
    "minPositive": 4,
    "pos": [
      [
        29,
        33,
        1
      ]
    ],
    "levelRank": []
  },
  {
    "n": 7,
    "betti": 815,
    "self": 71,
    "strong": 672,
    "excludeTransitive": 815,
    "minWidth": 172,
    "win": [
      [
        3,
        175
      ]
    ],
    "minPositive": 2,
    "pos": [
      [
        29,
        31,
        1
      ],
      [
        77,
        79,
        1
      ],
      [
        89,
        91,
        2
      ],
      [
        101,
        103,
        2
      ],
      [
        133,
        135,
        2
      ],
      [
        137,
        139,
        1
      ]
    ],
    "levelRank": []
  }
]
The three numeric fields self,strong,excludeTransitive are ranks of those respective induced subcomplexes in ambient H1. minWidth,win give the shortest H interval width and every attaining interval whose subcomplex image spans all ambient H1. minPositive,pos do the same for nonzero image, including the rank at each listed window. Endpoints need only be actual attained vertex heights. In particular at n7 an H-span TWO (29 to31) already carries an essential cycle, and the entire H1 is generated without any vertices above175 or the unique H1 transitive class. The level alone never has positive image in these banks.

Literal minimal-window cycle examples (lexicographic bit masks as usual, bit1 means i→j) and joint restrictions:
[
  {
    "n": 5,
    "minWindow": [
      9,
      15
    ],
    "result": {
      "rank": 1,
      "witness": [
        {
          "m": [
            40,
            8,
            10,
            41
          ],
          "H": [
            15,
            9,
            9,
            13
          ]
        }
      ]
    },
    "selfNoBottom": 1,
    "strongSelf": 1
  },
  {
    "n": 6,
    "minWindow": [
      29,
      33
    ],
    "result": {
      "rank": 1,
      "witness": [
        {
          "m": [
            154,
            146,
            145,
            153,
            156
          ],
          "H": [
            29,
            31,
            33,
            29,
            33
          ]
        }
      ]
    },
    "selfNoBottom": 0,
    "strongSelf": 0
  },
  {
    "n": 7,
    "minWindow": [
      29,
      31
    ],
    "result": {
      "rank": 1,
      "witness": [
        {
          "m": [
            281,
            337,
            274,
            282,
            277,
            341
          ],
          "H": [
            29,
            29,
            31,
            29,
            31,
            29
          ]
        }
      ]
    },
    "selfNoBottom": 69,
    "strongSelf": 62
  }
]

## Integral order-five correction

Compute spanning forest fundamental-cycle coordinates by dropping tree edge coefficients. Reduce every oriented triangle boundary with integer unit column pivots. Exactly ten unit pivots leave free coordinates six and ten (zero-based), no residual. Here are primitive cycle bases with signed coordinate vectors in that quotient:
{
  "noBottom": {
    "cost": [
      12,
      8
    ],
    "pair": [
      {
        "p": [
          4,
          5,
          8,
          7
        ],
        "m": [
          8,
          10,
          41,
          40
        ],
        "hs": [
          9,
          9,
          13,
          15
        ],
        "z": [
          -1,
          -1
        ],
        "range": 6,
        "self": true,
        "strong": true
      },
      {
        "p": [
          2,
          3,
          7,
          4
        ],
        "m": [
          4,
          5,
          40,
          8
        ],
        "hs": [
          5,
          3,
          15,
          9
        ],
        "z": [
          -1,
          0
        ],
        "range": 12,
        "self": false,
        "strong": false
      }
    ]
  },
  "self": {
    "cost": [
      14,
      8
    ],
    "pair": [
      {
        "p": [
          4,
          5,
          8,
          7
        ],
        "m": [
          8,
          10,
          41,
          40
        ],
        "hs": [
          9,
          9,
          13,
          15
        ],
        "z": [
          -1,
          -1
        ],
        "range": 6,
        "self": true,
        "strong": true
      },
      {
        "p": [
          0,
          3,
          7,
          4
        ],
        "m": [
          0,
          5,
          40,
          8
        ],
        "hs": [
          1,
          3,
          15,
          9
        ],
        "z": [
          -1,
          0
        ],
        "range": 14,
        "self": true,
        "strong": false
      }
    ]
  },
  "both": null,
  "n5labels": [
    [
      0,
      1,
      true,
      false
    ],
    [
      2,
      3,
      false,
      false
    ],
    [
      4,
      5,
      false,
      false
    ],
    [
      5,
      3,
      true,
      false
    ],
    [
      8,
      9,
      true,
      true
    ],
    [
      10,
      9,
      true,
      true
    ],
    [
      12,
      11,
      true,
      true
    ],
    [
      40,
      15,
      true,
      true
    ],
    [
      41,
      13,
      true,
      true
    ],
    [
      76,
      15,
      true,
      true
    ]
  ]
}
The two squares with masks (8,10,41,40) and (4,5,40,8) avoid the transitive vertex and have coordinate vectors (−1,−1),(−1,0), determinant −1. They therefore generate integrally. The first is genuinely strong and self-converse; the second is not entirely either. Its H profile 5,3,15,9 avoids 1. The self-converse induced complex *with* the transitive vertex also supplies an integral basis, using the same first square and (0,5,40,8). But removing the transitive class AND restricting to self-converse reduces the image to rank one. This distinguishes the roles of the two cuts rather than claiming a basis must descend to the transitive vertex. The order-five integral basis is separate from the mod-two higher-order ranks.

## Exact replay

Construct the orbit graph by scanning masks, marking each orbit under all vertex permutations and complement; use least integer rep. Compute named Hamilton values by subset-endpoint DP. Test self-converse by checking whether complement lies in the permutation orbit before merging. Test strong connectivity by ordinary directed reachability; both are constant on a merged class. Enumerate all edges and triangles sorted lexicographically.

For each full graph spanning tree, assign each non-tree edge its own coordinate, tree edges zero. A cycle's coefficients on these non-tree edges determine its integer fundamental-cycle coordinates. Over F2 triangle boundaries become sums of their three chord coordinate vectors. Gaussian XOR elimination gives a fixed quotient normal form (reduce pivot entries in descending index order); every graph edge receives the normal form of its chord vector.

For each tested subset S, process edges with both endpoints in S. Maintain a spanning forest and an XOR potential from each vertex to its forest root, with the quotient edge vector as the difference constraint. If an edge joins different components, merge with the needed potential offset. If it closes a cycle, its vector plus the two endpoint potentials is exactly that fundamental cycle's ambient homology coordinate. Add this vector to a rank basis. Every graph cycle is generated by the fundamental cycles and triangle boundaries vanish in the ambient quotient, so the rank is I(S). Exhaust all pairs of attained heights, all single levels, self-converse, strong, their intersection, and deletion of the bottom vertex. This yields the tabulated exact finite results without computing a new persistence barcode.

For the integral n5 basis, replace XOR by signed chord vectors; clear a row when its relation has a ±1 coefficient, apply subtractions to later relations and candidate vectors. Ten unit pivots and zero remainder leave a free quotient. The cycle coordinate determinant certifies the new basis. The source's floating least-squares cycle test did not establish this integral primitivity on its own.

Three archive lenses: [cube Morse fixed-path count](https://github.com/eliottcassidy2000/math/commit/93bc4e28126504e70c6f9ca4f5d069708016446b), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md). The [exact converse H2 defect](https://github.com/eliottcassidy2000/each-problem/commit/c584b59afd2e2c3da233e9790a182d852ed6e976) likewise distinguishes the induced image from intrinsic Betti totals. No all-order shrinking window theorem, uniform topology classification, or Chan–Pak realization follows.
