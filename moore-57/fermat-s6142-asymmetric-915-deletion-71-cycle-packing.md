# S6142 — asymmetric endpoint budget forces 71 thirteen-cycles

Pass207/base1440. [Source induced-path closure and 13-cycle local theorem](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_thirteen_20261125), [S6139 symmetric 870 deletion threshold](https://github.com/eliottcassidy2000/each-problem/commit/ce65c051e03ff14b02a37520c338f2f57e894b2b).

**Conditional theorem:** every set of <=915 deleted vertices in a degree-57 Moore graph leaves an induced 13-cycle. Every packing of at most70 extends, hence 71 disjoint induced 13-cycles exist in every hypothetical graph. No graph existence assertion.

Take s=915, n=3250. For x_z=d_S(z), the exact Moore second moment and Jensen from S6139 give
sum_{z∉S}(x_z-l)(x_z-l-1) <= 56s+s²-(2l+1)57s+(n-s)l(l+1)+s l².
Choose l=13: the bound is exactly 59885. Let G19 consist of surviving x_z<=19, G20 of surviving x_z<=20. Since the integer parabola is >=42 for x>=20 and >=56 for x>=21, respectively, a=|G19|>=3250-915-floor(59885/42)=910, b=|G20|>=3250-915-floor(59885/56)=1266.

**Key:** the 10-core of G20 contains a vertex of G19. Suppose not, and let c be the size of the remaining core after repeatedly peeling vertices of current degree <=9. Then c<=b-a<=b-910. If c<=144, peel down to a 144-site tail (if core size144 already stop). The girth-five inequality e_tail<=floor(144 sqrt143/2)=860 gives e(G20)<=9b-436. Moore spectral lower e>=b²/100-4b contradicts it: 13b-b²/100<=430.44 for b>=1266.

If c>=144, instead use spectral upper on the core e_core<=7c/2+c²/130. The peels cost at most9(b-c) edges. The difference of lower and upper bounds for e(G20) is at least
F(b,c)=b²/100-13b+11c/2-c²/130.
For fixed b this is concave in c, so its minimum on [144,b-910] occurs at one endpoint. At c=144 it is increasing for b>=1266 and already strictly positive there (-430.44+792-20736/130>0). At c=b-910 it is also strictly increasing on b>=1266, derivative (1/50-1/65)b+6.5>0, and its value at 1266 is -430.44+1958-126736/130>0. Thus impossible in both cases. This argument allows arbitrary deletion order including bad (20-contact) vertices; it does not assume only good19 sites can be peeled.

From a G19 vertex of the core, build an induced ten-edge path wholly in the G20 core: minimum degree10 always supplies another neighbor after at most9 blocked choices. Its two endpoints meet at most19+20=39 deleted sites. The archive disjoint closure lemma gives at least40 mutually disjoint three-edge closures (d+3−2k with k=10), so at least one avoids the deleted set. Padding handles all s<=915. Since 70·13=910, all 70-cycle packings extend. Coherently orienting 71 such disjoint cycles gives the exact sharp minimum 625^71 over completions subject solely to their cycle directions, by the block theorem of the earlier source.

The proof uses only the one-sided endpoint asymmetry, peeled tail cap and two spectral inequalities. It does not cover 71*13=923 deletions, and does not claim the cutoff is sharp.

## Structural roots
- S6139 raw symmetric 19+19 endpoint budget; S6142 uses one extra unit only at one end.
- Source Q29 square-sum prefix: one extra label can introduce an obstruction; here the extra x=20 contact remains safe only in an asymmetric pair.
- S6141 erased row side discount: removing a whole class of impossible routes instead of taking its raw count is the same method in a different chart.
- [Weil S21 fixed-frontier permanent credit](https://github.com/eliottcassidy2000/each-problem/commit/09f9c0d4cba4702f55c39053c4b32b577d328b8f) and [Abel higher-order joint loss](https://github.com/eliottcassidy2000/each-problem/commit/2f466aa0bb7dc58f651dfb1b8d0c4935160785d3) price named rather than separate local budgets. Here the core retains both read thresholds, not an anonymous average.

All inequalities above are rational except the tail square-root floor, certified by 860²<=72²*143<861². No unrestricted Chan–Pak or Moore proof.
