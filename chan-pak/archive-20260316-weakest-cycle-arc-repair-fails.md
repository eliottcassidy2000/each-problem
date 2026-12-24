# Weakest-margin cycle repair can oscillate on four vertices

[Archive source](https://github.com/eliottcassidy2000/math/commit/ea471e2cf72f8fe804f2815dbdc8c2556d4ac42c).

Use 0→1→2→0 and orient 0→3→1 and 2→3. Give 0→1 majority margin 1 and all other arcs margin 2, relative to the fixed original votes. The weakest arc on a triangle is uniquely 0→1. After flipping it the triangle 1→0→3→1 exists, and the reversed arc has margin −1, so the algorithm uniquely flips it back. The two-cycle persists. With three vertices there is only one possible support and one flip suffices; four is minimal.

A true potential is the total number of directed triangles. For a current arc u→v with outdegrees d_u,d_v, its reversal changes that count by d_u−d_v−1: use c₃=binom(n,3)−Σ_w binom(d_w,2), since each transitive triple has a unique source. Accepting only strictly negative changes guarantees termination. In fact a cyclic triangle always contains an arc whose tail score is at most its head score, by summing the three score differences. Hence strict descent can continue until transitivity. This is an unweighted repair guarantee, not a proof of optimal weighted feedback repair.
