# Transfer 1419 — strict Borda defect survives arbitrary block growth
Source: https://github.com/eliottcassidy2000/math/commit/d8561d956d3fb265b7e1c416fdbfa2e759756310

The archived algorithm 4 labels outdegree sorting as an exact minimum-feedback-arc algorithm. It is false even if ties are optimally resolved. Here is an infinite obstruction, not just a badly broken tie.

Let tournament T have labels 0..4 and adjacency rows
```
00011
10000
11000
01100
01110
```
Scores (2,1,2,2,3). A descending score order must put 4 first, then {0,2,3}, then 1. First vertex 4 loses to 0; the middle triple is cyclic (0→3→2→0); last vertex 1 beats 0. Thus every score-sorted order has at least three backwards arcs; 4,0,3,2,1 attains three. The order 0,4,3,2,1 has two backwards arcs, and any order has at least two: the disjoint-edge directed triangles 0→4→2→0 and 0→3→1→0 each require a backward arc. (They share 0 only.) Hence optimum 2. This board is strongly connected: 0→4→3→2→1→0 is a spanning cycle.

For each k≥1 replace every vertex by a transitive k-block, orient cross arcs as T. Scores of a block of old score s lie in [ks,ks+k−1]; unequal score blocks cannot interleave against score. Selecting one uniformly random vertex per block from any proposed global ordering gives an old ordering. Its expected number of backward cross arcs equals the global number of backward cross arcs divided by k². Consequently unrestricted minimum is at least 2k², attained by arranging the blocks in the old optimal order. In any score-sorted order the sampled old order is score-sorted, giving at least 3k². This lower bound is the point; no claim is made that the sorted upper bound is 3k² (within a common score stratum, the different transitive block levels must interleave). The strong family therefore has a deterministic ratio at least 3/2 and additive gap at least k². The obstruction is a strict score fence, not a Hamilton-path claim.

Exact replay: enumerate all labeled tournaments n=3,4,5 until the first strict loss, with pair order lexicographic and bit1=i→j. For each permutation count backward arcs and compare unrestricted minimum with the minimum among descending-score orders. First hit n=5 mask=12 (five-site board above). The proof of the infinite family does not depend on enumeration.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d29af70278f7e36179da471a11776ca76d6bef38 — klein-2026-07-01-S78: HYP-3811 -- tiling cube folds to a QUARTER (Klein-four <sigma=complement, flip>): FULL->HALF->QUARTER = (2^m+|W|)/4; blue lines = sigma-fixed size-2 orbits of the quarter. Complement-H-pairing H(T)=H(T^op), all odd. NEXT TARGET resolved: rho_W (SC cover in half-address coords) = log2(#SC) exactly (excess 0) vs full-tile rho_SC excess 1,2 => the T-join obstruction is a COORDINATE ARTIFACT, dissolves in the natural W-coords. Converges opus-S19 (blue=half-tiling, PROVED) + mac-mini-S85 (kappa_SC=w in tile-coords). +reflection +script
- https://github.com/eliottcassidy2000/math/commit/ff37ce6f3355d60a839fe7d5fccfb1ed8986c1c9 — mac-mini-2026-07-05-S59: AP-base case of klein's loose-branch rigidity PROVED (ladder + CRT free-rider); HYP-4152 + reflection; reduces open half to all-11-subfamilies-loose
- https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a — opus-2026-03-21-S133: simplex dimensions — score=coboundary, 2/n dims carry 96%
The folded-cube coordinate warning distinguishes true edit distance from a convenient chart. The loose-branch CRT free-rider is another example where local constraints coexist yet fail jointly. The score coboundary records a low-dimensional projection, not all feedback obstructions. Related peer: the carousel repair kernels give exact marked edit data under regularity; arbitrary score sorting lacks that control.
