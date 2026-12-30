# Every inert quintic norm-ratio unit lifts: the twisted M0,5 plane cubic

2026-12-30. Completes the [inert first-residue question](https://github.com/eliottcassidy2000/each-problem/commit/095aff344d39ff12ded736e2df655eedc3829d6a) using [the Lucas critical-clock analysis](https://github.com/eliottcassidy2000/each-problem/commit/7d6a1147f19d9335ea73d7aeb1e5e53ea7564a09) and [the nonsplit unit gate](https://github.com/eliottcassidy2000/each-problem/commit/e88be1a7f082b4e421b14b980d030b248c86f292). The inert local condition is now exact, including the two critical values: every target unit is attainable over the inert completion. The global generator equation is not solved.

## 1. Five points on a projective line, not a generic quintic hypersurface

Let k=F_q, L=F_(q^5), and tau any generator of Gal(L/k). The trace-zero variable z may be written alpha−tau alpha (finite additive Hilbert90). In split coordinates x_i=alpha_i−alpha_(i+1), the ratio is
    R = prod_i (alpha_i−alpha_(i+1)) / prod_i (alpha_i−alpha_(i+2)).
All ten differences are nonzero exactly when the five alpha_i are distinct. This is a PGL2-invariant cross-ratio product: numerator and denominator use each named point twice, so all Möbius scale factors cancel. On the moduli of five ordered distinct points, normalize the first three to infinity,0,1 and write the last two as x,y. Using homogeneous brackets for the point at infinity, the denominator and numerator are respectively x y (1−y) and (1−x)(x−y). Thus for a target r in k* the literal moduli curve is
    (1−x)(x−y) = r x y (1−y).
This affine cubic (open conditions x,y unequal and neither 0,1,infinity) is **geometrically integral for every r!=0**, including critical r. As a monic polynomial in x over bar(k)[y] it is
    x² − (1+(1−r)y+r y²)x + y.
If it factors, its roots are polynomials in y (monic Gauss lemma) with product y, hence one constant and one linear. Their sum would have degree at most one, contradiction because r!=0. The plane-projective closure is also geometrically integral, since homogenization introduces no infinity component.

Consequently its smooth projective normalization has genus at most one. When the plane cubic is nonsingular, genus is one. Otherwise it has one geometric singular point, normalization genus zero, and at most two normalization points over the singularity. This is a much lower-dimensional geometric carrier than the degree-five hypersurface in the split trace-zero space.

## 2. The only five boundary points form a literal cycle

The plane closure has equation
    X Z²−Y Z²−X² Z+(1−r)XY Z+r X Y²=0.
The points outside the moduli open set are exactly
    (0,0), (1,0), (1,1), [1:0:0], [0:1:0].
They are all smooth, in every characteristic: at (0,0) the gradient contains 1, at (1,0) it contains −1, at (1,1) the y-partial is r, at [1:0:0] the Z-partial is −1, and at [0:1:0] the X-partial is r. Thus each has a unique normalization point.

Rotating the five labels by one and re-normalizing sends
    (x,y) -> ( x(y−1)/[(x−1)y], x/(x−1) ).
This is an order-five automorphism of the open moduli curve, preserving R. It extends to its smooth projective normalization. The five boundary points are permuted as the 5-cycle
    (0,0) -> (1,0) -> [1:0:0] -> (1,1) -> [0:1:0] -> (0,0).
For clarity the limits follow from the local smooth equations: at (0,0), y/x tends to 1; at (1,0), y tends to 0 and y' diverges while x'/y'=(y−1)/y diverges; at [1:0:0] in chart X=1, Z~rY² so both affine x,y diverge and x',y' tend to 1; at (1,1), y−1 vanishes to order two in x−1 while y' diverges; and at [0:1:0] in chart Y=1, X~Z²/r so x→0, y diverges and x',y' tend to 0. These statements hold with the displayed nonzero leading coefficients also at characteristics two and five.

In particular the boundary does not secretly contribute any rational point after the cyclic twist.

## 3. Twist and existence over every finite field

The physical alpha_i must be cyclically conjugate under tau. On the split moduli curve form the descent twist by cyclic rotation of the labels, with rotation exponent the inverse of the Frobenius generator exponent (or its negative according to the cocycle direction). This exponent is nonzero mod5. Galois descent gives a k-form of the smooth projective normalization. Its boundary is permuted by k-Frobenius as a genuine 5-cycle, so none of the five boundary points is k-rational.

If the normalization has genus one, Hasse's bound gives at least q+1−2 sqrt(q)>0 rational points for every q>=2 (the usual genus-one finite-field point theorem, with no large-q estimate). If genus zero, every conic over a finite field has a rational point, so its normalization has q+1 rational points. At most two of these can map to the plane cubic's geometric singular point. Thus at least q−1>0 k-points remain in the smooth moduli open set. In either case the twist has a k-rational point on the smooth part of the required open fiber. This proves existence even when r is one of the Lucas-11 critical values: the singular locus of the plane curve is not the whole fiber.

## 4. Lift from moduli to physical finite-field generators

A rational point of the twisted ordered moduli curve gives, after passing to L, an ordered configuration with the required Frobenius permutation up to a unique PGL2 change of frame (three distinct points determine that frame). The changes of frame form a cyclic PGL2 descent cocycle. It is trivial over a finite field: equivalently, the descended projective line is a conic with a k-point. Explicitly one can lift the cocycle generator to GL2(L), rescale its scalar fifth-return by a norm (norm to k is surjective), and apply the finite-field GL2 Hilbert90 descent. Therefore a k-defined projective coordinate realizes five actual tau-conjugate points. None is infinity in a k-coordinate because an infinity value fixed by tau would force all five equal. They give alpha ∈ L of degree five, and z=alpha−tau alpha is trace-zero and admissible. The marked bracket product is invariant under the descent frame, so it equals exactly the target r.

A smooth moduli point gives a noncritical physical R preimage, because the map from ordered distinct affine five-point configurations modulo translations/scalings to M0,5 is smooth (normalize a distinct triple; locally the remaining projective-frame coordinate is free). In particular the differential of R on the physical projective trace-zero chart is nonzero. Thus for EVERY r∈k* a noncritical preimage exists, not just a singular one at the exceptional values.

Combining this with the already proved Hensel lifting and integral additive Hilbert90 yields the **entire unit group** as the exact image of R on primitive elements in every inert unramified local quintic. For the two nonreciprocal shifts a,b, renormalize the Galois generator so a=1 and b=±2; the sign changes only the target unit, so the same conclusion holds.

This closes the all-q inert first-residue and higher-precision existence questions. It does not prove simultaneous global attainment of a rational target or the general primitive-recursive cubic algorithm. At the tame or wild ramified primes, the exact residual tests from the earlier note still apply.
