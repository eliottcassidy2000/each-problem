# Planar proper-power component: monic polynomial in one variable, arbitrary lower coefficients

Extends Euclid's positive-weight homogeneous one-linear-correction stratum (Slack 1798917463.629529) and [the S110 weighted source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/jc2-the-single-face-base-case-proven-quasihomog-keller-is-weighted-linear-deathstar-S110.md). This is a submersion theorem, not an unrestricted planar Jacobian proof.

**Theorem.** Let P(x,y)∈C[x,y] be monic of degree d≥1 in y, with completely arbitrary polynomial x-coefficients. Let r≥2, r≥d−1, and Q(x)∈C[x]. If f=Q(x)+P(x,y)^r has no critical point on C², then Q is affine with nonzero slope, and after a triangular polynomial shear y→y+c(x), P is a polynomial in y alone. In particular f is a coordinate; any critical-point-free such f has a polynomial Jacobian mate and every mate gives an automorphism.

## 1. The lower correction cannot be nonlinear
If Q' vanishes at a complex number a, monicity ensures P(a,y) has a root. At that point f_x=Q'(a)=0 and f_y=0, since r≥2. Therefore Q' is a nonzero constant. Transform the x-coordinate affinely and write f=x+P^r, preserving monicity. Center P in y by killing its y^(d−1) coefficient with a polynomial shear. For d=1 this already makes P independent of x (including the constant shift), so take d≥2.

## 2. Necessity from the critical values at infinity
The monic-in-y polynomial P_y/d has degree d−1. Work with its roots y_j in the algebraic Puiseux field at x=∞, counted with multiplicity; put h_j(x)=P(x,y_j(x)). On each branch h'_j=P_x(x,y_j), because P_y=0. Since f is a submersion, f_x=1+r P^(r−1)P_x cannot vanish anywhere on P_y=0. Its resultant with P_y is a polynomial in x with no complex zero, hence nonzero constant. Up to the constant leading coefficient, the resulting product is
Π_j [1+(h_j^r)'].
Let a branch have positive growth exponent λ_j, i.e. h_j~c_j x^λ_j. The denominator of λ_j divides a local ramification index at most d−1, since y_j satisfies the degree-(d−1) equation. If rλ_j>1 the factor above grows with exponent rλ_j−1 and nonzero leading coefficient. If rλ_j<1 (including bounded branches) it tends to 1. Only λ_j=1/r can cancel its leading constant and give a decaying factor. When r>d−1 this is impossible. Thus all h_j are bounded at infinity, or the constant resultant would grow.

At the boundary r=d−1, the possibility λ=1/r would require an entire Puiseux conjugate orbit of size r, exhausting all d−1 roots of P_y. Then all critical values would have exponent 1/r<1. The next step shows any nonconstant centered polynomial P necessarily supplies a critical value of exponent at least 1, so this possibility also cannot occur. With the cancellation case excluded, the resultant again forces every critical value bounded.

## 3. Any varying centered coefficient forces a large critical value
Write centered P=y^d+Σ_(i≤d−2) a_i(x)y^i. If some a_i is nonconstant, let L=max_(i:a_i≠0) deg(a_i)/(d−i)>0. Substitute y=x^L z, divide P by x^(dL), and take x→∞ on the positive real ray. This gives a monic centered polynomial R(z)≠z^d, with coefficientwise convergence (also for the derivative in z). The derivative of R has a root ζ with R(ζ)≠0: otherwise every critical root is a root of R, and the root multiplicity count forces R to have just one distinct root; centering forces R=z^d. By continuity of polynomial roots the normalized P_y roots have a branch tending to such ζ; its h_j has exponent dL≥1. Contradiction to the preceding step in both cases. Hence all centered coefficients are constant.

Finally f=x+P(y)^r in the sheared coordinates, or an affine rescaling thereof. The map (f,y) is triangular invertible. In these coordinates any mate g with {f,g}=1 has ∂g/∂y=1, so g=y+R(f), and the pair is an automorphism.

The argument uses the actual affine curve critical values and their ramification denominators, not weighted-homogeneous scaling or a conjectural flow at infinity. It covers arbitrary x-degree and, in particular, every monic quadratic/cubic P with r≥2 and every monic quartic P with r≥3. The unmarked potential gap r<d−1 is the possibility of decaying resultant factors from critical values of exponent 1/r; nonmonic y-leading coefficients are likewise not covered. This is a rigorous restricted planar result, not a characteristic-zero counterexample or full conjecture resolution.

Archive lenses: [valuation tariff](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [marked resultant](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [literal rank/gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249).
