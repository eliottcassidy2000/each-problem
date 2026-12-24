# S288: exact interval-width peeling and the bin-packing obstruction

Archive 156/5047, index 3720, Klein S288 2026-07-13. [Source](https://github.com/eliottcassidy2000/math/commit/2068f3954dcbd41077cb05cb9796b72beee02985), SESSION-LOG and THM-732 arc count. The archival bound is disc_v<=r²/(3v²), via BV Fourier; it yields positivity if r<3 sqrt(2) v|G|. This is a sufficient test, not an iff for actual loneliness. Our S281 exact fold envelope already improves the variance ceiling to r²/(4v²). A different direct metric argument gives the sharp per-interval answer, and when those answers vanish a literal packing condition retains the missing physical capacity.

## 1. Width-only direct peeling

Consider a disjoint union G of intervals of lengths L_i in the time circle. Scale time by v, i.e. use a circle of circumference v, and write ell_i=v L_i, n_i=floor ell_i, alpha_i=frac ell_i. The bad region for speed v is a periodic union of v bands of length p=1/7 in unit cells; their complement has length 1−p per cell.

Every interval of scaled length ell_i contributes n_i(1−p) safe length from its full unit traversals, plus at least max(0,alpha_i−p) from its residual arc on the unit circle. This is exact minimum for one interval, achieved by nesting its residual arc and one bad phase band at a common endpoint. Thus
L >= (1/v) sum_i [(1−p)n_i+max(0,alpha_i−p)]
  >= (1−p)|G| − p(1−p)r/v,
since (1−p)alpha−max(0,alpha−p)<=p(1−p). Consequently every v with r<7v|G| works at p=1/7 (strict positive safe measure), a better combinatorial cutoff than 3 sqrt(2) v|G|. More strongly the first bound is positive precisely when some component has ell_i>p, independent of total r; individual width, not just mean width, matters. This is a sharp per-component lower bound, not necessarily jointly attainable by a prescribed good set.

## 2. Exact width-only obstruction for short arcs

If all ell_i<=p and p<1/2, one interval can meet at most one of the disjoint bad bands in positive measure, because successive bands are separated by 1−p>p. Therefore it is possible to place all arcs wholly in the bad region iff the items of sizes ell_i can be packed into v bins of size p. For literal maximal components separated by positive gaps, strengthen the rule: an occupied bin containing two or more components must have strict total <p (a single component may have length exactly p). Necessity follows by the intervening positive gaps, and sufficiency by distributing spare length among those gaps. This is an exact width-only criterion over arbitrary placements; actual G has a prescribed placement, so packing feasibility does not certify that its actual bad region covers it.

There is a quantitative stronger rule when |G|<=1−p and only short intervals are present. If items are freely placed with disjoint interiors (touching allowed), the best possible bad overlap in scaled units is exactly
B_max = max partitions into v bins sum_j min(p, sum_(i assigned j) ell_i).
The upper bound follows by assigning each interval to its unique touched bad band (or arbitrarily if it touches none). For equality begin with an optimum partition. If a bin has load>1, there is another with load <=1−p, by the mean-load hypothesis. Move any item (size<=p) out of the overfull bin into that bin; the original bin stays saturated above p and the other does not exceed1, so the objective does not decrease. Iterate: every move decreases the number of items in still-overfull bins and creates no new overfull bin. We arrive at an optimal partition with all loads<=1. In each unit cell place its assigned arcs consecutively starting from the bad band's left endpoint. Their total overlap is min(p,load). This exhibits equality. The sharp width-only safe lower bound is (sum ell_i−B_max)/v in this model. Strict positive gaps can only improve the actual bound, and the earlier strict packing criterion gives the exact positivity obstruction at equality.

Example v=2 with three short items each 3/40: total9/40<2/7, every item <1/7, but no two fit one bad band. One item must spill in any placement. The full quantitative rule yields min safe length (3/20−1/7)/2=1/280. Thus neither total area nor one-component width suffices for packing.

## 3. Exact physical controls and an actual nontrivial packing obstruction

Use the exact rational interval sweep from [S287](https://github.com/eliottcassidy2000/each-problem/commit/82f0e4d2bbb3d8bcdd7f5c69023d43825b70fb9c) to recover every maximal good component. Four archive controls:

| V | v | r | exact width-only safe lower bound |
|---|---:|---:|---:|
| [1..12]+182 |182|12|59951/2522520|
| [1..11]+13,84 |84|4|563/105105|
| [2..14] |14|2|5/98|
| [1,3,4,...,14] |14|2|25/2548|

The near-AP residue bound equals the actual safe measure (as in S287 histogram). The last family is one which the archived crude arc-count certificate fails to certify at any peel, yet the literal widths already certify it.

Across every peel of 112 covering 13-subsets of [1,16], 1,456 exact cases:
- original arc-count certificate positive on 12;
- improved count-only condition r<7v|G| on 65;
- direct component-width bound positive on 614;
- among remaining 842 all-short cases, strict bin packing fails in 8, 2 of these even though total length <=v p. These 8 gain positivity without phase location. This is not a claim about all possible covering families; the complete histogram observer from S287 certifies more peels.

Here is a concrete nontrivial physical packing obstruction: V={3,4,...,15}, peel v=3. The eight scaled component lengths are
(37/280,9/364,1/49,9/280,9/280,1/49,9/364,37/280).
Total 1334/3185<3/7; every individual item shorter than 1/7. However each 37/280 leaves only3/280 spare in its bin, less than every other item. Thus the two largest demand separate bins alone; remaining six have total 1334/3185−74/280>1/7. They cannot fit in the third band. This proves positivity using only widths, not their actual phases. The second nontrivial packing case is V={3,4,6,7,...,16}, v=3, lengths (27/224,3/1120,3/490,3/224,1/49,3/364,3/280,9/280,9/280,3/280,3/364,1/49,3/224,3/490,3/1120,27/224) with total4367/10192<3/7; exact bin search finds no admissible assignment.

Replay for short components: normalize by p, sort decreasing, recursively place each rational item into a distinct available capacity (skip equal capacities), rejecting capacity equality if that bin was not empty, memoizing sorted remaining capacities. Start with v ones. This exhausts all strict-gap placements. No decimal tolerance, exact rational sums. The two examples are specific width-only certificates; they do not save every DC peel.

## Three fresh archive lenses and peer

* [Orbit boundaries with capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/orbit-boundaries-with-capacity.md): signed boundary trades can pass every vector check while failing actual unsigned capacity. Here every short component passes its individual width check but all cannot fit the physical bands.
* [7 wheel and paired C5 path cover](https://github.com/eliottcassidy2000/numerology/blob/main/7/bounded-cone-wheel-and-paired-c5-path-cover.md): the factor 7 in a C5 path count is an independent echo; the current 1/7 has the precise role of band capacity.
* [Hexagonal norm to Pollock marked exchange](https://github.com/eliottcassidy2000/translations/blob/main/pollock-hexagonal-norm-to-moment-exchange.md): named fourth slots must stay aligned to keep a geometric exchange valid; here retaining component widths and the bin name avoids a scalar count-only alias.
* Peer [seven-color lattice quotient bound](https://github.com/eliottcassidy2000/each-problem/commit/bbc5c8a8800b607e900be8c210dc842f5037635e) similarly prices several singleton contacts jointly instead of summing independent budgets. The new exact bin-packing model is a different carrier, not an implication of that ratio theorem.

Status: rigorous direct geometric arc-width bound, sharp arbitrary-placement short-arc capacity model, and finite verified covering peels. Uniform LRC14 proof remains open.
