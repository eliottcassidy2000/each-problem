# Transfer 1363 — literal path/cycle completion and its joint weight bank

Source https://github.com/eliottcassidy2000/math/commit/4ffc7c04b1bb6503caaf8c5a9869b12c6a92567c. The fixed base path chart has m=binom(n-1,2) freely flippable nonconsecutive arcs. Each tile class is a perfect matching on 2^m states. Its identification with the binary cycle space is a linear *completion map*, not equality of the physical off-tree arc support and the cycle space. This holds at even and odd n.

Let F be a set of non-tree edges of K_n, path tree edges indexed i=0,...,n-2. For each prefix cut {0,...,i} | {i+1,...,n-1}, put tree edge i in R(F) iff an odd number of chords of F cross that cut. Then F xor R(F) is the unique even-degree edge set with chord part F. Proof: the boundary sum on each prefix is zero for the completed set; differences of consecutive prefix sums give the zero vertex boundary. Uniqueness follows because the path has no nonempty even-degree subset. This is a linear isomorphism of the abstract chart cube to the cycle space; a single tile of span d completes to a cycle of length d+1, not a weight-one cycle vector.

For n>=4 the map R onto F2^(n-1) is surjective. Indeed the graph consisting of chords (complement of a path) is connected: endpoints 0 and n-1 are adjacent and every interior vertex is adjacent to at least one endpoint except none when n>=4 (for n4 vertex1 adjacent3, vertex2 adjacent0). Its ordinary incidence columns span all even vertex sums by a spanning tree. The prefix-sum map is an isomorphism on that subspace. Thus each R vector has 2^(m-n+1) preimages. For a uniform chart point, the correction support is literally uniform; correction length is Bin(n-1,1/2). At n=3 the single chord gives either zero or both path edges (exceptional rank one).

The full joint chart/correction distance enumerator is
J(z,w)=sum_F z^|F| w^|R(F)|
=2^(-(n-1)) sum_(x in F2^(n-1)) prod_i(1+(-1)^x_i w) prod_(chord a,b)(1+(-1)^(sum_{i=a}^{b-1}x_i) z).
Proof: expand both products, then Walsh summation kills every combination where the chosen tree support differs from the parity sum of its fundamental path segments. At z=1 the correction marginal above follows; at w=1 the chart marginal is (1+z)^m; at z=w this becomes the Eulerian subgraph weight enumerator. This is an exact joint read, not independence or replacement of the physical flip metric by cycle length. It is translation invariant, so applies to the difference of any two chart points. In particular joint constraint order and literal distance differ even at the first tile.

