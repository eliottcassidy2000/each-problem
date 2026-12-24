# Math transfer 476–478: the archived weakest-triangle rule cycles

Sources: [S116n12 crystallization](https://github.com/eliottcassidy2000/math/commit/749cd5c37f270774106a7b4f87b3e4fd235fbf66), [S116n13 ranking engine](https://github.com/eliottcassidy2000/math/commit/ea471e2cf72f8fe804f2815dbdc8c2556d4ac42c), [S116n14 further engines](https://github.com/eliottcassidy2000/math/commit/b1ed7a4b61d0dcb81e31f59d6d266a126bce8a26). Next entry: 479.

The S116n13 implementation searches all directed triangles, takes their weakest arc by the **signed original vote margin** in its current direction, flips it, and repeats. Its 100-iteration cutoff is not a convergence guarantee. In fact the rule has a strict, tie-free 2-cycle on the minimum possible order, four.

Use named vertices 0,1,2,3 and signed margins in lexicographic pair order (01,02,03,12,13,23):

    (-1,-2,+4,+5,-6,-7).

The majority board has two triangles: 0→3→1→0 and 0→3→2→0. The unique eligible minimum is 1→0, margin +1. After reversal, 0→1→2→0 is a directed triangle (the other surviving old triangle causes no smaller margin). The flipped arc now has margin −1 and every other arc still has positive original margin. It is therefore the unique eligible minimum and flips back. The board at order three has at most one triangle, and any flip on it makes the board transitive, so this order is minimal. The construction can be realized by integer pairwise votes, e.g. using |margin| votes for each pair's indicated winner.

The actual minimum total disagreement cost relative to the original majority arcs is 3, realized by reversing 1→0 and 2→0 to obtain order 0,3,1,2. Any transitive result must hit both original triangles: either reverse their shared arc 0→3 at cost 4, or spend at least 1+2 on separate arcs. So the loop is not evidence of ambiguity or an impossible ranking.

Other audit findings:
- S116n12: an attracting fixed point need not preserve the seed. In its own Kaprekar example, permuting input digits leaves the next difference unchanged. The existence of a fixed point gives no general step-by-step lower bound.
- S116n14: every transitive labelled board on n vertices has the same *sorted* score sequence, so the proposed invariant forgets the full ranking on a fiber of n! distinct labelled boards. This does not refute use of the *named* score vector. Likewise deleting correlations by triangle does not identify a causal orientation from the correlations alone.
- In contrast, [priced retention cuts](https://github.com/eliottcassidy2000/each-problem/commit/ba0514ca8a11dc7340279b115bf2cb465480b8db) keep a declared objective and named feasible moves on a restricted transport model. That theorem does not optimize unrestricted ranking, and the example here specifically refutes replacing an objective by the archived flip heuristic.
