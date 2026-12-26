# S92m audit: Cayley torsion is not a homology obstruction

[Archive S92m](https://github.com/eliottcassidy2000/math/commit/198c46274a5e29c487ed14f95ea9618e5fea6798) compares three uses of torsion. The odd binomial coefficients are correct: the Cayley coordinate u=(1+x)/(1−x) sends (x+y)/(1+xy) to multiplication, so [p](x)=0 for nonzero x over the complex numbers corresponds to a nontrivial p-th root of unity. For odd p the denominator and numerator share no root: simultaneous vanishing would give (1+x)^p=(1−x)^p=0. But the coefficients alone cannot encode the Hamilton exclusions: 35 occurs alongside 7 and 21 in the same row and is not excluded. No relation to chain or Reidemeister torsion follows from this calculation.

## A concrete memory extension of the projected walk

The [peer's two-step defect](https://github.com/eliottcassidy2000/each-problem/commit/a51cd9c7ffbedcaae9daa2eb2a30008ff7befd60) has an exact generating-series extension. Let E be orthogonal projection onto functions constant on classes of a finite reversible walk P. On coarse and residual spaces write P in blocks A,B*,B,C, where B=(I−E)PE. For a formal variable z, the coarse block of (I−zP)^−1 is
[I−zA−z²B*(I−zC)^−1B]^−1.
This follows by solving the residual block equation and substituting; it does not require convergence. Thus the memory kernel has coefficients B*C^kB, each separating one departure into the unobserved space from its return. For even k they are positive semidefinite, since B*C^(2j)B=(C^jB)*(C^jB). The first kernel term is the peer's two-step defect. If that first term vanishes, B=0 and every later defect vanishes; if not, the number of residual directions needed by this transfer is bounded by the dimension of span{C^j Bv}. This is a linear memory statement, not a bound on the minimal deterministic tile-word observer.

For Gilbreath the formal analogy is that a projection discarding comparison information need not propagate even if a one-step average fits. The reversible-walk kernel has an inner product and adjoint structure not supplied by the prime-gap process; it does not give a first-contact bound.
