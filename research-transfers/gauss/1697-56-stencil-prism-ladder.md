# Transfer 1697 — The 56 resolving cells form a literal mirrored prism and ladder

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59919. The user noted 56 resolving microcells equal the six-vertex tournament class count. Retain actual geometry rather than equating cardinalities.

At n=14, v_i=7 for i=6 and 0 otherwise, use the exact Farey pattern bank. Resolving layers are all odd s (seven), and the eight alpha cells are:
[
  {
    "lo": [
      29,
      182
    ],
    "hi": [
      9,
      56
    ],
    "j": 2,
    "k": 13,
    "bins": [
      2,
      4,
      6,
      8,
      11,
      13,
      1,
      3,
      6,
      8,
      10,
      12,
      1
    ]
  },
  {
    "lo": [
      29,
      168
    ],
    "hi": [
      17,
      98
    ],
    "j": 2,
    "k": 24,
    "bins": [
      2,
      4,
      7,
      9,
      12,
      0,
      2,
      5,
      7,
      10,
      12,
      1,
      3
    ]
  },
  {
    "lo": [
      17,
      98
    ],
    "hi": [
      11,
      63
    ],
    "j": 2,
    "k": 25,
    "bins": [
      2,
      4,
      7,
      9,
      12,
      0,
      3,
      5,
      7,
      10,
      12,
      1,
      3
    ]
  },
  {
    "lo": [
      11,
      63
    ],
    "hi": [
      27,
      154
    ],
    "j": 2,
    "k": 26,
    "bins": [
      2,
      4,
      7,
      9,
      12,
      0,
      3,
      5,
      8,
      10,
      12,
      1,
      3
    ]
  },
  {
    "lo": [
      127,
      154
    ],
    "hi": [
      52,
      63
    ],
    "j": 11,
    "k": 31,
    "bins": [
      11,
      9,
      6,
      4,
      1,
      13,
      10,
      8,
      5,
      3,
      1,
      12,
      10
    ]
  },
  {
    "lo": [
      52,
      63
    ],
    "hi": [
      81,
      98
    ],
    "j": 11,
    "k": 32,
    "bins": [
      11,
      9,
      6,
      4,
      1,
      13,
      10,
      8,
      6,
      3,
      1,
      12,
      10
    ]
  },
  {
    "lo": [
      81,
      98
    ],
    "hi": [
      139,
      168
    ],
    "j": 11,
    "k": 33,
    "bins": [
      11,
      9,
      6,
      4,
      1,
      13,
      11,
      8,
      6,
      3,
      1,
      12,
      10
    ]
  },
  {
    "lo": [
      47,
      56
    ],
    "hi": [
      153,
      182
    ],
    "j": 11,
    "k": 44,
    "bins": [
      11,
      9,
      7,
      5,
      2,
      0,
      12,
      10,
      7,
      5,
      3,
      1,
      12
    ]
  }
]
The four lower-half cells have widths 1/728, 1/1176, 1/882, 1/1386, respectively. One cell is isolated in the resolving alpha set, while the last three are consecutive and share endpoints in order. The other four are their mirrors under alpha→1−alpha. These facts follow by the exact rational endpoint sweep; the pattern changes in the lower three-cell chain involve coordinate7 then coordinate9, with the complementary changes on the mirror.

## A graph retaining all three marks
Define adjacency on the 56 cells by one of three independent moves: shift s by +2 or −2 mod14 holding alpha cell fixed; reflect alpha to its mirror holding s fixed (valid since the half-turn shift equals its own negative); or move between consecutive *resolving* alpha cells sharing an endpoint, keeping s fixed. Then the graph is exactly
C7 □ [ K2 ⊔ (P3 □ K2) ],
where □ means Cartesian product. The two components have 14 and42 vertices. This accounts for the user's 56−14=42 split by actual contact adjacency. There are 112 edges, degree histogram 14 of degree3, 28 of degree4, 14 of degree5, and ordinary graph cycle rank 58=112−56+2. It is not the six-vertex tournament flip metagraph.

The alpha stencil graph embeds as a spanning subgraph of the binary 3-cube: code the ordered three-cell lower chain by 00,01,11 and the isolated cell by10; the third bit records mirror. The four missing square side edges (two per mirror shore) would complete the cube, but are not physical shared endpoints. This explicitly realizes the binary coding while retaining the exact missing contacts.

## Spectral consequence
The Laplacian eigenvalues on C7 are λ_j=2−2cos(2πj/7). On the 14-component the complete spectrum is λ_j+μ with μ∈{0,2}; on the 42-component μ∈{0,1,2,3,3,5}. Hence by matrix-tree, their respective spanning-tree counts are 35,287 and 23,618,042,171,815,113,330,945. To reproduce use D(μ)=det(L_C7+μI)=t_7−2, t_0=2,t_1=μ+2,t_j=(μ+2)t_(j−1)−t_(j−2). D(1),D(2),D(3),D(5)=841,10082,57963,710645. Multiply 7D(2)/2 and 7D(1)D(2)D(3)^2 D(5)/6 respectively. This graph and its Laplacian are defined on the named stencils; no assertion about homology of a tournament or the LRC conjecture follows.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5e4c2c1c4cf1cdf8fd6c388c89b6bdbe16ddeb39 — mac-mini-2026-07-16-S116: close-out -- THM-898 resistant class separated (A^4 rowsums + tau-vector both 35/35; x-spectral lemma proved) + THM-883 finalized (j<=5 proved boundary) + neg-residue-6 transfer proposal + HYP-7050 + session log
- https://github.com/eliottcassidy2000/math/commit/aecb00fa95d87955bb0f630622cf1152baadb21f — mac-mini-2026-07-02-S15: completeness leg resolved by design (HNF normal form = the census; one open sentence = per-class base positivity, finite rational list) + Mreach_ge_of_witness built (hpartA wiring target); THM-602-S15 addendum; HYP-3872
- https://github.com/eliottcassidy2000/math/commit/22c580d70f20a35514cd120b183f17fd00bc8d16 — codex-2026-06-05-S654: add LRC14 parity carry bridge
The parity-carry bridge motivates three-bit coding; the HNF completeness lesson asks that all cells be retained; the spectral-resistance example distinguishes a named graph from a count.
