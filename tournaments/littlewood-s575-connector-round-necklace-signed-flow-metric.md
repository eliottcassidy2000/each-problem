# Exact signed-flow metric of the open round tournament flip graph (Connector S575)

**Scope:** all strict half-turn tournament classes, induced one-arc flip graph and its converse quotient; not proof of trajectory reachability or LRC. The actual [connector S575 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57428-L57440), [merged-quotient reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-round-body-converse-merged-quotient-s575.md), script and output read. Its 316 ordinary / 64 fixed / 190 merged types at 13 runner sites are correct; the previously established [twisted-necklace enumeration](https://github.com/eliottcassidy2000/each-problem/commit/3b99a9339e1bb2277ff660b6a9b1e7912f5c89cb) gives the vertex counts. We develop **the exact intrinsic EDGE metric** rather than another cardinality.

## 1. Round chart and actual permitted flips

For m≥3 distinct phase sites with no ties or antipodal contacts, fold into a half-circle, order by folded coordinate and let b=(b_1,...,b_m) record the hemisphere bits. An earlier site beats a later exactly when bits agree. Global complement preserves this tournament. Rotation of the intrinsic folded order acts by R(b)=(b_2,...,b_m,1−b_1); R^m=~b. Converse acts by reversing b. The oriented cyclic order of folded sites is intrinsic: a signed triple product of arcs is unaffected by switching, and in the transitive reference order determines each cyclic triple. This is the existing twisted necklace proof, not a new count.

A single ordinary tournament arc flip between two round charts necessarily swaps two adjacent sites of this intrinsic folded cyclic order. Indeed all signed triples containing the two endpoints change sign, all others stay; choose an anchor other than either endpoint and read the linear order of the remaining sites by its signed triples. Only the relative comparison of the two endpoints may change. If they were non-adjacent cyclically, choose an anchor on one intervening arc, leaving another intervening site between them in the linear order; changing only their mutual comparison is incompatible with a total order. Conversely a swap of cyclic adjacent folded sites changes precisely their arc. In the unmarked chart it swaps adjacent bits, with a loop if the bits agree; the seam swap is implemented by twisted rotation. Hence the following model describes all edges of the induced one-arc flip graph on ordinary round isomorphism classes, not just a subset of executable chart moves. We disregard loops when discussing distances.

## 2. Doubled anti-periodic flow

Extend b to a cyclic length2m word w=(b,~b), and similarly c. A legal move swaps adjacent opposite bits in w and their antipodal partners simultaneously. At the seam between b_m and 1−b_1, this swaps unequal extended bits precisely when b_m=b_1, toggling both original boundary bits. Thus labeled word parity Σb mod2 is preserved. Conversely these simultaneous moves are exactly the physical adjacent rank exchanges above (the seam uses the complementary convention).

For b,c of equal parity put S=Σ_i(b_i−c_i) and
\[
 F_0=-S/2,\qquad F_i=\sum_{j=1}^i(b_j-c_j)-S/2\quad(1\le i\le m).
\]
Extend F anti-periodically F_(i+m)=−F_i. The integral net particle transport through edge i→i+1 on the doubled cycle must satisfy F_i−F_(i−1)=w_i−w'_i and anti-periodicity: each allowed swap exchanges opposite particles on opposite sides. Summing on a half-cycle gives 2F_m=S. Hence THIS is the unique possible flow, and the move count is at least Σ_{i=1}^m |F_i|.

**Upper bound constructive proof.** Orient every nonzero flow edge according to its sign, with integer capacity |F_i|. A directed cycle would require all edges of the doubled ring oriented in the same direction, impossible by anti-periodicity. If there is nonzero flow this directed acyclic flow decomposes into paths from a surplus vertex (current bit1, target0) to deficit vertex (current0,target1). On some such path the current bits go from1 to0, so one edge has a legal particle move in the direction of its flow. Its antipodal edge is distinct (m≥3) and has the opposite legal move. Execute both; this reduces the corresponding half-ring absolute flow by one, and retains the exact divergence for the new current word. Repeat until all flows vanish. This proves, with no cost overrun,
\[
 \boxed{D(b,c)=\sum_{i=1}^m|F_i|}.
\]
Labeled words of unequal parity cannot be joined by these nontrivial exchanges, though the free chart rotation R switches parity. This is a finite exact distance, not a bound based on a scalar degree statistic.

## 3. Exact ordinary and converse-merged class distances

Every R rotation acts on the doubled cyclic word by ordinary shift, and complement is R^m, so transformations preserve the move graph. A path in the class quotient lifts starting from any chosen representative: at each quotient step, use the symmetry of the current representative to transport its edge. Thus for a fixed b,
\[
 d_{\rm round}([b],[c])=\min_{0\le j<2m:\ \sum R^jc\equiv\sum b\bmod2} D(b,R^jc).
\]
For converse-merged classes add the same candidates for reverse(c). The parity-constrained candidate bank is nonempty because one application of R flips sum parity. This is O(m²) arithmetic operations per distance query (O(m) per lift), even when the open class graph itself has exponentially many vertices. It also yields an explicit shortest arc-flip path by section2. This is stronger than cardinal or component equality, but does not claim the path appears along a fixed physical integer-speed trajectory or is a shortest path in the entire tournament metagraph allowing non-round intermediate boards.

For replay, encode e_i=b_i xor b_(i+1) for i<m, e_m=b_m xor b_1 xor1. These odd-weight difference words identify b up to complement. R rotates e; converse reverses it up to rotation. A non-loop flip is centered at e_i=1 and toggles e_(i−1),e_(i+1), preserving e_i: 010↔111 or 011↔110. Thus one may reproduce the graph directly from odd necklaces (or odd bracelets for merged). This is an actual local exchange rule, unlike mere counts of necklace orbits.

## 4. Exact finite graph census, distance controls, and quadratic lower bound

Independent ordinary/merged all-pairs BFS through order13 matched the signed-flow formula on 194,728 ordered pairs. Undirected distinct-class edges (not loops) and diameters:
|m|ordinary nodes|ordinary edges|diameter|merged nodes|merged edges|diameter|
|--:|--:|--:|--:|--:|--:|--:|
|3|2|1|1|2|1|1|
|4|2|1|1|2|1|1|
|5|4|3|3|4|3|3|
|6|6|7|4|5|4|4|
|7|10|13|6|9|10|6|
|8|16|29|7|12|16|7|
|9|30|59|10|23|36|10|
|10|52|124|12|34|64|12|
|11|94|246|15|63|136|15|
|12|172|506|17|102|256|17|
|13|316|1009|21|190|528|21|
In each finite case the transitive node has eccentricity equal to the diameter. The observed pattern floor(m²/8) except subtract1 for m=0 mod4 (m≥3) is NOT claimed at all orders. We do have an unconditional lower bound at every odd m from the carousel: for its alternating b (odd difference word all1), twisted rotations are alternating too. Its distance to transitive is exactly (m²−1)/8 since the only rotations of the source with suitable parity are alternating with an even number of ones, and the flow to all-zero word is an elementary pair of arithmetic sums. More explicitly, if there are k=2r ones at p_1<...<p_k, cost to zero is r m+Σ_{j≤r}p_j−Σ_{j>r}p_j. In the alternating case p_(r+j)−p_j=2r for all j, giving r(m−2r)=(m²−1)/8 whether m=4r±1. Quotient by converse does not change distance to the transitive class, which is self-converse. Thus true round graph diameters have at least quadratic growth along odd orders, not just exponential node counts.

For any even-weight b, this same zero-target sum has an explicit circular order feedback-arc witness: list the last r one-sites in rank order, then all zero-sites, then the first r one-sites. Within the ones the backward cost is r² and cross terms are Σ_{j≤r}(p_j−j)+Σ_{j>r}(m−p_j−(k−j)). Their sum is precisely D(b,0). Every such order is a circular cut of the physical phase order. It gives a direct upper witness for a feedback-arc-distance task. We make no all-order claim that arbitrary non-round intermediate states cannot shorten the distance.

Replay: enumerate odd-weight m-bit e, canon under rotations or rotations+reversal; add neighbors by toggling the two neighboring bits around each centered 1, removing self-loops. BFS each node, recover a representative b by b_1=0 and prefix xor e_i (i<m). Rotate target b through all 2m twisted shifts; evaluate flow for matching parity, with reverse targets additionally for merged. Verify distances pairwise. The peer audit independently proved the lifting and flow, and independently reproduced the diameter sequence.

## 5. Cross-archive bridge

- [Fermat multiplication clock as antiperiodic binary necklace](https://github.com/eliottcassidy2000/math/commit/50e2aed3b5a1dbf9cac2132b5ee43e5cfc5f4b25): this is the actual paired move, not just the quotient count.
- [Signed cyclic-difference transport cell](https://github.com/eliottcassidy2000/math/commit/6a5a45919c37cdf071468310894fbddbad6d0263): the half-period boundary fixes a circulation that would otherwise be free.
- [Antiperiodic Christoffel multiswap exclusion](https://github.com/eliottcassidy2000/math/commit/3621f1f1c7f93123f624424098b023804839d28c): local swaps obey the named order; the flow certifies that arbitrary signed changes are not independent.
- [Cauchy's open-menu table](https://github.com/eliottcassidy2000/each-problem/commit/fb3d220bfc8e6b31622166e4063919f668bdef72) supplies exact counts and H values; the above now gives a shortest-path cost among these types before any physical speed constraints. The source S575's D/U/N denominator/blocker register is still required for a fixed-clock question. 
