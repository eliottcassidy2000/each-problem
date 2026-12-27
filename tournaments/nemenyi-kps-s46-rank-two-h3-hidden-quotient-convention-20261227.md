# Rank-two H3 witness: all one-deletion images span only one line

[March 9 S46](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md) proposed beta3<=1 via good deletion and relative bound. The subsequent S48 refuted the bound. Here is a new explicit independently found GF2 witness and its entire first-deletion observer, including convention comparison.

Outmasks [96,13,169,129,143,154,62,67] (bit j marks i->j), order8. The board is strongly connected. Seeded deterministic labeled scan first hit rank2 at trial1083 (LCG seed1234567, next=1664525*state+1013904223 mod2^32, use highest bit on lexicographic unordered pairs). In the globally distinct-vertex convention, (|A_p|,rank raw B_p,rank forbidden F_p) at p1..5:
(28,7,0),(88,46,25),(230,173,131),(484,437,382),(760,731,684).
Thus H1,H2,H3,H4 ranks are (0,0,2,0). In standard regular GLMY with nonconsecutive repeated vertices allowed, same read is
(28,7,0),(88,46,25),(278,215,173),(900,821,759),(2894,2783,2704).
Hence (0,0,1,0). The distinct-to-regular inclusion on H3 has rank1 (adjoin embedded distinct cycle vectors to actual regular boundary span, rank increases from62 to63). The extra GF2 class is genuinely convention-dependent.

All eight deletion cards have H2=0. In both conventions only deletions of 3 and 4 have H3 rank1. Both inclusions are nonzero, but **their joint image is one-dimensional**, not two: add nullspace vectors of the two child raw B3 matrices, embedded in parent A3 coordinates, to parent boundary span from ker F4. In the distinct convention its dimension increases 55->56->56. In the regular convention 62->63->63. Thus the rank-two distinct parent has one hidden quotient class not reachable from any one-deletion card, even allowing arbitrary sums across them. The relative H3 rank list distinct is (2,2,2,1,1,2,2,2); regular (1,1,1,0,0,1,1,1).

Exact replay uses unsigned boundary bitsets over GF2, omitting nonregular faces only in regular convention; kernel bases by XOR elimination retaining dependency vectors, actual image partial4(ker F4) then reduced with child cycle vectors. Relative quotient ranks use [stacked forbidden/marked rows](https://github.com/eliottcassidy2000/each-problem/commit/03becab75ea26dec7ea46085a084737f3bba9c81). This refutes the universal relative <=1 claim for the distinct convention and shows why the good-vertex criterion is separate from a bound on its relative group. It does not imply a rank-two regular GLMY counterexample or integral primitivity of these GF2 classes.
