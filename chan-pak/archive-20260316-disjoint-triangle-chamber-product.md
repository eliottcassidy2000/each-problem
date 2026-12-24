# Disjoint cyclic blocks multiply Hamilton chambers instead of adding them

[Archive source](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7).

Three disjoint directed triangles can exist with no additional directed cycles: take their ordered join. Any directed cycle stays inside one block, since between-block vertices can only increase in block index. A Hamilton path is a concatenation of paths in all three blocks, each chosen among the three cyclic rotations. Hence H=27, not 7; the rank-three packing contribution is real, but no new individual cycles are forced at all. More generally k such ordered triangles give the complete product (1+2z)^k as the generating polynomial for disjoint-cycle families and H=3^k.

This isolates an actual two-case distinction for the archive: disconnected cycle choices can contribute higher packing terms without creating new cycles. In an overlapping configuration, composing permutations of labels alone gives no guarantee that the corresponding directed transitions are valid in the tournament. It is the membership constraints on the directed arcs and disjoint packs, not the abstract permutation composition, that must be proved.
