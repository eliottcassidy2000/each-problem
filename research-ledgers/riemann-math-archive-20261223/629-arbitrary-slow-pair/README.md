# Transfer 629/5047: exact arbitrary slow-pair shear, sharp two-coordinate resonance limit

Source [S128c79 / THM-1151](https://github.com/eliottcassidy2000/math/commit/6a7127dd428b8576f198eeecf417fd924df23e8c) correctly abandons the positive standoff conjecture and proposes an equidistribution/resonance hierarchy. [626](https://github.com/eliottcassidy2000/each-problem/commit/8fc52c34a8a6767f70da0627bfb7f1070b4a020d) already proves the fixed-threshold global maximum; [628](https://github.com/eliottcassidy2000/each-problem/commit/7fd70319fb09ac985589d7a3fc00a3f00d5e1202) computes the exact (1,2,c) shear. Now extend that computation to all slow pairs and classify the first two sharp limiting occupations among rank-one relations supported on two coordinates.

## 1. Exact formula with arbitrarily fixed slow pair
Fix distinct positive integers a<b<c and T=2/7. The three old centers 0,{at},{bt} have three gaps summing to one. Since 3T<1, some gap exceeds T. Adding {ct} can repair all gaps iff there is just one long gap, it is at most 2T, and the new center splits it into two gaps <=T. Given its ordered endpoints X(t)=p t+j, Y(t)=q t+k (including the possible wrap endpoint 1), the permissible new center interval is [Y-T,X+T] of width W=2T+X-Y. The bounds lie inside the selected gap because it exceeds T. Disjoint chart intervals [l,r] of t are obtained by partitioning at all crossings of the three old centers (j/d, d in {a,b,b-a}), and imposing the three affine gap inequalities (the selected gap <=2T and the others <=T). The selected gap automatically exceeds T. Endpoints with coincident old centers have measure zero.

Define M(a,b)=sum_charts integral_l^r W. For each chart, except on finitely many time endpoints, the new center is admitted exactly when
    floor(ct-(Y-T)) - floor(ct-(X+T)) = 1.
Both slopes c-q,c-p are positive. As in 628, f(x)={x}(1-{x})/2 supplies the antiderivative of floor. Thus the exact four-center bad mass is
    m(a,b,c) = M(a,b) +
        sum_charts [
          (f((c-q)r-k+T)-f((c-q)l-k+T))/(c-q)
          -(f((c-p)r-j-T)-f((c-p)l-j-T))/(c-p)
        ].
All endpoints are rational. The numerators are periodic in c with period dividing the lcm of the chart endpoint denominators. Each difference of f has absolute value <=1/8, so
    |m-M| <= (#charts)/(4(c-b)).
There are at most 2b open old-order cells (sum of three frequencies 2b), and at most three charts per cell. This gives a universal coarse error 3b/[2(c-b)] while keeping a sharper named count for each pair. In particular M(a,b) is the exact limit as c tends to infinity along ANY residue progression for fixed a,b. It depends only on the reduced ratio of a:b since the map t -> gcd(a,b)t preserves measure.

## 2. Sharp all-ratio bound for M
**Theorem.** M <= 1/98 with equality precisely at reduced ratio 1:2. The sharp second value is 2/441, attained exactly at ratios 1:3 and 2:3.

Let H(u,v) be the length of the permissible split interval on the circle with old points 0,u,v, zero if there is no valid unique long gap. Its average on the full two-torus is exactly 1/343: adjoining an independent fourth point produces the six tetrahedra of 628. For fixed v use reflection to restrict 0<=v<=1/2. Its dependence on u has the following exact descriptions away from exceptional v endpoints:
* For 1/7<v<2/7 there are two ramps, on u in [3/7,v+2/7] and [5/7,v+4/7], with heights u-3/7 and v+4/7-u. Both range from 0 to v-1/7 (one increasing, the other decreasing). The variation on the circle is 4(v-1/7), including the jumps to zero.
* For 3/7<v<1/2 there are two constant pieces: on [v-2/7,2/7] of height v-3/7, and [5/7,v+2/7] of height 4/7-v. Their combined variation is 2/7.
* Else H vanishes except on irrelevant boundary lines. These formulas follow directly by requiring the two unsplit gaps <=2/7 and the long gap <=4/7.
Consequently the integrated circular variation in u equals 2[(2/49)+(1/49)]=6/49.

Reduce gcd(a,b)=1. Condition on {bt}=v: the b equally likely values of {at} are a translated equally spaced grid of b points, because multiplication by a permutes residues mod b. For a periodic function with circular total variation V, the grid average differs from its uniform mean by at most V/(2b). Indeed partition the circle into b intervals centered at each grid point; on either half-cell, integration error is bounded by half the cell width times the variation between its endpoint and the center. Sum over cells, including one-sided jumps. Exceptional v values have zero measure. Integrate the bound to obtain
    |M(a,b)-1/343| <= 3/(49b).
For b>=38 this is strictly sufficient to bound M<2/441. Exact rational clipping over the complete 431 reduced pairs 1<=a<b<38 yields the stated two extremal levels. Equality at (1,2) agrees with 628, and (1,3),(2,3) are related by reflecting the two slow directions. No generic independence of the two slow phases was assumed.

## 3. Correct resonance hierarchy
A sequence of primitive triples with diameter tending to infinity need not equidistribute in T^3. The trivial scaling example is excluded by primitivity, but genuine short integer relations can persist. For any such sequence one may pass to a diagonal subsequence so that each integer character m has eventual relation status m.d=0 or not. The eventual relations are a saturated lattice L: closure under sums and integer division follows from eventual exact zeros. Rank >=2 would confine the sequence eventually to one rational line, contradicting unbounded primitive triples. Hence rank is 0 or 1. The Fourier coefficient of the line measure at m is precisely 1[m.d=0], so by density of trigonometric polynomials the subsequence converges weakly to Haar on the subtorus annihilated by L. The tetrahedral boundary is a union of affine hyperplanes x_i=2/7, x_i=5/7 or x_i-x_j=±2/7 (mod1); none contains the identity point, hence none contains a connected subtorus. Its Haar boundary mass is zero, so the bad occupation converges along that subsequence as well. Rank 0 gives 1/343; rank 1 requires a named plane section. Our exact theorem handles rank-one relations supported on two coordinates, e.g. b*x1-a*x2=0, or by permutation any other pair.

The number of center-compatible relations alone is not a valid statistic: every relation can be multiplied by 4 to obtain compatibility, and every primitive line has two independent relations. Even restricting to primitive compatible vectors does not turn center hits into proportionality, as 627's (1,2,7) shows. The general rank-one section with all three nonzero coefficients is a separate frontier. This result classifies only two-coordinate rank-one limits, not the second maximum among all fixed integer directions.

## Replay and three archive lenses
Run python r629slow.py; 816 exact literal four-gap comparisons through diameter 18 and 431 reduced slow pairs in the complete finite bank.
- [S116l7 chain product / Cassini](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214): the exact neighboring-index identity is a useful model for a small signed remainder surviving after a bulk identity; here we keep the two endpoint corrections instead of fitting a scalar concentration factor. No claim of a Fibonacci prime theorem follows.
- [S1 sector plateau / B2 reciprocity](https://github.com/eliottcassidy2000/math/commit/9e779d7e496c8c997d5b4935fb47a170bd24c1cd): the archived distinction between plateau and correction is literal in the formula M+periodic endpoint terms, and the far-arm estimate uses boundary variation directly.
- [S66 fixed-root sparse pair count](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5483-L5489) likewise distinguishes a named pair and its physical divisibility chart from a global empirical bound.
- [Peer's rational-dependence component factor](https://github.com/eliottcassidy2000/each-problem/commit/2441aa3161f0bcfe7377bbcef518c5283277a49a) separates genuinely independent blocks from internal relations. The exact limit here retains a coupled two-coordinate line but factors the independent fast coordinate.

Next: classify the full rank-one plane slice by the normal vector with three nonzero coordinates; a short relation is a genuine limiting obstruction, not its residue class alone. No unrestricted finite-height or LRC theorem.
