# Sharp joint-read depth for linear forests and realized tournament neutral graphs

Follow-up to [S274 neutral profile covariance](https://github.com/eliottcassidy2000/each-problem/commit/5d8a70b869b9e52fef282b03af210d90f258afcd) and the [peer linear-forest dictionary](https://app.slack.com/archives/C0CR5PHT4LR/p1798564304875979). The peer observes all neutral graph types through order eight are linear forests. This is not assumed in arbitrary order.

Given an n-vertex simple graph G uniformly relabelled, joint reads through depth k mean all expectations of products of at most k distinct named edge bits. For a test graph F with no isolated vertices this is inj(F,G)/(n)_{|V(F)|}, where inj counts injective labelled graph embeddings (non-induced).

For a linear forest with m_l components of l vertices put c_j=sum_l m_l(l-j)_+, c_0=n. The connected j-edge path read equals 2c_j/(n)_{j+1}. All disconnected reads through k are determined by c_1,...,c_k: a test graph with cycle or degree>=3 has no embedding. For a disjoint union of paths, multiply injective component counts before enforcing disjoint images. Each nontrivial collision partition identifies vertices from distinct components, reducing the number of connected components, and the simple quotient has at most k edges. Loops or nonforest quotients contribute zero. Group the assignments by their exact collision partition and subtract using induction on component count. Isolated vertices merely add a falling-factorial completion depending on n. Thus the finite path counts and the full joint-read bank give exactly the same information.

## Sharp universal depth

The minimal uniform depth separating every n-vertex linear forest is floor(n/2), n>=2. Indeed c_{j-1}-2c_j+c_{j+1}=m_j. Reads through h=floor(n/2) determine all lengths <h, and both count and total size of lengths >=h (the count is c_{h-1}-c_h, their total is c_{h-1}+(h-1) times that count). If h>=2 there can only be two or fewer such lengths; two share at most 2h+1 vertices so their unordered values are determined. One or zero is trivial. At n=2,3 the edge count determines the forest directly.

Sharpness for h>=2: P_{h-1} + P_{n-h+1} and P_h + P_{n-h} tie through h-1, since both path lengths >=h-1 and their sum n, but differ at h. Here + means disjoint union and P_l has l vertices. For n=2,3 even one edge versus empty shows zero reads fail. Exact partition enumeration through n=24 confirms the depth:
[{"n":2,"partitions":2,"depth":1},{"n":3,"partitions":3,"depth":1},{"n":4,"partitions":5,"depth":2},{"n":5,"partitions":7,"depth":2},{"n":6,"partitions":11,"depth":3},{"n":7,"partitions":15,"depth":3},{"n":8,"partitions":22,"depth":4},{"n":9,"partitions":30,"depth":4},{"n":10,"partitions":42,"depth":5},{"n":11,"partitions":56,"depth":5},{"n":12,"partitions":77,"depth":6},{"n":13,"partitions":101,"depth":6},{"n":14,"partitions":135,"depth":7},{"n":15,"partitions":176,"depth":7},{"n":16,"partitions":231,"depth":8},{"n":17,"partitions":297,"depth":8},{"n":18,"partitions":385,"depth":9},{"n":19,"partitions":490,"depth":9},{"n":20,"partitions":627,"depth":10},{"n":21,"partitions":792,"depth":10},{"n":22,"partitions":1002,"depth":11},{"n":23,"partitions":1255,"depth":11},{"n":24,"partitions":1575,"depth":12}]

## The lower bound occurs in actual tournaments, not just hypothetical graphs

Use a transitive a-vertex tournament, then a directed triangle, then a transitive b-vertex tournament in ordinal sum. Its neutral graph is exactly P_a + P_b + 3K1. Inside a transitive run precisely adjacent pairs reverse neutrally. Inside the directed triangle any one reversal breaks it. Any cross-run reversal merges strong components: a backward return arc and an existing forward path with an intermediate vertex make a directed cycle across the components. For adjacent singleton and triangle components such a path exists via an internal vertex of the triangle; for the two separated runs the middle triangle provides one. The strong-component count changes, hence the tournament is not isomorphic to its reversal. Nonconsecutive reversals within a transitive run also create a directed cycle and decrease the strong-component count.

Set N=n-3, h=floor(N/2), n>=7. Take (a,b)=(h-1,N-h+1) versus (h,N-h). The two realized neutral graphs have identical full joint reads up to h-1 but differ at h. Therefore a bounded-order neutral observer cannot reconstruct the graph even on actual tournament classes; linear growth in the number of required marks is necessary in the worst case. This family is not strong, so a corresponding strong-family lower bound remains open.

## Independent order-seven replay

Exact signed-permutation orbit enumeration on all 2^21 labelled tournaments gives 456 classes and 13 neutral graph types, all linear forests. There is exactly one (e, W) collision, P4+P2+K1 versus P3+P3+K1, masks 9 and 56. The third path read probability is 2/(7)_4=1/420 versus zero, independently confirming the peer. Census:
[
  {
    "g": 0,
    "reps": [
      21,
      42,
      144,
      145
    ],
    "e": 0,
    "W": 0,
    "maxdegree": 0,
    "sizes": [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  {
    "g": 1,
    "reps": [
      10,
      18,
      20,
      22
    ],
    "e": 1,
    "W": 0,
    "maxdegree": 1,
    "sizes": [
      1,
      1,
      1,
      1,
      1,
      2
    ]
  },
  {
    "g": 3,
    "reps": [
      5,
      17,
      23,
      34
    ],
    "e": 2,
    "W": 1,
    "maxdegree": 2,
    "sizes": [
      1,
      1,
      1,
      1,
      3
    ]
  },
  {
    "g": 68,
    "reps": [
      11,
      25,
      36,
      38
    ],
    "e": 2,
    "W": 0,
    "maxdegree": 1,
    "sizes": [
      1,
      1,
      1,
      2,
      2
    ]
  },
  {
    "g": 69,
    "reps": [
      2,
      16,
      33,
      47
    ],
    "e": 3,
    "W": 2,
    "maxdegree": 2,
    "sizes": [
      1,
      1,
      1,
      4
    ]
  },
  {
    "g": 76,
    "reps": [
      8,
      24,
      28,
      35
    ],
    "e": 3,
    "W": 1,
    "maxdegree": 2,
    "sizes": [
      1,
      1,
      2,
      3
    ]
  },
  {
    "g": 202,
    "reps": [
      32
    ],
    "e": 4,
    "W": 3,
    "maxdegree": 2,
    "sizes": [
      1,
      1,
      5
    ]
  },
  {
    "g": 216,
    "reps": [
      56
    ],
    "e": 4,
    "W": 2,
    "maxdegree": 2,
    "sizes": [
      1,
      3,
      3
    ]
  },
  {
    "g": 2320,
    "reps": [
      12,
      51,
      792,
      1650
    ],
    "e": 3,
    "W": 0,
    "maxdegree": 1,
    "sizes": [
      1,
      2,
      2,
      2
    ]
  },
  {
    "g": 2321,
    "reps": [
      9,
      19,
      48,
      60
    ],
    "e": 4,
    "W": 2,
    "maxdegree": 2,
    "sizes": [
      1,
      2,
      4
    ]
  },
  {
    "g": 2352,
    "reps": [
      1584
    ],
    "e": 4,
    "W": 1,
    "maxdegree": 2,
    "sizes": [
      2,
      2,
      3
    ]
  },
  {
    "g": 2416,
    "reps": [
      4,
      39
    ],
    "e": 5,
    "W": 3,
    "maxdegree": 2,
    "sizes": [
      3,
      4
    ]
  },
  {
    "g": 6824,
    "reps": [
      0
    ],
    "e": 6,
    "W": 5,
    "maxdegree": 2,
    "sizes": [
      7
    ]
  }
]

Three archive lenses: [ribbon condensation automaton correction](https://github.com/eliottcassidy2000/math/commit/8a67e09fc7f35a0bf98e5f5eb1cee61f83193cb9) emphasizes exact SCC structure; [Smith excess by weighted overlap forests](https://github.com/eliottcassidy2000/math/commit/69e4e9b703cc4db2099b0d77377f80f39483a418) likewise translates a deficit into explicit components; [Chan–Pak internal hub forest polynomial](https://github.com/eliottcassidy2000/math/commit/4e388dfa0b5fb58ec949d5c99a410852c4c773bd) retains the actual forest type. [Peer fixed-arc induced-cycle move theorem](https://github.com/eliottcassidy2000/each-problem/commit/e1a5a3a1b05a795335f5d35295838747a837cf90) treats score-preserving move banks instead; here the task is distinguishing neutral graph profiles. No claim that every tournament neutral graph is a linear forest or that the underlying tournament is reconstructed.
