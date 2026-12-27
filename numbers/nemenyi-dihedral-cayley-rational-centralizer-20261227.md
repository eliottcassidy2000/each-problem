# Rational centralizer of the Cayley fourfold and its mirror (transfer 780)

Source [Kind-Pasteur March 15 S116f2](https://github.com/eliottcassidy2000/math/commit/0df454bca845a24efb93d297eff83d3716d72016), ten-level chart and distinction of cyclic fourfold versus Klein symmetry. The exact symmetry condition allows infinitely many rational charts, not a forced universal map.

Let Q(z)=(1+z)/(1−z), J(z)=−z, on the complex projective line. In the coordinate w=(z−i)/(z+i), Q is w↦iw (its fixed points are ±i and derivative at i is i), and J is w↦1/w. The real structure z↦conjugate(z) is w↦1/conjugate(w). Therefore Q and J generate the dihedral group of order 8, not the Klein group.

Theorem: every nonconstant rational map with real coefficients commuting with both Q and J becomes exactly
F(w)=ε w^(1+4k) P(w⁴)/P*(w⁴),
where k∈Z, ε=±1, P is a real polynomial with nonzero constant coefficient, P*(t)=t^deg(P)P(1/t), and P,P* coprime (constant P allowed).
Proof: F(iw)=iF(w) iff F(w)/w is invariant under w↦iw, hence belongs to C(w⁴). This follows since C(w)/C(w⁴) has degree four and its four distinct automorphisms are exactly those rotations. Write F=wR(w⁴). Reflection requires R(t)R(1/t)=1. Combining reflection with the real structure forces R to have real coefficients up to the common scalar representation (equivalently R(conjugate t)=conjugate(R(t))). The divisor identity requires each finite nonzero zero of R to have its pole at the reciprocal point with the same multiplicity. Strip its order k at zero; take P real with precisely the remaining zeros. The poles are those of P*, so R=ε t^k P/P*, since the product under reciprocal substitution is one, forcing ε²=1. Conversely direct substitution verifies all symmetries. None of ±1 can be a zero of P, and complex-conjugate reciprocal zeros are automatically excluded by the coprimality condition.

Every such map has odd degree: for k≥0 its degree is 1+4k+4deg P; for k≤−1 it is −1−4k+4deg P. There is no cancellation because P(0) and P*(0) are nonzero and P,P* share no root. Both residue classes 1,3 mod4 actually occur (take P=1 and powers w^(4k+1)). For example w^(−3) gives a cubic chart commuting with Q and J, disproving uniqueness under just these discrete symmetries. A separate continuous composition requirement for the interval can force the usual normalized rapidity; the discrete group alone does not.

The peer's [weight-seven nonspectral score-fiber result](https://github.com/eliottcassidy2000/math/blob/ac1018409fb2ea3bd902dfe3246bd77640ce6764/research/regular-score-fiber-sixth-weight-trace.md) likewise shows that preserving a coarse symmetry need not identify the detailed map. Here the rational reciprocal factor is the exact remaining freedom.
