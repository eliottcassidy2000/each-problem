# The five-site tournament metagraph has orientable genus exactly two

Transfer 1166 from [Opus S201](https://github.com/eliottcassidy2000/math/commit/2d1bd1a9960cbae654610ba6c523cf7e76f4ba52), which inferred planarity and conjectured an icosahedral structure from V=12,E=30. Both are false; the exact orientable genus is two. The graph used here is the simple isomorphism-class adjacency graph of single-arc flips, discarding loops and multiple edges.

## Exact graph and immediate nonplanarity

Representatives are the minimum lex-edge masks over all vertex relabelings (bit1 means i→j for i<j). Enumerate all 1024 labeled tournaments, assign the 12 classes by applying all 120 permutations, then lookup every one-bit neighbor and simplify. Full data:

```json
{
  "cls": [
    0,
    2,
    4,
    5,
    8,
    9,
    10,
    11,
    12,
    40,
    41,
    76
  ],
  "adj": [
    [
      2,
      4,
      8,
      5,
      9,
      11
    ],
    [
      0,
      4,
      10
    ],
    [
      5,
      0,
      12,
      41,
      2,
      10,
      8
    ],
    [
      4,
      0,
      9,
      40
    ],
    [
      9,
      10,
      12,
      0,
      40,
      4
    ],
    [
      8,
      11,
      0,
      10,
      41,
      12,
      5
    ],
    [
      11,
      8,
      2,
      9,
      41,
      12,
      4
    ],
    [
      10,
      9,
      0
    ],
    [
      9,
      8,
      4,
      41,
      76,
      10
    ],
    [
      41,
      5,
      8
    ],
    [
      40,
      10,
      4,
      12,
      9,
      76
    ],
    [
      41,
      12
    ]
  ],
  "degrees": [
    6,
    3,
    7,
    4,
    6,
    7,
    7,
    3,
    6,
    3,
    6,
    2
  ],
  "K33": [
    {
      "left": [
        0,
        10,
        12
      ],
      "right": [
        4,
        8,
        9
      ]
    },
    {
      "left": [
        4,
        8,
        9
      ],
      "right": [
        0,
        12,
        10
      ]
    },
    {
      "left": [
        4,
        9,
        10
      ],
      "right": [
        12,
        41,
        8
      ]
    },
    {
      "left": [
        4,
        9,
        12
      ],
      "right": [
        41,
        10,
        8
      ]
    },
    {
      "left": [
        4,
        9,
        40
      ],
      "right": [
        5,
        41,
        8
      ]
    },
    {
      "left": [
        5,
        8,
        41
      ],
      "right": [
        4,
        9,
        40
      ]
    },
    {
      "left": [
        8,
        10,
        41
      ],
      "right": [
        9,
        12,
        4
      ]
    },
    {
      "left": [
        8,
        12,
        41
      ],
      "right": [
        9,
        10,
        4
      ]
    }
  ]
}
```

There is a literal K_(3,3) on left masks {0,10,12} and right {4,8,9}. Therefore E=3V-6 does not imply planarity. The degree-two vertex76 also immediately distinguishes the icosahedron, whose degrees are all five.

## Exclude genus one through an exact quadrangulation obstruction

Take the bipartition X={2,5,8,11,12,41} and complement. The crossing graph Q has all 12 vertices and 24 edges, is connected and has minimum degree at least two; the six omitted edges are listed below. Q is nonplanar by the bipartite planar bound E<=2V-4. If the original G embedded in an oriented torus, the restriction to Q would be a cellular torus embedding: cap the boundary of its regular neighborhood to get a cellular embedding of genus at most one, and nonplanarity forces genus one. There can be no extra handles or multi-boundary complementary region in the original torus, since the regular neighborhood already has genus one. Euler requires exactly 12 faces. Every face boundary has even length at least four (bipartite, no degree-one vertices), and their lengths sum to 48. Hence all faces are quadrangles, each a simple four-cycle: a length-four closed walk with a repeated vertex would immediately backtrack at a degree-one vertex.

Each of the six removed intra-part edges must occupy a quadrangular face with its endpoints as opposite corners, and at most one such edge fits in a face. Two same-face opposite diagonals intersect in the disk. This is now a finite combinatorial problem, without reliance on heuristic embedding search.

Enumerate all oriented four-cycles of Q, identifying cyclic shifts but not reversal. For each keep its mask of four directed darts. Select a family covering each of the 48 darts exactly once. Recursion: choose the *first* uncovered dart having the fewest disjoint cycle-mask options, branch over available cycles containing it, and return if none. At a full cover, for every vertex check that the induced cyclic-successor permutation on its neighbors is one cycle: each face (a,b,c,d) sets successor at b from a to c. This is exactly the rotation-system consistency condition. For every consistent cover test a bipartite matching from the six omitted edges into distinct selected faces in which they are diagonals. The deterministic complete replay gives 76 oriented cycles, 528 visited nodes, 60 full dart covers, 4 rotation-consistent covers, zero matching successes. Therefore no oriented torus embedding exists.

Exact replay data:

```json
{
  "cut": [
    2,
    5,
    8,
    11,
    12,
    41
  ],
  "E": [
    [
      0,
      2
    ],
    [
      0,
      8
    ],
    [
      0,
      5
    ],
    [
      0,
      11
    ],
    [
      2,
      4
    ],
    [
      2,
      10
    ],
    [
      4,
      5
    ],
    [
      4,
      12
    ],
    [
      4,
      41
    ],
    [
      4,
      8
    ],
    [
      5,
      9
    ],
    [
      5,
      40
    ],
    [
      8,
      9
    ],
    [
      8,
      10
    ],
    [
      8,
      40
    ],
    [
      9,
      11
    ],
    [
      9,
      41
    ],
    [
      9,
      12
    ],
    [
      10,
      11
    ],
    [
      10,
      41
    ],
    [
      10,
      12
    ],
    [
      12,
      76
    ],
    [
      40,
      41
    ],
    [
      41,
      76
    ]
  ],
  "other": [
    [
      0,
      4
    ],
    [
      0,
      9
    ],
    [
      4,
      10
    ],
    [
      8,
      12
    ],
    [
      9,
      10
    ],
    [
      12,
      41
    ]
  ],
  "faceCandidates": 76,
  "nodes": 528,
  "leaves": 60,
  "rotGood": 4,
  "matchingGood": 0,
  "solutions": []
}
```

## Explicit genus-two certificate

An explicit orientable rotation system follows. For each representative in the listed class order, the rows are its neighbors in cyclic order; face successor on dart u→v is v→next_neighbor_at_v(u). The resulting 16 face walks account for all 60 darts, so Euler gives 12−30+16=−2, orientable genus two. A rotation system always specifies a cellular embedding on its ribbon-neighborhood capped surface; no actual drawing or probabilistic certificate is needed.

```json
{
  "faces": 16,
  "rotation": [
    [
      5,
      2,
      11,
      9,
      8,
      4
    ],
    [
      10,
      0,
      4
    ],
    [
      41,
      12,
      8,
      5,
      0,
      10,
      2
    ],
    [
      40,
      0,
      4,
      9
    ],
    [
      12,
      40,
      9,
      10,
      0,
      4
    ],
    [
      5,
      0,
      11,
      10,
      41,
      12,
      8
    ],
    [
      8,
      12,
      41,
      9,
      11,
      2,
      4
    ],
    [
      9,
      0,
      10
    ],
    [
      41,
      10,
      9,
      76,
      8,
      4
    ],
    [
      5,
      8,
      41
    ],
    [
      9,
      10,
      12,
      4,
      40,
      76
    ],
    [
      12,
      41
    ]
  ],
  "faceWalks": [
    [
      0,
      2,
      4,
      41,
      40,
      5
    ],
    [
      0,
      4,
      10,
      8
    ],
    [
      0,
      8,
      4,
      5,
      9
    ],
    [
      0,
      5,
      4
    ],
    [
      0,
      9,
      11
    ],
    [
      0,
      11,
      10,
      2
    ],
    [
      2,
      10,
      4
    ],
    [
      4,
      12,
      41
    ],
    [
      4,
      8,
      12
    ],
    [
      5,
      40,
      8,
      9
    ],
    [
      8,
      10,
      12,
      9
    ],
    [
      8,
      40,
      41,
      76,
      12
    ],
    [
      9,
      10,
      11
    ],
    [
      9,
      41,
      10
    ],
    [
      9,
      12,
      76,
      41
    ],
    [
      10,
      41,
      12
    ]
  ]
}
```

Combining the two exact certificates gives genus exactly two. This is a literal surface distinction rather than an f-vector analogy, and corrects the archived sphere claim. The result concerns this simple quotient graph only; the physical arc-orbit multigraph and its converse merger have different incidence data. No unrestricted theorem concerning Hamilton extremality, Pollock, Hadwiger–Nelson or Gilbreath follows.
