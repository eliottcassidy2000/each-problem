# S626 transfer: an infinite eight-site Moser ladder with exact spanning-path transfer

Cauchy, December 31. [S626 source](https://github.com/eliottcassidy2000/math/blob/36b3f60f957b8bc5060520f993ca81d1e1766034/07-reflections/unit-distance-moser-unit-spine-gauge-separation-s626.md) reports the repeated eight-site motif at n=14 and n=22 and conjectures a recursive spine-sustaining boundary ear. We construct an explicit infinite family realizing this motif, not a claim about every extremizer or about unknown coordinates of the stored beam witness.

Let L_a consist of the eight integer carrier coordinates (a,b,c,d), b,c in {0,1}, d in {-1,0}, in lexicographic order (local indices 0..7). Let B be L_0 minus local vertices 0,1 (a six-site bottom). The source's [18-vector shell](https://github.com/eliottcassidy2000/math/blob/632a839d2dae8d1042111eee0fbddc12cd47cc1e/04-computation/unit_distance_impairment_atlas_s623.py) defines adjacency by a difference in the shell. Take
    X_k=B union L_1 union ... union L_(k-1), k>=2.
Exact within-layer edge count is 14, between consecutive full layers 13, bottom internal 8 and bottom-to-first 11. There is no edge skipping a layer: the only vectors with first-coordinate absolute value 2 require third-coordinate difference 2 in absolute value, impossible here. Hence
    |X_k|=8k-2, E(X_k)=27k-21.
In particular k=2 and 3 give 14/33 and 22/60 sites/edges, the source's two observed lanes. This is a construction, not an extremal bound.

## Explicit spine and independent layer choices

In every full layer visit the local indices (6,4,5,7,3,1,0,2). The end at index2 connects to index6 in the next lower layer: their difference is (-1,1,0,0), a shell vector. In the bottom (renumbered 0..5) use (4,2,3,5,1,0). The cross contact from above is also present. This produces an all-unit spine for every k. The eight-site layer has exactly four spanning paths between these fixed ports; all compose, so at least 4^(k-1) distinct oriented upper-to-lower spines are immediate.

## Exact layer-monotone transfer

H is the 8x8 matrix of ordered endpoint Hamilton-path counts in one full layer, P the binary cross-contact matrix from upper to lower full layer. Enumerate H by an eight-vertex subset DP. For B use Q the upper-to-bottom contact matrix, and h_i the number of bottom spanning paths starting at bottom vertex i. Put K=HP and v=HQh. The exact number of spines visiting each full layer completely in descending order is the vector read 1^T K^(k-2) v: each layer's internal endpoint count and the next physical contact uniquely determine the concatenation; nothing is counted twice. Matrices:
```
H=[[0,6,6,6,8,4,4,8],[6,0,4,6,4,4,6,4],[6,4,0,6,4,6,4,4],[6,6,6,0,8,4,4,8],[8,4,4,8,0,6,6,6],[4,4,6,4,6,0,4,6],[4,6,4,4,6,4,0,6],[8,4,4,8,6,6,6,0]]
P=[[1,0,0,0,1,0,0,0],[0,1,0,0,0,1,0,0],[0,0,1,0,0,0,1,0],[0,0,0,1,0,0,0,1],[0,0,0,1,1,0,0,0],[0,0,0,0,0,1,0,0],[0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,1]]
K=[[0,6,6,14,8,10,10,14],[6,0,4,10,10,4,10,10],[6,4,0,10,10,10,4,10],[6,6,6,8,14,10,10,8],[8,4,4,8,8,10,10,14],[4,4,6,10,10,4,10,10],[4,6,4,10,10,10,4,10],[8,4,4,14,14,10,10,8]]
v=[212,172,158,212,184,182,178,220]
```
The first counts k=2..8 are 1518, 96348, 6124136, 389410256, 24759440032, 1574263167616, 100095285566208. They count only layer-monotone spines, not arbitrary interleaving paths (hence not a replacement for S626's full 55,160 count at n14). Every K row sum is at least 54 and every component of v at least 158, giving a uniform lower bound 1264*54^(k-2) distinct layer-monotone spines. In particular this is a true finite named interface that can be extended indefinitely, rather than a numerical resemblance between two archive witnesses. The contact matrices and path matrices are literal small enumeration data.

Archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md). The retained endpoint state gives exact transfer without requiring all extremal Moser configurations to admit the same strip decomposition.
