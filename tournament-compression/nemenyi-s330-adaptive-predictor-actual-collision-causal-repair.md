# S330 transfer: full block-adaptive predictor is not injective; exact actual 32-square collision and causal repair

Source [S330](https://github.com/eliottcassidy2000/math/commit/86fbe7d7483f5fcc2433ace08250a43173c8d8c9), actual Python and output. The individual row, diagonal and center-first BFS predictors are causal in their own traversal orders. Their invertibility individually is not a proof that mixing their globally predicted residuals by blocks is invertible. The script tests losslessness ONLY for the first three individual middle-out examples, not the combined block-adaptive construction. Additionally sum of 1s in a residual is not its bitstream length (a sparse map still needs locations), so the reported ratios are not measured compressed lengths.

## Actual source-format noninjectivity, 32x32 with 8x8 blocks

Coordinates zero-based. Let image X have ones precisely at
(14,7),(14,8),(15,7),(15,8),(16,6),(17,7).
Let image Y have the SAME ones plus (15,6),(16,7). All other bits in both images are zero.

Run the archived row predictor (left, or above on first column), diagonal predictor (upper-left, above/left when on boundary), and middle-out predictor (center=(16,16), BFS king moves in exact source order [-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1], visited-neighbor majority with ties zero). For every 8x8 block choose the residual having the fewest ones, breaking ties row then diagonal then middle, exactly the source code's if/elif/else. Even if we correct its omission by storing every actual strategy tag and the entire selected residual bitplane, **both distinct inputs produce exactly the same data**.

Both tags in row-major blocks are
R R R R
M R R R
D M R R
R R R R.
Both selected residuals have just four ones, at (14,7),(14,9),(15,9),(16,6).

The complete nonzero per-block counts (row, diagonal, middle) for X and Y:
block (1,0): X=(2,2,1), Y=(2,3,1), choose M.
block (1,1): X=(2,2,2), Y=(2,2,2), choose R.
block (2,0): X=(3,1,2), Y=(2,1,3), choose D.
block (2,1): X=(1,3,0), Y=(2,4,0), choose M.
All other blocks have zero counts on both and choose R. Coordinates of the selected residual agree as above. These are the actual source image and block sizes, not a different toy algorithm. Thus no decoder whatsoever from just the proposed tags and selected residual can always recover the input, even using arbitrary computation and the fact that the encoder used minimum counts. Independently located by enumerating the 16 bits of a small local patch in an otherwise zero frame and replayed with a separate literal full 32-square implementation. Exhaustive smaller toy case n=4, block size2: 65,536 inputs give 64,038 distinct (tags,residual) outputs (1,498 excess input collisions). One-pixel blocks through n=4 happened to be injective under the same tie rule; no general claim is made for them.

## Exact causal repair

For block-local prediction, reset each block to a specified root and use only other sites already reconstructed WITHIN its selected local traversal. Alternatively choose a single global topological order shared by all candidate predictor modes and restrict every predictor to that order's earlier sites (can choose center-first if desired). Encoder and decoder use identical deterministic rules. Then for any fixed tag bank the residual map is a bijection by induction over that common order: x_i=r_i XOR F_i(x_predecessors). Choosing tags adaptively cannot cause a collision in the pair (tags,residual), since each tagged map is bijective. For each fixed tag this transform is a permutation of the binary cube and preserves entropy; no entropy decrease or multiplicative compression follows merely from sparsity of a few examples. The tag selection can reduce fitted modeling cost, but tag and exact residual locations must be coded, e.g. the [S328 minimax regret](https://github.com/eliottcassidy2000/each-problem/commit/264c6a2491a3411e7270156560687bece654c608) or literal sparse enumerative code.

For the special copy-predictor model with one unanchored parent per pixel, a precise noncausal theorem is available. The finite dependency digraph is a functional graph with possible anchored terminals. Along a directed cycle, XOR of residual bits must be zero (telescoping), and if so one free image bit determines all cycle sites and every tree feeding into that cycle. Anchored components have no free bit. Hence every consistent residual has exactly 2^c preimages, where c is the count of unanchored directed cycles, and exactly c extra bits suffice and are necessary to repair invertibility on each such fiber. For general affine multi-parent XOR predictors the analogous exact fiber size is 2^nullity(I+A) for consistent outputs; acyclic dependencies force a triangular unit matrix. General nonlinear majority predictors may have different fiber sizes; the actual collision above, rather than the linear theorem, is the relevant disproof.

There is a genuinely useful diagonal model: for an N-square image constant along its upper-left to lower-right diagonals, the top row and left column (2N-1 bits including their one shared corner) determine everything. There are exactly 2^(2N-1) such images, so that is the exact optimal worst-case length for the model when known. The checkerboard is one such image; the archived 2(N-1) residual ones simply reflect raster boundary transitions, not an encoded length. This identifies the true low-dimensional carrier without generalizing to arbitrary natural images.

Three archive lenses: [same-address boundary survival](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e), [one-pass score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). The [Ferrers switch connectivity](https://github.com/eliottcassidy2000/each-problem/commit/de7de5d0c957b544d52fb3c123de26609b7b8c34) and [physical hexagon rotation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ad6c394e037adc85dd298cca20e6ed388d868360) similarly separate a legal local move from globally coherent tree structure. This is a counterexample to the actual adaptive codec, not to any independently implemented image standard, nor a proof of Collatz.
