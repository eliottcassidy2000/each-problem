# S95 transfer 559/5399 — exact shared-grid census, and the consecutive-maximizer failure

Source [klein S95](https://github.com/eliottcassidy2000/math/commit/b4971d161fb205fe83fb63bd1577ed0c080f97d6); actual [census program](https://github.com/eliottcassidy2000/math/blob/b4971d161fb205fe83fb63bd1577ed0c080f97d6/04-computation/ly_full_window_census_klein.py) and [output](https://github.com/eliottcassidy2000/math/blob/b4971d161fb205fe83fb63bd1577ed0c080f97d6/04-computation/ly_full_window_census_klein.out) read. Logical index 2841/raw 2860. The old float scan rechecked just the top eight exactly; that is not an exhaustive exact certificate even though the maxima turn out correct. The owner-sanctioned LRCUpTo13 assumption in the source remains a named citation assumption in any LRC assembly, not a new proof or kernel replay here.

## Shared event grid
For all cooffsets E contained in {0,...,18}, every sector boundary is an integer multiple of 1/Q, Q=7 lcm(1,...,18)=85765680. Form just the UNION of sector boundaries j/(7e), e=1,...,18; there are 714 open cells, not Q cells. For each cell and e store the single occupied sector bit using its exact midpoint. Then each E's occupied mask is the OR of those named bit vectors, and m is the number of missing bits in sectors 1,...,6. The old L_y is exactly integral P_k(m), and the far-damped row L_y^inf uses P_(k+1)(m)−m ΔP_(k+1)(m)/7, as in [the exact periodic S94 transfer](https://github.com/eliottcassidy2000/each-problem/commit/34bd3a14bc97a84f3f3a867ad91027b981e2f117).
Choose common integer denominator 90 for all archived y (row8: −90,90,−81,54; rows9,10: −65,40,−15; rows11–13: −45,15). Both functionals are integer sums with denominator 630Q. For k=8..13, exhaustively generate all k−1-subsets of 1..18, updating the occupied-mask array by OR on each recursion edge. Accumulate the integer numerator over the 714 cell lengths in Q units and compare cap by exact cross multiplication. The largest possible intermediate magnitudes stay below 2^53 (Q*630 times modest integer coefficients and cap denominators <=5880); no rounding or float near-tie selection enters.

## Exact all-shape extension
|k|count|max L_y|max damped next-row L_y^inf|over own cap / next cap|
|---:|---:|---:|---:|---:|
|8|31824|2633/7350|20698/46305|0 / 0|
|9|43758|26083/52920|923/1764|0 / 0|
|10|48620|45253/79380|23347/35280|0 / 0|
|11|43758|508/735|19539/27440|0 / 0|
|12|31824|147227/199920|1057543/1399440|0 / 0|
|13|18564|694979/899640|—|0 / —|

218,348 full-shape checks and 199,784 damped checks. Filtering the same exact pass to k8 spread<=16 and k9 spread<=15 reproduces 11,440 and 6,435 old shapes and both old maxima exactly, no near-tie concern. Argmax L for k8,9,10 is consecutive. At k11 it is [0,2,3,4,5,6,7,8,10,12,14]; k12 append17; k13 append18. Damped k10 argmax is [0,2,4,5,6,7,8,10,12,14]; k11 and k12 use their own maximizing layouts.

## The stronger archived consecutive-maximizer claim is false
The stated all-shape maximization by consecutive offsets fails at sizes 11,12,13, although the cap inequality survives all enumerated rows. The very first possible counterexample spreads (independent exact subcensuses below those spreads also checked) are:
- k=11, spread12: [0,1,2,3,4,5,6,7,8,10,12], L=12073/17640 > consecutive12049/17640. Among 66 shapes in this window exactly one beats consecutive; no shape in spread<=11 does.
- k=12, spread12: [0,1,2,3,4,5,6,7,8,9,10,12], L=688/945 > consecutive118781/166320. Among 12 shapes exactly one beats consecutive.
- k=13, spread13: [0,1,2,3,4,5,6,7,8,9,10,12,13], L=1037591/1375920 > consecutive871879/1164240. Among 13 shapes exactly one beats consecutive.

These are primitive cooffset sets, not dilations of consecutive. This closes the false strong extremality route at these rows; the actual cap is the weaker necessary statement and remains unrefuted. The unbounded-shape case still needs a mathematical proof. No unrestricted LRC conclusion.

## Reproducible exact algorithm
For each e=1..18, for each open cell [a,b] in Q units, store bit 1<<floor(7*((e*(a+b)) mod 2Q)/(2Q)). At recursion depth l store one mask array with a separate child array OR'd with the vector of the newly included rate. The root mask 0 is enough, since sector0 is excluded from the missing mask. At cardinality k, calculate n=6−popcount(mask&126); use P=630+7ΣY_r binom(n,r), damp=630+ΣY_(k+1),r(7−r)binom(n,r). Numerator is sum cell_width*P or *damp. Iterate every subset in lex order, keep max by exact integer comparison, divide by 630Q and reduce gcd. This is the full enumeration, not just a reproducibility suggestion.

## Archive lenses and peer relation
- [S51i star span refutation](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd): a fixed-dimensional quotient was invalidated by retaining the true generator bank; similarly the consecutive-maximizer claim is stronger than the cap.
- [First-return atom localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): named first-occurrence atoms distinguish minimal support from composite data. Here shared cells make signed dual evaluation exact before aggregation; no claim of GMC follows.
- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): the source searches for a missing alpha_1=10 configuration using literal support rather than a scalar count. Likewise a maximizer can change despite the cap holding.
- Cauchy's [endpoint SCC recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) isolates the shared bit; here sector cells share bits across all subsets, which is what makes whole windows exact rather than running one subset census at a time.

The next task is a scale-independent bound for these duals without the false consecutive conjecture, or a genuinely justified finite compression by marked lower-shape data. No general proof claimed.
