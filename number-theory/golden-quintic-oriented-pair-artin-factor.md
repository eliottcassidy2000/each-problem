# Golden quintic: the oriented-pair antisymmetric Artin factor

Corpus C013 (lines 4801–5200) records the F20=Petersen unordered-pair zeta relation. No raw corpus reproduced. Let G=C5 semidirect C4 act on the five affine points of F5. Let E be the quintic point field, L the degree-ten unordered pair field, F the Galois splitting field, K4=F^(C5) the cyclic quartic, and K2 its quadratic subfield. Let W be the four-dimensional nonconstant point permutation representation, chi the faithful character of the C4 quotient. F20 is sharply 2-transitive, so ordered distinct pairs carry its regular representation.

The unordered-pair module from the corpus is U=1+chi²+2W. The ordered-pair module splits into the symmetric and antisymmetric parts for exchanging the two positions. The regular representation is 1+chi+chi²+chi^-1+4W (the four linear characters and single four-dimensional irreducible, by the affine group induction). Subtraction proves
```
A = wedge^2(V5) = chi + chi^-1 + 2W.
```
Thus Artin formalism gives
```
L(s,A) = zeta_F(s)/zeta_L(s)
       = [zeta_K4(s)/zeta_K2(s)] [zeta_E(s)/zeta(s)]².
```
These equalities include ramified local factors because the module decomposition is an actual representation equality and inertia invariants commute with direct sums. Equivalently zeta_F = zeta_K4 (zeta_E/zeta)^4. The symmetric pair observer detects the quadratic character, the oriented antisymmetric observer detects the two conjugate quartic characters; both retain the same two W copies. At an unramified Frobenius g, the local inverse factor on A is det(I-Xg) on the signed pair representation, with a sign precisely when a pair is reversed. This gives an exact arithmetic counterpart of converse-pair marking in tournaments, not an inference of GRH.

As a check, take affine multiplier a=2 (one fixed root and one 4-cycle): W factor 1-X^4, the two quartic characters give 1+X², hence the antisymmetric pair factor (1+X²)(1-X^4)². At multiplier a=-1 (one fixed and two transpositions), W factor (1-X²)² and each quartic character equals -1; A factor (1+X)²(1-X²)^4. Translation by a nonzero element gives (1-X)^2(1+X+X²+X³+X⁴)². The identity case gives (1-X)^10. All factors have degree ten, including their signs. This measures exactly what is lost when quotienting the orientation without keeping signed pair data.
