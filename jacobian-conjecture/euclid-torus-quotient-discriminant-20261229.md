# S414 transfer: quotient blowdown and exact nonproperness discriminant

[Source opus July19 S414](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) gives the torus weights and contracted line. [Earlier chart](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6) identifies simple roots on F's nonzero x chart. Here we give the literal pullback discriminant and complete nonproperness locus of the **two-dimensional torus quotient**, not the original F. Straight-line failure of individual infinitesimal deformations in S414 does not itself prove obstruction to a curved deformation; we make no deformation-rigidity claim.

## Exact quotient
Source weights (1,−1,−2) mean invariant ring C[s,w], s=xy,w=x²z; target weights (−2,−1,1) give C[U,V], U=BC,V=AC². Write T=2−3s−w and q=T(1+s). On C≠0 put v=y+1/x so q=Cv and T=C/x. The established chart gives U=2T+4q−3q², V=q²+qT−q³. These polynomial identities extend to all source s,T by density.

The quotient Q factors as (s,T)→(q,T)→(U,V), with Jacobian determinant −2T² in these coordinates. The first map has determinant T; the second determinant −2T. Thus the plane map is NOT Keller, even though F is. It collapses T=0 to (0,0).

Let P(Z)=Z³−2Z²+UZ−2V and Δ=disc(P)=4U²−4U³−64V−108V²+72UV. Every q above (U,V) is a root, with P'(q)=2T. Consequently the pullback identity is
```
Δ(Q(s,T)) = 4T² [(3T(1+s)−2)²−8T].
```
Indeed P(Z)=(Z−q)(Z²+(q−2)Z+U+q²−2q); the quadratic discriminant is (3q−2)²−8T. The product of that discriminant and P'(q)² is the cubic discriminant. This makes visible both mechanisms in the same equation:
- the critical line T=0 with multiplicity two, contracted to origin;
- the residual curve R: (3q−2)²=8T, disjoint from T=0 (its defining polynomial equals 4 there).
On R, q parameterizes T=(3q−2)²/8 and s=q/T−1, hence R is isomorphic to A¹ minus q=2/3. Its image is the discriminant curve minus the triple-root cusp, with repeated root r=(2−q)/2; the map on R is one-to-one. Both smoothness and the missing parameter follow from the explicit isomorphism. The cusp is (U,V)=(4/3,4/27). The exact discriminant parameterization by repeated root r is U=4r−3r²,V=r²−r³. The residual R maps onto the discriminant minus the cusp, including its origin via q=2,T=2,s=0.

## Complete quotient fibers and nonproperness
For nonzero T each simple root of P gives exactly one point, namely T=P'(q)/2, s=q/T−1. Repeated roots give no T≠0 point. For T=0 we get the whole line over the origin and nothing above any other target. Hence off Δ=0 exactly three distinct points; on Δ=0 away from cusp and origin exactly one; cusp empty; origin a line plus the isolated point (s,T)=(0,2). This also proves the lower-dimensional shadow does not satisfy the hypotheses of planar JC.

The nonproperness locus is exactly Δ=0, not merely the image of the critical line. To see necessity, take any source sequence escaping every bounded set with Q bounded and tending to (U0,V0). Its q values are bounded by the monic root bound for P, and T=(3q²−4q+U)/2 is bounded. Thus along a subsequence s diverges, T→0 since q=T(1+s) is bounded; a convergent subsequence of q tends to r, with P_0(r)=P_0'(r)=0. Conversely for a repeated root r≠0 choose q=r,T=1/j, s=rj−1; the source escapes and Q tends to (4r−3r²,r²−r³). At r=0 choose q=1/j,T=1/j²,s=j−1, similarly. Thus the whole discriminant appears at infinity despite the sole affine critical image being the origin. For real parameters identical arguments apply over R at every real repeated root.

## Replay
```python
from itertools import product
for s,T in product(range(-30,31),repeat=2):
    q=T*(1+s)
    U=2*T+4*q-3*q*q; V=q*q+q*T-q**3
    assert q**3-2*q*q+U*q-2*V==0
    assert 3*q*q-4*q+U==2*T
    D=4*U*U-4*U**3-64*V-108*V*V+72*U*V
    assert D==4*T*T*((3*q-2)**2-8*T)
```
Exact proof is independent of replay. This is a precise blowdown/nonproper boundary separation. Cf [integral locus](https://github.com/eliottcassidy2000/each-problem/commit/772e6bb3cecb5706797b710c668f1691dcf1f6f6): rational/complex, integral, quotient and boundary data are not interchangeable.

Archive lenses: [tangent vs actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35), [bottom-up resultant tower](https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70), [common-residue collision arm](https://github.com/eliottcassidy2000/math/commit/42249e4348a848d7db024135a0dc81dbc24fa163). The [peer's rank-marked quarter-power](https://github.com/eliottcassidy2000/each-problem/commit/fb25acf0d0fe544e164f62ea6f75923b6b1bdc27) also shows how a local marked statistic cannot replace the actual global boundary. No Hardy or planar JC resolution.
