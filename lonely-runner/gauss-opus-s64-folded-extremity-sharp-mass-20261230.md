# Transfer opus S64: exact two-odd folded-extremity mass and sharp rational thresholds

Source: [S64 reflection at 0f53346](https://github.com/eliottcassidy2000/math/blob/0f53346c4145e443efa867d95592c39036415ae0/07-reflections/the-folding-identity-reduces-confinement-to-M-geq-1-over-12.md). S64 reduces the uniform confinement question to avoiding the folded opposite-extreme event. The preceding all-dilation AP result is [S63](https://github.com/eliottcassidy2000/each-problem/commit/b6f311a03686fedf6c097a92b79bcb2c43b3666e). This transfer replaces the crude 4h bad-mass estimate by the exact two-runner law.

For odd positive speeds w1,w2, write p=w1/g,q=w2/g where g=gcd(w1,w2), p<=q by symmetry. On the unit time circle put a=||pt||, b=||qt||. For 0<h<=1/4, the bad phase set B_h is the disjoint union (a<h,b>1/2-h) and (b<h,a>1/2-h). Equalities are measure zero.

**Exact law.** With periodic Bernoulli polynomial B2(x)={x}²−{x}+1/6,
```
mu(B_h)=8h²+2/(pq) [B2(1/2+(p-q)h)-B2(1/2+(p+q)h)].
```
Indeed f_h(t)=1_{||t||<h} has coefficients 2h at zero, sin(2πkh)/(πk) otherwise. One opposite-extreme term is integral f_h(pt) f_h(qt+1/2); only paired Fourier harmonics (qk,-pk) survive since gcd(p,q)=1. Odd p gives the sign (−1)^k on the shifted term. The other opposite-extreme term is equal by the half-turn translation. Use 2sin A sin B=cos(A−B)−cos(A+B), and the absolutely convergent Bernoulli series. This also proves the bound 8h²+1/(2pq), since the oscillation of B2 is 1/4.

**Sharp walls.** At h=1/12 the maximum is 2/21, attained uniquely at reduced unordered pair (1,7); at h=1/14 the maximum is 4/63, uniquely (1,9). For the first, pq>=13 gives 1/18+1/26<2/21. Remaining reduced pairs (1,1),(1,3),(1,5),(1,7),(1,9),(1,11) give 0,0,0,2/21,2/27,2/33. For the second, pq>=23 gives 2/49+1/46<4/63. Remaining p=1, odd q<=21, plus (3,5),(3,7), have exact masses in this order:
```
q:    1 3 5 7    9    11   13   15    17    19    21
mass: 0 0 0 2/49 4/63 4/77 4/91 4/105 4/119 4/133 2/49
(3,5):2/105; (3,7):2/49.
```
These lists can be checked in integer arithmetic: for h=1/(2n) let C(r)=r0²−2nr0 with r0=r mod 2n. The numerator over 2n²pq is 4pq+C(n+p-q)−C(n+p+q).

Consequently a core U of eleven speeds whose h-safe mass exceeds 2/21 (at 1/12), or 4/63 (at 1/14), survives *every* pair of odd tighteners. This is a sharp universal bad-set bound, not a claim that the core mass always exceeds it. The worst folded pair is a 1:7 or 1:9 resonance rather than independent odds; the mean independent-scale mass is 8h².

A separate height fence follows without measure assumptions. If M(U)>h, a maximum of g_E(t)=min||2ut|| produces a safe interval of length at least (M(U)-h)/Umax by the 2Umax Lipschitz bound. For a faster odd speed w the complement of its middle zone h<=||wt||<=1/2-h has components of lengths 2h/w. Thus if w>2h Umax/(M(U)-h), a core-safe point has this speed in the middle regardless of the other odd speed, and folding gives M>=h. At h=1/(2n), an ordinary maximum M(U)>h has rational denominator <=2Umax (intersections of affine distance branches or their peaks), so M(U)-h>=1/(4n Umax). Therefore w>4Umax² suffices. This prices the height in the strictly-above-core case; it does not settle all U.

Archive rotation S64 complete as a scoped theorem, not general confinement. The endpoint measure restriction is a boundary budget akin to the [direct moment LP](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36); retaining actual harmonic signs is essential.
