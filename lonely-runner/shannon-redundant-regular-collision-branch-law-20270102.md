# One redundant phase: exact regular-collision branch classification and nonregular thickness maxima

Source [S86f equality wells](https://github.com/eliottcassidy2000/each-problem/commit/e8753586bd6730063d66fcbef680dfbe655cc569) and [two-sided threshold law](https://app.slack.com/archives/C0CR5PHT4LR/p1798880268560879). Let q>=3, E={e_0=0<e_1<...<e_q=W}, g=gcd(E), G(t)=maximum circular gap of its phase cloud.

**Regular collision theorem.** At a time with a collision and G=1/q, there are exactly q distinct equally spaced phases (one duplicate). Such times exist iff E/g exhausts the q residue classes mod q, with one residue occurring twice. They are precisely t=m/(qg), gcd(m,q)=1, hence g phi(q) times. Same Bezout proof as the source, now with one repetition.

There can be a dense one-sided interval issuing from such a regular collision ONLY when the duplicate pair is the two extreme offsets 0 and W. To see this, on the right side the ordered duplicate marks have lower speed first, higher second. To remain dense all q limiting gaps of length 1/q must shrink (each has nonzero derivative equal to an offset difference); the small splitting gap grows. Consequently the offsets encountered cyclically from the higher duplicate to the lower duplicate must strictly decrease: this forces extremes, and is also sufficient. On the left the analogous cyclic list must strictly increase. At q>=3 an unaffected gap between unique marks has the same nonzero slope on both sides, so both sides cannot be dense.

If the duplicate is 0,W, order the q-1 interior offsets as above. Inward branches exist precisely when for some unit u mod q,
    e_i/g = u i (mod q),  i=1,...,q-1.
Indeed their phase order at m/(qg) is increasing along the offset list if m e_i/g=i mod q, or decreasing if m e_i/g=-i mod q. Thus exactly TWO unit classes m=+/-u^(-1) mod q, each with g lifts, give a one-sided dense branch (one side inward, the other outward); ALL other regular collisions are isolated equality wells. If the arithmetic progression condition fails or the duplicate is not extreme, every regular collision is isolated. The two classes are distinct for q>=3; q=2 allows a two-sided inward collision and is intentionally excluded.

## Quantitative nonregular branch census

Within each collision cell G is the maximum of integer-intercept affine gap functions with nonzero integer slopes of magnitude <=W. Its corners have values of denominator <=2W. Hence if 0<eps<1/(2qW), the entire thickened sublevel is the baseline dense set plus the one-sided extensions of length eps/a at every equality germ with positive outward maximum slope a. This is valid whether the base has positive measure or consists of points. It follows locally from the active affine functions; no critical value or collision with distinct height can enter the epsilon-band. The same argument applies to any number of marks.

Label an outward germ REGULAR-CORE if a deletion of one of the q+1 named phases leaves a regular q-gon (a repeated phase can be deleted); else NONREGULAR. For each anchored subset of [0,14] of size q+1 and q=3..7, compute the exact two thickness coefficients by sorting collision cells and clipping each affine gap constraint at 1/q. When the clip interval is nonempty, its lower endpoint adds 1/a for the maximal-magnitude active lower slope if strictly inside the cell, and its upper endpoint adds 1/a for the maximal active upper slope if strictly inside. If the clip is an isolated point at a cell edge, its other endpoint still contributes its one actual exterior germ; adjacency cells are considered separately. At a boundary t_0, test all q+1 deletions by literal sorted gaps. All computations use grid denominator q*lcm(1,...,14)*2 and coefficient denominator 720720; every clipping endpoint lies on that grid. A second replay directly clips at 1/q+1/(4qW) on denominator 720720*4qW and compares against the first-order formula cellwise.

Results: 9,802 sets, 459644 cell comparisons, zero failures. Regular collision classification: 5926 actual equality collisions, 174 with a one-sided dense branch, 5752 isolated, zero failures against the modular criterion.

The following are maxima of the TOTAL thickness coefficient (one maximizing shape per row; ties not asserted unique):

q | offsets | total coefficient | regular-core | nonregular | number of shapes with nonregular > regular
---|---|---:|---:|---:|---:
3 | 0,1,5,10 | 217/45 | 23/5 | 2/9 | 180
4 | 0,1,3,6,9 | 40/9 | 40/9 | 0/1 | 385
5 | 0,2,3,6,9,12 | 5/1 | 5/1 | 0/1 | 381
6 | 0,1,2,3,4,5,6 | 49/10 | 2/1 | 29/10 | 178
7 | 0,1,2,3,4,5,6,7 | 1243/210 | 137/30 | 142/105 | 140

Thus nonregular branches actually dominate an extremal fixed-width family at q=6: the consecutive seven offsets have coefficient 49/10, with exactly 2 from regular-core and 29/10 from nonregular. At q=3,4,5 the total-thickness maximizing shapes need not be consecutive (unlike the earlier bounded shifted-cover max for a different event).

Maximum nonregular contributions separately:

q | offsets | max nonregular coefficient | number with zero regular but some nonregular
---|---|---:|---:
3 | 0,5,9,14 | 334/105 | 127
4 | 0,4,7,10,14 | 183/70 | 280
5 | 0,3,6,8,11,14 | 7009/2310 | 380
6 | 0,2,3,4,5,6,8 | 63/20 | 141
7 | 0,2,4,6,7,9,11,13 | 17995/9009 | 140

Three archive lenses: [Named role replacement](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973) keeps the actual deleted label, [consecutive-square winding distinction](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24f) separates an ordered branch from a scalar threshold, [Golay boundary resultant](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) motivates the literal endpoint residue test. The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) records these mechanisms. This is fixed-offset geometry and an exact finite width census, not an arbitrary-width extremum or a general Lonely Runner solution.