# S553b: ratio-three maximum clearance, including aligned affine phases

Source [S553b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57908-L57916) handles the measure of (1,3,q). The [preimage extension](https://github.com/eliottcassidy2000/each-problem/commit/60f5ff84941a889c337eac84913794202f2be737) treats all coprime (a,b,3b). Here the maximum and its witness count have a separate exact formula.

For primitive positive distinct speeds (a,b,3b), gcd(a,b)=1:
* If (a,b)=(2,1), maximum 1/4 (the tight AP).
* If both a,b are odd, maximum 1/2.
* Otherwise maximum 1/2−3/[2(a+3b)].
In the all-odd case t=1/2 is the unique optimum modulo 1. The other cases have exactly two reflected optimal times modulo 1.

In fact, put x={at+α}, y={bt+β}, and let the third phase be 3y mod1 (so its initial phase is aligned at 3β). For h>1/4 the conditions on y and 3y force the central interval
 y∈[(1+h)/3,(2−h)/3],
 since the outer two bands require 3h≤1−h. Set δ=1/2−h. The simultaneous central feasible rectangle in the (x,y) torus has |x−1/2|≤δ, |y−1/2|≤δ/3. The integral compatibility condition is bx−ay−bα+aβ∈Z, necessary and sufficient by Bézout. Its range has center (b−a)/2−bα+aβ and radius (b+a/3)δ. Hence the minimum δ allowing intersection is exactly
 δ*=|| (b−a)/2−bα+aβ ||/(b+a/3).
Except (a,b)=(2,1), distinct primitive speeds guarantee a+3b≥7, so δ*≤3/[2(a+3b)]<1/4 for every affine offset; the central formula then gives the actual global maximum 1/2−δ*, not merely a candidate. At α=β=0 the center is integral or half-integral as asserted. An integral center yields the single degenerate central point; a half-integral center yields two distinct corners, related by t↦1−t. In the exceptional unshifted AP, no h>1/4 can work by the same determinant test, and the outer-band equality points t=1/4,3/4 attain 1/4. The affine AP may require separate outer-band testing and is not included in the central formula claim.

Numerical exact-candidate event enumeration (center events and opposite-slope crossings) for all 226 coprime pairs a≤20,b≤18 with distinct speeds matched the maximum. This concerns ratio-three triples only; no unrestricted n=4 maximum or measure theorem follows.
