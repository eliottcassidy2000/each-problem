# Degree-16 skew spectral field: exact group, prime factorization types and real/skew intersection

Independent extension of [Euclid's S138 field-degree correction](https://github.com/eliottcassidy2000/each-problem/commit/e7b414897194511284c5a979dc163ac154efc6ce). Write a=7+4√2, b=7−4√2, ab=17, K=Q(√2). Euclid established that the three square classes −7,−a,−b are independent in K, and likewise 7,a,b in K. Hence both splitting fields have degree 16.

## Actual Galois groups and two charts

Let L_-=K(√−7,√−a,√−b) for F_-(x)=x(x²+7)(x⁴+14x²+17), and L_+=K(√7,√a,√b) for the real spectral chart F_+(x)=x(x²−7)(x⁴−14x²+17). In either case the full group over K is the independent three signs C2^3. The nontrivial automorphism of K interchanges a,b, so it lifts to an involution swapping the two corresponding root symbols while fixing the √±7 symbol. This is well-defined because the quadratic generators give the full multiquadratic basis and the indicated images respect their squares. Thus Gal(L_±/Q) ≅ C2 × (C2² ⋊ C2) ≅ C2 × D8, where D8 is the dihedral group of order eight, acting on the four quartic roots. The independent quadratic root sign is the outer C2. The quartic field alone has degree eight, by the same square-class proof.

The two chart fields are NOT identical: L_+ is totally real, whereas L_- has imaginary root generators. Their compositum is L_+(i) (since every imaginary generator is i times its real analogue, and the quotient of the two generators for 7 gives i); degree 32. Thus their intersection has degree 8 by the Galois degree formula. It is exactly K(√(7a),√(7b)), the common real field, since products of two imaginary generators differ from the real products only by sign. The latter two square classes are independent over K: their individual norms have nonsquare 17 part, and their product has rational nonsquare class 17. So the hidden pair-product field has degree 8, not just 2, and is the maximal real subfield of L_-.

## Six exact Frobenius factorization types

For p∉{2,7,17}, the full polynomial F_- is separable mod p (x²+7 against the quartic has resultant a power of 2, and discriminants exclude only the stated primes). Use Legendre symbols:

* If (2/p)=−1, a,b are conjugate in F_(p²). The quartic splits into two irreducible quadratics if (17/p)=+1, and is irreducible of degree four if (17/p)=−1. Indeed −a has norm 17, and it is square in the quadratic finite field exactly when its norm is square; its square roots then have Frobenius orbit of size two or four respectively.
* If (2/p)=+1, choose s²=2 in F_p. The quartic is (x²+7+4s)(x²+7−4s), so the two Legendre symbols of −7±4s give its linear/quadratic factors separately.
* Independently add the x²+7 split/irreducible decision from (−7/p) and the fixed linear x.

The D8 action has 1 element of type 1⁴, 2 of type 1²2, 3 of type 2², 2 of type 4. The independent order-two factor acts on the two extra roots; root zero is fixed. Classical Chebotarev therefore gives the following densities among unramified primes (the same distribution holds for the real chart, though the marked symbol tests differ):

factor degrees | density | exact count p≤20000 (skew chart)
--|--|--
1⁷ | 1/16 | 126
1⁵2 | 3/16 | 438
1³2² | 5/16 | 701
1·2³ | 3/16 | 424
1³4 | 2/16 | 281
1·2·4 | 2/16 | 289

Exact finite verification: 2,259 primes p≤20,000 outside 2,7,17. For each, independently expand F_- = x⁷+21x⁵+115x³+119x and compute gcd(F_-,x^(p^j)−x) by modular polynomial exponentiation for j=1,2,3,4. The gcd degree is Σ_(d|j)d c_d, so recover c_d by Möbius subtraction. Compare all c_d to the Legendre-symbol rules above; zero mismatches. The densities follow from the group, not from approximating this census.

Archive lenses: [S138 original Vieta prime split](https://github.com/eliottcassidy2000/math/commit/36c37e9666b2c6ba0646499c5e7bb7be1de744c4), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The two charts share a literal degree-eight marked intermediate carrier, despite their different real structures. This describes one polynomial; no global tournament Hamilton spectrum, generalized Langlands or Chan–Pak conclusion.
