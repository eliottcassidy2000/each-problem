# One modular relation already gives a polynomial height bound on every integral plane cubic

Here integral means a geometrically integral affine plane curve F(X,Y)=0 of total degree three with integer coefficients. Set H=Σ|coefficients|≥1. No smoothness assumption. View X,Y as j-invariants, not as the Jacobian of the cubic.

**Theorem.** At most **1,944** rational points have either coordinate CM or the two associated elliptic curves isogenous over the algebraic closure (including equality). Each such point has coordinatewise naive height at most C H^38, with one absolute computable C. Thus this part of the rational solubility decision is primitive recursive. There is no assertion that a rational point of this kind exists whenever the curve has a rational point.

This strengthens the [three-mark plane test](https://github.com/eliottcassidy2000/each-problem/commit/35cc4c7ac492b66e72a99a0cf249f831cabc0079) in a different direction: impose the cubic first, then ask for just **one** special pair. Unlike [the complex optimal-subvariety test](https://github.com/eliottcassidy2000/each-problem/commit/14daf9b2c601c178c9e8b19d758fbea1025e945b), no new abc or Zilber–Pink theorem is needed.

## Count

The 13 [rational singular moduli](https://arxiv.org/pdf/1410.1806#page=3) on either axis give at most 78 points by line intersection. If neither coordinate is CM, geometric Hom between isogenous rational models is rank one, so a generator has cyclic kernel stable under Galois, even if the two chosen models are twists. Hence use just the [non-CM degrees](https://arxiv.org/pdf/1711.00412#page=3) S={1,…,18,21,25,37}. Include degree one with Φ₁=X−Y.

No [modular polynomial](https://math.mit.edu/~drew/ClassicalModPolys.html) Φ_N can contain the cubic. Indeed for N>1 no nonzero polynomial of total degree ≤3 vanishes identically on (j(τ),j(Nτ)): the highest pole forces the coefficient of Y³ to vanish, and τ↦−1/(Nτ) forces the X³ coefficient to vanish. Repeat on XY² and X²Y, then on both pure squares, then XY, the linear terms and the constant. If the cubic were contained, uncountably many zeros on the analytic parametrization would force this identity. For N=1 use irreducibility.

The total degree of Φ_N is at most
`d_N = Σ max(1,N/k²)`,
over k|N, 0≤b<k, gcd(N/k,k,b)=1. To see this substitute Y=sX+t with generic s,t, X=j(τ). The degree of the resulting polynomial in X equals the total degree for generic s. Each factor sX+t−j(((N/k)τ+b)/k) contributes pole order at most max(1,N/k²) at q=0. The sum of d_N over S is 622. Bézout therefore gives at most 78+3·622=1944.

## Heights and bounded procedure

Let G run over these fixed 21 modular polynomials and the 26 CM lines. Put B=max(1, max_G Σ|coefficients of G|). Each G has degree in **each variable** ≤38, by the same cyclic subgroup count ψ(N)=N∏_{p|N}(1+1/p), not the total degree (which can reach 74). Both coordinate resultants of F,G are nonzero; constant-in-one-variable cases are allowed since F depends on both. Factoring a possible monomial out of a nonzero resultant preserves its nonzero roots and detects the zero root.

A Sylvester determinant for elimination in Y has deg_Y G rows of coefficients of F and deg_Y F rows of coefficients of G. Their entries have polynomial coefficient 1-norm at most H and B respectively. Expansion and submultiplicativity bound the resultant 1-norm by 41! B³ H^38. Interchange X,Y for the other coordinate. The rational-root theorem gives the assertion with C=41! B³ for numerator absolute values and positive denominators. Either enumerate the bounded rationals or take the rational roots in the two projections and substitute candidate pairs into F,G. The 21 polynomials are fixed finite input-independent data, so no unbounded isogeny or point search is used. This proves decidability for the marked branch, not efficiency.

```python
from fractions import Fraction
from math import gcd
S=[*range(1,19),21,25,37]
orders=[[Fraction(n,k*k) for k in range(1,n+1) if n%k==0
         for b in range(k) if gcd(n//k,k,b)==1] for n in S]
assert max(map(len,orders))==38
assert sum(max(1,u) for row in orders for u in row)==622
assert 2*13*3+3*622==1944
```
