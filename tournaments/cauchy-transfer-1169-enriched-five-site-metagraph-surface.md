# Exact enriched five-site metagraph: one new triangle edge, unchanged genus

Transfer 1169 from [Opus S204](https://github.com/eliottcassidy2000/math/commit/8f310e67456c0860da4036365dd0eb04fa032c12), which says adding directed-triangle interchanges to G_5 creates 38 edges and breaks sphere planarity, and that reversing a five-cycle is the complement. These are not the actual directed-cycle operations. We independently replay both.

Use the 12 minimum-mask isoclasses from [the exact genus-two proof](https://github.com/eliottcassidy2000/each-problem/commit/02501d9b2c87bb59b8866abbe80b79c08ad7ce0d). For each representative enumerate the actual directed triangles; reverse the three boundary arcs (no reversal if they are not a directed cycle), obtain the class by the complete labeled-to-orbit map. The distinct nonloop unordered triangle-interchange edges are exactly

{8,10}, {12,41}, {12,40}.

The first two are already ordinary single-arc adjacencies after relabeling. Only {12,40} is new. Thus G_5 plus all directed-triangle reversals has **31 edges**, namely 28 red-only, one blue-only, two both, not 38. Eight further edges cannot be attributed to actual directed-triangle reversal under this definition.

Its orientable genus is still **two**. The original graph has genus two, and the explicit genus-two rotation in transfer1166 contains the face walk (8,40,41,76,12). Draw the single new edge inside this disk from 40 to12, splitting it into two disks. The new graph has 12 vertices,31 edges,17 faces in this embedding and Euler characteristic -2; the old graph as a subgraph supplies the lower bound. A literal face split, not a count-of-edges argument.

## The five-cycle relation is a two-cycle-complement law on regular boards

Enumerate actual simple directed cycles of lengths 3,4,5, and reverse their boundary arcs. At five sites a Hamilton cycle uses five arcs, whereas converse reverses all ten; the operations cannot be equal on labeled boards. The complement of the undirected pentagon in K5 is its diagonal pentagram. A fixed directed Hamilton cycle splits the ten arcs into two groups of five, and reversal of that cycle followed by reversal of the remaining five produces the converse **iff the board is regular**: every vertex already has one win and one loss in the first cycle, so the diagonal pentagram is itself directed exactly when each total score is two. Both directed-cycle reversals preserve named scores, so no sequence of them takes a nonregular named five-board to its converse.

In the regular case the two five-cycles have disjoint edge sets, their reversals commute, and either may be performed first. This is the genuine two-sheeted complement construction; the pentagon alone only flips half the arcs. Under isomorphism, converses of some nonregular classes may be isomorphic to themselves, yet particular five-cycle reversals can still change the class.

## Exact finite replay

The table gives for each representative the target class of its converse and the counts of actual directed cycles of each length grouped by the resulting class. A count on the same class is a loop, which is discarded in the simple enriched graph. All directed cycles enumerated by ordered distinct vertices with smallest start to remove cyclic rotations, testing all boundary arrows. 

```json
[
  {
    "x": 0,
    "comp": 0,
    "c3": {},
    "c4": {},
    "c5": {}
  },
  {
    "x": 2,
    "comp": 11,
    "c3": {
      "2": 1
    },
    "c4": {},
    "c5": {}
  },
  {
    "x": 4,
    "comp": 9,
    "c3": {
      "4": 2
    },
    "c4": {
      "4": 1
    },
    "c5": {}
  },
  {
    "x": 5,
    "comp": 5,
    "c3": {
      "5": 1
    },
    "c4": {},
    "c5": {}
  },
  {
    "x": 8,
    "comp": 8,
    "c3": {
      "8": 2,
      "10": 1
    },
    "c4": {
      "8": 1,
      "10": 2
    },
    "c5": {
      "10": 1
    }
  },
  {
    "x": 9,
    "comp": 4,
    "c3": {
      "9": 2
    },
    "c4": {
      "9": 1
    },
    "c5": {}
  },
  {
    "x": 10,
    "comp": 10,
    "c3": {
      "8": 1,
      "10": 2
    },
    "c4": {
      "8": 2
    },
    "c5": {
      "8": 1
    }
  },
  {
    "x": 11,
    "comp": 2,
    "c3": {
      "11": 1
    },
    "c4": {},
    "c5": {}
  },
  {
    "x": 12,
    "comp": 12,
    "c3": {
      "12": 1,
      "40": 1,
      "41": 2
    },
    "c4": {
      "12": 2,
      "41": 2
    },
    "c5": {
      "41": 1
    }
  },
  {
    "x": 40,
    "comp": 40,
    "c3": {
      "12": 3,
      "40": 1
    },
    "c4": {
      "41": 3
    },
    "c5": {
      "41": 3
    }
  },
  {
    "x": 41,
    "comp": 41,
    "c3": {
      "12": 2,
      "41": 2
    },
    "c4": {
      "12": 2,
      "40": 1
    },
    "c5": {
      "12": 1,
      "40": 1
    }
  },
  {
    "x": 76,
    "comp": 76,
    "c3": {
      "76": 5
    },
    "c4": {
      "76": 5
    },
    "c5": {
      "76": 2
    }
  }
]
```

The complete edge census and adjacency:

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
      10,
      40
    ],
    [
      41,
      5,
      8,
      12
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
  "tri": [
    [],
    [],
    [],
    [],
    [
      10
    ],
    [],
    [
      8
    ],
    [],
    [
      41,
      40
    ],
    [
      12
    ],
    [
      12
    ],
    []
  ],
  "red": 28,
  "blue": 1,
  "both": 2
}
```

The two classes 40,41 in the three-class score fiber cannot interchange by one triangle, but they do by a 4-cycle or a 5-cycle. This is consistent with connectedness under triangle reversals and the [exact named interchange metric](https://github.com/eliottcassidy2000/each-problem/commit/da2fdef8473d52d08fdc2c22ac9cff46e89ddcca): quotient distance two need not be a single physical triangle. It also explains why complement, five-cycle reversal, score-neutral one-edge adjacency and physical orbit reversal are distinct operators. No global extremal or open arithmetic conjecture claim.
