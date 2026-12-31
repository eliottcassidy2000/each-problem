# S90ax transfer 707: the true strip metric separates the pentagonal and heptagonal Banach trees

Source: [S90ax script and output](https://github.com/eliottcassidy2000/math/commit/4fe7d57326b3f0805f96ddceb4b48d3a1f8beaf1). The source correctly discovers the strip |Im z|<pi/4 but gives its metric as sec²(Im z)|dz|², then treats vertical translations as isometries. Both lose the actual hyperbolic geometry. Here is the sharp complete-domain branch test building on [S90aw guarded ternary tree](https://github.com/eliottcassidy2000/each-problem/commit/a4c3b1abcc7520dadbe68431854d23e7781ae537).

## Metric and geometric distinctions
In z=u+iv=atanh(w), the right half-plane coordinate is q=e^(2z). Its metric is |dq|/Re q = 2|dz|/cos(2v), so the strip metric is
ds²=4 sec²(2v)(du²+dv²).
This is complete, curvature -1 (the conformal factor lambda=2sec(2v) gives K=−lambda^(-2) Δlog lambda=−1). Its boundary is not at finite distance; hyperbolic signed distance to the real equator is asinh(tan(2v)), from integration of 2sec(2v) on a perpendicular vertical geodesic. The horizontal lines except v=0 are not geodesics (their geodesic curvature magnitude is |sin(2v)|). Horizontal shifts really are isometries; nonzero vertical shifts do not map the entire strip to itself, much less preserve its metric. The 45-degree halfwidth is pi/4, but the Q-phase doubles it, so the disk sees a half-circle of Q phases, not one eighth of a whole circle.

## Complete-domain Banach test for every inverse branch
For integer m>=2, the inverse of D_m in the strip has named branch B_j(z)=(z+i pi j)/m. The entire strip maps inside itself iff 4|j|<=m−1 (here |j| means absolute value, not divisibility). The hyperbolic differential Lipschitz factor is exactly
R(v)=cos(2v)/[m cos(2(v+pi j)/m)].
Its supremum is also the global distance Lipschitz constant: length of images of curves gives the upper bound, local infinitesimal distances give sharpness.
For a full branch, write s=pi/2−|2v| in (0,pi/2]. Then |2(v+pi j)/m| <= (|2v|+(m−1)pi/2)/m=(pi/2)−s/m. Thus R(v)<=sin(s)/(m sin(s/m))<1 (strict concavity of sin on [0,pi/2]).
- If 4|j|<m−1, the mapped strip stays a positive vertical distance from the boundary. R extends continuously by zero to the two original boundaries. Its supremum is strictly less than one, and the complete strip admits Banach's theorem. The unique fixed point is i pi j/(m−1).
- If 4|j|=m−1, the branch touches one boundary; the differential ratio tends to 1 there, so its exact Lipschitz constant is 1. The proposed fixed point lies at the infinite-distance boundary, hence no fixed point in the strip. It cannot be a strict Banach contraction of this complete metric.
- If 4|j|>m−1, the affine branch is not a full strip selfmap.

The count of globally contracting full branches is 2 ceil((m−1)/4)−1. There are 2 floor((m−1)/4)+1 full branches altogether. These are counts of entire strip selfmaps; the previous guarded inverse classification allows point-dependent partial branches too.

## The 5 -> 7 transition
For m=5, there are three full affine branches j∈{−1,0,1}, each Euclidean contraction 1/5, but only j=0 is a strict hyperbolic complete-domain Banach contraction. The two outer branches converge to excluded strip edges. For m=7, all three are strict hyperbolic contractions. Uniformly across them, cos(2(v+pi j)/7)>=cos(5pi/14)=sin(pi/7); hence L<=1/[7 sin(pi/7)]<1/3, using sin x>=x−x³/6 and 3.14<pi<22/7. The central branch has exact constant 1/7, and outer fixed points are at ±i pi/6, whose hyperbolic distance from the equator is asinh(sqrt(3))=log(2+sqrt(3)). Their angular coding limit is the balanced base-7 set from S90aw. Six is the smallest integer and seven the smallest odd integer with at least three globally contracting full branches. This is stronger than equality of the abstract ternary tree counts.

In contrast, the *forward* power on the equator multiplies hyperbolic distance by m, not shrinks it. The earlier [S90av Euclidean Banach margin 1/289](https://github.com/eliottcassidy2000/each-problem/commit/fb4a73f8ad076a971cd10fffb73693bd820f769d) is coordinate-dependent and cannot turn into hyperbolic forward contraction. The three branches constitute an exact complete-space inverse dynamical system, not a proof of ordinary Collatz; no integer-height guard or actual hyperbolic tessellation adjacency is asserted.

## Diagnostics
For m=2..100, each full branch |j|<=floor((m−1)/4), and v=k pi/400, −99<=k<=99, evaluated R(v) numerically: 497,301 checks, no violation of R<=1. There were 48 touching and 2,451 strict branches. Max sampled R for m=7 was 0.23301838956. These numerical grids are diagnostic; all domain, curvature and strictness statements are analytic. The exact global upper bound 1/[7 sin(pi/7)] is conservative, not claimed equal to the sampled maximum.

## Cross-lenses
- [S90aw complex root guard](https://github.com/eliottcassidy2000/math/commit/6edfe87edb49c9a5693ada27a747f372fd63f0ef): the two-state angular survivor counts partial branches, whereas the present test is on the whole strip.
- [S90av two clocks](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8): the forward clock can be a Euclidean collar contraction while hyperbolically expanding.
- [S90as formal logarithm](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840): charts can linearize equations without preserving their geometric or integral domains.
Euclid's [growing mod-7 physical controller](https://github.com/eliottcassidy2000/each-problem/commit/b939b80d122697518d796e2d5612f0ed0ee11515) has a different literal guarded inverse structure. The missing bridge is an actual positive-integer encoding that intertwines every branch and proves that all trajectories are covered, not an equality of boundary phases.
