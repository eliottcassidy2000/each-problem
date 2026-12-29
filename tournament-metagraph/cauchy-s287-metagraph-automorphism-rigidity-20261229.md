# S287: exact full metagraph automorphism groups through order eight

Source [S287](https://github.com/eliottcassidy2000/math/commit/ce91780c36b654ae218c9a74484115c7a2667bea) verifies no neighborhood twins and infers maximal resolution. Distinct neighborhoods alone do not imply graph rigidity. A stronger exact conclusion holds through n=8 for the unweighted simple ordinary and converse-merged class metagraphs of all physical single-arc reversals.

**For n=5,6,7,8 the merged simple metagraph has trivial automorphism group. The ordinary simple metagraph has exactly the global converse involution, of order two.** This is a finite theorem, not an all-order rigidity claim.

Use canonical color refinement (1-WL), starting with one color for all vertices; at each round assign a new color using the old color and sorted multiset of neighbor colors. Any graph automorphism preserves each refined color. Exact color counts:

[
  {
    "n": 3,
    "results": [
      {
        "merge": false,
        "nodes": 2,
        "hist": [
          1,
          1
        ],
        "twin": 0,
        "jac": 0,
        "pair": null,
        "unresolved": [
          [
            0,
            2
          ]
        ],
        "unresolvedCount": 1
      },
      {
        "merge": true,
        "nodes": 2,
        "hist": [
          1,
          1
        ],
        "twin": 0,
        "jac": 0,
        "pair": null,
        "unresolved": [
          [
            0,
            2
          ]
        ],
        "unresolvedCount": 1
      }
    ]
  },
  {
    "n": 4,
    "results": [
      {
        "merge": false,
        "nodes": 4,
        "hist": [
          1,
          2,
          2
        ],
        "twin": 1,
        "jac": 1,
        "pair": [
          2,
          5
        ],
        "unresolved": [
          [
            0,
            4
          ],
          [
            2,
            5
          ]
        ],
        "unresolvedCount": 2
      },
      {
        "merge": true,
        "nodes": 3,
        "hist": [
          1,
          1
        ],
        "twin": 0,
        "jac": 0.3333333333333333,
        "pair": [
          0,
          2
        ],
        "unresolved": [
          [
            0,
            2,
            4
          ]
        ],
        "unresolvedCount": 1
      }
    ]
  },
  {
    "n": 5,
    "results": [
      {
        "merge": false,
        "nodes": 12,
        "hist": [
          1,
          5,
          10,
          10
        ],
        "twin": 0,
        "jac": 0.75,
        "pair": [
          4,
          9
        ],
        "unresolved": [
          [
            2,
            11
          ],
          [
            4,
            9
          ]
        ],
        "unresolvedCount": 2
      },
      {
        "merge": true,
        "nodes": 10,
        "hist": [
          1,
          5,
          10
        ],
        "twin": 0,
        "jac": 0.6666666666666666,
        "pair": [
          8,
          41
        ],
        "unresolved": [],
        "unresolvedCount": 0
      }
    ]
  },
  {
    "n": 6,
    "results": [
      {
        "merge": false,
        "nodes": 56,
        "hist": [
          1,
          10,
          34,
          34
        ],
        "twin": 0,
        "jac": 0.3888888888888889,
        "pair": [
          148,
          154
        ],
        "unresolved": [
          [
            2,
            23
          ],
          [
            4,
            19
          ],
          [
            5,
            11
          ],
          [
            8,
            17
          ],
          [
            10,
            21
          ]
        ],
        "unresolvedCount": 22
      },
      {
        "merge": true,
        "nodes": 34,
        "hist": [
          1,
          11,
          34
        ],
        "twin": 0,
        "jac": 0.5384615384615384,
        "pair": [
          148,
          344
        ],
        "unresolved": [],
        "unresolvedCount": 0
      }
    ]
  },
  {
    "n": 7,
    "results": [
      {
        "merge": false,
        "nodes": 456,
        "hist": [
          1,
          17,
          265,
          272,
          272
        ],
        "twin": 0,
        "jac": 0.3793103448275862,
        "pair": [
          9400,
          9585
        ],
        "unresolved": [
          [
            2,
            47
          ],
          [
            4,
            39
          ],
          [
            5,
            23
          ],
          [
            8,
            35
          ],
          [
            9,
            19
          ]
        ],
        "unresolvedCount": 184
      },
      {
        "merge": true,
        "nodes": 272,
        "hist": [
          1,
          17,
          267,
          272
        ],
        "twin": 0,
        "jac": 0.35714285714285715,
        "pair": [
          184,
          4654
        ],
        "unresolved": [],
        "unresolvedCount": 0
      }
    ]
  }
]

At n=8 the additional exact census gives:
{
  "n": 8,
  "results": [
    {
      "merge": false,
      "nodes": 6880,
      "hist": [
        1,
        22,
        1648,
        3528,
        3528
      ],
      "bad": [],
      "nonSingleton": 3352
    },
    {
      "merge": true,
      "nodes": 3528,
      "hist": [
        1,
        22,
        2397,
        3528
      ],
      "bad": [],
      "nonSingleton": 0
    }
  ],
  "components": [
    3352
  ]
}

All merged color classes are singletons after at most three nontrivial rounds. In ordinary order n=5..8, the stable color classes are *exactly* the converse orbits, not merely pairs of arbitrary equal-moment classes. Thus an automorphism fixes every self-converse node and, at each distinct paired class, either switches its sheets or not. Consider the graph on paired classes containing an edge precisely when their ordinary adjacency submatrix is deterministic (one same/opposite sheet edge per source, not both). An automorphism must make equal switch decisions at its endpoints: switching exactly one changes the two matched edges into the two missing edges. If both signs are present or neither is present, there is no restriction. Loops within a paired class do not restrict its swap. An edge to a self-converse class occurs equally to both sheets by converse symmetry. Consequently the automorphism group, whenever color classes are exactly converse orbits, is a product of C2 factors, one per connected component of the deterministic paired graph.

Exact connected component sizes through seven:
[{"n":5,"pairs":2,"components":[2]},{"n":6,"pairs":22,"components":[22]},{"n":7,"pairs":184,"components":[184]}]
At n=8 there is exactly one component of size 3352 as well. Thus every paired sheet either switches together or stays together, proving the claim. This uses determinant-free color invariance plus literal matched-edge constraints; no graph-automorphism software or approximate spectral separation.

## Replay method

For n<=7 enumerate the full 2^M signed tournament masks, partition by all n! permutations, and enumerate the M flips of one representative (loops excluded; converse map is the complement mask's class). For n=8 avoid the full cube: every tournament extends a seven-site induced class by one vertex, so enumerate 456×128 extensions, and canonicalize each by sorting score blocks and testing every permutation within equal-score blocks. Canonical mask is the lexicographically least bit mask in score-descending order, minimizing over tied blocks. This yields exactly 6880 ordinary classes; for every one repeat canonicalization after each single physical flip and complement. The merged classes number 3528. For each quotient compute the refinement signatures until stable. Independently count components using the xor of existence of two sheet adjacencies. This is a precise exhaustive algorithm. The small-n failures (ordinary twin at n=4, merged all-degree-2 triangle at n=4) show why the theorem starts at five.

Three archive lenses: [canonical iso-class axiom audit](https://github.com/eliottcassidy2000/math/commit/09acbb1493bfe4c65fd90096ca44bdbe851536af), [near-twin Jaccard comparison](https://github.com/eliottcassidy2000/math/commit/507fc0d664d57a916c163a44df01b8f84c0bbdd8), and [fiber-marked voltage automorphisms](https://github.com/eliottcassidy2000/math/commit/fcce70010f03512678a4f31c559b7119af77396f). The prior [deterministic negative triangle proof](https://github.com/eliottcassidy2000/each-problem/commit/519a9203615871ec1c0da733f590884135a5ff82) uses the same paired adjacency graph for a different property, holonomy, while this proof uses its connected components to classify swaps. The result does not show all-order WL separation or a reconstruction from a bounded local degree histogram; nor does it establish Chan-Pak or Gilbreath.
