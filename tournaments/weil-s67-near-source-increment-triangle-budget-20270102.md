# S67: quantitative source-padding moat, exact near-source increment and triangle budget

Verified transfer 1004, source https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76 (kind-pasteur 2026-03-14 S67). The actual monotonicity theorem S_n subset S_(n+1) is valid (source or sink padding), but finite coverage below 600 cannot establish the permanent moat globally. Prior work has proved 7 and 21 impossible; this session gives a new exact local increment obstruction rather than asserting Chan–Pak.

Let T be any tournament, H its Hamilton count, c its directed triangle count. Add a source x then reverse exactly one arc x→v, giving v→x. Let T' denote this near-source extension; D=(H(T')−H(T))/2. By odd-cycle packing identity, old packs contribute H(T). Every new cycle contains x, whose sole predecessor is v. The new cycle consists of an even-cardinality directed path P of T ending at v followed by edge v→x, starting from x. Thus exactly
 D = sum_(P even-cardinality, ending at v, |P|>=2) H(T−V(P)).
Each named path is counted separately. No prediction from the SCC shadow is assumed. D=0 iff v is a source of T.

## Sharp physical triangle budget

If D>0, choose ANY u→v in T. Put R=T−{u,v}. Then
  D >= c(T) + (H(R)−1)/2.
In fact D >= c(T)+H(R)−1−c(R).

Proof. Let U=N^−(v), d=|U| and X_w={a: v→a→w} for w∈U, so c_v=Σ_w |X_w| is the exact number of triangles through v. Every two distinct members of X_w give a unique four-vertex path a,b,w,v ordered by their mutual arc; hence Σ binom(|X_w|,2) such paths. Independently, every triangle through u avoiding v gives a path a,b,u,v with u→a→b→u. None of these paths is among the former: its a is beaten by u rather than beating u. Let c_u^0 count those triangles. The two-vertex paths w,v contribute Σ H(T−{w,v}) ≥ H(R)+d−1. All four-vertex path weights are ≥1. Therefore D≥H(R)+d−1+c_u^0+Σ binom(|X_w|,2). Use |X_w|≤1+binom(|X_w|,2), yielding D≥H(R)−1+c_u^0+c_v. Since c(T)=c(R)+c_u^0+c_v and H(R)≥1+2c(R), both asserted inequalities follow.

Consequences: every positive increment Δ=2D bounds c(T)≤D and therefore at most 3D old vertices in nontrivial SCCs, because every vertex in such a component belongs to a triangle. This is stronger than mere nesting of attainable value sets, and controls any fixed increment independently of original order. In a strong n-board, c≥n−2, so Δ≥2(n−2). If there are at least two cyclic SCCs, choose u within v's SCC if v lies in a cyclic SCC, or any in-neighbor otherwise. At least one nontrivial SCC remains intact in R, so H(R)≥3 and D≥c+1.

## Exact first three nonzero increments at arbitrary order

- D=1 (Δ=2): H(T) is 1 or 3.
- D=2 (Δ=4): H(T) is 1 or 5.
- D=3 (Δ=6): H(T) is 3, 5 or 9.

Proof. If T is transitive, v with r preceding vertices has D=2^(r−1) for r>=1, or zero for r=0, by choosing odd preceding subsets. If H=3, T consists of one directed triangle and singleton SCCs. If v lies in that triangle with r earlier singletons, D=1 for r=0 and D=3·2^(r−1) otherwise (each of the three path lengths inside the triangle has one choice ending v, all complementary tournaments transitive). If v is a singleton before the triangle, D=3·2^(r−1) for r>=1. If v follows the triangle, let r be the number of earlier singletons, before or after that triangle. Subsets of its three sites of sizes 0,1,2,3 have total Hamilton-path weights 1,3,3,3 respectively; the size-zero complementary weight is 3. Thus D=6 for r=0 and 12·2^(r−1) otherwise. In particular H=3 never gives D2.

If D≤3, c≤3. A single cyclic SCC has size≤5 by c≥n−2 and is either C3 (H3), strong4 (H5), or strong5 with c3=3 (H9, exact five-site classification checked in transfer 1002). If two or more cyclic SCCs occur, D≥c+1, forcing c≤2 and hence exactly two triangles (H9), possible only when D3. This proves the lists; each value is realized by the explicit small masks below.

## Independent replay

All labeled orders 2..6 and every v: exact subset-path DP used to get H(S) and endpoint DP(S,v); sum over even S containing v gives D=Σ DP(S,v)H(complement). Checked 195508 positive increments, 5118 with D=c. Minimum D among strong boards at n=3,4,5,6: 1,2,3,5 (no all-order sharpness asserted for n>=6). The table records all D<=5 observed at these orders, not an all-order classification beyond D3. Mask convention lex i<j, bit1 means j→i, v zero-based.

| D | H | order | first mask | v | labeled marked observations |
|---:|---:|---:|---:|---:|---:|
|1|1|2|0|1|872|
|2|1|3|0|2|870|
|1|3|3|2|0|870|
|4|1|4|0|3|864|
|2|5|4|4|0|1728|
|4|5|4|4|2|864|
|3|5|4|4|3|864|
|3|3|4|5|0|1384|
|4|9|5|8|0|1680|
|3|9|5|8|1|1920|
|5|5|5|9|0|1560|
|5|9|5|10|0|840|
|4|11|5|12|1|840|
|5|13|5|41|1|840|
|5|17|6|16|1|720|
|5|15|6|18|1|720|

The proof uses actual triangles and ordered simple paths, not an anonymous count approximation. It explains why monotone source padding plus a single return arc cannot generate adjacent odd counts at large H: increment2 from a high count is impossible in this specific constructor. Lagrange's two-probe fan adjacent-count construction (https://github.com/eliottcassidy2000/each-problem/commit/2b23fb2c798b28b77ef5ce0535d05140c7ee023d) changes a preexisting marked seam rather than adding a near-source. Three archive lenses: https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943 (shared endpoints), https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203 (marked path reversal), https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 (value gaps). General Chan–Pak remains open.
