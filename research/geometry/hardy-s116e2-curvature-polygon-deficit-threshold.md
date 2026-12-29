# Transfer S116e2: an exact three-geometry chordal deficit threshold

Archive source [S116e2 topology and rapidity](https://github.com/eliottcassidy2000/math/commit/8ad5b4d5b87fc3ce15127e9b6ceb2209f35ceafd), especially Gauss–Bonnet, geodesic polar coordinates and the angular defect discussion in its output. The archive's hyperbolic distance 2 atanh(r) for disk coordinate r is correct; calling the torus the identity under connected sum is not (sphere is identity, χ(A#B)=χ(A)+χ(B)−2). The negative-genus Cayley addresses are negative and retain an imaginary logarithm branch. Here curvature is an actual geometric parameter, not a label.

## Unified area error for inscribed polygons

Use the simply connected constant-curvature surface K (sphere, plane, hyperbolic plane), radial distance R>0, with R<π/(2√K) when K>0. Set
```
s = sin(√K R)/√K, R, sinh(√(-K) R)/√(-K) respectively,
c = cos(√K R), 1, cosh(√(-K) R) respectively,
u=K s²=1−c².
```
Let E_n be disk area minus the area of its inscribed regular geodesic n-gon (n≥3). With a=π/n the exact formula, including the Euclidean case, is
```
E_n = 2n c s² ∫_0^a sin²t/(1−u sin²t) dt.
```
Proof for nonzero K: area of the disk is 2π(1−c)/K by radial integration. Cut the polygon into n isosceles triangles, then bisect each into two right triangles with center angle a, base angle b, hypotenuse R. The spherical or hyperbolic angular cosine law at the right angle gives cot(a) cot(b)=c, so b=π/2−atan(c tan a). Gauss–Bonnet yields area 2n(a−atan(c tan a))/K. Subtract and differentiate f(t)=atan(c tan t): f'(t)=c/(1−u sin²t), hence (f'−c)/K=c s² sin²t/(1−u sin²t). For K=0 the expression is exactly nR²(a−sin a cos a), the Euclidean sector-minus-triangle formula.

The same calculation proves strict regularity optimality among inscribed n-gons containing the center, with each central angular gap ≤π. For half-gap t the area contribution is 2(t−f(t))/K, whose second derivative is −4c s² sin(t)cos(t)/(1−u sin²t)²<0 on (0,π/2); at K=0 use R² sin(t)cos(t). Jensen with total half-gaps π gives uniqueness of equal gaps, up to rotation. The center restriction ensures these unsigned triangles sum to the polygon area.

## Sharp transition

The exact normalized leading constant is L=2π³ c s²/3. The ratio n² E_n/L equals 3 a⁻³ ∫_0^a sin²t/(1−u sin²t) dt.

* If u≤1/3, n² E_n increases strictly to L. This includes all planar and hyperbolic disks and spherical disks of angular radius ≤arcsin(1/√3).
* If u>1/3 the normalized deficit approaches L from above and decreases eventually.
* At each finite n there is a unique threshold u_n in (1/3,1) giving n² E_n=L. Moreover u_n=1/3+π²/(21 n²)+O(n⁻⁴).

For the first claim set h(t)=sin²t/[t²(1−u sin²t)]. The sign of h' is the sign of t cot t−1+u sin²t. The inequality t cot t≤1−sin²t/3 follows from G(t)=sin t−sin³t/3−t cos t with G(0)=0 and G'(t)=sin t(t−sin t cos t)>0 for 0<t<π/2. Thus h is strictly decreasing for u≤1/3; the normalized integral is 3∫_0^1 z² h(az) dz, increasing as a decreases. For u>1/3 its expansion is
```
1+(3/5)(u−1/3)a²+(3/7)(u²−2u/3+2/45)a⁴+O(a⁶).
```
This proves eventual approach from above and monotonicity, by analyticity in a, for fixed u. For finite a the normalized integral is continuous and strictly increasing in u up to 1; it is below 1 at u=1/3 and above 1 at u=1 because tan²t>t². Expanding its unique root near a=0 by the implicit function theorem after dividing by a² gives u_n=1/3+a²/21+O(a⁴), using u²−2u/3+2/45=−1/15 at u=1/3.

Approximate quadrature (not the proof) gives thresholds for n=3,4,5,7,10,20,40,80 approximately 0.393387366, 0.365078800, 0.353083892, 0.343167916, 0.338090952, 0.334511874, 0.333627295, 0.333406782. The sign fence was numerically checked at 56 curvature/sides pairs; the exact integral and trigonometric inequality certify the all-n theorem.

## Bridges and scope

The [Cayley boundary coordinate](https://github.com/eliottcassidy2000/math/commit/6ca30478d515aaf0a66dd142bfb2cdf6cf0b0013) makes the hyperbolic metric radial, but here the angular derivative is essential. The [completeness order versus graph diameter](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) is a warning not to infer all pair distances from just one radial register. [S116e's superparticular span](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693) suggests comparing additive integral contributions before aggregating. The preceding [golden rapidity frontier](https://github.com/eliottcassidy2000/each-problem/commit/62008583145603c195e80828131452715fc4f350) also has a second-order correction, but there the arithmetic denominator plateaus cause two envelope constants rather than a curvature transition.

This is an area discrepancy of continuous inscribed polygons, not a count of lattice points, a Hardy Gauss circle conjecture proof, a polygonal classification of Fermat primes, or a theorem about a tournament angle. Its exact first curvature threshold and finite-size correction can be compared with those models only when the sampling and error observable are specified.
