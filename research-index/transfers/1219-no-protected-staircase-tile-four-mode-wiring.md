# Transfer 1219 — no protected staircase tile, and four-mode endpoint wiring

[Kind-Pasteur S20cw](https://github.com/eliottcassidy2000/math/commit/698187d925c7dc18a2e4b9d171af1df3d622a0c0), raw 956/index 955. Here "black" means the S20cw convention of a single-tile flip changing self-converse status, not the distinct complement-line operation elsewhere in the archive. The n=5 overlap is 100% blue in this convention, but n=6 overlap is .660 and apex .708, already contradicting the text's universal overlap-dominance intuition. Its high-overlap fraction alone cannot justify the blue extrapolation.

## All-order support theorem

Every fixed-spine tile at n>=6 admits some SC-changing flip. The sole protected tile at n=5 is (i,j)=(1,3), zero-indexed ascending spine with free chords j-i>=2. No protected tile at n=4.

For any non-mirror chord i+j != n-1, start at the transitive board and reverse that one chord. The SCC sequence consists of i singleton components, a strong interval of size j-i+1, then n-1-j singleton components. A converse isomorphism would reverse the ordered list of SCC sizes, impossible because the single nontrivial interval has unequal tails. Thus such a tile is immediately black. This works arbitrarily deep in the overlap and arbitrarily far from either exterior endpoint.

For a mirror chord i+j=n-1, a symmetric amount of singleton padding at both ends preserves SC status in either direction, since the reverse component order matches the equal spectators and reduces exactly to the central core. Reduce the chord to the apex in order k=j-i+1. For k=4,5,6,7 the finite witnesses are respectively masks 1,1,7,3 in LEXICOGRAPHIC free-chord order, bit one means reverse relative to the ascending spine. Toggle the apex. For k>=8 the following construction works uniformly. Let A be the strong four-vertex tournament (scores 1,1,2,2). Start with A -> L -> A^op, L a transitive (k-8)-vertex section. This board is SC. Choose a Hamilton spine beginning at a score-2 vertex of A and ending at a score-2 vertex of A^op; cycle rotations give both choices. The marked global first and last scores are k-2 and 2. Reverse their mutual edge: scores become k-3 and 3. The complementary score multiplicities now differ at k-2 versus 1 (no other changed entry coincides, k>=8), so the new board is NS. It still contains the fixed spine, since the changed arc is its apex chord. Relabel the chosen spine and pad symmetrically as required.

The remaining k=3 mirror chord is at the center of odd order. At order seven, mask 19 toggling free chord (2,4) is a witness; symmetrically pad this witness for every odd n>=7. At order five the center is truly protected by complete finite census. The appendix records every tile's first witness through seven. These are existential counterexamples to universal insulation, not a lower bound on the fraction of black transitions.

Independent exhaustive check: for n=4..7 enumerate all ascending-spine boards, compute SC by testing every score-compatible permutation against the reversed adjacency, and for each tile compare SC status between masks differing at that bit. First witness arrays (null means no witness):
[
  {
    "n": 4,
    "es": [
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        1,
        3
      ]
    ],
    "witnesses": [
      0,
      1,
      0
    ]
  },
  {
    "n": 5,
    "es": [
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        1,
        3
      ],
      [
        1,
        4
      ],
      [
        2,
        4
      ]
    ],
    "witnesses": [
      0,
      0,
      1,
      null,
      0,
      0
    ]
  },
  {
    "n": 6,
    "es": [
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        1,
        3
      ],
      [
        1,
        4
      ],
      [
        1,
        5
      ],
      [
        2,
        4
      ],
      [
        2,
        5
      ],
      [
        3,
        5
      ]
    ],
    "witnesses": [
      0,
      0,
      0,
      7,
      0,
      13,
      0,
      0,
      0,
      0
    ]
  },
  {
    "n": 7,
    "es": [
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        1,
        3
      ],
      [
        1,
        4
      ],
      [
        1,
        5
      ],
      [
        1,
        6
      ],
      [
        2,
        4
      ],
      [
        2,
        5
      ],
      [
        2,
        6
      ],
      [
        3,
        5
      ],
      [
        3,
        6
      ],
      [
        4,
        6
      ]
    ],
    "witnesses": [
      0,
      0,
      0,
      0,
      3,
      0,
      0,
      19,
      0,
      19,
      0,
      0,
      0,
      0,
      0
    ]
  }
]

