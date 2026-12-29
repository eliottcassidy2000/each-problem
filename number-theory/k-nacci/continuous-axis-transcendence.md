# An intrinsic continuous interpolation of the k-nacci axis

Archive [S18q](https://github.com/eliottcassidy2000/math/commit/b414d69b5156468a7e34297940be5c2eb83c9ba5) used piecewise linear interpolation. The exact polynomial root equation suggests a more natural coordinate:
[
K(x)=-\frac{\log(2-x)}{\log x},\quad D(x)=K(x)-1\qquad(1<x<2).
]
Then D(rho_k)=k-1, without any interval fitting. It is real analytic and strictly increasing from 0 to infinity. Indeed K is the weighted mean of t/(2-t) on [1,x] under weight dt/t, using the integral formulas for the two logarithms. The integrand is strictly increasing. As x->1 the ratio tends to 1; as x->2 its numerator diverges. Every real k>1 has a unique nontrivial root x in (1,2) of x^k(2-x)=1.

**Arithmetic boundary theorem.** If k>1 is rational a/b, its x is an algebraic unit, since x^a(2-x)^b=1 is a monic (up to sign) polynomial with constant -1; substituting 2-x gives the same property for 2-x. Conversely if x is algebraic and k algebraic irrational, Gelfond-Schneider makes x^k transcendental, contradicting x^k=1/(2-x). Thus for algebraic x the coordinate K(x) is either rational or transcendental, and it can be rational only if both x and 2-x are algebraic units.

For every rational x in (1,2), x is not an algebraic integer, so K(x) is transcendental. Also sqrt2, sqrt3 are nonunits by their norms, hence their exact coordinates are transcendental although the magnitudes are algebraic. More generally if x has an algebraic conjugate y in (0,1), rational k is impossible since y^k(2-y)<y(2-y)<1. For x=2cos(pi/7), one conjugate is 2cos(3pi/7) in (0,1), giving the same conclusion.

Numerically D(sqrt2)=0.5431066063, D(sqrt3)=1.3974934752, D(sqrt(pi))=1.5864655519, D(2cos(pi/7))=1.7496631918. These differ from the prior linear interpolation because the observer is now intrinsic to the power-plus-geometric-sum equation.

**Cassidy epsilon connection.** The archived epsilon=1-rho≈0.00306086044998575 corresponds on the new axis to K(2-epsilon)≈8.3703424180, strictly between depths 8 and 9. Taking the close, algebraic-irrational depth sqrt(70) yields a *provably transcendental* epsilon E determined by E(2-E)^{sqrt(70)}=1, E in (0,1). It is approximately 0.0030688959354, a difference of ~8.04e-6 from the target, and is not asserted to equal that target. For all algebraic irrational depths k>1 the same proof gives transcendental E=2-x. This supplies a family of genuine exponentiation/addition constants, not an identification with the literal tournament angle or a proof of Hardy. The prior calibrated angle definition remains separate.