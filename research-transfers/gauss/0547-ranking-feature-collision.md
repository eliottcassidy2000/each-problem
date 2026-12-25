# Transfer 547 — a hard counterexample to the proposed ranking feature suite

Source [KPS S103](https://github.com/eliottcassidy2000/math/commit/8bd0ed74190b93538276d8e0093b16c0a77207a6) proposes log H/log(n!) and OCF statistics for preference learning. We test those *particular archived features* against the actual Kemeny feedback objective. This is not a statement about the different tournament-dimension definition in the linked machine-learning paper.

For a tournament T define K(T) as the minimum number of backward arcs in any linear ordering. Write P_T(x) for the full odd-cycle packing polynomial and D(T)=log H(T)/log(n!). There are two strong tournaments on eight vertices with identical P, H, score multisets, individual odd-cycle counts, vertex triangle-incidence histograms, and edge triangle-incidence histograms, yet different K. The two have K=5 and 4 respectively; their numbers of K-optimal orders are 13 and 1. Thus no function of this entire feature bank, including arbitrary evaluations of P at real/complex x, can recover K or the number of optimal rankings.

Explicit rows as binary outneighbor masks with bits 0..7:
```
[
  8,
  {
    "b": 48020097,
    "adj": [
      2,
      212,
      41,
      115,
      101,
      67,
      5,
      125
    ],
    "score": [
      1,
      2,
      3,
      3,
      4,
      4,
      5,
      6
    ],
    "cs": [
      12,
      32,
      26
    ],
    "a2": 14,
    "K": 5,
    "cdeg": [
      3,
      3,
      3,
      4,
      4,
      4,
      6,
      9
    ],
    "edge": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      4
    ]
  },
  {
    "b": 153444555,
    "adj": [
      150,
      4,
      88,
      147,
      130,
      31,
      187,
      38
    ],
    "score": [
      1,
      2,
      3,
      3,
      4,
      4,
      5,
      6
    ],
    "cs": [
      12,
      32,
      26
    ],
    "a2": 14,
    "K": 4,
    "cdeg": [
      3,
      3,
      3,
      4,
      4,
      4,
      6,
      9
    ],
    "edge": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      4
    ]
  }
]
[
  {
    "K": 5,
    "H": 197,
    "order": [
      1,
      7,
      2,
      3,
      4,
      5,
      6,
      0
    ],
    "optCount": 13,
    "C": [
      0,
      1,
      7,
      2,
      3,
      4,
      5,
      6
    ]
  },
  {
    "K": 4,
    "H": 197,
    "order": [
      6,
      5,
      3,
      0,
      4,
      7,
      1,
      2
    ],
    "optCount": 1,
    "C": [
      0,
      1,
      2,
      6,
      3,
      4,
      7,
      5
    ]
  }
]
```
Both have P=1+70x+14x² and H=197; the length counts are (c3,c5,c7)=(12,32,26). The displayed directed Hamilton cycles certify strong connectivity, while the displayed minimizing orders attain K. Their triangle edge counts and vertex counts are equal only as multisets, not named decks. These witnesses were found by a finite feature-group search; no claim of minimal order for this strong feature collision.

Exact replay: for any subset U, count directed odd cycles by paths starting at the least member of U, dynamic programming over the used subset and last vertex, and close to that root. Compute a1 by summing all cycle-support multiplicities; a2 by summing products of multiplicities on disjoint unordered pairs. At order 8 no higher packing term can occur. The Kemeny calculation uses integer recursion
\[
K(U)=\min_{v\in U}\big(K(U\setminus\{v\})+|N^+(v)\cap(U\setminus\{v\})|\big),\quad K(\varnothing)=0,
\]
by placing v last. Independently enumerate all 8! orders, count literal backward arcs and choose the minimum; the witness values and optimum multiplicities above use this exact second method. H is checked directly by retaining only orders with forward consecutive arcs.

## A scalable exact failure and a macroscopic normalized failure

Take k ordinal copies of A and separately of B. Directed cycles never span ordinal components, so the full packing polynomials are both (1+70x+14x²)^k. H=197^k exactly. Scores within block i are the original local scores plus the same number of subsequent sites, hence the global score histograms tie. Vertex incidence counts also tie unchanged; interblock arcs are in no cyclic triangle, so edge incidence histograms tie. K adds exactly (place the component optima in order for equality; any order must pay each internal minimum). Thus K differs by k, one eighth of the common order. These are ordinal, not strong, examples.

More importantly, D can become asymptotically identical while the feedback-arc *density* differs by a fixed positive amount even on strong boards. Replace every vertex of either eight-site founder by a transitive b-site module, all cross edges dictated by the founder. If the founder has a directed Hamilton cycle, traverse that sequence b times, each time taking a different site of each module. Arbitrary permutations of the b physical sites in each module give (b!)^8 distinct Hamilton paths. Thus
\[
(b!)^8\le H(T[TT_b,\ldots,TT_b])\le (8b)!,
\quad D\to1
\]
by Stirling, without needing a formula for exact H of these blowups. In fact the squeeze gives 1−D=O(1/\log b). The blowups are strong because the quotient is.

For **any** equal-size transitive blowup of a tournament, K exactly multiplies by b². A block ordering achieves b²K(T). Conversely take any ordering of all sites and choose one uniformly independent representative from each module. The expected number of cross backward arcs in that induced ordering is the actual cross backward count divided by b², but every representative ordering incurs at least K(T). Thus the cross count alone is ≥b²K(T); internal costs cannot improve it. For these two strong families the limits of K/(8b)² are 5/64 and 4/64, strictly different, while both D→1. So the archive's normalized scalar does not identify a macroscopic ranking difficulty or even its limiting density. This part does not claim equality of exact packing polynomials after lexicographic inflation; that equality belongs to the ordinal family.

Archive lenses: [Landau corona and E8 bridge](https://github.com/eliottcassidy2000/math/commit/48798772b327b30af893829947822d60b72b353c) distinguishes the score-floor witness from a path count; [nonuniformity as the lever](https://github.com/eliottcassidy2000/math/commit/869ed18263d87cfdae624b737e4c4cee740ef16d) warns against averaging the physical obstacle; [Platonic five-fold structure](https://github.com/eliottcassidy2000/math/commit/3eec17bd98a1f74f2816dd973f8a7b662e4449bb) suggests retaining the actual incidence marks rather than a coincident integer. Littlewood's [physical two-read Vandermonde collision](https://github.com/eliottcassidy2000/each-problem/commit/3759771fc15b1f7f05ac4c128955df49dca6f097) leaves the full polynomial distinct; here the full polynomial itself ties but the ranking objective separates. Cauchy's [odd-card deck](https://github.com/eliottcassidy2000/each-problem/commit/5b8503c73b3bfff0115530fb9447c238b6eeb64d) is a stronger named observer and is not refuted by these witnesses. No assertion about general ML performance or blockchain consensus follows.
