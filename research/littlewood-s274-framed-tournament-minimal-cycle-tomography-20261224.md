# Sharp named two-path cycle tomography in every framed tournament (S274)

Source: [S274 rooted seam birth, cut sectors and moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/SYNTHESIS.md). The archive proved the first full path-cover mean is blind to sector, and unmarked scalar variance has collisions. We build an exact minimum-query named second-order decoder, with a sharp triangle-versus-square obstruction at orders5,6. This is a literal interface between tournament path tilings, finite Z2 gauge, and the cycle geometry of a deleted backbone.

## 1. Model and two-read primitive

Fix Hamilton frame 0→1→...→n−1. Its adjacent edges stay forward; free edge graph G_n has edges {i,j} with |i−j|≥2. For n≥4 this graph is connected: G4 is the path 2−0−3−1, and each new vertex has neighbors in the old graph. A tile bit x_e marks whether e is directed from smaller to larger. A cut gauge adds a binary vertex potential difference to every free edge. Hence the sectors (cosets of the cut space) are classified by the independent cycle parities. Their number is 2^β with

    β = |E(G_n)|−n+1 = (n−1)(n−4)/2.

Let I_P denote the indicator that a named directed path P is present; equivalently the path-cover indicator of that one non-singleton path plus all other vertices as singleton paths. Only free edges are used in the probes below. First moments of such indicators are sector-independent: a set of required edges that forms a forest imposes independent linear equations on a uniform vertex potential modulo constants.

Take any simple free-edge cycle C of length ℓ≥3. Choose one circular traversal direction, split its directed edge list into two nonempty contiguous paths P,Q (their endpoints may coincide; there is no requirement that these TWO path covers be disjoint from one another). The product I_P I_Q requires exactly the orientation bits w dictated by that directed cycle. Within a sector with C-parity c,

    E[I_P I_Q] = 2^(−(ℓ−1)) if c=Σ_(e∈C)w_e mod2,
                 0 otherwise.

Proof: the restricted cut potentials on the connected cycle have rank ℓ−1 and image precisely the even-parity vectors. Every attainable pattern consequently has the same probability. The specified orientation pattern is a directed cycle, not an arbitrary collection of conflicting arc directions. It is implemented by actual named path covers.

This is the exact finite two-observer analogue of the surface-flux likelihood: the union, not either forest separately, sees the cycle.

## 2. Sharp locality threshold: triangles except one square at 5 and 6

Let T_n be the span of free-edge triangle cycles. Then

    dim T_n = β−1 if n=5 or6,
              β otherwise (n≥4).

In the two exceptional cases a single free-edge square completes a basis. Proof without invoking topological classifications:

Adding vertex n−1 to G_(n−1) joins it exactly to vertices0,...,n−3, whose induced graph is G_(n−2). If G_(n−2) is connected, select a spanning tree therein. Each tree edge gives a triangle with the new vertex. The new-edge part of these triangles is the binary incidence map of the tree, independent and spanning all even subsets of new edges. Hence these triangles together with the previous cycle space span the entire new cycle space; old deficiencies can only decrease.

At n4 the graph is a tree. At n5 the new-neighbor graph G3 is one edge 0−2 and isolated vertex1. The free triangle (0,2,4) contributes one of the two independent cycle dimensions. The free square (0,3,1,4) supplies the other; no other triangle exists. At n6 the new-neighbor graph G4 is the three-edge tree. Its three new triangles are independent in the new-edge part, so no combination can fill the old square without leaving new edges. Thus dimension4 of5. At n7 the new-neighbor graph G5 contains the old square. Cone each of its four edges to new vertex6: summing those four triangles gives the old square, since the new edges cancel twice. This kills the single deficiency and all new cycle dimensions are spanned, as G5 connected. Every subsequent new-neighbor graph is connected, so the induction closes.

Equivalently the clique complex of the free graph has a one-dimensional mod-two first homology at n5,6 and none at all n≥7. No higher-homology conclusion is needed.

This gives an exact small-scale geometric threshold in the user's staircase tilings: the extra square cannot be fabricated by combinations of triangle checks at n5 or6; n7's cone repairs it.

## 3. Minimum-query reconstruction

Choose a cycle basis with β independent cycles as in Section2. For every triangle split the traversal into a two-edge path and a one-edge path; for the optional square into two two-edge paths. Each probe requires only a second-order correlation of forest indicators, each with ≤2 nontrivial edges (all other vertices singleton). Its two attainable outcomes (zero or known 1/4 for a triangle, 1/8 for a square) recover the named cycle bit. Hence exactly β such probes recover the entire sector for every n≥4.

This is also sharp in query count even allowing adaptive choices among ARBITRARY pairs of specified directed path-cover indicators: their union of required free-edge bits is either inconsistent as an orientation assignment (then always zero), or one affine cut system. Its probability on a sector is either zero or a known constant 2^(−rank) independent of sector, even if the union has many cycles. Thus every query has at most two outcomes and at least log2(2^β)=β worst-case queries are required. First-order queries are useless (when probes are forests); pairs of one-edge indicators also always blind because their union cannot contain a cycle. For every n≥5 some two-edge path is essential; at n5,6 even three-edge unions (all triangle checks) cannot suffice. At n≥7 every basis probe has only three edges in total, which is optimal at this locality.

