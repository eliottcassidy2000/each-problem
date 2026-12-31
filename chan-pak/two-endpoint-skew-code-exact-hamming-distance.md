# The two-endpoint skew observer is a distance-three code from order six

Use the physical integer read of the [two-endpoint Hamilton first-skew coefficient](https://github.com/eliottcassidy2000/each-problem/commit/8ac2d2f1b17fdca0233ad9f2668d311ae114e75f), stripping the common (n−3)! and recording one of the two opposite signs per unordered endpoint pair. For a labeled tournament write X in {−1,1} for its edge-sign column. Its codeword is LX, with L=D^T D−2I as in the [integral Smith calculation](https://github.com/eliottcassidy2000/each-problem/commit/d3d7b25769e06274917cc004274b8f8b1a677d65). Compare named integer symbols by Hamming distance.

**The exact minimum distance is 1 for 3<=n<=5, and 3 for n>=6. For n>=8 every nearest pair differs by reversal of a single directed triangle, and every such reversal is a nearest pair.** Consequently any two erased pair reads or any one adversarial integer-symbol error are correctable from n=6 onward, and three erasures or two errors cannot be uniformly corrected.

## Sparse support proof

For two boards let x be their signed difference divided by 2, so x takes values in {−1,0,1}. Put s=Dx and b=Lx, and let G consist of the nonzero b-edges. The basic equations are

    b_ij=s_i−s_j−2x_ij,     Db=(n−2)s.

At any vertex outside G the score difference is zero by the latter equation. If G misses at least one vertex, apply the former equation on all edges to it: every s_i lies in {−2,0,2} and every |b_ij|<=6. A leaf of G would have nonzero score by its single nonzero divergence, so |(Db)_i|>=2(n−2), impossible when n>=6. Thus G has no leaves. In particular a nonzero G with one or two edges is impossible for n>=6, as it touches at most four sites and always misses a vertex. A directed triangle reversal has x a unit circulation and b=−2x, achieving 3.

For n>=8 any three-edge G misses a vertex, so its nonisolated part is a triangle. If s is not zero, it has one +2, one −2 and one zero on that triangle. At the +2 site the two b-edges each have magnitude at most 6 and 4 respectively, a total at most 10, but 2(n−2)>=12. Thus s=0, and x is the cycle reversal. More generally if an output support has t edges and 2t<n, n−2>3t, the same bound |Db_i|<=6t forces s=0. All such sparse differences are score-preserving Eulerian flips, not hidden cut changes.

For n=3,4,5, take distinct named i,j. Set x_iw=1 and x_jw=−1 for all other w, x_ij=4−n, and all other x-entries zero, understood as skew coordinates. This is a difference of two sign boards divided by 2. Its score differences are +2 and −2 at i and j, and all output differences vanish except b_ij=2(n−2). Invertibility of L excludes distance zero.

For an explicit error decoder use the exact integral inverse with the sign test. Try the unchanged report and, for each erased or suspected wrong symbol, values in the finite allowable range [−2n,2n], then apply the inverse. The distance proof gives uniqueness under the stated budgets. No variable relabeling or unmarked path count is used.

Archive parallels: [Petersen announced gauge erasures](https://github.com/eliottcassidy2000/math/commit/4df5d07a77fa9ec10904b5fc579588798063aaf1) distinguish erroneous symbols from named erasures; [reference-free circulation read](https://github.com/eliottcassidy2000/math/commit/72faa683b784d4f7e8f3a7ece9d273fb4f20b977) separates circulation information from scores; [nearest unsafe Latin trades](https://github.com/eliottcassidy2000/math/commit/c6d90b8132348a3b5d922ecb8aab60f05e25b285) show another setting where minimum-distance pairs have exact combinatorial support rather than being described by real rank.
