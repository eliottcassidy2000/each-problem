# March 5 opus S4c: balanced multiport signed transport on every subset

[Historical endpoint identity](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122) was later proved by induction. The [S8 square-zero formulation](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-tiling/archive-mar05-s8-even-odd-split-algebra.md) extends its pair symmetry to arbitrary balanced lists of port labels, even with repetitions.

Take a fixed core C and exterior roots v₁,…,v_k. Use square-free subset series R_i for paths starting at v_i, L_i for paths ending there, and the unmarked series H, all with coefficient 1 on the empty core. Every product is in commuting variables with x_a²=0, so multiplication permits only disjoint supports. The endpoint identity is L_i(−x)=H(−x)R_i(x). Thus for any I⊆{1,…,k},

    ∏_(i∈I)L_i(−x) · ∏_(j∉I)R_j(x)
      = H(−x)^|I| · ∏_(i=1)^k R_i(x).

Consequently two different assignments of end versus start give exactly the same signed convolution on **every** subset of C whenever their end counts match. This includes repeated root types (each label remains a separate slot), and makes no demands on arcs between different roots, since no slot uses any other marked root.

Unequal end counts need not agree: adding one signed end factor on the right multiplies by H(−x), whose coefficient at each singleton is −1. In particular restricting to a singleton core distinguishes any two end counts over Z even if all the root neighborhoods coincide. The count, rather than the pattern of positions, is therefore the exact surviving datum for this unweighted signed read. If ports carry different per-vertex marks, the formula still holds provided all attached slots use the **same** variables and signs; otherwise the factor depends on the port and cannot be merged.

This reinterprets the old pairwise reversal as a k-way balancing law, not a proof that odd-slot contributions equal cycle packings. It is the precise scope of a local transport identity before adding actual inter-root gluing.
