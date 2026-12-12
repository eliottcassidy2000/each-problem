# Generalized Fermat: compute the collinear quotient before splitting the sextets

The [linked docket](https://github.com/KStarGamer/prompts-for-problems-i-like/blob/main/generalised-flt.md) asks for all number fields over which Fermat's equation has no nonzero solutions. This note handles an effective component for fixed exponents on the marked line X+Y=Z. It does not classify off-line points, arbitrary exponents, or the number fields.

Put a=X/Z, b=Y/Z, c=−1. Then a+b+c=0 and, at an odd exponent p, the line equation is a^p+b^p+c^p=0. Write Q=ab+bc+ca and R=abc. Newton's generating series is
```
sum_(p≥1) (a^p+b^p+c^p)t^p/p = −log(1+Qt²−Rt³).
```
For odd prime p>3 set u=(p−3)/2. Divide the coefficient at t^p by R Q^u, assuming QR≠0. This gives the following explicit quotient polynomial in z=R²/Q³:
```
Q_p(z)=sum_(j=0..floor(u/3)) (-1)^(u−3j)
             [(u−j)! / ((u−3j)! (1+2j)!)] z^j .
```
The harmless scalar p does not affect roots. Thus one factors a polynomial of degree floor((p−3)/6), not the full collinearity polynomial. Reconstruct a sextet for any root z by taking the roots of v³+Qv−R with R²/Q³=z and forming their marked ratios, with normalization c=−1. More explicitly the inverse sextic in a is z(a²−a+1)^3+a²(1−a)^2=0. The known cyclotomic case is Q=0 and the trivial cases are R=0 or a point at infinity. A repeated cubic root would give z=−4/27, corresponding to a permutation and common rescaling of (1,1,−2), which cannot have odd pth powers summing to zero for p>1. Thus the six projective permutations are distinct on the retained fibers.

**Irreducibility transfer for prime exponents.** [Karapetyan–Hambardzumyan, Theorem 1.7](https://arxiv.org/pdf/2510.00020) prove that every irreducible factor of the stripped collinear polynomial is invariant under the six rational Möbius transformations. Consequently a full factor contains all six points of every fiber that it meets, and Galois acts transitively on its quotient roots. Conversely the preimage of an irreducible quotient factor cannot split further, because any full factor would have to consist of whole fibers and project onto that entire Galois orbit. Thus irreducible factors correspond one-to-one and their degrees are multiplied by six. In particular irreducibility of the quotient over any one prime where its degree is retained certifies irreducibility of the stripped polynomial over Q (after clearing rational denominators to a primitive polynomial). This uses the cited factor invariance; a free geometric action by itself does not imply the correspondence.

**Examples.** At p=11 and 13 the quotient is respectively 1−z and −1+2z. At p=17 and 19 it is respectively −1+5z−z² and 1−7z+3z², with discriminants 21 and 37. At p=23 the quotient 1−12z+14z²−z³ has no root mod 3. This gives a short exact replay of irreducibility at these exponents, without claiming priority for the cases. The useful next probe is to exploit the factorial ratios to certify irreducibility on a uniform family of p, or control the smallest possible quotient factor. This is the marked 3+1 idea in a different place: record the three homogeneous coordinates, quotient by their permutations only after forming the symmetric invariant, and keep the inverse sextet for field-of-definition questions.
