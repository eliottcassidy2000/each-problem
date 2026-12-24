# Universal even-r transfer coefficient deck

Archive index 78: [Opus S23](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82). S23 computed low r-coefficients and conjectured the cancellation at arbitrary orders. With [S22's exact generating identity](https://github.com/eliottcassidy2000/each-problem/commit/048d8e61339e65d66ed5fa3d7cc5884a4d5b40aa), derive a named finite-support coefficient formula. This is a transfer of marked weighted path sums, not the ordinary Hamiltonian extremum.

Let m=|U|, G=the skew core path series containing only odd-cardinality supports, F=F_a F_b. Coefficients g_V=[x_V]G, f_V=[x_V]F (f_empty=1). Each singleton g_{i}=1. From M=F/(1−r²G²), for even L=m−d>=0:
```
[r^L x_U]M / L! =
 sum f_V product_{B in P} g_B,
```
where V is a marked path-support subset, P is an unordered family of pairwise disjoint odd blocks of size>=3 disjoint from V, and |V|+sum_{B in P}(|B|−1)=d. The remaining sites are forced singleton blocks. Indeed |U minus (V union all B)|+|P|=m−d=L, so the L! orderings account for the full coefficient of G^L. This proves divisibility by L! over Z and is an identity before division over any ring.

The used core support has size d+|P|<=d+floor(d/2)=floor(3d/2). Thus the normalized defect-d coefficient is determined by the full marked core deck through floor(3d/2), where two external endpoints and their incident weights are retained. It is not necessarily determined by the analogous unmarked deck.

## First five coefficient levels
Here all sums of products below enforce disjoint named supports; notation f_j means sum over size-j supports, g_j over size-j odd supports, and products are squarefree. The term g_3^{pack 2} counts unordered disjoint pairs, not an ordinary square.
```
d=0: 1
d=1: f_1
d=2: f_2 + g_3
d=3: f_3 + f_1 g_3
d=4: f_4 + f_2 g_3 + g_5 + g_3^{pack 2}
```
The top allowed r-power coefficient is m! for even m, and (m−1)! sum_i(s_ai+s_bi) for odd m. In particular [r^(m−2)] for even m is (m−2)! times a pair-and-triple sum:
```
f_{ij}=(s_ai−s_aj+s_bi−s_bj)s_ij + s_ai s_bj+s_aj s_bi,
g_{ijk}=2(s_ij s_jk−s_ij s_ik−s_ik s_jk)
```
for i<j<k. These follow by enumerating marked path orders or reversing skew paths. At defect four, two disjoint triples are the first support-six contribution. Ordered powers would double-count those terms if the factorial were not removed.

## Replay
48 random integral skew boards at each order 4..9, skew entries in −2..2. Independently compute each full-support coefficient by multiplying F G^L in the squarefree ring; compare the explicit defect 0–4 list using literal disjoint support masks. 672 exact equalities. Covers both parities and L=0. The deck result is proved independently.

## Cross-topic links
[Tagged carry birthday threshold](https://github.com/eliottcassidy2000/math/commit/a29f92859140ce140074e25345bd739e24c6b3d3) suggests charging actual occupied indices after singleton completion.
[Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) distinguishes first joint support from products of aggregate moments.
[Star span versus Hamilton-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) warns that marking endpoints is substantive.
[Littlewood's connected-defect cumulant deck](https://github.com/eliottcassidy2000/each-problem/commit/c5cebff5c80bae39516fa5ab6c9fc81a2197bedf) uses a different grading. The two ladders have analogous overlapping support, but this theorem cannot answer the unmarked 2k-deck sharpness question directly.
