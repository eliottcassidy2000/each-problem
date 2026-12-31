# S676: exact Lebesgue wall opening and first curvature of AP/Vstar

[Actual S676 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55702-L55713) and [source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_lebesgue_wall_s676.py) report identical small-relaxation safe-mass slope for AP13, Vstar, and 2AP13 at h=1/14. Here we read the entire AP safe-mass curve and the first differing Vstar kink.

For positive integer speed set V define f(t)=min_{v∈V}||vt||, S_V(h)=Leb{t∈[0,1): f(t)≥h}. Scaling every speed by a nonzero integer preserves the entire curve by the circle covering map (but multiplies the number of endpoint witnesses). Positive safe measure is a strict interval certificate; zero measure does not rule out isolated witnesses.

## All-height exact formula for consecutive AP

Let V=[1,m], m≥2. On a Farey order m interval a/b<t<c/d (bc−ad=1, b+d>m), the exact lower envelope is f(t)=min(bt−a,c−dt). Indeed no fraction p/v with 1≤v≤m lies strictly between the Farey neighbors. For p/v≤a/b, write (p,v)=k(a,b)−l(c,d) using the unimodular matrix of the two neighbors. The coefficient l=av−bp≥0, k=cv−dp>0. Thus vt−p=k(bt−a)+l(c−dt)≥min(bt−a,c−dt). The right side is symmetric. The two endpoint clocks attain the minimum. This considers every p integer and hence the true nearest integer, not just adjacent rational sites.

The safe interval in that Farey cell has length max(0,(1−h(b+d))/(bd)). There is exactly one ordered pair of consecutive Farey numerators for each ordered coprime b,d≤m with b+d>m: solve bc−ad=1 by the unique choice of a modulo b with 0≤a<b (b=1 means a=0), and obtain c with 0<c≤d; adjacency follows because a/b,c/d are reduced and any intermediate reduced fraction has denominator≥b+d. Therefore for every 0≤h≤1/2
S_[1,m](h)=Σ_{b,d≤m, gcd(b,d)=1, b+d>m} (1−h(b+d))_+/(bd).
This exact formula has only m possible denominator-sum height rungs, and the slope with respect to decreasing h in any open rung is Σ_{b+d<1/h}(1/b+1/d) over the accepted pairs. In particular maximum f=1/(m+1) and the top witnesses are all reduced fractions with denominator m+1. The top opening slope for AP13 is 23324/6435, exactly on h∈[1/15,1/14]. At 1/15 six new local maxima appear, at 2/15,4/15,7/15,8/15,11/15,13/15, and the subsequent slope on [1/16,1/15] is 1080347/180180.

## Exact Vstar distinction and a general finite measure compiler

For arbitrary finite positive integer V, collect all rational t=j/(2v), j/(v+w), j/|v−w| (nonzero denominators, all t∈[0,1]) and sort. Each triangular wave changes branch only at the first kind of breakpoints. Any intersections of two unequal affine branches occur at the second/third kinds because signed slopes are ±v, ±w and intercepts integers. Thus f is affine on each consecutive breakpoint interval (some intervals are redundant). Its endpoints' clearance values determine the exact safe-length contribution: if h lies below both endpoint heights, the full interval contributes; above both, zero; between, linearly interpolate. In particular for h away from endpoint heights the slope with respect to decreasing h is Σ Δt/|Δf| over crossing intervals. No mesh approximation or assumption of distinct critical levels is needed. At isolated maximum points this yields the sum of reciprocal maximal absolute active slopes on each side.

Literal rational replay yields:
| row | full circle breakpoint cells | first kink below 1/14 | top slope | next slope |
|---|---:|---:|---:|---:|
| AP13 |212|1/15|23324/6435|1080347/180180|
| Vstar |436|2/29|23324/6435|105737/25740|
| 2AP13 |424|1/15|23324/6435|1080347/180180|

Here Vstar={1,...,11,13,24}. Its top witnesses equal those of AP13 (1,3,5,9,11,13 over14); the active maximum constraint pairs there are the same because the removed12 and added24 never give ±1 residues at those witnesses. Hence the first slope is equal. But the first different lower critical level Vstar has two local maxima at 12/29 and17/29, with respective incoming/outgoing slopes (5,−24) and (24,−5). Thus the new slope is 23324/6435+2(1/5+1/24)=105737/25740, exact from 2/29 down to1/15. AP does not open these new intervals at that height. The maximal common top-linear range is therefore [2/29,1/14], and for h∈[1/15,2/29] the strict difference is exactly
S_Vstar(h)−S_AP13(h)=(29/60)(2/29−h).
This early geometric separation is invisible to the leading wall-opening coefficient.

Reproducible sweep: for each row collect fractions over the listed denominators by integer numerator, reduce and sort; compute f at each as the minimum of residue norms; collect and sort the distinct endpoint heights; for each pair of adjacent heights, use their midpoint to sum Δt/|Δf| over affine crossing intervals, dropping unchanged slopes. To confirm the reported local maxima, check adjacent affine slopes at every endpoint with f=1/15 or2/29. This is a finite exact arithmetic certificate of the first kink and retains the named supporting runner slopes.

The result resolves the archived small-relaxation slope into actual wall geometry. It neither assumes the archived proposed no-new-wall theorem for arbitrary carry rows nor proves the general LRC14 floor.
