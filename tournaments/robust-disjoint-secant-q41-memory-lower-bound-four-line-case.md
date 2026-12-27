# The robust two-disjoint-secant center menu at q=41 needs at least 15 lines

The [one-power memory tariff](https://github.com/eliottcassidy2000/each-problem/commit/e86febcc47d6f0956efea73d09c50af25e580911) gave the elementary incidence lower bound n>=14 for a two-secant menu at q=41. Here is a full elimination of n=14 for the **robust two-disjoint-full-plane** condition, including repeated projections and the exceptional four-collinear configuration. This does not exclude a more flexible two-update algorithm using overlapping full planes with multiple lifts.

Assume 14 distinct full center lines, whose nonzero projected directions lie in PG(2,41), and every requested read direction has two secant representations using disjoint full 2-planes. In particular for any exterior projective point (not itself a projected center), there must be two representations by disjoint pairs of full centers. A pair projecting to the same point cannot represent an exterior point.

## Repeated projections

Let a projected point have multiplicity m>=2. Partition the other 14-m full centers by their projected lines through that point. On one such line containing s other full centers, there are m s cross pairs using the repeated point, but any family of disjoint usable pairs can have at most s such pairs. Thus compared with naive cross-pair counting at least (m-1)s pairs are lost in the matching capacity on that line. Sum over lines through the repeated point. Also binom(m,2) pairs of repeated-center copies cannot represent any exterior point.

The sum, over projected secant lines, of the maximum number of disjoint pairs of full centers on a line is therefore at most
```
91 - binom(m,2) - (m-1)(14-m) <= 78.
```
Every such line has at most 40 exterior points (a projective line has 42 points and at least two distinct center projections). The total exterior incidence capacity is at most 40*78=3120, less than the demand 2(1723-13)=3420 since there are at most 13 distinct projected centers. Therefore all projections must be distinct.

## Distinct projections: weighted secant lines

For each projective line L put k_L=number of the 14 projected centers on L and w_L=floor(k_L/2). For an exterior point x define j_x=sum_{L through x} w_L. Lines through x partition the center set, so 2<=j_x<=7 is necessary. There are N=1723-14=1709 exterior points.

Counting the exterior incidences gives
```
sum_ext j_x = sum_{L:k_L>=2} (42-k_L) floor(k_L/2).
```
The baseline with all 91 pairs on ordinary 2-secants is 3640. A triple line replaces three ordinary pairs and loses 3*40-39=81. A four-point line loses 6*40-2*38=164. Any line with five or more centers loses at least 10*40-2*37=326 (and the expression increases with k>=5), already above the allowable slack 3640-2N=222. Thus the only candidate configurations are zero, one or two triple lines and no four-line; or one four-line and no triple. The four-line case genuinely needs its separate treatment; exterior incidence alone does not exclude it.

Since 2<=j<=7, binom(j,2)<=1+4(j-2). Hence for any such configuration
```
sum_ext binom(j_x,2) <= N+4*(sum_ext j_x-2N).
```

## Triple-line cases

If t=0,1,2 triple lines and no four-line, all weights are one and the number of distinct secant lines is 91-2t. Each pair of distinct lines meets at exactly one projective point. At any menu point on t_i triple lines the number of secant lines through it is 13-t_i. Subtracting menu-point intersections from all line intersections gives
```
sum_ext binom(j,2) = binom(91-2t,2) - sum_menu binom(13-t_i,2).
```
For t=0 this is 3003, and the upper bound above is 2597. For t=1 it is 2860, upper bound 2273. For t=2 the two triple lines have disjoint center sets or share exactly one center, giving respectively 2721 or 2720, while the upper bound is 1949. All contradict necessity.

## Four-line case

There are 85 ordinary secant lines of weight one and one four-point line of weight two, giving total line weight 87. Across the entire projective plane, the sum of binom(j,2) is
```
binom(87,2) - 1 + 42 = 3782.
```
The subtraction removes the intersecting pair of parallel copies of the same special line from the distinct-line count; the added 42 counts that pair at each point of its line. At the four menu points on the special line the weighted degree is 12 (=10 ordinary lines + weight2), and at each of the ten other menu points it is 13. Hence the exact exterior pair intersection count is
```
3782 - 4 binom(12,2) - 10 binom(13,2) = 2738.
```
The exterior incidence total is only 3640-164=3476, giving upper bound 1709+4*(3476-3418)=1941. Again contradiction.

Therefore no 14-center menu meets this robust two-disjoint-support condition. Adding arbitrary extra centers can only help, so the same excludes smaller menus. Fifteen is a lower bound; no construction with fifteen or universal optimum is asserted. The existing [consecutive cyclic menu replay](https://github.com/eliottcassidy2000/each-problem/commit/6ec1eba027bb2e3ff72547d881b0c0a5b95a1acf) is a different, explicit restricted dictionary result. This argument prices geometric robustness and not raw shell words, phase clocks or actual Hamilton-count attainment.
