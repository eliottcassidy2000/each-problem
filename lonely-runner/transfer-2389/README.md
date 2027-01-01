# Transfer 2389 — the S7 counterexample is not stable under genuine two-track affine inflation

Actual source: [mac-mini June 21 S7](https://github.com/eliottcassidy2000/math/commit/350ff7176f2540a3e32a96ab0b017f36296c16cf), [literal census code](https://github.com/eliottcassidy2000/math/blob/350ff7176f2540a3e32a96ab0b017f36296c16cf/04-computation/lrc14_threadA_slackfloor_verdict_macmini_0621s7.py). The source correctly disproves the Q-floor at k=12, but its random hunt does not establish a width bound. [Transfer 2378](https://github.com/eliottcassidy2000/each-problem/commit/c9a50d58caec58476d7d26ed6b093ca96bf44e89) already refutes the finite-width extrapolation, and handles consecutive binary tracks. Here we treat every marked split of the actual nonconsecutive S7 counterexample at every integer inflation height.

Let E={0,2,4,6,8,9,10,11,12,14,16,18}. Split E into B and A, with 0 in B and each group of size at least 2, and put E_d=dB ∪ (dA+1), d≥2. Let p0 be the Lebesgue mass where the seven sectors floor(7 e x) mod 7, e in E_d, cover all seven (0 is the anchor). The comparison Q(11)=14873/24696, the decorrelated single-far boundary of the anchored consecutive 11-set, follows from its full-cover mass plus one-seventh of its one-miss mass.

**Theorem.** All 2035 marked splits give genuinely wide E_d at every d≥2. Their sharp global p0 maximum is 1163479/2028600, at d=5 and A={9,11}, unique as a marked parameter (not an assertion about arbitrary wide sets). This is strictly below Q(11). The original unsplit E has p0=238949/388080>Q(11), so the over-Q effect is destroyed by every such inflation, at every height. In the common-shift frozen limit the unique maximizing split is also A={9,11}, value 14085881/24893568.

## 1. An exact quadratic-order shear correction for arbitrary finite marked integer tracks

This argument works for any finite E of nonnegative integers with 0 in B and all a in A positive, not just the source founder. For slow y in [0,1], define F(y,z) to be the indicator of complete sector coverage by the phases b y (b in B) and a y+z (a in A), modulo 1. Define Phi=integral F(y,z) dz dy. Partition x=(j+y)/d for j=0,...,d−1. Then p0(E_d) is exactly integral_y (1/d) Σ_j F(y,(j+y)/d). The boundary of F is a finite arrangement: vertical walls y=j/(7b), and moving walls z=j/7−a y mod 1. Their crossings are y=j/(7(a−a')). The common grid of all positive differences and labels gives a piecewise-affine strip chart. Its successful z intervals are finite unions of circular arcs.

On a slow cell [u,v], let a success interval have endpoints L(y),R(y), lifts of affine walls. Away from null endpoints its grid count divided by d differs from its length by (frac(dL−y)−frac(dR−y))/d. Cut wrap intervals at 0,1: their artificial endpoint terms cancel because frac(d−y)=frac(−y). Write G(t)=(frac(t)^2−frac(t))/2; G is continuous periodic, oscillation 1/8, and derivative frac(t)−1/2 a.e. For real endpoints L,R on genuine wall a, the slope of dL−y is −(da+1), never zero. Thus the exact signed correction on each cell is the sum, with the left/right signs, of

    [G(dL(v)−v)−G(dL(u)−u)] / [−d(da+1)].

Here L means the corresponding endpoint function, and right endpoints enter with the opposite sign. This is the shear analogue of the [coherent far seam](https://github.com/eliottcassidy2000/each-problem/commit/6ad36e2862ef4bfe33274e242ff1c1377408c4e6), but gains a second power of d because every moving wall has nonzero slope. In particular let c(y) be the number of proper circular success interval components (take 0 when the whole circle succeeds). If H=integral c(y)dy and T is the sum over all slow cells of 1/a for each genuine transition endpoint on wall a, then

    |p0(E_d)−Phi| ≤ min(H/d, T/(8d²)).

The first bound is one grid-point discrepancy per circular component after choosing a lifted interval. The second is the primitive oscillation bound separately for every transition, since da+1≥da. They hold for every integer d≥1, whether or not E_d contains distinct labels. The exact seam is periodic in d in its numerators on rational cell boundaries and can be used instead of the bound. It is not an independence assumption.

## 2. All source splits are genuinely wide

After one deletion, both tracks still occur. The gcd g of all differences is coprime to d, from a cross-track difference d(e−f)±1. Within each track, g therefore divides all original e differences. One of the two remaining groups contains at least 6 of the 11 labels in [0,18], so g≤3. If g=3, each track consists of a single residue class mod 3, but all three residue classes are still present after any deletion from this E (original sizes 5,3,4): contradiction. Thus g≤2; if d is even then g is odd, hence g=1. Every deletion has span at least 16d−1. For d=2 the normalized span is at least 31, and for d≥3 it is at least (16d−1)/2>14. The parent itself also has normalized span>14: its gcd divides each deletion gcd, and its span is larger. This checks the source's actual every-deletion definition even when deleting the anchor.

## 3. Exact frozen census

The common slow grid uses D=7 lcm(1,...,18)=85765680, 714 open cells; at each midpoint y=(u+v)/2 the moving walls on the doubled grid have coordinates j/7−a y mod 1. All pairwise differences are enclosed, so event ordering is constant in a cell. For each of 2035 splits, sum (v−u) times the successful doubled-grid interval lengths; divide by 2 D². Cell masses are integral, outer sum BigInt. Count genuine transitions by comparing the exact success mask on consecutive z intervals, including the circular join; also record H as the weighted half-count and T as the sum of reciprocal moving labels at transition endpoints. Both are rational from integer counts. The unique maximizing frozen split in the entire bank is mask160 (A={9,11}).

|Shifted count r|A at best frozen row|Phi_max|
|---:|---|---:|
|2|9,11|14085881/24893568|
|3|9,11,18|72949577/138297600|
|4|9,11,16,18|1250171/2469600|
|5|9,11,14,16,18|4426129/9878400|
|6|9,11,12,14,16,18|4005289/9878400|
|7|6,8,10,12,14,16,18|16152461/38419920|
|8|4,6,8,10,12,14,16,18|11867123/26893944|
|9|2,4,6,8,10,12,14,16,18|7489271/15367968|
|10|4,6,8,9,10,11,12,14,16,18|123899/246960|

## 4. All-height exact certification

The standalone [replay.js](https://github.com/eliottcassidy2000/each-problem/blob/18fea6cc65e92187f41a6a536b164e18a5f358c1/lonely-runner/transfer-2389/replay.js) executes the same finite calculations. For d=2,...,15 all 2035 masks are independently checked against the literal physical walls for all d e and d e+1. Each open wall interval has exact occupancy, read at its rational midpoint. To avoid unnecessarily large common denominators, its measure is rounded DOWN and UP at scale 10^12 using integer quotients. Summing these interval bounds is an exact certificate; no floating tolerance is used. The unique largest row at each d is mask160. At d=5 its lower bound is 573537906366/10^12, strictly higher than every other row at all these heights (including all competing masks at d=5 via interval separation). The exact rational direct integration for d=5 is 1163479/2028600.

For all later heights use the two bounds in section 1, retaining only rows whose upper bound can reach that fixed lower bound. At d=16 there are 277 candidates; at d=43 exactly one; at d=44 none. Because both error bounds decrease, none can ever reappear. For d16...43, 1417 retained rows were checked against literal physical walls with exact integer upper rounding. All upper sums are strictly smaller than the incumbent lower bound. Together there were 29907 direct shape-height comparisons on 1151990 distinct wall intervals across the physical d banks, plus the 2035 exact frozen rows. The largest upper bound on the retained tail rows is 566430949794/10^12 (d=17).

This is an all-height classification of a specific two-track family of genuinely wide sets, not a rescue of the false global slack-floor claim. In particular the finite source's even-AP/odd-bridge explanation has a precise failure under a new scale: the odd-bridge split is still the best among these inflations, but its attainable mass loses the original excess. The more general seam bound gives a finite compiler for each fixed nonzero moving-track shape, including nonconsecutive shapes.
