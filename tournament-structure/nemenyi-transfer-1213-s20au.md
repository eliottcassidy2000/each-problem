# Exact forest sidecar cutoff and partial-score codec failure

Source S20au: 6a27631394d1c8de156086e8c6ab72cc196c13a2. The same remaining-degree greedy on a PARTIAL tournament has no general guarantee. The archived Q2 rule retains arcs of distance≥max(2,floor(n/3)); its first two-distance unknown band admits the following literal counterexample at n=9. Input and deterministic trace:
{
  "n": 9,
  "d": 3,
  "s": [
    4,
    5,
    3,
    1,
    3,
    5,
    5,
    4,
    6
  ],
  "rec": [
    3,
    5,
    3,
    1,
    3,
    5,
    5,
    5,
    6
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
      1,
      0
    ],
    [
      1,
      0,
      1,
      1,
      1,
      0,
      1,
      0,
      0
    ],
    [
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      1,
      0
    ],
    [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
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
      0,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0
    ],
    [
      1,
      0,
      1,
      1,
      0,
      1,
      0,
      1,
      0
    ],
    [
      0,
      1,
      0,
      1,
      1,
      1,
      0,
      0,
      0
    ],
    [
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0
    ]
  ],
  "R": [
    [
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      1,
      0
    ],
    [
      1,
      0,
      1,
      1,
      1,
      0,
      1,
      0,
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
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      0,
      0,
      1,
      1,
      0,
      0,
      0,
      0,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0
    ],
    [
      1,
      0,
      1,
      1,
      1,
      1,
      0,
      0,
      0
    ],
    [
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      0,
      0
    ],
    [
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0
    ]
  ],
  "trace": [
    {
      "v": 1,
      "rem": [
        1,
        3,
        2,
        0,
        2,
        2,
        2,
        1,
        2
      ],
      "opp": [
        3,
        0,
        2
      ]
    },
    {
      "v": 2,
      "rem": [
        1,
        0,
        2,
        0,
        2,
        2,
        2,
        1,
        2
      ],
      "opp": [
        3,
        0,
        4
      ]
    },
    {
      "v": 5,
      "rem": [
        1,
        0,
        0,
        0,
        1,
        2,
        2,
        1,
        2
      ],
      "opp": [
        3,
        4,
        7,
        6
      ]
    },
    {
      "v": 8,
      "rem": [
        1,
        0,
        0,
        0,
        1,
        0,
        1,
        0,
        2
      ],
      "opp": [
        7,
        6
      ]
    },
    {
      "v": 4,
      "rem": [
        1,
        0,
        0,
        0,
        1,
        0,
        1,
        0,
        0
      ],
      "opp": [
        3,
        6
      ]
    },
    {
      "v": 6,
      "rem": [
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "opp": [
        7
      ]
    }
  ]
}
The intended scores and preserved-high arcs are from a genuine tournament, yet the decoded scores differ at two labels. The terminal check must not be omitted. This is a counterexample to the archived procedure, not to the existence of a valid completion.

Let G be the undirected graph of unobserved arcs after the sidecar is read. Two orientations of G have equal remaining score vector iff the set of differing edges, directed as in either orientation, is balanced at all vertices. Such a nonempty graph decomposes into directed cycles. Therefore the fiber of a given completion is a singleton iff its residual orientation has no directed cycle: if one exists, reversing it preserves all scores; if another completion exists, the difference supplies a cycle. Universal unique decoding for every feasible score vector holds iff G is a forest. Sufficiency is immediate; necessity follows by orienting any undirected cycle cyclically and then reversing it, with all other arcs identical.

A spanning tree is the largest universally safe missing bank, so exactly binom(n,2)−n+1 fixed arc bits are necessary and sufficient in addition to exact scores for universal lossless orientation recovery. At Q2 cutoff distance 2 the unknown G is literally a path, so full recovery by leaf stripping is exact; at cutoff 3 a triangle exists and universal exactness fails. Leaf stripping: a leaf's remaining demanded wins must be 0 or1, fixing its edge; adjust its neighbor score and remove the leaf. This is a score (integer) analogue of the peer's binary two-component forest decoder, but the ranks and channels differ.

For arbitrary unknown G, the exact number of completions of a feasible remaining score vector r is [x^r]∏_{ij∈E(G)}(x_i+x_j). This coefficient is positive exactly when a flow can assign each edge to one endpoint satisfying r. Use the flow decoder rather than naive greedy. No claim that uniform score sampling is easy.
