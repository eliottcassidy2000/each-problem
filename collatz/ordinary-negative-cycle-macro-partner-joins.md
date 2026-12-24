# Ordinary Collatz: negative-cycle-centred mixed partners on arbitrarily long 110 ascents

2026-12-24. Extends [the formal negative-one tail partner theorem](https://github.com/eliottcassidy2000/each-problem/commit/5ca45e001410febb6798620498fa0f278beabfa9) beyond the fixed point -1. Any affine macro with a reference fixed point has the same marked-tail collision mechanism. For the actual negative orbit -5 -> -7 -> -10 -> -5 this yields explicit smaller-rival progressions with arbitrarily many rising 110 blocks, including roots in both 0 and 1 modulo3. This bridges the earlier negative-cycle positive test families rather than treating the negative and positive flows as independent.

## 1. General macro-centered partner theorem

For a named ordinary shortcut word U with L steps, J>=1 odd departures, and formal affine fixed point c, write

    U(x)=c+lambda(x-c),  lambda=3^J/2^L.

Let W,V be formal tails of the same length s, with odd counts t,v, satisfying W(c)=V(c). Suppose t-v=J m for an integer m. If positive n has the actual prefix U^a W, with a+m>=0, define

    z=c+2^(L m)(n-c).

When z is an integer and positive, it has the actual prefix U^(a+m) V and

    T^(aL+s)(n) = T^((a+m)L+s)(z).                (1)

Indeed U^a(n)=c+lambda^a(n-c). The P endpoint equals

    W(c)+3^t 2^(-s) lambda^a(n-c).

The Q endpoint has the same constant and multiplier because

    3^v lambda^(a+m) 2^(Lm) = 3^(v+Jm) lambda^a = 3^t lambda^a.

Thus the affine outputs agree. As P is actual, their common value is integer, and the numerator divisibility condition of Q certifies its actual parity address. This does not assume that the formal tails W,V themselves are legal at the reference c. Equation (1) is the resulting physical equality.

If c is a negative integer and m>0, z is a larger positive partner. A legal inverse word taking z to x provides a smaller rival for n whenever x<n. The exact height cutoff is read from its affine formula; unlike the c=-1 case the positive translation may be significant. If m<0 and z is positive integral, (1) itself gives a smaller rival with equal total odd count and shorter length, hence is already detected by the [canonical inverse criterion](https://github.com/eliottcassidy2000/each-problem/commit/ddcfb9936cc45dfff82ee1c61a70c61f7fb5fdba).

## 2. Negative-cycle reference -5 gives a new long-ascent seam

The ordinary shortcut word U=OOE fixes c=-5:

    -5 -> -7 -> -10 -> -5,   lambda=9/8.

Take W=EEEOO, V=EEEEE. Their formal values at -5 coincide:

    W(-5)=V(-5)=-5/32.

Indeed the W rational path after the first three E gives -5/8, after O gives -7/16, after another O gives -5/32. Their odd-count difference is 2=J, so m=1. Therefore for every positive n with actual prefix

    P_a = (OOE)^a EEEOO,

its larger partner z=8n+35 has actual prefix

    (OOE)^(a+1) EEEEE

and they meet after 3a+5 and 3a+8 steps respectively. The affine endpoint identity is especially simple:

    T^(3a+5)(n)+5/32
        = (9/32)(9/8)^a (n+5)
        = T^(3a+8)(8n+35)+5/32.

The start lies on the positive rail of the old negative-cycle 110 shift. The actual P parity address is explicit: write n+5=8^a m. Then U^a is legal since -5 and n agree modulo8^a, and its endpoint is 9^a m-5. The W prefix EEEOO requires that endpoint be 24 mod32 (after three E, two consecutive O require residue -1 mod4). Thus

    9^a m = 29 mod32,

one dyadic class modulo 2^(3a+5). As a varies these classes are disjoint: W begins E instead of the O that begins another U block.

Every forward prefix multiplier of P_a is strictly above 1 for a>=18. The minimum after the long run is the three-even tail (9/8)^a/8, and 9^a>8^(a+1) first holds at a=18. Within each OOE block the prefix multipliers also stay above the initial value. Thus these are literally arbitrarily long multiplier-ascending ordinary paths, not paths with a prior direct affine descent. Their actual additive constants are nonnegative, so every prefix height exceeds its start.

## 3. Two infinite CRT families of smaller rivals

### A. Multiples of three (in fact multiples of nine)

If

    n = 360 mod729,

then 3^6 divides z+1=8n+36. Therefore x=(2/3)^6(z+1)-1 is positive integral, has actual six-consecutive-odd word to z, and equals

    x = (512n+1575)/729.

It is smaller than n whenever n>1575/217, which holds for every positive representative of this congruence. Compose with the partner path in section2:

    T^(3a+5)(n) = T^(3a+14)(x).

The relative affine slope is 512/729<1 and the extra odd count is six. These roots cannot have any direct odd inverse because 3|n. The construction gives genuine smaller rival joins after an arbitrarily long ascent.

### B. Roots 1 modulo3

If

    n = 679 mod2187,

then 3^7 divides 2z+1=16n+71. Let x=(2^7/3^7)(2z+1)-1, which is the actual inverse of the forward word O^7 E at z. Explicitly

    x = (2048n+6901)/2187.

It is positive and smaller whenever n>6901/139, again true for every positive representative of the congruence. Composing yields

    T^(3a+5)(n) = T^(3a+16)(x),

relative slope 2048/2187<1 and seven extra odd steps. No claim is made that these roots lack every other inverse certificate; this is an explicit later join on the other nontrivial ternary root type.

For either A or B, the dyadic P address and the given power-of-three congruence have coprime moduli, so every a>=18 gives a full nonempty arithmetic progression of certified ordinary sources. The union over a has a valid positive natural density inside the corresponding root cylinder: sum the disjoint dyadic classes of density 1/2^(3a+5); the tail a>A is contained in n=-5 mod8^A, of vanishing density. Thus one does not need to interchange arbitrary infinite inverse-word unions with integer densities.

## 4. Arithmetic replay and further negative-cycle centers

The two families were replayed on three CRT lifts each at every a=18,...,40, 138 distinct physical pairs. At a=18 the first examples are:

    P length 59, Q length 68:
    n=99961897329115529211,
    x=70206435435537929983,
    common endpoint=234246130667732284433.

    P length 59, Q length 70:
    n=550754205630392696827,
    x=515749708793344418431,
    common endpoint=1290612173888012098031.

Every individual parity bit was checked, not merely equality of affine coefficients. These enormous valid seeds are arithmetic representatives, never claimed as exceptional trajectories.

A direct generator enumerates an actual parity word P by its coefficient (h,k,C), solves n=-C/3^k mod2^h, and then lifts by the above ternary class. The following pseudocode gives the exact test:

```
for a in [18..40]:
    P = (OOE)^a EEEOO
    h,k,C = affine_numerator(P)
    r = -C * inverse_mod(3^k,2^h) mod 2^h
    for (q,b,pre,fac,inter) in
        [(729,360,O^6,512,1575),
         (2187,679,O^7 E,2048,6901)]:
        n0 = CRT(r mod 2^h, b mod q)
        for n=n0+j*2^h*q, j=0,1,2:
            x=(fac*n+inter)/q
            Q=pre (OOE)^(a+1) EEEEE
            assert each actual forward bit on n is P
            assert each actual forward bit on x is Q
            assert 0<x<n and T^len(P)(n)=T^len(Q)(x)
```

Other rotations of the negative cycle give formal collisions too: centre -7 with U=OEO has W=EEEOEO,V=EEEEEE, both formal value -7/64, odd difference2, partner 8n+49; centre -10 with U=EOO has W=EEEEOO,V=EEEEEE, both -10/64, partner 8n+70. The former starts with a forward O E and the latter with E, so these rotations alone are not useful as initial least-counterexample ascents, but may be useful at a later marked target. The longer negative orbit at -17 has U=OOOOEOOOEEE of length11 and seven odds; formal tail collisions of odd-count difference divisible by 7 would yield a different partner scale. That search remains open here.

## Archive lenses

- [Structured projection-defect probes](https://github.com/eliottcassidy2000/math/commit/5c56c586dadce55caa7464079b6bca3f2a5788dc): distinguish genuine orbit coupling from coincident coarse projection. The shifted macro chart is proved by affine equality AND parity legality.
- [Safe-box clock triage](https://github.com/eliottcassidy2000/math/commit/60366681dc79b2490ad0bfa3745f524eabc36bee): a fixed point alone is diagnostic; the named endpoint congruence is the actionable witness.
- [Base-path-free quotient correction](https://github.com/eliottcassidy2000/math/commit/54927f1a1f4f0c0f5668c2c1ad5791e84a6645e3): remove an unnecessary coordinate convention while preserving the actual shared structure. Here the reference point c replaces the special -1 convention, but the legal word remains essential.

Gauss's [specified-involution even-run expansion](https://github.com/eliottcassidy2000/each-problem/commit/f77f00d5591d69c212ebb28351877f2c2b4b7533) similarly distinguishes literal shared runs from averaging over unrelated symmetry classes. The new negative-cycle seam is a concrete infinite ordinary Collatz certificate, not an assertion that all candidates enter one of these narrow congruence families. Ordinary Collatz remains open.
