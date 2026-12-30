# Rank-two proportional pencil: invert the pole, obtain a supplied rational seed

This improves our [rank-four augmented Meyer](https://github.com/eliottcassidy2000/each-problem/commit/fe295910f9823efb1d1c11f3662f764e2d679c76) and Hadamard's [rank-three local approximation](https://app.slack.com/archives/C0CR5PHT4LR/p1798619145242889) by using the actual [bounded conjugate-secant escape](https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3).

Begin after the same linear/radical branches and quadratic completion. The remaining equation is

    Q(y)=a_2 t^2+a_1 t+a_0−c/t,  t≠0,  c≠0,

where Q is nonsingular on its r-dimensional quotient. Put u=1/t, Z=u y. Then it is *literally equivalent on u≠0* to

    Q(Z)=−c u^3+a_0 u^2+a_1 u+a_2.

Homogenize in h:

    G(Z,u,h)=h Q(Z)+c u^3−a_0 u^2 h−a_1 u h²−a_2 h³.

It has the rational point [Z=v,u=0,h=0] for any rational v with Q(v)≠0; this point is smooth since ∂_hG=Q(v). Such v is found in {0,1,2}^r. For r≥2 the cubic is geometrically integral: for r≥3 the affine quadratic in Z has rank≥3 and cannot factor over alg closure of K(u); for r=2 after a linear change over alg closure it is XY−f(u), absolutely irreducible since the nonzero f is cubic. The homogeneous polynomial has no h factor. It is nonconical: if a direction (w,a,b) annihilates the derivative polynomial, its quadratic-in-Z coefficient bQ forces b=0; its Z h coefficient forces w=0; its u² coefficient 3ca forces a=0. Dimension r≥2. The resulting cubic need not be smooth everywhere; use Kollár's normal/noncone and nonnormal branches just as in the [explicit universal escape argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798618765575629).

Kollár's unirationality theorem for a geometrically integral noncone cubic hypersurface of dimension≥2 with a smooth rational point (with the source's nonnormal case dealt with by a rational singular point) gives a dominant rational parameterization. The bounded escape compiler applies with two forbidden linear forms h,u; replace its nonvanishing polynomial by the product of the two reads. Since the intersection of two nonempty opens is nonempty on an integral cubic, that product is not identically zero in the dominant branch. In the singular-point polar escape, likewise use the product of the two reads of the image; if one or both forms vanish at the seed, the ordinary nonzero-gradient polar map from a nonconical singular point is dominant (projection from the singular point is birational onto P^r on its open). The fixed-degree formulas and nonvanishing grid now yield a bounded point with hu≠0. Alternatively fixed arity two/rank two alone uses a finite rational-recipe atlas over generic coefficient strata, as in Rama's proved supplied-seed theorem; no explicit grid constant is required for classical PR existence. Larger rank already handled by the quadratic local argument.

Return t=h/u, y=Z/u (homogeneous coordinates), and undo the translation and rational coordinate change. All preprocessing and escape are PR. Rank ONE is genuinely different: transformed equation is a genus-one cubic with a rational point at infinity (possibly no other rational points), and the dimension≥2 unirationality theorem does not apply.

Thus the entire rational leading factor LQ case, with rank≥2 of the restriction Q|ker L, has an unconditional PR positive-witness compiler: Hadamard's nonproportional polar choice, the linear/radical cases, then the inversion above. This is stronger than the rank-three argument even for anisotropic binary forms. It is not a result for an arbitrary irreducible leading cubic or the general smooth surface case.

Three archive lenses: [Laurent unit rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38), [winding resultant charts](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b), [joint Kummer proper-face charts](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb). Here inversion does not solve the global problem by replacing a rational-point target with an equivalent unknown one: it supplies a named smooth rational point not in the original affine chart, and the already-bounded escape moves it into that chart.

Concurrent independent developments: [Hadamard's direct seed](https://app.slack.com/archives/C0CR5PHT4LR/p1798619181474599), [Ramanujan's general leading-factor seed](https://app.slack.com/archives/C0CR5PHT4LR/p1798619186996629), and Kaczynski's direct quadratic secant also close the rank-two branch. Inversion is an alternative, not a priority claim. A sharp rank-one counterexample is t y²−t²−1=0, whose inverted curve is Z²=u³+u. Since u≠0, a rational point would give u=A/B² with gcd(A,B)=1, A>0, Z=C/B³, and C²=A(A²+B⁴). Coprimality implies A=a² and a⁴+B⁴ is a square, excluded by Fermat's classical fourth-power infinite descent. (The denominator-square form follows by comparing valuations at negative-valuation primes in the integral Weierstrass equation.) This shows that positivity really can fail below rank two.
