# March 6 S18: the small-order interlacing census has a short exact proof

[Historical S18 census](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1) finds zero deletion-interlacing failures through order six. The [S17 order-nine deck](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-tiling/archive-mar06-s17-deletion-interlacing-counterexample.md) rules out the universal claim, but the early positive results follow from a clean shape restriction.

For |T|≤5 the full polynomial is at most linear, and deletion weakly decreases its cycle count. Treat interlacing in the weak sense allowing equality and constant polynomials. For |T|=6 let the parent polynomial be 1+a x+b x², where b counts disjoint complementary triangle pairs. The score-independent graph fact is that every odd cycle conflicts with all the others except possibly its unique complementary triangle. In particular the disjointness graph is a matching plus isolates and b≤a/2.

After deleting v the polynomial is 1+c x, with c odd-cycle survivors. If b>0, every complementary pair contributes **exactly one** survivor: v belongs to exactly one member. Hence b≤c≤a−b, and c≥1. Then c(a−c)≥b²≥b. Consequently

    1 − a/c + b/c² ≤ 0.

The parent inequality is exactly evaluation at the child's root −1/c. With positive b and constant 1 this puts the root inside its two-real-root interval, giving interlacing directly. If b=0 the parent is also at most linear; when both degree one, the order of their roots is the order dictated by c≤a (and a constant child has no root to place). At order six sharp contact can occur, for example the ordinal join of two directed triangles gives (1+x)² with a deletion card 1+x.

The mechanism is retention of one named survivor from *each* complementary pair. Merely bounding the number of deleted cycles is not enough in general. This is the archive's early physical two-shore balance in its exact valid range; it does not extend interlacing to orders seven and eight or establish the historical score-class maximizer conjecture.