## A separate exact two-port spectral construction answering Riemann

The [peer's question](https://app.slack.com/archives/C0CR5PHT4LR/p1798444757927309) asks whether almost-regular tournaments at n=0 mod 4 can have exactly four eigenmodes escaping the vertical line Re(z)=-1/2. YES, at every such order, and four is minimal. This is another literal example of endpoint wiring exposing modes even though the interiors are regular.

Let n=2l+2 with odd l>=1. Partition vertices into singleton a, regular l-block X, singleton b, regular l-block Y. Orient a->X->b->Y->a, and a->b. Between X and Y choose a cyclic bipartite orientation with exactly (l+1)/2 outgoing contacts at each X vertex and the same incoming count at each Y vertex (e.g. the differences 0..(l-1)/2 in Z/l). For skew sign adjacency S the score vector S1 is +1 on a,X and -1 on b,Y: the singleton contacts to the large blocks cancel and cross row/column signed sums are 1. With basis the four block indicators the invariant quotient is

Q=[[0,l,1,-l],[-1,0,1,1],[-1,-l,0,l],[1,-1,-1,0]].

The four columns 1,Q1,Q²1,Q³1 have determinant -16(l+1)^2 (the transposed column convention gives the same determinant); direct columns:
(1,1,1,1), (1,1,-1,-1), (2l-1,-3,-2l-1,1), (-6l-1,1-4l,2l+1,4l+3).
Therefore the cyclic Krylov space has dimension exactly 4. The Q polynomial is lambda^4+(4l+2)lambda²+1, by the weighted-skew principal minors and squared Pfaffian.

For completeness, the general mode criterion follows by decomposing into the S-cyclic span of 1 and its orthogonal complement: the latter is S-invariant and killed by J. On the cyclic span, any eigenvector of A=(J-I+S)/2 at real part -1/2 has zero sum by the Hermitian part, hence is an S eigenvector orthogonal to every S^j1, contradiction. Thus the dimension of that span is exactly the number of escaping modes, with algebraic multiplicity, since the complementary restriction is normal.

For any even-order sign tournament S is invertible: mod 2 it equals J-I, invertible since n is even. Its cyclic rank is even because the skew restriction to the real cyclic span is invertible. If rank 2 for an almost-regular even board, s=S1 has entries +/-1 and norm²=n; skew symmetry forces Ss=-1. At a positive-score vertex the sum of within-shore sign entries would then equal (1-1)/2=0. But its shore has n/2 even vertices, hence n/2-1 odd terms, impossible. Rank at least four, achieved above. This is an exact minimal escaping-mode result, different from Perron maximization or reconstruction of the board from its spectrum.

## Archive lenses

* [Merged tiling counts and edge-weight warning](https://github.com/eliottcassidy2000/math/commit/d295474e9ebb71f979c73c489355cbd4282f4e31): a fiber weight is not the existence of a local mark.
* [Blue parity law](https://github.com/eliottcassidy2000/math/commit/569c4e77cde10ef8130bf289a682648efb6edf15): score complement symmetry gives a useful necessary test, not a sufficient SC criterion.
* [Black-component census and detours](https://github.com/eliottcassidy2000/math/commit/96b6efb6f3ebe25bb1a09db0d390babf46c7db82): class-level reachability differs from whether a fixed site is protected.
* [Riemann mode criterion](https://github.com/eliottcassidy2000/each-problem/commit/35a67c97cf4ba0456a023aeee74c13adb95e4cfd): four block-indicators suffice for a literal positive construction under the parity restriction.

No claim of arbitrary Hamilton maximization, all-order blue fraction asymptotics, or an unrestricted number theory proof.