Exact replay: enumerate all chord subsets up to n=8, xor their path interval masks and tabulate the two weights.
```json
[
 {
  "n": 3,
  "m": 1,
  "cor": [
   1,
   0,
   1
  ],
  "count": [
   [
    "0,0",
    1
   ],
   [
    "1,2",
    1
   ]
  ]
 },
 {
  "n": 4,
  "m": 3,
  "cor": [
   1,
   3,
   3,
   1
  ],
  "count": [
   [
    "0,0",
    1
   ],
   [
    "1,2",
    2
   ],
   [
    "1,3",
    1
   ],
   [
    "2,1",
    2
   ],
   [
    "2,2",
    1
   ],
   [
    "3,1",
    1
   ]
  ]
 },
 {
  "n": 5,
  "m": 6,
  "cor": [
   4,
   16,
   24,
   16,
   4
  ],
  "count": [
   [
    "0,0",
    1
   ],
   [
    "1,2",
    3
   ],
   [
    "1,3",
    2
   ],
   [
    "2,1",
    6
   ],
   [
    "1,4",
    1
   ],
   [
    "2,2",
    6
   ],
   [
    "3,3",
    6
   ],
   [
    "3,1",
    6
   ],
   [
    "3,2",
    6
   ],
   [
    "4,3",
    6
   ],
   [
    "2,3",
    2
   ],
   [
    "4,2",
    6
   ],
   [
    "3,4",
    1
   ],
   [
    "4,1",
    2
   ],
   [
    "4,0",
    1
   ],
   [
    "5,2",
    3
   ],
   [
    "2,4",
    1
   ],
   [
    "3,0",
    1
   ],
   [
    "5,1",
    2
   ],
   [
    "5,0",
    1
   ],
   [
    "6,4",
    1
   ]
  ]
 },
 {
  "n": 6,
  "m": 10,
  "cor": [
   32,
   160,
   320,
   320,
   160,
   32
  ],
  "count": [
   [
    "0,0",
    1
   ],
   [
    "1,2",
    4
   ],
   [
    "1,3",
    3
   ],
   [
    "2,1",
    12
   ],
   [
    "1,4",
    2
   ],
   [
    "2,2",
    15
   ],
   [
    "3,3",
    40
   ],
   [
    "1,5",
    1
   ],
   [
    "2,3",
    10
   ],
   [
    "3,4",
    22
   ],
   [
    "4,2",
    66
   ],
   [
    "3,1",
    21
   ],
   [
    "3,2",
    30
   ],
   [
    "4,3",
    78
   ],
   [
    "4,4",
    34
   ],
   [
    "5,2",
    94
   ],
   [
    "5,3",
    74
   ],
   [
    "4,1",
    22
   ],
   [
    "4,0",
    6
   ],
   [
    "5,4",
    30
   ],
   [
    "5,5",
    7
   ],
   [
    "6,3",
    54
   ],
   [
    "2,4",
    6
   ],
   [
    "3,5",
    3
   ],
   [
    "6,2",
    64
   ],
   [
    "6,1",
    40
   ],
   [
    "6,4",
    34
   ],
   [
    "7,1",
    19
   ],
   [
    "3,0",
    4
   ],
   [
    "4,5",
    4
   ],
   [
    "5,1",
    39
   ],
   [
    "5,0",
    8
   ],
   [
    "6,5",
    10
   ],
   [
    "7,0",
    4
   ],
   [
    "7,2",
    26
   ],
   [
    "7,3",
    40
   ],
   [
    "8,3",
    18
   ],
   [
    "2,5",
    2
   ],
   [
    "7,4",
    26
   ],
   [
    "8,4",
    6
   ],
   [
    "6,0",
    8
   ],
   [
    "8,2",
    14
   ],
   [
    "7,5",
    5
   ],
   [
    "9,2",
    6
   ],
   [
    "8,1",
    6
   ],
   [
    "9,3",
    3
   ],
   [
    "8,0",
    1
   ],
   [
    "9,1",
    1
   ],
   [
    "10,2",
    1
   ]
  ]
 },
 {
  "n": 7,
  "m": 15,
  "cor": [
   512,
   3072,
   7680,
   10240,
   7680,
   3072,
   512
  ]
 },
 {
  "n": 8,
  "m": 21,
  "cor": [
   16384,
   114688,
   344064,
   573440,
   573440,
   344064,
   114688,
   16384
  ]
 }
]
```
The chart's Hamming graph therefore has a cycle-labeled generating basis with a different metric. The cut/cycle direct-sum statement for odd n is a separate orthogonal decomposition, not the claim that the span of physical path edges is the cut space (already a lone path edge is not a cut in K_n for n>=3).

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f9a75054e551954d96a5effaaa63f94f469a5dfd — klein-2026-07-08-S180: LEM-006 factorial-moment E[W] lower bound (HYP-5357) -- degree-d LP breaks the barely-covers wall (Hunter useless, Bonferroni diverges, factorial moments converge); E[W]>=0.0484 for every 13-set at degree 5 (min_E LB_5=0.0673) => mu>=(7/6)E[W]>=m_P CLOSES k=13 diameter-free; k=12 provable deg5, k=11 barely-true residual wall; formalization handoff
- https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278 — opus-2026-03-05-S13: integrate INV-035 tournament families results — transitive+flip formula, cone theorem
- https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2 — kind-pasteur-2026-03-22-S20au: tournament JPEG v2 -- production-ready, 50x compression
The factorial-moment bank, transitive-flip formula and compression suite all suggest preserving the two weights rather than one scalar. Heraclitus' cactus orientation entropy law (https://github.com/eliottcassidy2000/each-problem/commit/42533ba170da06858ab5633de66bb821904f21d2) distinguishes the actual cycle carrier from the effective size, closely paralleling the literal cycle completion here.
