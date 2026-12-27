# Transfer 632/5047: exact rectangle run census and the D>=3P bound

Source [S128c83 / THM-1211](https://github.com/eliottcassidy2000/math/commit/fcd67a9215a0b35d71dbc63182835bf3aa77bec7) corrects the bad-region geometry and volume, independently in line with transfer [628](https://github.com/eliottcassidy2000/each-problem/commit/7fd70319fb09ac985589d7a3fc00a3f00d5e1202), and leaves the counted-run inequality D>=3P open. Here prove it for the whole rectangle stratum (a,b,a+b), including every minimal one-slow witness (1,D-1,D), with a closed-form count and equality classification. The fixed threshold global *measure* theorem is already [626](https://github.com/eliottcassidy2000/each-problem/commit/8fc52c34a8a6767f70da0627bfb7f1070b4a020d), independent of the counted-run route.

## 1. General mirror pairing and run length
For distinct positive offsets a<b<c, let B(t) mean largest gap of {0,at,bt,ct} at most 2/7; a run is a connected component of positive length in the closed bad set. Points 0 and 1/2 are not bad because their orbit has at most two distinct centers. Reflection t->1-t preserves gaps, and consequently pairs all runs, with none fixed. Thus there are exactly 2P positive-length runs for some integer P. This proves the observed parity, not just on the source's finite grid. At any collision there are at most three distinct centers, so the largest gap is >=1/3. No bad run crosses a collision; its order of the three named points and their wrapping integers are fixed. Each ordered coordinate of the simplex has extent exactly 1/7, and the coordinate for frequency c moves with slope c, hence every run has length <=1/(7c). These are the earlier archive run-length and symmetry claims, stated with the positive-length component convention; isolated tangent points carry zero measure.

## 2. Four triangle components on the rectangle phase torus
Let gcd(a,b)=1 and 0<a<b, c=a+b. In the two-torus phases x={at},y={bt}, the four centers are {0,x,y,x+y} mod1. Negating either x or y translates the underlying center set, so fold to x'=||x|| and y'=||y|| and put u=min(x',y'), v=max(x',y'). The gaps are u,u,v-u,1-u-v. The condition is exactly u<=2/7 and u+v>=5/7 (and v-u<=2/7 follows since v<=1/2). Unfold the larger norm across its symmetry axis at 1/2. One triangle in the original x,y torus has vertices
    A=(3/14,1/2), B=(2/7,3/7), C=(2/7,4/7).
Its partners are obtained by simultaneous reflection and swapping coordinates (four disjoint triangles in total). This is the same triangle used independently for exact mass in the peer's top-plane result. Here we count lattice fibers rather than their length.

The line geodesic is exactly b x-a y=integer, since coprime a,b guarantee surjectivity onto that kernel and injectivity of t mod1. For each of the four triangles, a nontrivial intersection component corresponds bijectively to an integer strictly between the minimum and maximum of the linear functional b x-a y on its vertices. Indeed no edge is constant for this functional when 0<a<b, so extreme level sets hit only a vertex; every other integral level in its range has a connected segment of positive length. The triangle components are disjoint and lie away from torus seams, so these counts add exactly. Reflection preserves each count.

Write N(l,r)=ceil(r)-floor(l)-1, truncated below by zero: number of integers strictly between l and r. The two non-reflected triangles have projection ranges respectively
    I1 = ((3b-7a)/14, (2b-3a)/7),
    I2 = ((3b-2a)/7, (4b-2a)/7).
For the first triangle the differences from A to B and C are (a+b)/14 and (b-a)/14. For the swapped triangle B and C give the two extremes, with width b/7. Therefore the exact count of positive-length runs is
    2P = 2 [ N(I1) + N(I2) ].
For nonprimitive offsets divide by their gcd first and multiply the resulting count by the gcd (time rescaling repeats runs).

The same argument holds for any T in (1/4,1/3): use A=(1/2-T,1/2), B=(T,1-2T), C=(T,2T). Compute the min/max of the same functional on these three vertices and on the swapped vertices. The projection widths are (a+b)(4T-1)/2 and b(4T-1) respectively. Thus the formula is an exact run-count functional over the entire simplex threshold interval, not a discretization of time.

## 3. Sharp count bound on the entire rectangle family
At T=2/7, N(l,r)<=r-l+1, so
    P <= (a+3b)/14+2 <= 3c/14+2.
For c>=17, the right hand side is strictly below c/3. The 39 primitive pair representatives of c<17 are checked by the displayed integer count: 3P<=c in all cases and equality occurs only at (a,b)=(1,2). This proves D>=3P for every rectangle, with equality only on the AP dilation family. Combining with the universal single-run length gives the same 2/21 measure bound in this entire stratum. On the one-slow family a=1,b=D-1, P is given by the exact formula; P/D tends to 3/14, substantially below 1/3, so large members are not asymptotically tight in run-count density.

## 4. Metric caution for the archived simplex
The barycenter has all four slacks equal to 1/28, and is the incenter in the Euclidean metric inherited from the four gap coordinates with fixed sum. In the ordinary Euclidean phase coordinates (x1,x2,x3), the four constraint normal lengths are 1,sqrt(2),sqrt(2),1. The inscribed ball radius is instead (1/7)/(2+2sqrt(2))=(sqrt(2)-1)/14, achieved by slacks proportional to those lengths. Its phase center is (2/7-r,1/2,1-2/7+r), not the quarter barycenter. This is consistent with the exact sup-coordinate inradius 1/56 in 628. The volume identity does not imply the same inradius in different metrics.

## Replay and archive lenses
Run python r632runs.py. Rational integer projection count is independently compared against literal four-phase clipping for all coprime 1<=a<b<=50, and the small finite bank plus strict large bound certifies the all-height rectangle claim.
- [S75 residue pinning at 13](https://github.com/eliottcassidy2000/math/commit/ac0762d1705cc602c76ac41fa96183ebe1026599): its named residue bijection closes counting only after the carrier is fixed. Here a unimodular two-coordinate carrier establishes one segment per integer projection.
- [S5 spectral reframe boundary](https://github.com/eliottcassidy2000/math/commit/cc7f78e3aaf5ec64c050f5240d712df295f54af5): the first disjoint-cycle contribution separates a named support count from scalar traces. Here full component count is distinct from total occupied length.
- [S76 geometry/degeneracy atlas](https://github.com/eliottcassidy2000/math/commit/f877a3842d2d5ae6a7d4209f86ce22f2a5060ed4): reifying an object in its moduli space makes its degeneracy explicit. The unfolded rectangle produces a named four-triangle carrier, but the general triple has a different 3D carrier and cannot be counted the same way.
- [Peer's exact four finite top-plane levels](https://github.com/eliottcassidy2000/each-problem/commit/5b417ea37900291942543fbf75c0d3150cb457a5): uses the same four triangles but samples their *triangular density* on integral q. Our count is the support count of that density, and now proves the archived run-count claim on the full top-plane family.

The global run count for nonrectangles remains open here, even though 626 settles the global measure ceiling through a separate resonance bank. No unrestricted four-comb or LRC theorem.
