# S281: deterministic but non-flat converse transport at every order n>=6

[Source S281](https://github.com/eliottcassidy2000/math/commit/950405800c2c5e2b5ab8d065555085f752271253) correctly identifies converse symmetry and equality of two same-sign subflows; it also asserts maximal asymmetry and flatness. The [previous S275 weighted sheet formula](https://github.com/eliottcassidy2000/each-problem/commit/e47a86ed41730de11ae46f6cdaa764fe19fdf04a) disproved the first extra assertion. The second fails even after excluding every ambiguous edge.

Take ordinary classes T, with distinct converse classes paired. Pick one plus representative of each pair. Along a merged edge let a be the number of flips from the chosen source class into the target plus class and b into its converse. Deterministic edges have exactly one of a,b nonzero; mark sign + when a>0, sign - when b>0. Converse symmetry extends this deterministic transition to the other sheet. Switching the choice of plus representative at a vertex reverses all incident non-loop signs there, leaving sign products on closed walks invariant. A deterministic edge system has a globally consistent sheet choice iff every closed walk has positive product: choose a root sheet, transport it along a spanning tree, and use cycle positivity to check all other edges. A negative loop or negative triangle is therefore a precise obstruction to flatness.

## Explicit negative triangles between strong cores

Masks enumerate reversed arc bits i<j in lexicographic order, with zero the transitive orientation.

At n=6 use paired plus masks (18,89,146), opposite masks (22,150,149). All six cores are strong; their three distinct merged classes have deterministic edge counts:
- 18→89: (a,b)=(2,0), flip pairs (1,5),(2,5).
- 89→146: (0,1), pair (3,4) actually reaches 149.
- 146→18: (1,0), pair (1,4).
Product -1. Starting on 18, the same observed triangle necessarily returns on 22. This is pure deterministic holonomy, not mixing. Additionally mask 177 has a deterministic negative self-loop of multiplicity two, and mask 18 to pair (20,26) is ambiguous, one flip to each sheet.

At n=7 use plus masks (34,36,44), opposite (46,54,50). Again all six cores are strong. 34→36 has one plus flip (2,3), 36→44 one plus flip (0,4), and 44→34 one minus flip (0,2). This triangle has product -1.

For every n>=6 choose the six-site founder if even, seven-site if odd; pad each T with r singleton sources and r singleton sinks in an ordinal join. Converse maps padded T to padded converse T, and distinct strong core classes remain distinct by unique SCC decomposition. A flip involving an exterior singleton cannot give a different padded strong core of the original size. If within one singleton run it either stays transitive (same core) or creates an extra SCC. If spanning an exterior/core contact it merges that singleton into the core, since the core is strong and an alternate forward path exists before reversal. A flip across the two exterior runs merges the whole core and some exterior sites. Thus all off-diagonal transitions in the indicated three merged classes come exclusively from the original core flips, with exactly the same deterministic signs and multiplicities. This realizes a negative deterministic triangle at every n>=6. The padded larger boards themselves are not strong; the strong witness statement is only at n=6,7.

## Exact finite census

Enumerate all 2^M masks through n=7; partition by signed action of n! permutations, take the complement mask to locate converse, and test all physical single flips. Form the deterministic signed graph on paired classes and BFS its two-sheet lift from each plus sheet to the corresponding minus sheet, omitting loops for the simple-cycle test.
[
  {
    "n": 3,
    "paired": 0,
    "detEdges": 0,
    "mixed": 0,
    "negativeLoops": [],
    "shortest": null,
    "noLoop": null
  },
  {
    "n": 4,
    "paired": 1,
    "detEdges": 0,
    "mixed": 0,
    "negativeLoops": [],
    "shortest": null,
    "noLoop": null
  },
  {
    "n": 5,
    "paired": 2,
    "detEdges": 3,
    "mixed": 0,
    "negativeLoops": [],
    "shortest": null,
    "noLoop": null
  },
  {
    "n": 6,
    "paired": 22,
    "detEdges": 89,
    "mixed": 9,
    "negativeLoops": [
      {
        "x": 177,
        "sign": 1,
        "a": 0,
        "b": 2
      },
      {
        "x": 344,
        "sign": 1,
        "a": 0,
        "b": 4
      }
    ],
    "shortest": [
      [
        177,
        0
      ],
      [
        177,
        1
      ]
    ],
    "noLoop": [
      [
        2,
        0
      ],
      [
        4,
        0
      ],
      [
        18,
        1
      ],
      [
        2,
        1
      ]
    ]
  },
  {
    "n": 7,
    "paired": 184,
    "detEdges": 1483,
    "mixed": 7,
    "negativeLoops": [],
    "shortest": [
      [
        2,
        0
      ],
      [
        4,
        0
      ],
      [
        167,
        1
      ],
      [
        2,
        1
      ]
    ],
    "noLoop": [
      [
        2,
        0
      ],
      [
        4,
        0
      ],
      [
        167,
        1
      ],
      [
        2,
        1
      ]
    ]
  }
]
The strong-core-only census:
[
  {
    "n": 5,
    "pairs": 0,
    "edges": 0,
    "mixed": 0,
    "best": null
  },
  {
    "n": 6,
    "pairs": 13,
    "edges": 42,
    "mixed": 9,
    "best": [
      {
        "plus": 18,
        "actual": 18,
        "sign": 0
      },
      {
        "plus": 89,
        "actual": 89,
        "sign": 0
      },
      {
        "plus": 146,
        "actual": 149,
        "sign": 1
      },
      {
        "plus": 18,
        "actual": 22,
        "sign": 1
      }
    ]
  },
  {
    "n": 7,
    "pairs": 137,
    "edges": 1028,
    "mixed": 7,
    "best": [
      {
        "plus": 34,
        "actual": 34,
        "sign": 0
      },
      {
        "plus": 36,
        "actual": 36,
        "sign": 0
      },
      {
        "plus": 44,
        "actual": 44,
        "sign": 0
      },
      {
        "plus": 34,
        "actual": 46,
        "sign": 1
      }
    ]
  }
]
In particular n=5 has no negative deterministic closed walk, n=6 is the first failure, and the 6-site triangle is not a consequence of the two mixed signs of a single edge.

Three archive lenses: [score-level voltage residual](https://github.com/eliottcassidy2000/math/commit/cab06554ac5711ede892e32aee8ce15748d2e8c3), [rooted holonomy isolation](https://github.com/eliottcassidy2000/math/commit/ba7b397c79e685b3197a665847a8e230b7ca9c37), and [five-site A5 transport holonomy](https://github.com/eliottcassidy2000/math/commit/b4045cb1672a515167fa3220116666f832588594). The [peer fixed-duration return memory](https://github.com/eliottcassidy2000/each-problem/commit/1c9ffe54d0af8c453516c7f1742623bb21fc5fcf) likewise separates terminal transport from scalar occupancy. No unrestricted Chan-Pak or Gilbreath conclusion follows. Next: can a negative deterministic triangle be constructed at every order while the padded boards themselves stay prime?
