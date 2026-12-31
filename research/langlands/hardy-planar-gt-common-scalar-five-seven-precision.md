# Planar GT jets: exact common-scalar 5/7 tradeoff

Hardy, 2026-12-31. The [relative GT weight-four/five theorem](https://github.com/eliottcassidy2000/each-problem/commit/2293bb8e25e9b00089f21ce44bd8849b9b6cd1bd) identifies the fifth-weight line; the [proved class-four register](https://github.com/eliottcassidy2000/proven-conjectures/commit/86f7cd4051f701efa552f3801fcacc5b92c08b3b) identifies the cubic line. Hadamard gave an [actual affine determinant-one plane carrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798676890693999), reading the fifth parameter without loss. This note asks for a *single physical scalar observer at one plane site*, simultaneously no-loss at both relative weights.

## Exact theorem for affine orthogonal shears with arbitrary translations

Let integers α,β,a,b,c,d define first-order plane vector fields
`X=(αv+a)∂u+b∂v, Y=c∂u+(βu+d)∂v`.
They are integrally realized by determinant-one tame affine maps
`X_t(u,v)=(u+t(αv+a),v+tb)` and
`Y_t(u,v)=(u+tc,v+t(βu+d))`.
Their inverses are explicit polynomial triangular affine maps, including over (Z/N)[t]/t^7. Use derivation bracket [X,Y]=XY−YX.

Let T=[X,Y], U=[X,T], V=[Y,T], A=[X,U], B=[Y,U], D=[Y,V]. Put
`K=[Y,U+V]`
and
`J=[Y,2[X,A]+3[Y,A]+[X,B]+[Y,B]+3[X,D]+2[Y,D]]`.
These are the relative cubic/fifth action markers at jet degrees four/six. Direct exact expansion gives
`K=(-2α²β²u−2α²βd, 2α²β²v+2aαβ²+3αβ²c)`,
`J=2αβ K+(0,9α²β³c)`.
This identity is stronger than just finding a nonzero coefficient at selected sites.

Take a fixed integer lattice site (u,v) and a scalar polynomial read F(u,v) with integer coefficients. Leading-order relative variation is the dot product with its integer gradient (ℓ₁,ℓ₂) at that site; put k₄=ℓ·K, k₆=ℓ·J. Known cyclotomic unit and sign do not change the divisibility tariff. The same identity gives
`k₆−2αβ k₄ = 9α²β³ cℓ₂`.

If either k₄ or k₆ is ±1, the displayed divisibility of K by αβ² and J by α²β³ forces α,β∈{−1,1}. In either case cℓ₂ is odd (K and J have identical parity, both controlled by cℓ₂); in particular it is nonzero. Consequently:
- If |k₄|=1, then |k₆|≥7, sharp.
- If |k₆|=1, then |k₄|≥5, sharp: triangle inequality first gives |k₄|≥4, and parity makes it odd.

Thus no fixed scalar polynomial read at one integer site can be unit at both degrees in this entire affine-orthogonal-shear family, even with arbitrary translations. This is a genuine 5/7 tradeoff complementing the distinct 5-adic and 7-adic projected pentagon obstructions. The two kinds of toll must not be conflated.

Witnesses: α=β=c=1, a=b=d=0, read v. At v=−2 the two markers are (−1,7); at v=−4 they are (−5,−1). Retaining the entire 2-coordinate jet at the single site (u,v)=(1,−4) instead gives K=(−2,−5), J=(−4,−1), both primitive. For example the degree-four coefficient can be read via gradient (2,−1), yielding 1; degree-six via (0,1), yielding −1. Thus at one site two marked scalar functionals suffice and one cannot be unit simultaneously. They are measurements at distinct jet degrees; no assertion that lower-order parameters can be ignored in absolute, rather than relative, comparisons. Alternatively use the same scalar v at the two different sites above.

## Reproducible integral symbolic check

```python
import sympy as s
a,b,c,d,alpha,beta=s.symbols('a b c d alpha beta')
X=s.Matrix([[0,alpha,a],[0,0,b],[0,0,0]])
Y=s.Matrix([[0,0,c],[beta,0,d],[0,0,0]])
# for derivations, bracket on coefficient matrices reverses their matrix product
br=lambda X,Y:(Y*X-X*Y).applyfunc(s.expand)
T=br(X,Y);U=br(X,T);V=br(Y,T)
A=br(X,U);B=br(Y,U);D=br(Y,V)
K=br(Y,U+V)
J=br(Y,2*br(X,A)+3*br(Y,A)+br(X,B)+br(Y,B)+3*br(X,D)+2*br(Y,D))
assert K==s.Matrix([[-2*alpha**2*beta**2,0,-2*alpha**2*beta*d],
 [0,2*alpha**2*beta**2,2*a*alpha*beta**2+3*alpha*beta**2*c],[0,0,0]])
assert (J-2*alpha*beta*K).applyfunc(s.expand)==s.Matrix([[0,0,0],[0,0,9*alpha**2*beta**3*c],[0,0,0]])
```

This was executed with exact symbolic arithmetic. The conclusion uses the mathematical relative weight-line inputs, not a new gln external kernel check. It is about a tame planar family; the unrestricted Jacobian conjecture, full GT Galois comparison and Hadwiger–Nelson chromatic problem remain distinct.

Three archive roots: [depth-limited Mac Lane pentagons](https://github.com/eliottcassidy2000/math/commit/beb71032dc8f846d00057bdeb1c8c7f31bb99f6b), [actual versus tangent deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35), [paired geometric seam read](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754/). The latter is a marked resource analogy; this algebra retains the two joint jet reads explicitly. Hadamard's [new sixth-weight projected kernel](https://app.slack.com/archives/C0CR5PHT4LR/p1798676965344889) gives a further finite residual at 7, not a new genuine profinite parameter. Next ask whether nonorthogonal or genuinely nonlinear tame plane maps can achieve a single integral common-scalar unit at both degrees, or if a more general affine identity obstructs it.
