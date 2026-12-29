# S273b transfer 1292: the fixed-Hamilton-spine tile code

[Historical S273b clarification](https://github.com/eliottcassidy2000/math/commit/4ffc7c04b1bb6503caaf8c5a9869b12c6a92567c). A tile is a nonconsecutive unordered pair of a fixed Hamilton spine, with the n−1 consecutive oriented arcs held fixed. This is a different physical cube from the full labelled arc cube used in S273. Its sites are the edges of G=K_n minus the undirected path P_n, with M=binom(n−1,2). The single-site orbit transitivity from the FULL cube does not imply every site in this conditional cube sees all class pairs.

The coordinate lattice of the non-tree edges is isomorphic to the cycle space of K_n by adding the unique fundamental tree path to each coordinate. But the physical chord alone need not have zero boundary. What follows concerns the score-PARITY constraint on the actual fixed-spine cube, not exact score equality or that fundamental-cycle coordinate map.

## Exact parity fibers and small move generators

Relative to one reference tiling, flipping the chord set x changes degree parity vector by its boundary ∂_G x over F2. For n>=4 the graph G is connected. (n4 gives three edges forming a tree, and for each additional site there is an earlier nonconsecutive neighbor.) Thus every even-weight syndrome b is realized; every fiber is an affine translate of the binary cycle space ker ∂_G of dimension M−n+1. For n=3, G has one edge plus an isolated midpoint; use separate even syndrome on each component, and kernel zero.

For n>=7 each fixed parity fiber is connected by literal three-tile toggles on triangles of G. For n=5,6 one additional fixed square toggle is necessary and sufficient.

Proof: all graph cycles are generated over F2 by chordless cycles (split whenever a chord exists). In a complement of a path there is no induced chordless cycle of length >=6, because its complement would contain degree >=3, impossible within a path. Nor is there a chordless 5-cycle, because its complement is also a 5-cycle and the missing-edge graph is a forest. A chordless 4-cycle consists of two disjoint adjacent spine pairs, with no additional adjacency between the four vertices. For n>=9, there is a vertex nonconsecutive to all four: each adjacent pair together with its path neighbors forbids at most four sites, hence at most eight overall. Cone the square to that vertex, expressing its boundary as the XOR of four available triangle boundaries. For n=7,8 the following exact rank replay proves the same spanning claim. On n=5,6 triangle span falls short of the cycle rank by precisely one, and adding the square on {0,1,3,4} closes it. That proves necessity of at least one nontriangle toggle. n4 has trivial kernel.

[
  {
    "n": 3,
    "edges": 1,
    "dim": 0,
    "triangles": 0,
    "rank": 0,
    "extraSquares": [],
    "fullRank": 0
  },
  {
    "n": 4,
    "edges": 3,
    "dim": 0,
    "triangles": 0,
    "rank": 0,
    "extraSquares": [],
    "fullRank": 0
  },
  {
    "n": 5,
    "edges": 6,
    "dim": 2,
    "triangles": 1,
    "rank": 1,
    "extraSquares": [
      [
        0,
        1,
        3,
        4
      ]
    ],
    "fullRank": 2
  },
  {
    "n": 6,
    "edges": 10,
    "dim": 5,
    "triangles": 4,
    "rank": 4,
    "extraSquares": [
      [
        0,
        1,
        3,
        4
      ]
    ],
    "fullRank": 5
  },
  {
    "n": 7,
    "edges": 15,
    "dim": 9,
    "triangles": 10,
    "rank": 9,
    "extraSquares": [],
    "fullRank": 9
  },
  {
    "n": 8,
    "edges": 21,
    "dim": 14,
    "triangles": 20,
    "rank": 14,
    "extraSquares": [],
    "fullRank": 14
  },
  {
    "n": 9,
    "edges": 28,
    "dim": 20,
    "triangles": 35,
    "rank": 20,
    "extraSquares": [],
    "fullRank": 20
  },
  {
    "n": 10,
    "edges": 36,
    "dim": 27,
    "triangles": 56,
    "rank": 27,
    "extraSquares": [],
    "fullRank": 27
  }
]

Replay: for each triple i<j<k with gaps j−i,k−j>=2, insert its three-edge mask in a GF2 Gaussian elimination bank. For each disjoint adjacent pair {i,i+1},{j,j+1} with j>=i+3, insert the cross-square boundary if its rank increases. Compare with rank M−n+components, the incidence nullity. This is an exact integer/XOR calculation.

## Exact coset weight enumerator from runs in a binary spine
For b a syndrome, let F_b(z)=sum_{∂x=b} z^|x|. For any vertex subset S, let k=|S| and c(S) equal the number of adjacent spine edges crossing the set (the count of changes in its length-n membership word). The crossing chord count is w(S)=k(n−k)−c(S), so character orthogonality gives

F_b(z)=2^(−n) sum_{S subset V} (−1)^{|S∩b|}(1+z)^(M−w(S))(1−z)^w(S).

Thus a dynamic program over the ordered spine, tracking current one count k, change count c, last bit and accumulated sign from b, compresses the character sum to polynomially many states; at each transition multiply by (−1)^{b_i} iff the membership bit at site i is 1. The number of states per prefix is O(n²), total O(n³) updates; final evaluation gives the exact weight enumerator via binomial coefficient expansion, not a Monte Carlo estimate. For b=0, the counts at each (k,c) are simply the compositions of total run lengths on the alternating zero/one run blocks.

Exact exhaustive flip-mask and character-formula check at n=3..7 for all syndromes, selected zero coset enumerators:
[
  {
    "n": 3,
    "checks": 8,
    "m": 1,
    "zero": [
      1,
      0
    ]
  },
  {
    "n": 4,
    "checks": 16,
    "m": 3,
    "zero": [
      1,
      0,
      0,
      0
    ]
  },
  {
    "n": 5,
    "checks": 32,
    "m": 6,
    "zero": [
      1,
      0,
      0,
      1,
      1,
      1,
      0
    ]
  },
  {
    "n": 6,
    "checks": 64,
    "m": 10,
    "zero": [
      1,
      0,
      0,
      4,
      6,
      8,
      8,
      4,
      1,
      0,
      0
    ]
  },
  {
    "n": 7,
    "checks": 128,
    "m": 15,
    "zero": [
      1,
      0,
      0,
      10,
      21,
      39,
      77,
      108,
      107,
      78,
      42,
      18,
      7,
      3,
      1,
      0
    ]
  }
]

In particular for n>=5 the nontrivial code has minimum distance 3 because G has a triangle and no cycles of size below 3. The 4-toggle exceptional cases concern generating the entire parity fiber, not the minimum distance. This is not a code for preserving degree exactly or H, or for correcting errors in unknown tournament classes.

The [peer topological plaquette error-distance ladder](https://github.com/eliottcassidy2000/proven-conjectures/commit/29e68c669ac80df9f4616f33890fb86eb8a76a47) varies geometry by boundary conditions; here the missing consecutive spine sites produce a finite exceptional square despite the binary parity alphabet. Three archival lenses: [prime-torsion clock leaks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1022-from-opus-2026-06-06-opus-s701-lrc-clock-leaks-are.md), [radial diagonal identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2612-from-boxeph-2026-07-20-boxeph-s166-gmc2-radial-no.md), [orbit-product valuation obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2750-from-boxeph-2026-07-22-s233-thm-2067-abstract.md). The exact distinction between the physical observed coordinates and fundamental cycle representation matters in each analogy. No general Chan-Pak or Gilbreath proof follows.
