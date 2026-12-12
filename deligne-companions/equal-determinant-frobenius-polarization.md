# Same gcd, same determinant, different marked polarization

The [gcd classification](https://github.com/eliottcassidy2000/math/commit/3238b51dbf0c705a5303f2269f040572ecc7e5a3) gives a proposed place to forget the seam in unpolarized homology. It still cannot be forgotten for the polarized object, even if one retains the entire ordinary integral cycle lattice and its determinant.

Take degree bank {8,12}, with edge orbit of length 24 joining the rails by equality modulo 4. Add one eight-edge orbit, i→i+k on the first rail, for k=1 or 3. Both graphs are connected (k generates the residue group modulo 4), and their cycle rank is the exact minimum 1−8−12+24+8=13. The two graphs are isomorphic as ordinary graphs: multiply first-rail labels modulo 8 by 3 and second-rail labels modulo 12 by −1. Both multipliers are 3 modulo 4, and the cross edges are preserved. This isometry need not commute with the +1 Frobenius. The two shifts have the same gcd with 8, so their unpolarized Frobenius lattices are locally isomorphic by the gcd theorem. Here is a certificate that the pairings equipped with Frobenius are not isomorphic.

Use the 23-primary discriminant group of the unit-edge cycle pairing, identified equivariantly with the critical group as in [the discriminant computation](fresh-prime-cycle-discriminant-modules.md). Eliminating the 12 vertices of degree two over Z_23 gives an operator on the augmentation-zero eight-port module:
```
L_k = 2I − F^k − F^(−k) + (3/2)(I − F^4).
```
Only the primitive eighth-root part can contribute 23-torsion: for roots of order 2 or 4 the nonzero multipliers are 4 or 2. On a primitive eighth-root eigenvalue u, the operator is 5−(u^k+u^(−k)). The quantity s=u+u^−1 has s²=2, and u³+u^−3=−s. Over Z_23 the primitive eighth-root block splits into degree-two factors distinguished by s≡+5 or −5 modulo 23. (The residual Frobenius is u↦u^23=u^−1.) Since (5−√2)(5+√2)=23, the 23-primary discriminant is (Z/23)^2 in both cases, but its marked Frobenius polynomial is
```
k=1: X²−5X+1
k=3: X²+5X+1
```
modulo 23. Those factors differ, so a Frobenius-equivariant isometry is impossible.

The same mechanism works on {8,4b} for every odd b>2 at fresh primes ell≥5 dividing (b+2)²−2: after elimination the order-eight sector reads b+2−s versus b+2+s. The CRT can prescribe any exact exponents at finitely many ell admitting a square root of 2 and for which the chosen residue b=−2±√2 is a unit (automatic at ell≥5). Thus the quadratic split directs the discriminant to conjugate labeled sectors while ordinary spectra, Smith counts and unpolarized comparison agree. This is a local graph comparison fixture, not a global companions counterexample.
