# Full arithmetic fibers of the Alpöge–Fable map

Transfer 515, index 4226: [Death-star S59m](https://github.com/eliottcassidy2000/math/commit/120a30325ba920df47738bfab5c7eb722762d3d3) recorded the independently verified characteristic-zero determinant and three-point collision, a Weyl-algebra lift, finite-prime observations, and paired dyadic inverse coefficients through degree 12. The public map and determinant are independently available in [Lean verification](https://github.com/sebmellen/jacobian-counterexample); [Zihan Zhang's paper](https://zzhang-iu.github.io/papers/direct-consequences-jacobian/index.html) identifies the July 2026 provenance. The full cubic-coordinate calculation below is elementary; the new transfers are the exact finite-field histogram including characteristic 2, the prime-power lifting formula, and all-depth inverse coefficient pairs. No claim on the remaining dimension-two conjecture.

Write u=1+xy and

    a = u^3 z + y^2 u(4+3xy)
    b = y+3xu^2z+3xy^2(4+3xy)
    c = 2x-3x²y-x³z.

On x≠0 let w=1/x, T=y+w. Direct substitution (over every field, including characteristics 2 and 3) gives

    a = T²+Tw-cT³,
    b = 2w+4T-3cT².

Indeed x²a=u[(1+xy)²(2-3xy)+(xy)²(4+3xy)]-u³c/x=u(2+xy)-u³c/x. Similarly xb=6+4xy-3u²c/x. On x=0, (a,b,c)=(z+4y²,y,0).

These identities also prove det JF=-2 without a symbolic system: the map (x,y,z)→(w,T,c) has determinant x, and (w,T,c)→(a,b,c) has determinant -2w. Their product is -2 on a dense open set hence identically. The ordinary polynomial determinant was independently expanded over the integers in this session as well.

## Odd characteristic: simple roots, not all roots

For 2 invertible, eliminate w to obtain

    P(T)=c T³-2T²+bT-2a=0,  w=P'(T)/2.

Every simple root gives exactly one preimage on x≠0: x=2/P'(T), y=T-w, z=(2x-3x²y-c)/x³. Multiple roots are *not* preimages; they correspond to w=0. For c=0 include the one x=0 point (0,b,a−4b²). This completely classifies the fibers over any field of characteristic not 2, with the usual count of roots in that field.

Over an algebraically closed such field, the missing locus of the map in characteristic zero is exactly the triple-root curve c≠0, b=4/(3c), a=4/(27c²). On the discriminant surface away from the triple-root curve there is one preimage; off it there are three. The same assertion holds over algebraically closed characteristic not 2 or 3; in characteristic 3 the triple-root equation is impossible for c≠0 because the quadratic coefficient -2 is nonzero. The discriminant divided by 4 is b²−cb³−16a−27c²a²+18abc; at c=0 it reduces to the quadratic discriminant b²−16a. This is a description of the fibers, not a claim about all polynomial maps.

For finite F_q of odd characteristic, let N_j count target triples having exactly j preimages. Only j=0,1,3 occur. For c=0, each b admits (q−1)/2 distinct a for which the quadratic has two simple roots, and the fixed point gives the third: q(q−1)/2 triple fibers. For each c≠0, an ordered triple of distinct roots must sum to 2/c. Among q² choices of the first two roots, excluding the three pair-equality lines gives q²−3q+2 in characteristic not 3 since all three lines intersect in the unique triple root. In characteristic 3 these lines are pairwise disjoint, giving q²−3q. Divide by 6. Thus

    N3 = (q−1)(q²+2)/6  if char ≠ 2,3,
    N3 = q²(q−1)/6      if char = 3,
    N0 = 2 N3, N1 = q³−3 N3.

The last two identities are conservation of source and target cardinalities. This upgrades the archive's observed 1/6,1/2,1/3 limits to exact formulas for every odd prime power. The exceptional prime 3 loses precisely (q−1)/3 triple fibers from the generic-characteristic formula.

For targets modulo p^h at any odd prime p, every preimage mod p lifts uniquely to a preimage of the given lifted target by the linear Hensel step with determinant -2 a unit. Consequently multiply each histogram count over F_p by p^{3(h−1)}. This counts actual preimages in (Z/p^h)^3, rather than confusing that ring with F_(p^h).

## Characteristic two: literal Mersenne fibers

In F_q, q=2^r, the formulas become b=cT², a=T²+Tw+cT³, with w nonzero on x≠0. Squares have unique roots. There are four cases.

* c,b nonzero: T is fixed and nonzero, and exactly one a gives w=0. Hence (q−1)^3 singleton targets and (q−1)^2 missed targets.
* c≠0,b=0: T=0, so a=0 gives q−1 preimages, every other a gives zero.
* c=0,b≠0: only the x=0 branch, q(q−1) singleton targets.
* c=b=0: for a≠0 there are q−2 nonzero T with w≠0, plus x=0, giving q−1. At a=0 all q−1 nonzero T work, T=0 allows all q−1 nonzero w, and x=0 supplies one more: 2q−1.

Written as contributions (add bins if q=2):

    N0 = 2(q−1)^2
    N1 = (q−1)^3 + q(q−1)
    N_(q−1) = 2(q−1)
    N_(2q−1) = 1.

For q=4,8,16,32 that unique exceptional target has 7,15,31,63 preimages. It is the literal origin, not a typical fiber. The preceding bin has 3,7,15,31 — actual Mersenne ladder under field extension. The result is in finite fields; no analogous mod-2^h uniform Hensel statement is asserted.

## Independent replay

Direct field evaluation, not the root formulas, checked 22 finite fields including F_4,F_8,F_16,F_32,F_9,F_27,F_25; 458,531 input triples. Example counts:
- q=2: N_0=2, N_1=5, N_3=1
- q=3: N_0=6, N_1=18, N_3=3
- q=5: N_0=36, N_1=71, N_3=18
- q=7: N_0=102, N_1=190, N_3=51
- q=11: N_0=410, N_1=716, N_3=205
- q=13: N_0=684, N_1=1171, N_3=342
- q=17: N_0=1552, N_1=2585, N_3=776
- q=19: N_0=2178, N_1=3592, N_3=1089
- q=23: N_0=3894, N_1=6326, N_3=1947
- q=29: N_0=7868, N_1=12587, N_3=3934
- q=31: N_0=9630, N_1=15346, N_3=4815
- q=37: N_0=16452, N_1=25975, N_3=8226
- q=41: N_0=22440, N_1=35261, N_3=11220
- q=43: N_0=25914, N_1=40636, N_3=12957
- q=47: N_0=33902, N_1=52970, N_3=16951
- q=4: N_0=18, N_1=39, N_3=6, N_7=1
- q=8: N_0=98, N_1=399, N_7=14, N_15=1
- q=16: N_0=450, N_1=3615, N_15=30, N_31=1
- q=32: N_0=1922, N_1=30783, N_31=62, N_63=1
- q=9: N_0=216, N_1=405, N_3=108
- q=27: N_0=6318, N_1=10206, N_3=3159
- q=25: N_0=5016, N_1=8101, N_3=2508

Reproduce in Sage:
```python
from collections import Counter
for q in [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,4,8,16,32,9,27,25]:
 K=GF(q); hist=Counter()
 for x in K:
  for y in K:
   for z in K:
    u=1+x*y
    a=u^3*z+y^2*u*(4+3*x*y)
    b=y+3*x*u^2*z+3*x*y^2*(4+3*x*y)
    c=2*x-3*x^2*y-x^3*z
    hist[(a,b,c)]+=1
 out=Counter(hist.values()); out[0]=q^3-len(hist)
 pred=Counter()
 if K.characteristic()==2:
  for j,v in [(0,2*(q-1)^2),(1,(q-1)^3+q*(q-1)),(q-1,2*(q-1)),(2*q-1,1)]:
   pred[j]+=v
 else:
  t=(q-1)*(q^2+(0 if K.characteristic()==3 else 2))//6
  pred.update({0:2*t,1:q^3-3*t,3:t})
 assert out==pred
```

The cubic field-degree 3 of the source map also follows directly from the generic simple-root chart. The exact histogram is consistent with S3 splitting behavior, but does not claim a random finite-field histogram proves monodromy. The independent Weyl embedding follows from determinant-unit inverse Jacobian; the three-point collision shows X1 is outside its image by applying any normal-ordered polynomial differential operator in the image to the constant 1 (the colliding points have different x coordinates). This corrects any ambiguous inference that failure of one of three coordinate memberships automatically means X1 fails.
