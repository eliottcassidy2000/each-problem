# Finite cyclic hyperbolic symmetry: the first wrap is still triangular

Transfer 638, death-star S59q [source THM-1345](https://github.com/eliottcassidy2000/math/blob/c38196bfcdd583c452e023d32aa54cbe9a4f3024/01-canon/theorems/THM-1345-jc2-equivariant-category-poisson-reframing-dc1-shadow.md), [reflection](https://github.com/eliottcassidy2000/math/blob/c38196bfcdd583c452e023d32aa54cbe9a4f3024/07-reflections/jc2-the-last-conservation-law-poisson-brackets-and-the-plus-one-deathstar-S59q.md). The archive proves restricted complex-torus equivariance; it does not settle unrestricted JC2. Here a finite cyclic observer is enough even at its first aliasing rung.

**Theorem.** Let m>=3 and let a primitive mth root act on C² by (x,y)↦(ζx,ζ⁻¹y). If a polynomial map (P,Q) commutes with this action, has total degree at most m, and has nonzero constant Jacobian, then it is linear diagonal or one diagonal shear:
(P,Q)=(u x+α y^(m−1),v y) or (u x,v y+β x^(m−1)), uv≠0. In particular for degree at most m−2 it is diagonal linear. The threshold for automatic diagonal linearity is sharp at degree m−1, but invertibility persists through degree m.

**Proof.** Write integer charges i−j for x^i y^j. For P, charge ≡1 mod m, with absolute charge ≤m. Thus it is either 1 or 1−m; the other alternatives are outside the degree window. A term of charge 1−m has minimal degree m−1 and next possible degree m+1. Similarly for Q. Hence with s=xy
P=x f(s)+α y^(m−1), Q=y g(s)+β x^(m−1).
Calculation gives
det J=fg+s(fg)'−(m−1)β x^m f'−(m−1)α y^m g'−(m−1)²αβ s^(m−2).
The nonzero integer charge terms have distinct charges ±m, so β f'=α g'=0. If both α,β are nonzero, f,g are constant, and the last term is nonconstant, impossible for m>=3. Hence αβ=0 and (s fg)'=c, forcing fg=c. Both f,g are nonzero constants. The displayed maps have explicit polynomial inverse, e.g. y=Q/v and x=(P−α(Q/v)^(m−1))/u. m=2 is excluded from this normal form because ±1 charges coincide; degree≤2 then means both coordinates linear odd polynomials.

**Critical wrap**: at degree m+1 there are new charges at exactly ±(m+1) and an extra s-dependent opposite-weight coefficient. The preceding argument does not apply. It is the first genuinely coupled unknown rung for this observer, not the first possible counterexample.

## Quantum analogue at the same sharp cutoff

Over characteristic zero in the first Weyl algebra with [y,x]=1, use the standard Bernstein filtration and the same cyclic scaling. Suppose P,Q have filtered degree≤m and [Q,P]=c≠0. With H=xy one has [H,x]=x and [H,y]=−y. PBW gives the same charge decomposition, now P=x f(H)+α y^(m−1), Q=g(H)y+β x^(m−1). The degree m window permits no nonconstant coefficient for the wrapped terms. The integer charge +m commutator is a multiple of x^m times a finite difference of f with nonzero step m−1, so β≠0 implies f constant. The charge −m term analogously forces g constant when α≠0. Both nonzero is impossible: [x^(m−1),y^(m−1)] has nonzero leading PBW term of degree 2m−4>0, while the remaining commutator is constant. If αβ=0, the charge-zero equation is
(H+1)f(H)g(H) − H f(H−1)g(H−1)=c.
For a polynomial F=fg of degree k, the left-hand side has degree k with leading coefficient (k+1) times that of F. Thus fg=c and both f,g are constant. The same explicit triangular inversion works in the algebra, so the pair generates.

This is a direct restricted DC1 theorem, not an interpolation proof of unrestricted Dixmier or Jacobian conjectures. It identifies the first wrap without conflating a finite character quotient with integer grading in higher degree.

## Corrections to archived wording

The top-charge bracket in the (1,-1) grading must vanish if the top charges sum to nonzero; if the sum is zero, it may be a nonzero constant (P=x,Q=y). Under general weights (a,-b), the Poisson bracket has charge w(P)+w(Q)−(a−b), not generally just their sum. For one zero weight the equivariant form is P=x f(y), Q=g(y), so determinant f g'=c gives a diagonal scaling and affine map. The unrestricted induction remains open. The cited high-dimensional homogeneous noninjectivity witnesses should not be interpreted as ordinary constant-Jacobian counterexamples without verifying their exact hypotheses.
