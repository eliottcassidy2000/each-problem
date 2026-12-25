# Hamilton Segre sections are singular in the Walsh torus

The [coordinate-stratum forest-rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/901cb68a8901b2467e2f3298786ff1887a297f36) proves degeneration at infinity. There are also singular points with **every homogeneous Walsh coordinate nonzero**, at all n≥15. Here the torus refers to the Walsh chart; cross-block edge weights in the original 0/1 orientation chart will be deterministic. No claim of minimal order is made.

## A block killing one or two runs

Let H be the weighted Hamilton-path sum, with arc weights (1±x_e)/2, and let C₂ sum weights of ordered two-path covers with both paths nonempty. To compute C₂ by permutations, cut each word once at a prescribed gap; the cut contributes no factor. On a Walsh support of size k the selected edges cannot be cut, so the coefficient of C₂ is exactly 2(n−1−k) times the coefficient of H. This is an identity of interpolating polynomials, not only at Boolean inputs.

Take a five-site block with variables x₁,x₂,x₃,x₄ on its four successive edges in increasing order and the other six Walsh variables initially zero. By the even-path expansion, its homogeneous pieces are
```
H₀=15/2,
H₂=(3/4)(x₁x₂+x₂x₃+x₃x₄),
H₄=(1/8)x₁x₂x₃x₄,
C₂=8H₀+4H₂.
```
At (−6,1,−4,5/2) one has H₂=−15 and H₄=15/2; thus H=C₂=0. Direct exact scaled path enumeration agrees: multiply each arc weight by four and enumerate all 120 permutations, with and without a gap; the two sums are both zero. The six shortcut variables can all be made nonzero. Indeed keep x₂=1,x₃=−4, use u=x₁x₂ and v=x₃x₄, and the Jacobian of (H,C₂) in (u,v) has nonzero determinant at (−6,−10) because u≠v. The real implicit function theorem permits perturbing all six shortcut coordinates and solving for u,v nearby. All ten Walsh variables are then nonzero.

## Three blocks kill the full affine gradient

Take three such five-site blocks in ordinal order, with every cross arc directing from earlier block to later block with weight one and the opposite weight zero. Extra singletons can be placed after them. Within each block choose a real point above with H=C₂=0 and all internal Walsh variables nonzero. Cross variables are ±1, hence nonzero as Walsh variables; all s_e=1.

* The weighted H itself is the product of block Hamilton sums, because an admissible permutation passes through each block in one run.
* A derivative in an internal edge leaves all cross arcs deterministic. The product rule therefore still leaves another zero block factor.
* For a derivative in a cross edge, fix the block-label word along the Hamilton path. The derivative forces the pair of marked endpoints to be consecutive, in either order, and all other wrong-way cross arcs still vanish. Thus the block word has at most one descent and every block occurs in one or two runs. At least one of the three special blocks contains neither endpoint of the differentiated edge. On this block there is no endpoint mark or interblock weight depending on its specific vertices. Summing over its portion of the path yields its full H or full C₂, depending on its run count. Either way it is zero. Sum over words and both orientations.

Therefore H and all first derivatives vanish at a point off every Walsh coordinate face. With three five-blocks the construction contains at least a 24-dimensional local family, since each ten-variable block has two independent equations. This does not classify other affine singularities or assert that the original orientation-probability cube contains them.

## A separate leading-face family

Partition into odd blocks; assign weight +1 to internal edges and a sufficiently negative weight (for example −n²) to every cross edge. Under maximum-weight convention, the leading Walsh supports use no cross edge (the empty support already beats any term using one). Their largest possible edge set has one full spanning even-length path in each odd block, including zero-length singleton blocks. All these monomials have the same coefficient magnitude from the global forest formula. The leading polynomial therefore factors, up to a nonzero constant, into signed spanning-path polynomials of the individual blocks. For a three-site block the factor is a signed sum of the three pair monomials, so it has real zeros with all variables nonzero: after choosing two nonzero values outside one exceptional ratio, solve linearly for the third. With at least two three-site blocks the leading hypersurface has a torus crossing. This is a concrete family of singular leading faces, not a classification of the tropical fan.

Three archive comparisons: [ghost cycles and relative obstruction](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9) distinguishes having a lower term from having it survive; [the lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) suggests keeping the cut position as a combinatorial coordinate; [the far-peel convention gap](https://github.com/eliottcassidy2000/math/commit/a27da403d16006d7a471042f8ced3dbefcc790c9) distinguishes a small pair ledger from a higher-order boundary. The run-count viewpoint also explains why the strong two-singleton drift wrapper requires C₂ rather than H alone.