This minimal named interface is categorically different from unmarked scalar variance at order6 (19 outcomes for32 sectors, as S274 found). It does not reconstruct the specific representative inside a gauge sector, and does not establish any count-selector reaching all prescribed H.

## 4. Reproducible controls

Construct an edge bit vector for each triangle/square and insert into a Gaussian elimination basis over F2, first triangles, then squares. Exact results:

```json
[
  {
    "n": 4,
    "rank": 0,
    "tri": 0,
    "square": 0,
    "basis": []
  },
  {
    "n": 5,
    "rank": 2,
    "tri": 1,
    "square": 1,
    "basis": [
      [
        0,
        2,
        4
      ],
      [
        0,
        3,
        1,
        4
      ]
    ]
  },
  {
    "n": 6,
    "rank": 5,
    "tri": 4,
    "square": 1,
    "basis": [
      [
        0,
        2,
        4
      ],
      [
        0,
        2,
        5
      ],
      [
        0,
        3,
        5
      ],
      [
        1,
        3,
        5
      ],
      [
        0,
        3,
        1,
        4
      ]
    ]
  },
  {
    "n": 7,
    "rank": 9,
    "tri": 9,
    "square": 0,
    "basis": [
      [
        0,
        2,
        4
      ],
      [
        0,
        2,
        5
      ],
      [
        0,
        2,
        6
      ],
      [
        0,
        3,
        5
      ],
      [
        0,
        3,
        6
      ],
      [
        0,
        4,
        6
      ],
      [
        1,
        3,
        5
      ],
      [
        1,
        3,
        6
      ],
      [
        1,
        4,
        6
      ]
    ]
  },
  {
    "n": 8,
    "rank": 14,
    "tri": 14,
    "square": 0
  },
  {
    "n": 9,
    "rank": 20,
    "tri": 20,
    "square": 0
  },
  {
    "n": 10,
    "rank": 27,
    "tri": 27,
    "square": 0
  },
  {
    "n": 11,
    "rank": 35,
    "tri": 35,
    "square": 0
  },
  {
    "n": 12,
    "rank": 44,
    "tri": 44,
    "square": 0
  },
  {
    "n": 13,
    "rank": 54,
    "tri": 54,
    "square": 0
  },
  {
    "n": 14,
    "rank": 65,
    "tri": 65,
    "square": 0
  },
  {
    "n": 15,
    "rank": 77,
    "tri": 77,
    "square": 0
  },
  {
    "n": 16,
    "rank": 90,
    "tri": 90,
    "square": 0
  }
]
```

Then enumerate all raw framed boards n4 through7. Group by the basis parity vector. For each basis cycle independently count actual joint occurrence of its two consistently oriented directed paths (equivalently all arcs of the cycle directed along the chosen traversal); divide by sector size. 4776 literal sector-probe count checks, each equal to the precise zero/2^(−(ℓ−1)) law:

```json
[
  {
    "n": 4,
    "boards": 8,
    "sectors": 1,
    "probes": 0
  },
  {
    "n": 5,
    "boards": 64,
    "sectors": 4,
    "probes": 2
  },
  {
    "n": 6,
    "boards": 1024,
    "sectors": 32,
    "probes": 5
  },
  {
    "n": 7,
    "boards": 32768,
    "sectors": 512,
    "probes": 9
  }
]
```

No scalar moment fitting, no unmarked graph iso proxy, and no extrapolation from the order16 basis table: the proof is all n.

## 5. Retrieval map and bridges

- [S274](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/SYNTHESIS.md): forest blindness of first mean, loop compatibility of higher products; the missing coordinate is the named cycle.
- [S267 correlated Paley bank](https://github.com/eliottcassidy2000/each-problem/commit/e3ad0c8720db194300ee97e34c610ed3f4d3f804): hyperplane sums restore hidden correlated translations. Here independent cycle coordinates replace any scalar unmarked response.
- [S268 Rule90 chronicle cosets](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620): all-time population observables can remain blind, while a minimal local named probe bank suffices in a declared factor model.
- [S271 two-apex spectral inverse](https://github.com/eliottcassidy2000/each-problem/commit/4eec5d5b654fb98fd9510a2867c0516abba7103a): second named attachment recovers antisymmetric state; here the second path forest detects precisely the union cycle, with a sharp bit budget.
- [S272 finite nonabelian observer](https://github.com/eliottcassidy2000/each-problem/commit/b418d37b4082fd0e5df82a3994ce07b2814fc193): abelian sign can be optimum TV yet fail to identify likelihood. The framed binary sector has actual finite rank, making this full named cycle bank sufficient without such a relaxation.
- [Erdős S210 rooted triangle curl](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731): full tournament curl has a different complete-graph geometry; the deleted frame creates exactly one exceptional square at two consecutive small sizes.
- [Shannon Opus S81 holonomy](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668): spanning tree gauge leaves independent holonomies. Our tree-cone construction supplies explicit bounded-length detectors for every one.

The next genuinely harder interface question is whether two NAMED *Hamilton path* indicators, rather than small paths padded by singleton covers, admit an equally small cycle basis and leave room for a renewing target-bearing seam. The current result does not infer it, and does not prove Chan–Pak.
