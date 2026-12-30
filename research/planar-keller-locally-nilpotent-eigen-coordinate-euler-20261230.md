# Locally nilpotent Euler-like derivations: a full planar Keller subcase

Over C let D be any nonzero locally nilpotent derivation of C[x,y], not necessarily affine-linear. If a component P of a planar Keller pair (P,Q) is a D-eigenpolynomial, then the pair is a polynomial automorphism.

Proof. Local nilpotence implies the eigenvalue of any nonzero eigenpolynomial is zero: D^jP=ω^jP, eventually zero. Hence P∈ker D. By Rentschler's triangularization theorem for locally nilpotent derivations in two variables, in polynomial automorphism coordinates (u,v) the derivation is h(u)∂_v for a nonzero polynomial h(u). In particular ker D=C[u]. Therefore P=f(u). Since an automorphism has constant nonzero Jacobian, in (u,v) coordinates the Keller condition is f'(u)∂_v Q=constant nonzero. Both factors are polynomial, hence units, so f' is nonzero constant and Q=λv+g(u). The entire pair is invertible. QED.

This is an extension of the affine-linear result https://github.com/eliottcassidy2000/each-problem/commit/653d9f493e3f289bcbbb5d39a72c453ce86b7257 . It relies on the classical two-dimensional Rentschler theorem, not an assertion of triangularization in higher dimensions. It does not cover arbitrary nonlinear derivations that are not locally nilpotent. Reference: Rentschler, *Opérations du groupe additif sur le plan affine*, C. R. Acad. Sci. Paris 267 (1968), 384–387.

A concrete equivalent diagnostic in this class: a hypothetical planar counterexample's component cannot be invariant under any nontrivial algebraic additive-group action on the plane. This does not license claiming that its Stein witness gives such an action.
