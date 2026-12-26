# Exact S3/C3 slice monodromy and finite-field fiber histograms

The truncated filename of [Kind-Pasteur S128c97](https://github.com/eliottcassidy2000/math/commit/995362047bdc55e1ec9ebc5d2cef162de45d340f), corresponding to archive record S128c9, contains the independent verification and observed splitting fractions. The [previous explicit simple-root parameterization](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6) gives, for c nonzero and characteristic odd, the exact fiber via simple roots of
```
P(T)=c T^3-2T^2+bT-2a .
```
This note proves the monodromy algebraically (finite histograms alone do not prove it) and refines the whole-field histogram to every named (b,c) panel. No assertion about a different external conjecture follows.

## Generic and exceptional slice

Take any field k of characteristic not 2 and fix b,c in k with c nonzero. P is irreducible over k(a): in k[T,a] it is linear in a with coefficient -2 a unit, so a factor independent of a must be a unit, and Gauss's lemma applies. It is separable since P' is not identically zero. The discriminant is -4L with
```
L=27c²a²-18bca+16a+cb³-b².
```
In characteristic not 2 or 3, as a quadratic in a, its discriminant is exactly 4(4−3bc)^3. Thus if bc!=4/3, it has two distinct zeros and is nonsquare even over the algebraic closure of k in k(a). The irreducible cubic has geometric and arithmetic Galois group S3. This also proves the generic 3-variable fiber polynomial has full S3, without inferring monodromy from sample counts.

If bc=4/3, set T=u+2/(3c). The equation becomes
```
u³ = (2/c)(a-4/(27c²)).
```
The discriminant is -108c²(a-4/(27c²))². Its geometric group is cyclic C3, and its arithmetic group is C3 precisely if -3 is a square in k, S3 otherwise. The one triple root at a=4/(27c²) is not a preimage in the original Keller chart; its root yields w=0. This is the exact cyclic specialization of the generic three-sheet cover, not a second generic cover. In characteristic 3, L is linear in a with nonzero coefficient and there is no cyclic specialization with c!=0. The generic group is S3 even there.

## Exact panel counts over F_q

Let q be odd. For char not 3 and c!=0, depress the cubic by T=u+2/(3c). Write p=b/c−4/(3c²), and let chi be the quadratic character, E=chi(-3). As a ranges over F_q the constant term ranges bijectively. For p!=0, let d=1+chi(-p/3) (0 or 2). Counting only simple roots, let N_j be the number of a values having j preimages under the archived map. Then
```
N3 = (q-E-3d)/6
N1 = (q+E+d)/2
N0 = (q-E)/3
N2 = 0.
```
Proof: ordered equal-value distinct roots satisfy u²+uv+v²=−p. This nonsingular binary norm conic has q−chi(-3) ordered pairs. Remove u=v, u+2v=0, and 2u+v=0 (each has d intersections, no overlaps because p!=0, char!=3). The remaining ordered pairs partition into six per three-distinct-root fiber. There are q−d simple source roots across all constants, giving N1 and then N0. In particular changing d from 0 to 2 leaves exactly the same number of missing targets, decreases triple fibers by one, and increases singleton fibers by one; it does not preserve total simple-source mass.

For p=0, the cube slice has
```
q=1 mod3: N0=(2q+1)/3, N1=0, N3=(q-1)/3
q=2 mod3: N0=1, N1=q-1, N3=0.
```
The zero right-hand side gives a multiple root and is missed in both cases. For each c, p ranges over all F_q as b varies. Exactly one is the cyclic slice and half of the remaining q−1 panels are each of d=0 and d=2.

In characteristic 3, translate T by the unique critical root b/4 to get f(u)=c u³−2u² plus a constant. For unequal u,v with equal f, delta=u−v!=0 determines u+v=c delta²/2 uniquely. There are q−1 ordered pairs; two involve the unique critical root 0 (with 2/c), so remove those. The other distinct pairs come in groups of six. Hence every (b,c) panel with c!=0 has
```
N3=(q-3)/6, N1=(q+1)/2, N0=q/3.
```
At c=0 the separate quadratic plus x=0 branch from the previous full-fiber proof applies. Summing these panels recovers the previous full-field counts.

## Verification and numerical structures

Direct polynomial evaluation, retaining a root only if P'(T)!=0, checked 28 finite fields (24 odd primes 3..97 and extensions 9,27,25,49), 68460 named panels, 4780500 target a-values. Prime extension arithmetic used irreducible x²+1 over F3 and F7, x³−x−1 over F3, and x²+2 over F5. Example q=31: for d=0 the tuple (N0,N1,N3)=(10,16,5), for d=2 it is (10,17,4), while the cyclic panel is (21,0,10). The 16→17 singleton increment is paired to 5→4 triple decrement, exact for a change of critical-root type. The numbers 10 and 21 in the cyclic 31 panel are triangular. They echo the old square-sum and Mersenne torus topics, not a theorem about those subjects.

Three archive bridges: [signed reciprocal/product equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) keeps the exact fibers rather than inferring them from an aggregate; [the exact twin seam](https://github.com/eliottcassidy2000/each-problem/commit/f8638f232cb1def7b77a2ee1fa84adb34ee2760a) similarly distinguishes the physical fixed and paired marks; [odd-order signature criterion](https://github.com/eliottcassidy2000/math/commit/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019) is a useful comparison between actual monodromy and independent cycle-order data. Here the discriminant determines which of two groups acts; scalar finite-field averages alone cannot identify the marked slices.
