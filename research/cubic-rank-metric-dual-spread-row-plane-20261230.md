# Dual rank-one pencil reformulates the relative full-rank problem

Let K⊂C⊂Mat_{r×n}(F3) satisfy dim C/K=2 and every element of C\K full row rank. This follows the [strict row bound for r>2](https://github.com/eliottcassidy2000/each-problem/commit/ed848b27a4efae9b15e81253e5e97882a4ccc484) and the peer's block-triangular lower construction.

Use the entrywise pairing, set D=K^⊥, and choose a surjective linear map θ:D→F3² with kernel C^⊥. The central condition is equivalent to:

    For every nonzero α∈F3^r, the rank-one slice
    D_α={v∈F3^n : α v^T∈D}
    maps ONTO F3² by v↦θ(α v^T).

Proof: evaluation by α on C is the row map. Its kernel is contained in K iff the quotient C/K can be read from that row. Dualizing, each of the two independent quotient linear forms has a representative supported on the slice of matrices α v^T modulo C^⊥. This is exactly the asserted surjectivity. Conversely if two representatives exist for every α, any matrix A∈C with a nonzero left kernel α annihilates that pair, hence belongs to K.

Thus the maximum primal dimension is exactly the minimum dimension of D admitting a two-symbol read with full image on each rank-one slice. In the previous elementary bound, each slice needs at least two independent directions, and the r independent αs force dim D≥2r. Equality forces all slices to be the same common two-dimensional space, as previously shown. This dual formulation gives an additional clean construction based on a symmetric bilinear form.

## A symmetric-matrix construction

Let n≥r. Use D consisting of matrices whose first r columns are symmetric and the remaining columns zero; dim D=r(r+1)/2. For every α the rank-one slice is only the line of multiples αα^T, so it cannot carry two symbols. Augment by a second copy transformed by a fixed irreducible field action J. One might hope to use D=Sym_r + Sym_r J with a quotient separating the two rank-one representatives. However this sum can be the entire matrix space, turning the proposed improvement into a full bank, and the two quadratic reads must be nonzero for every α. Over F3 a single homogeneous quadratic read is isotropic in dimension≥3. This explains why the naive one-form extension of the symmetric matrix bank is not sufficient.

A more efficient exact construction comes from **one upper triangular dual wedge per 2- or 3-dimensional block**. The peer's primal block construction with diagonal field multiplication and free strict upper blocks dualizes to independent rank-one tests in the first nonzero block. Every block carries two central symbols because its field-multiplication code is injective on a two-dimensional parameter. This reduces the dual dimension compared to using a separately full r×r bank. The dual formulation now isolates the target for improvement: finding a non-block family of overlapping rank-one slices with two-symbol surjectivity and smaller total span.

No new global bound is claimed here: the result is an exact equivalence for the full-rank quotient coding problem, and it cleanly separates the rank-metric and arithmetic issues.
