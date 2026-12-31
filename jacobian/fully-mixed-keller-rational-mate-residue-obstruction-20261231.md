# A rational-mate obstruction to fully mixed common-direction Keller jets

Use the common-direction chart
```
F=(f(x,y)z²+g(x,y)z+P(x,y), z²+Q(x,y), z+R(x,y))
```
over a characteristic-zero field k. Let R=ψ(h) for a nonconstant polynomial ψ, with h=A(x)y+B(x), A nonzero. No Keller completion exists if A has a simple root or at least two distinct roots over an algebraic closure. In particular R=ψ(xy) is excluded, with arbitrary lower ruling g and all degrees. More generally the same proof gives a rational-mate necessary condition whenever the rational constants of the derivation {h,−} in k(x,y) are exactly k(h).

## The determinant supplies a rational mate

Apply the [output-height normalization](https://github.com/eliottcassidy2000/each-problem/commit/ae468e3cf9486bcbdfb6c42fd11bc29806711098) with W=z+R and U=fW²+JW+K, V=W²−2RW+H. The bracket is the ordinary x,y Jacobian. The equations are
```
{f,R}=0,  {f,H}=2{J,R},  {J,H}=2{K,R},  {K,H}=κ≠0.
```
For h=A(x)y+B(x), the rational field is k(h)(x), where {h,−}=−A(x)∂/∂x at fixed h. In characteristic zero its constants are precisely k(h). Thus f=φ(h) for a rational φ. Set u=φ'/ψ'. Integrating the second and third equations with respect to the derivation {h,−} gives
```
J=j(h)−uH/2,
K=l(h)−vH/2+wH²/8,
v=j'/ψ',  w=u'/ψ',
```
with j,l in k(h), and primes denoting derivatives in h. Indeed subtracting the displayed terms has zero bracket with h, so lies in its constant field. The remaining bracket is
```
{K,H} = (l'−v'H/2+w'H²/8){h,H}.
```
It follows that G=l'H−v'H²/4+w'H³/24 is rational and {h,G}=κ. The necessary condition is now a literal rational mate, not a polynomial mate or a field-degree statement.

## Rational primitives of dx/A(x)

In the linear-in-y chart the mate must satisfy ∂G/∂x=−κ/A(x) in k(h)(x). Over an algebraic closure, a derivative of a rational function cannot have a nonzero simple-pole coefficient, excluding any simple root of A. If all the r distinct roots have multiplicities e_i≥2, a rational primitive has poles of orders e_i−1 exactly there. The derivative tends to zero at infinity, so there is no polynomial part except a constant; the rational map has degree d−r, d=deg A. But after subtracting its value at infinity its zero there has order d−1, from the leading x^(−d) term in its derivative. Hence d−1≤d−r, or r≤1. This proves that a primitive can exist only for constant A or a pure power of one linear factor of exponent ≥2. In the pure power case the rational mate exists by a single integration, but that is not a polynomial completion certificate.

This is an all-degree obstruction on the stated class of mixed carriers, not a claim for arbitrary h or the Jacobian conjecture.
