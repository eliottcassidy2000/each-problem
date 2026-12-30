# Transfer 432 (logical 2714): closed safe-set topology and exact far-element extinction

Source [KPS 2026-07-01 S22](https://github.com/eliottcassidy2000/math/commit/43fd12d899bd650c2a2a77b9e6e2600d33190382), actual reflection and code. The code used lo<hi instead of lo<=hi at every intersection, losing isolated equality witnesses. For the archived 13-speed champion at threshold 1/14 it counted two positive-length arcs, then mistakenly asserted this was all of H^0. Its four widely spaced far tests also missed the only two total extinctions. The squareclass error was corrected in transfer 431; no Gauss-number-to-cohomology identification is supplied by the source.

## 1. Exact closed set

Put h=1/14, S={1,2,...,11,13,36}, K={t on R/Z : min_(v in S) ||vt|| >=h}. Then
 K={1,3,5,9,11,13}/14 union I union (1-I),
 I=[29/70,209/504]=[1044,1045]/2520.
All components are disjoint. This is certified by integer interval intersection: D=5045040=14*lcm(S); start [0,D], for each v intersect with the v closed intervals [(14j+1)D/(14v),(14j+13)D/(14v)], 0<=j<v, retaining equal endpoints. Successive (speed,components,point-components):
1 1 0; 2 2 0; 3 4 0; 4 6 0; 5 10 0; 6 12 0; 7 18 0; 8 20 0; 9 22 2; 10 22 2; 11 18 4; 13 10 6; 36 8 6.
The final endpoints in units of 1/D are 360360,1081080,1801800, [2090088,2092090], [2952950,2954952],3243240,3963960,4684680. The output exactly verifies the stated decomposition; width of each positive interval is 1/2520, measure 1/1260, and six isolated points add no mass.

Thus H^0(K;R) has dimension EIGHT, not two. The involution t->1-t acts by four exchanged component pairs, so + and - dimensions are both FOUR. The strictly safe open set at threshold and equality plateaus are different registers. The six points are exactly the units modulo 14, but the full safe set also contains the two arcs. Source's assertion that a tight AP safe set is empty at equality is false: it has isolated points.

## 2. Every far speed has an exact component count

For any added positive integer w, the six point components all survive iff 14 does not divide w: their units multiply to a nonzero residue, with clearance at least 1/14. If w is a multiple of 14 all six die. For the left interval I the new safe set consists of intersections with translates of [h,1-h] after scaling by w. Let
 C(w)=max(0, floor((1045w-180)/2520) - ceil((1044w-2340)/2520)+1),
 P(w)=max(0, ceil((1045w-180)/2520) - floor((1044w-2340)/2520)-1).
C counts all resulting components (possibly points), and P only positive-length ones: simply count integers j with j+h<=wb, j+1-h>=wa, or strict inequalities, respectively. The reflected interval has identical counts and remains disjoint. Therefore
 b0(K intersect safe(w))= 2C(w) + 6 * 1[14 does not divide w],
 positive-interval count=2P(w).
At every w the involution pairs components, so its odd dimension is C(w)+3*1[14 does not divide w]. This is an *exact* count at all widths, not an asymptotic mass estimate.

## 3. Total extinction occurs exactly at w=70,140

If w is not divisible by 14, the six atomic witnesses remain. For w>=360 the interval scaled by w has length w/2520>=1/7, at least the full width of an open danger arc. It cannot fit entirely inside such an open arc; a safe point survives. For w>360 it contains positive safe length. For w=14m<360, need m=1..25. On a scale 1260 the interval is [7308m,7315m] and open danger intervals have center 1260j and radius 90. Equivalently the left fraction is 4m/5 modulo 1; if m is not divisible by 5, its distance from the nearest integer is at least 1/5>1/14 and it survives. For m=5,10,15,20,25 the left endpoint is integral and the right offset is m/180; total extinction iff m/180<1/14, i.e. m=5,10. This proves the classification without a search and directly refutes the archived "far element never covers" claim. These are 14 moving speeds at threshold 1/14 (stronger than the ordinary target 1/15); not an LRC counterexample.

The integer count formulas also give every speed for which the safe set has zero measure, including the surviving point-only cases. Replaying w=1..360 yields 27 zero-mass values:
12,17,24,29,41,53,58,65,70,82,94,99,111,123,135,140,152,164,181,193,205,222,234,263,275,304,345.
All but 70 and 140 retain six atomic points (in a few cases there are extra endpoint contacts; the C formula decides this), so nonempty and positive mass are genuinely different. Beyond 360 positive mass is forced for this one additional speed. Component counts need not stay constant even as mass equidistributes.

## 4. General topology and the odd read

For any finite speed set and 0<h<1/2, its closed safe set is a finite union of compact contractible arcs and points, disjoint from 0. If nonempty, circle complement has the same number of components (including point components as walls). If empty, the complement is connected and has H1=Z. This is the one-dimensional Alexander-duality dichotomy, not a Gauss-sum formula. Reflection-fixed components necessarily contain 1/2, because the safe set excludes 0, and a reflection-invariant connected subinterval of (0,1) contains its midpoint. There is exactly one fixed component when all speeds are odd, none otherwise. Thus dim H^0_-=(b0-f)/2, f=1[all speeds odd], and dim H^0_+=(b0+f)/2 (for nonempty K). Example {1,3}, h=1/3: safe set [4/9,5/9] is nonempty and has odd component dimension zero. An odd nonzero index is not a necessary certificate in this regime.

## Archive and peer links

- [Last folded hyperbola gates](https://github.com/eliottcassidy2000/math/commit/21040445ac580dd24c9a2ecde5a600685a4bd9e4) recovers boundary increments by marked missing faces. Here equality contacts are the missing component labels.
- [Alexander-dual tournament topology](https://github.com/eliottcassidy2000/math/commit/52daed45abbaf4a7810a907e5e20cbbe219abf89) distinguishes face counts from exterior topology by an actual complement map; similarly arc measure misses six equality points.
- [Integral relative danger-nerve generators](https://github.com/eliottcassidy2000/math/commit/751cfffb081d57d9bdf58d0c22417d93de22218d) already gives exact two-sided-contact classes; the new contribution is the explicit champion and its all-w component-count and extinction laws.
- Gauss's [centered far-runner margin](https://github.com/eliottcassidy2000/each-problem/commit/f2e584246bfe50ae691afd877ad44541c1eea6d2) is the general sufficient large-w statement; here the literal interval/aperture and atomic marks make the whole cutoff and all exceptional speeds explicit.

No unrestricted LRC result. For several added speeds the physical atom survives exactly when none is a multiple of 14; simultaneous coverage of the interval pair requires the joint danger arcs, not individual component counts.
