# March 6 S25h: the triangle difference is a two-endpoint observable

[Historical THM-060](https://github.com/eliottcassidy2000/math/blob/ff54f4c4b00e08b4fd8278e93da7856e2453987d/01-canon/theorems/THM-060-bipartite-skeleton.md) used a case split on triangles. The exact difference, not just its parity, depends solely on the marked spine endpoints.

Fix the spine 0→1→...→n−1 of a tournament T, and let F flip the nonspine arcs. Write d_i for outdegree in T. Take the full converse first, which leaves the triangle count unchanged, then restore the spine. In the converse, every internal vertex loses and gains one outgoing arc under restoration. Only endpoint outdegrees move: n−1−d_0 increases by one and n−1−d_(n−1) decreases by one. Since the number of directed triangles is C(n,3)−Σ_i C(d_i,2), this proves the exact identity

    c3(F(T))−c3(T) = 1 − d_0 + d_(n−1).

No grid symmetry is needed. For a grid-symmetric tiling, reflection reverses arrows and swaps endpoints, so d_(n−1)=n−1−d_0. The signed difference is n−2d_0, hence has parity n. In odd order every blue edge crosses the triangle-parity cut; in even order every blue edge stays on one side. In particular, fixed blue pair heights for the triangle statistic require d_0=n/2, the same endpoint criterion as equality of score multisets in [the blue-self search](archive-mar06-s18d-blue-max-observer-separates.md). For even reflected pairs the criterion is therefore not merely a correlation: equality of triangle counts and equality of full score multisets are equivalent.

For n≥3, each of the n−2 nonspine arcs at 0 belongs to a different reflection orbit: only the long endpoint-to-endpoint arc reflects back to a pair incident with 0. So under independent uniform orbit bits d_0=1+Bin(n−2,1/2). This proves the reported scaled binomial law, but the independent coins are the **endpoint star arcs**, not the consecutive-triple marks (those are reflected in pairs). Uniform tilings and uniform isomorphism classes are different; the result does not imply a bisection of the unweighted class set.

More generally, leave any set of arcs B unflipped and reverse the others. Let b_i be the signed divergence of B at i (outcount minus incount). The same argument gives
c3(F(T))−c3(T) = Σ_i b_i d_i − ½ Σ_i b_i²,
because Σ b_i=0. Thus any two fixed-arc masks with the same divergence give exactly the same triangle response even when their local overlap structures differ. A single terminal imbalance enters as a boundary term, as in [S25e's normalized endpoints](archive-mar06-s25e-frobenius-transfer-full-row.md), but here it controls an entire scalar. The [four-edge trace coefficient](archive-mar06-s25g-four-edge-closed-coefficient.md) provides the next observer when that scalar ties.
