# Beyond S74: the balanced (2,3) factorization also fails to produce affine 5-space

The [S74 explicit correction](https://github.com/eliottcassidy2000/each-problem/commit/c9538d09355b6f659ce5a369c6f87d6c258112bd) concerns one marked root. A tempting generalization is to choose an unordered quadratic factor and a complementary cubic factor, then forget the factorization:
   P²×P³ -> P⁵, (P,Q) -> P Q.
Deleting their resultant and one coefficient hyperplane gives a finite-to-one étale map onto an open image in affine five-space. The two boundary classes are (3,2),(1,1), determinant 1, so the one-root class-group obstruction vanishes! Choosing a middle coefficient also passes Euler characteristic. Nevertheless the source is not affine five-space. The failure has a literal finite-field detection, independent of unproved JC dimension two.

## General two-factor test
For degrees a,b >=1, resultant divisor is irreducible of bidegree (b,a): its incidence parametrization chooses the common root then the two residual factors. For an interior monomial coefficient k of the product, the other deleted divisor has bidegree (1,1) and is irreducible (bilinear rank>=2). The localization quotient is Cl=Z²/<(b,a),(1,1)>, which is Z/|b−a| if a≠b and otherwise Z. Thus the only balanced factor sizes not immediately excluded are consecutive. The G_m action scaling Y fixes just monomial forms; their factors must be coprime, hence respectively pure X and pure Y powers in either orientation. The source fixed-point count is [k=a]+[k=b]. Euler characteristic with compact supports equals that count. For a=2,b=3, the middle coefficient k=2 or 3 therefore passes both necessary tests (Cl=0, Euler=1). It still fails a finer test.

## Exact point-count for the middle coefficient

Let q be any odd prime power. Choose k=2 (reflection handles k=3), and U the open source where the resultant is nonzero and [X³Y²]P Q≠0. Then
  #U(F_q)=q⁵−q³+q².
In particular the equality required for affine five-space fails at every odd residue size.

Proof: count projective pairs with nonzero value of the coefficient bilinear form, and use inclusion-exclusion for their common homogeneous divisors. If a coefficient functional after taking out a prescribed common divisor D has bilinear rank r on remaining degrees a',b', its nonzero projective-pair count is
  V(r;a',b')=(q^(a'+1)−q^(a'+1−r)) q^b'/(q−1)
          =q^(a'+b'+1−r)(q^r−1)/(q−1).
This is simply the count of nonzero row functionals and their nonvanishing evaluations, divided by the two projective scalars. For a prescribed homogeneous squarefree divisor D of degree j, use Moore/Möbius inclusion-exclusion with sign (−1)^#closed-prime-factors. Its common-divisor test replaces P,Q by D P',D Q'. Because a=2 only j=0,1,2 contribute.

- j=0: matrix for coefficient index 2 has rank3; the count is V(3;2,3)=q⁵+q⁴+q³.
- j=1: D=uX+vY. The 2×3 matrix for [X³Y²]D² P'Q' is [[v²,2uv,u²],[2uv,u²,0]]. If u≠0 rank2 (q projective lines); if u=0 rank1 (one). The Möbius contribution is −q(q³+q²)−q³=−q⁴−2q³.
- j=2: D=uX²+vXY+wY². The remaining 1×2 row is (v²+2uw,2uv). In odd characteristic it vanishes only at D=X² or Y² up to scaling, which are nonsquarefree and receive zero Möbius weight. Every squarefree D therefore contributes V(1;0,1)=q with its Möbius sign. The degree-2 total homogeneous divisor Möbius weight is q, from the elementary reciprocal zeta series of P¹, (1−z)(1−qz), or direct counting of split pairs minus irreducible degree-two points. Hence this contribution is q².

Adding the three terms gives the formula. The point-count proof is valid over every odd finite field, not only prime fields.

If this U over C were isomorphic to affine five-space, choose finitely many algebraic coordinate formulas for an isomorphism and its inverse. The equations asserting the identities descend to a finite-type ring over Z[1/2], after clearing denominators. Specialize at a closed point of its characteristic-zero component in some odd residue characteristic, obtaining an isomorphism over a finite field F_q (possibly an extension of the residue prime field). This contradicts the formula for every odd q. Thus no such complex isomorphism exists. This spreading argument avoids assuming the putative isomorphism is defined over Q.

## Exact replay
Enumerate normalized projective degree-2 and degree-3 coefficient lists and compute the gcd in the affine root chart, separately excluding a common root at infinity (both leading coefficients zero). Tested all 222,868 projective pairs for primes 3,5,7,11. At k=2,3 counts were 225,3025,16513,159841, respectively. All match the formula. Other coefficient choices k=0,1 and their reflections have Euler characteristic zero and cannot give A⁵.

## Structural meaning
For the (2,3) five-dimensional analogue the coarser class and Euler registers genuinely coincide with A⁵. The missing arithmetic-refined mass q²(q−1) detects the actual obstruction. This is a literal 3→5 boundary transition, not an inference from numerical coincidence. The original three-dimensional construction succeeds; the neighboring balanced five-dimensional construction does not, unless its carrier or deleted divisor is changed. Known higher-dimensional counterexamples use other constructions (e.g. [Counterexamples in dimensions greater than two, arXiv:2608.00222](https://arxiv.org/abs/2608.00222)). No planar JC claim follows.

Three archive mechanisms: the [S74 small-diagonal source](https://github.com/eliottcassidy2000/math/commit/76e1e644024c25a754968860b53f595adbe38e0a), [marked Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb), and [physical complement support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). This is also complementary to the peer's [named two-factor resultant chart](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b): a determinant may vanish only after separating a real shared owner, here the full common homogeneous divisor.
