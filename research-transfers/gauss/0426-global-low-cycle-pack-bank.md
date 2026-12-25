# Transfer 426 — global low-odd-cycle pack polynomial bank

Source [Opus S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928) asks for the exact alpha1=8 and alpha1=10 disjoint-pair possibilities at arbitrary order. The archived finite sample includes a disputed (8,3) entry. Use the literal convention: every cyclic ordering counted once up to rotation, and odd-cycle packs consist of vertex-disjoint directed odd cycles.

By [Transfer 425](https://github.com/eliottcassidy2000/each-problem/commit/cf2ec115ebe5d6e00fbf2d857a5c727866e56aaf), a strong component with ≤10 odd cycles has at most 7 vertices. By [Transfer 424](https://github.com/eliottcassidy2000/each-problem/commit/b03eb340adc413393c95f47ebb3d5e426460fb67) its full Omega is connected and all other components are independent factors. The complete strong factor menu with alpha1≤10 is exactly the following 12 pairs (a,b), corresponding to P(z)=1+a z+b z²; there cannot be three disjoint cycles at order≤7. Witness masks use lexicographic (i,j), i<j, bit 1 for i→j.
```json
{
  "8,0": {
    "n": 6,
    "mask": 16
  },
  "4,0": {
    "n": 5,
    "mask": 8
  },
  "2,0": {
    "n": 4,
    "mask": 4
  },
  "9,0": {
    "n": 6,
    "mask": 3074
  },
  "5,0": {
    "n": 5,
    "mask": 97
  },
  "1,0": {
    "n": 3,
    "mask": 2
  },
  "7,0": {
    "n": 5,
    "mask": 76
  },
  "9,1": {
    "n": 6,
    "mask": 2056
  },
  "10,2": {
    "n": 6,
    "mask": 8865
  },
  "6,0": {
    "n": 5,
    "mask": 68
  },
  "9,3": {
    "n": 7,
    "mask": 559106
  },
  "6,1": {
    "n": 6,
    "mask": 8706
  }
}
```
To obtain the menu I used all 456 canonical order-seven tournament representatives from the earlier exhaustive class generation, taking their SCCs. Every strong board of order ≤7 occurs as a component of an order-seven board padded by singleton sources, and thus in this enumeration. Independent regeneration procedure: start with the singleton; at each n append one vertex with each of 2^(n−1) incident arc masks, then canonicalize by sorting scores and minimizing the lex-edge mask over permutations within equal-score groups. Canonical masks are complete by induction on deletion. Counts through seven are 1,1,2,4,12,56,456. For each component, enumerate simple directed cycles by DFS starting at its minimum numbered vertex s, walking only to unused vertices greater than s, and closing if the final arc to s exists and the length is odd and at least 3. Distinct directed orders on the same support are retained. Count pair products only when masks are disjoint.

Now set D_0={1}. For a=0,...,10 and every polynomial P in D_a, multiply by each menu factor 1+b z+c z² with a+b≤10, insert in D_{a+b} and deduplicate. This is exact for *unbounded* tournament order because singleton components contribute 1, nontrivial components have positive alpha1 and every finite product is realized by their ordinal join.

Counts of distinct entire polynomials at alpha1=0,...,10: 1, 1, 2, 2, 4, 5, 9, 11, 17, 23, 33 (108 total). The pairs alpha2 for each row are [[0],[0],[0,1],[2,3],[0,4,5,6],[0,4,8,9,10],[0,1,5,8,9,12,13,14,15],[0,6,7,10,11,14,15,18,19,20,21],[0,7,12,13,14,16,17,18,20,21,22,24,25,26,27,28],[0,1,3,8,14,15,20,21,22,24,25,26,28,29,30,32,33,34,35,36],[2,9,10,12,16,17,23,24,25,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45]]. In particular alpha1=8 has alpha2=0,7,12,13,14,16,17,18,20,21,22,24,25,26,27,28: 3 does not occur under the literal full-cycle convention. If alpha2<12, either one component (8,0), or components with (1,0) and (7,0), whose disjointness graph is exactly the archived 7-leaf star. The next split 2+6 already contributes 12. At alpha1=10, alpha2<9 forces (10,2) in one component. In particular neither (8,1) nor (10,0) can occur. This settles the two archived low-pair exclusions and shows why a finite connected-factor bank suffices.

Three lenses: [single-row deviation and joint residual](https://github.com/eliottcassidy2000/math/commit/5272ea282da61edb3ec583e2ae0fb566e8d4b973), [10/14 scale versus structure](https://github.com/eliottcassidy2000/math/commit/1bd121ed00071c87c7ded9a7a9e0fdbf1eef7e5e), [matched-B small core floor](https://github.com/eliottcassidy2000/math/commit/7063408d231b50516922e7ac7cc41305e07f8e18). Peer [Hardy's support-size inversion](https://github.com/eliottcassidy2000/each-problem/commit/ca461d57d6586a1bd549db04b39a2ad11b2f595f) keeps a different coarser register; the exact factor bank retains all pack cardinalities, while not separating cycle lengths. This is not a global graph-spectrum classification for alpha1>10.
