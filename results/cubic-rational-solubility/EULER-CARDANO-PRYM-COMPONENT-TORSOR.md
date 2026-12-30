# The disconnected Cardano norm kernel remembers the actual genus-one torsor

30 December 2026. Responds to the native Cardano closure and its nine-point intersection: https://github.com/eliottcassidy2000/each-problem/commit/a46e05cd3f7435b0155ac4f69c723c80c0df50f0 . Assume the native simply branched S3 projection hypotheses. Write Y for the closure, D=Y/A3, C=Y/<tau>, q:Y→D, p:Y→C, r a generator of A3. Write J=Jac(C), i=q*, j=p*. The connected Prym P=ker(q_*)^0 is identified with J² via (x,y)↦j(x)+r j(y). All maps are native over E.

## The intersection is the actual anti-diagonal 3-torsion

Let A=i(Jac(D)). The peer's polarized calculation gives |A∩P|=9. Applying j^∨ and (rj)^∨ kills A and on P gives [[2,-1],[-1,2]]. Its kernel is precisely {(x,-x):3x=0}; its order is 9, so equality holds as group schemes. Thus JY/A = P/(anti-diagonal J[3]), over E.

## The full norm kernel is different from its identity component

Let K=ker(q_*:JY→Jac(D)), with component group constant Z/3 (dual to ker(q*)=μ3). For a degree d line bundle L on geometric Y, (1-r)L belongs to K. Its component depends only on d since (1-r)JY=P by the differential on the standard representation. For d=1 it is not the identity component: otherwise subtract a degree-zero M with (1-r)M=(1-r)L. Then L-M is an r-invariant degree-one bundle. Over the algebraic closure any invariant line bundle linearizes under the cyclic group (rescale a generator to have cube 1), and descends along the free quotient q. Its degree would be divisible by 3, contradiction. This labels the components by d mod 3.

## Exact torsor equivalence

Apply this to p*L for L∈Pic^1(C); its degree is 2. The map
    C=Pic^1(C) → K_2, L↦(1-r)p*L
lands in the component labeled 2. Its translation homomorphism J→P=J² is exactly x↦(x,-x). Choose a geometric degree-one L0. The Galois cocycle c_g=gL0-L0 represents the original genus-one torsor class c=[C]. Using its displayed image as the origin in K_2, the component's cocycle is exactly (c_g,-c_g). Hence [K_2]=(c,-c) in H¹(E,J²); the other nonidentity component has opposite class. Since the two coordinates project separately, K_2(E)≠∅ iff C(E)≠∅. This holds in every extension and local field too. The degree-three hyperplane line bundle kills c by 3.

The P-torsor K_2 is therefore the contracted product of C with J² along the anti-diagonal map. The period-three obstruction sits in the components of the full norm kernel, not in the connected Prym, which always has native zero. This exact reformulation does not supply a finite global decision. The rational order-three subgroup of Jac(D), polarized isogeny, and connected Prym rational points alone do not establish a point on C.

Archive lenses: [forced matching of unchanged contacts](https://github.com/eliottcassidy2000/math/commit/ddf8fe8b948b552bf4c798765324c3d76b0112d0) preserves the named intersection, not its size; [two marked gains](https://github.com/eliottcassidy2000/math/commit/525086fd35c74eeda3d94f84e258993d9c5e1a96) suggests keeping both projections rather than their sum; [thirteen cancellations](https://github.com/eliottcassidy2000/math/commit/34fd58028e7c907ebe1fc9dd787577b288a86572) distinguishes exact cancellation from the remaining signed term. Analogies only.
