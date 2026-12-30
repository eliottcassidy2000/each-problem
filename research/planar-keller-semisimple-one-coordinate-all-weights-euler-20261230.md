# All nonzero semisimple linear Euler weights in planar Keller pairs

Over an algebraically closed field of characteristic zero, let D=αx∂_x+βy∂_y be a nonzero semisimple linear derivation. Suppose (P,Q) is a planar Keller pair with P a D-eigenpolynomial. Then (P,Q) is a polynomial automorphism.

Proof. The nonzero linear part of P at the origin forces its weight to be α or β. Exchange x,y to assume α, and project Q to weight β by the Jacobian-homogeneity argument in https://github.com/eliottcassidy2000/each-problem/commit/e00e184b611c2cb8649005037cd64604676724f0. It suffices to analyze possible monomials of P.

If α and β are linearly independent over Q, only x has weight α. If their ratio is negative rational with both nonzero, rescale D to coprime opposite integer weights and use the preceding mixed-sign proof: P is linear.

If both weights are nonzero with positive rational ratio, rescale to positive integers a,b. A monomial x^i y^j of weight a must have i=1,j=0 or i=0 and j=a/b a positive integer. Thus P=cx+d y^{a/b} when this exponent is integral, otherwise P=cx. If c≠0, P is a triangular coordinate. If c=0, invertibility of the gradient at zero forces a/b=1 and d≠0. When a=b, simply choose a complementary linear coordinate. In every case P can be made the first coordinate by a polynomial automorphism.

If exactly one weight is zero, say β=0, α≠0: for weight α the general form is P=x f(y), and projection of Q to zero weight is g(y). The projected determinant is f(y)g'(y)=constant nonzero, hence f is a nonzero constant. For eigenweight zero, P=f(y); the full Jacobian equation gives f'(y)∂_x Q=constant nonzero, so f' is a nonzero constant. The symmetric case α=0 is the same.

Finally once P is a polynomial coordinate, use automorphism coordinates (u,v) with u=P. The Keller pair has form (u,R(u,v)) with ∂_v R a nonzero constant, so R=λv+g(u); its inverse is polynomial. QED.

This applies to every nonzero semisimple linear derivation after diagonalizing it by a linear coordinate change. It does not cover the zero derivation (every polynomial is then an eigenfunction) or nonlinear Euler derivations. It is not a proof of the general planar Jacobian conjecture.
