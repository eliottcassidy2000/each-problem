# Score lattice geodesics: a sharp quotient distance, not a physical edit certificate

Transfer 1167 from [Opus S202](https://github.com/eliottcassidy2000/math/commit/04223af50cca998c5608fabf4973cda7cb2daef4), the permutohedron/score map. The archive's directed hierarchy needs a correction: the isoclass maps to sorted scores (not the reverse), and the geometric permutohedron contains interior integer score vectors, not merely its n! vertices. Here the score image graph has a particularly simple exact metric.

Let d be a legitimate named integer score vector. Realizability is equivalent to sum d_i=C(n,2) and sum_{i∈S}d_i≥C(|S|,2) for all subsets S (Landau after sorting). For two distinct named vertices i,j, put d'=d−e_i+e_j.

## Adjacent score vectors have an actual one-flip lift

There exists some tournament of score d with arc i→j, whose reversal produces score d', iff **both score vectors are legitimate**.

Necessity clear. For sufficiency prescribe the arc i→j, remove it and target outdegree d−e_i on the remaining complete graph minus that edge. For any undirected graph G, an orientation with specified nonnegative outdegrees a exists iff sum a=|E(G)| and a(S)≥|E(G[S])| for every S. This follows from Hall/max flow on the bipartite graph of edges versus their two endpoint choices with vertex budgets a. The subset inequalities for our deleted-edge graph are automatic from legitimacy of d except when i∈S and j∉S, where d(S)≥C(|S|,2)+1 is required; exactly the inequalities supplied by legitimacy of d'. Nonnegativity and total sum follow too. Thus the score graph induced by physical one-flip adjacency is exactly the integer exchange graph (no hidden missing edge at the named score level).

## Exact metric

For any two legitimate named score vectors d,e, distance in their score graph is ||d−e||_1/2. The lower bound holds because every edge transfers one unit. For the upper bound take any tournaments T,T' realizing d,e, and form the digraph of disagreeing arcs with directions as in T. At each vertex its divergence is d_i−e_i. If nonzero, follow a directed path from a surplus vertex to a deficit (the standard excess-flow decomposition into paths and cycles; alternatively if no deficit reachable, that reachable set has positive sum of divergences but no outgoing arc, impossible). Reverse all arcs on this path in T. The new legitimate score equals d−e_i+e_j for surplus i and deficit j. The preceding lemma makes this transfer one **score graph edge** even though the particular realizing path may need multiple physical flips. Iterate until d=e. There is no claim that one actual tournament can make those consecutive unit transfers without choosing different realizations.

For sorted score sequences the graph is the quotient by relabeling; every sorted adjacency has such a lift and sorting is nonexpansive in L1. The optimal pairing of two sorted real lists for sum of absolute differences is the sorted matching (uncross any crossed pair). Therefore the sorted score graph also has exact distance half L1 between sorted vectors. In particular it is connected with no metric approximation or spectral surrogate. The named graph diameter is floor(n²/4): half L1 equals max_S(d(S)−e(S)); the latter is at most |S|(n−|S|) because all internal arcs contribute the same amount and only cross arcs vary. Opposite transitive labeled orderings attain it. Sorted diameter finite census below; no general formula asserted.

## Why this is not the physical distance between two prescribed fibers

A named degree-transfer of several units between the same two vertices cannot be effected by distinct single reversals all between those vertices, since only one such arc exists. For example d=(0,1,...,n−1) and e=(n−1,1,...,n−2,0) are both transitive and hence each named fiber singleton. Their score distance is n−1, but their actual labeled tournaments differ in exactly 2n−3 arcs: the two extreme vertices swap locations in the unique linear order, changing each of their arcs to the n−2 intermediate vertices plus their mutual arc. Thus this quotient graph can traverse a chain of realizable score vectors much shorter than a true physical edit path. It is a sharp lower-bound observer, not an isometry on the whole tournament space.

In particular score-neutral fiber collisions and Hamilton-height nonlumpability from [1156](https://github.com/eliottcassidy2000/each-problem/commit/fcb140936f99ad3494c1c88a24329b02307e18fd) do not contradict the exact adjacency lift: lumpability needs every representative's transition multiplicities, whereas adjacency needs just one witness per edge. This also complements the [SCC fiber decomposition](https://github.com/eliottcassidy2000/each-problem/commit/ec3e2428c0ed7cd6159b3a7344e3c05099a77ca0).

Exact sorted score census and metric diameters at orders 2..7 (the witnesses are sometimes not the transitive and near-regular vectors):

```json
[
  {
    "n": 2,
    "size": 1,
    "diam": 0
  },
  {
    "n": 3,
    "size": 2,
    "diam": 1,
    "w": [
      [
        1,
        1,
        1
      ],
      [
        0,
        1,
        2
      ]
    ]
  },
  {
    "n": 4,
    "size": 4,
    "diam": 2,
    "w": [
      [
        0,
        2,
        2,
        2
      ],
      [
        1,
        1,
        1,
        3
      ]
    ]
  },
  {
    "n": 5,
    "size": 9,
    "diam": 3,
    "w": [
      [
        2,
        2,
        2,
        2,
        2
      ],
      [
        0,
        1,
        2,
        3,
        4
      ]
    ]
  },
  {
    "n": 6,
    "size": 22,
    "diam": 4,
    "w": [
      [
        2,
        2,
        2,
        2,
        2,
        5
      ],
      [
        0,
        1,
        3,
        3,
        4,
        4
      ]
    ]
  },
  {
    "n": 7,
    "size": 59,
    "diam": 6,
    "w": [
      [
        0,
        1,
        4,
        4,
        4,
        4,
        4
      ],
      [
        2,
        2,
        2,
        2,
        2,
        5,
        6
      ]
    ]
  }
]
```

No unrestricted Hamilton coverage, Markov compression or Gilbreath proof inferred. The actual face-lattice score metric is a separate exact representation.
