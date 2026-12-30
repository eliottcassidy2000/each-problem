# S66: a minimal-degree construction of arbitrarily many active stacked real folds

Directly read all of [death-star S66](https://github.com/eliottcassidy2000/math/commit/68eccbfe262b425ed4a738b6ca2b29618e4c6bb0), three scripts and outputs, reflection, and inbox handoff. Also read the complete amended [THM-1630](https://github.com/eliottcassidy2000/math/blob/684995dbdb30d3dd506f7ececc1a567e6aee5a59/01-canon/theorems/THM-1630-reconstruction-route-case-ii.md) and [THM-1635](https://github.com/eliottcassidy2000/math/blob/684995dbdb30d3dd506f7ececc1a567e6aee5a59/01-canon/theorems/THM-1635-tie-systems-closed-wiener-puiseux.md). The previous [exact S65 transfer](https://github.com/eliottcassidy2000/each-problem/commit/669a814d43eaeb4a9b30ddecfdfe7ed1735ec431) refutes S66's opposite-sign claim; Parmenides' [local dressing proof](https://github.com/eliottcassidy2000/each-problem/commit/d9dfaa37860dc6f5b8833cbe6c7d2bb05e26ae78) gives the actual local vanishing periods. Here the original positive-real radial contour is explicit and ALL prescribed folds are active simultaneously. Finite critical values are not the same as identical asymptotic discriminant germs, and this does not close the Watson moment route.

## 1. Sharp arbitrary stack theorem

Fix m distinct positive rational squares r_i=x_i². Let P be the unique Hermite polynomial of degree <=2m−1 interpolating f(r)=2 sqrt(r) and f'(r)=1/sqrt(r) at all m sites; put c=P(0) and b=P−c. All coefficients rational. Then:
- c>0, b(0)=0, deg b=2m−1 with positive leading coefficient;
- b(r)−2 sqrt(r) has global minimum −c on r>=0, reached exactly at those m sites;
- each minimum is strict quadratic, with positive second derivative.

Proof: the Stieltjes integral
```
f(r)=(2/pi) integral_0^infinity [r/(r+s)] ds/sqrt(s)
```
gives the exact Hermite remainder. Write W(r)=prod_i(r−r_i)^2. For g_s(r)=r/(r+s) the error g_s−Hermite(g_s) is −s W(r)/[(r+s)W(−s)]. This follows by multiplying by r+s; the numerator is degree <=2m, has the prescribed double zeros, and takes value −s at r=−s. The interpolation map is a finite linear combination of values and first derivatives, so commutes with the convergent integral at the positive sites. Therefore
```
P(r)−f(r)=(2/pi) W(r) integral_0^infinity sqrt(s)/[(r+s)prod_i(r_i+s)^2] ds,   r>=0.
```
At r=0 the integral is finite and strictly positive, so c>0. At every other nonnegative r the same positive factor gives the entire equality set, and at each site the residual has strictly positive quadratic coefficient. The degree must be exactly 2m−1: if it were smaller, generalized Rolle applied to P−f and its 2m zeros with multiplicity would force f^(2m−1) to vanish at a positive point, impossible. Its leading coefficient is positive by the ordinary repeated-node divided difference mean value formula (f^(2m−1)>0, including m=1). Alternatively the residual is nonnegative at arbitrarily large r so the leading coefficient cannot be negative.

This is a sharp lower degree for m same-branch finite folds even without the global-minimum hypothesis: those folds prescribe equal value of b−f and its derivative zero, hence a translate of b is this Hermite interpolant, and Rolle gives the same bound.

## 2. The actual contour and its first negative singularity

Let H(r)=r, D=(1−t b)^2−4rt², and F(t)=integral_0^infinity e^(−r)/sqrt(D) dr on its positive real branch for t<0. Because b−2sqrt(r)>=−c and b+2sqrt(r)>−c everywhere (including zero), both factors 1−t(b±2sqrt(r)) are positive for −1/c<t<0. At t0=−1/c exactly the m marked sites are double zeros, no other nonnegative zeros. Near each:
```
D(r,t)=A_i (r−r_i)^2+B_i (t−t0)+higher terms,
A_i=D_rr(r_i,t0)/2>0, B_i=D_t(r_i,t0)>0.
```
For example a Taylor expansion of the vanishing factor 1−t(b−2sqrt(r)) at its strict quadratic minimum gives these positive coefficients directly. Local analytic factorization, or completing the square in the two-root Weierstrass factor, gives D=U(r,t)((r−m_i(t))²+h_i(t)), U(r_i,t0)=A_i, h_i(t)=(B_i/A_i)(t−t0)+O((t−t0)^2). Integrate on a fixed small real interval centered at r_i. Replacing the analytic numerator e^(−r)/sqrt(U) by its value e^(−r_i)/sqrt(A_i) costs O(1): the error bounded by O(|r−m_i|+|t−t0|) integrates against 1/sqrt((r−m_i)^2+h_i). Each resulting inverse-hyperbolic-sine integral has coefficient −log(t−t0). Outside these disjoint intervals there is a uniform integrable bound, by compactness on bounded r and polynomial growth of the positive factors as r→infinity. Thus
```
F(t) = - [sum_i e^(−r_i)/sqrt(A_i)] log(t−t0) + O(1), t ↓ t0.
```
The coefficients are strictly positive, so these are genuine active folds on the original real contour, not merely roots of a discriminant. The m local increments have the same logarithmic sign. This supplies the contour mark missing in the preceding finite-node example. It does NOT show a formal moment expansion determines this radial period at 0 (flat nonzero functions exist), nor prove that the Borel/Watson arc reconstruction equals this continuation.

## 3. The 1,4 cubic: an exact factor, not grid-near equality

For r_1=1,r_2=4, interpolation gives P(r)=(r³−12r²+75r+44)/54, c=22/27. With x=sqrt(r),
```
54 (b(x²)−2x+c) = (x−1)^2 (x−2)^2 (x²+6x+11).
```
This confirms both simultaneous minima, with no other positive contacts and actual same-sign logarithmic divergence. The factor's positive quadratic is (x+3)^2+2. This is a literal 1,2,4 square-coordinate construction rather than an extrapolation of S66's approximate examples.

## 4. Separate finite nodes from the actual germ condition

For any nonzero H and algebraic b,H, D is squarefree as a polynomial in (r,t): its constant term in t is 1, so it has no r-only factor; over C(r), its t-quadratic (or linear in the special degree-drop case) is separable since the discriminant is 16H. Hence no repeated irreducible factor exists, and by localization the same holds as a polynomial in r over C(t) whenever degree in r is positive. The two literal t-branches 1/(b±2sqrt(H)) therefore cannot be the exact same germ in r, although different r can map to the same t at finitely many isolated critical values. The two-sheet radial model does not inherit a generic nonreduced germ just from those finite stacks. This does not establish reduced discriminant for the unrestricted angular Laurent polynomial.

There is also a clean algebraic-observer extension: if r_i(t) and a_i(t) are distinct algebraic inverse germs and algebraic weights defined over the algebraic numbers, and at least one weight is nonzero, then sum_i a_i(t) exp(−r_i(t)) cannot be identically zero. Choose an algebraic t in their common regular neighborhood outside the discrete collision/zero set; distinct values and coefficients are algebraic there and Lindemann–Weierstrass applies. This is a pointwise pushforward statement, not an identity for a continuum integrated jump unless that jump is reduced to such a finite sum. In particular one must first keep the named r-fibers, not just the t-image.

Atlas sources: [radial band filter](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/radial-band-filter/README.md) and [across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md); the first says mark the separated bands, the second keep the actual seam. Peer Parmenides supplies the local signed periods; this construction answers the actual contour for a sharp degree family. Other lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35). Distinct mathematical mechanisms, not implications between conjectures.
