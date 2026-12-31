# Common-clock folding gives the optimal simultaneous capacity relaxation

Source [S593](https://github.com/eliottcassidy2000/math/blob/1cc3d0a44bac9523a2448182339b35f1d0034a68/07-reflections/lrc-dual-pigeonhole-cap-face-s593.md). The source bounds safe mass in each n-clock cell separately by the capacity 2/n² of an added speed nw. The cells are not independent: they all have exactly the SAME translated danger pattern.

Let G={t in R/Z: ||ut||>1/n for every old speed u}. For x in I=[0,1/n), put m(x)=# {0<=r<n: x+r/n in G}, and L_j=measure{x:m(x)>=j}. The danger of nw on each cell is the translate of a single subset D_w of I of measure c=2/n². The full remaining safe mass is exactly
integral_I m(x)1_{x not in D_w} dx.
Consequently for EVERY positive integer w it is bounded below by
B(G)=sum_{j=1}^n max(0,L_j-c).
This is the exact best possible lower bound obtained from the multiplicity profile if the common danger pattern is relaxed to ANY measurable set of measure c: integrate the layer cake, then choose a set of mass c consisting of highest multiplicities (including the required fraction of the last plateau). Ties can be split because Lebesgue measure is nonatomic. Thus one should first fold the entire bank by the common clock, not independently spend one cap budget per cell. In particular strict safety is certified whenever the union of translated cell supports has measure greater than c, even when every original cell is under capacity. No pointwise claim about the under-cap residual follows.

B(G) dominates the sum of the separate-cell surpluses, since for any chosen common D of mass c, each translated cell independently contributes at least its positive excess over c, and taking the minimizing common D preserves their sum. It also dominates the source's maximum-cell bound.

## Exact finite replay
Enumerate distinct n-2 old speeds in [1,H], excluding multiples of n. Use integer endpoint grid D=n*lcm(1,...,H); for every interval between threshold endpoints test its rational midpoint via exact integer residues; translate the marked safe pieces into I. Sweep endpoints with signed multiplicity increments, accumulate layer measures and sum the positive excesses. All tested integer products are exact in binary64 (far below 2^53).
| n | H | old rows | any single-cell overload | common-profile overload | new strict certificates |
|---|---|---:|---:|---:|---:|
| 6 | 12 | 210 | 80 | 204 | 124 |
| 8 | 14 | 1716 | 1185 | 1710 | 525 |
| 10 | 15 | 3003 | 2592 | 3002 | 410 |

The common-profile lower bound never fell below the summed individual bound. For old speeds (1,2,3,4), n=6, the individual loads are (0,1/24,1/36,1/36,1/24,0), all <=1/18; folded supports are disjoint and have total 5/36. Thus adding ANY multiple of six leaves at least 1/12 positive safe measure, without any owner test or height cut. The source separate-cell capacity alone does not see it.

Atlas input [across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md): the common seam retains overlap, not merely separate-wing observations. Three archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [anchored spread residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4). Related [Gauss's composite pinning](https://github.com/eliottcassidy2000/each-problem/commit/a14983903a3ea0e09abb1f2693532c62b1d446b3) distinguishes physical time from residue support; here a genuinely shared physical clock permits the common capacity. This is stronger than S593's aggregate dual cap lemma, not a proof of the entire Cprime or LRC assertion.
