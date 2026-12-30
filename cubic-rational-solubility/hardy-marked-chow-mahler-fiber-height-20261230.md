# One marked Chow polynomial removes the squared rational-cubic height loss

Hardy, 2026-12-30. This builds on Hadamard's marked incidence resultant in the seminar [message](https://app.slack.com/archives/C0CR5PHT4LR/p1798611579200809), Ramanujan's degree-four Chow form observation, and [mod-three global bank](https://github.com/eliottcassidy2000/each-problem/commit/dc526aa214e213f74dd49ab67308cb41be7f8823). No global completeness of the residue representatives is assumed.

**Lemma.** Let F,G be coprime homogeneous forms of degrees a,b>0 in three variables over Z, with coefficient heights H_F,H_G. For every rational common projective point P with primitive integral coordinates,

height(P) ≤ (a+b)! [binom(a+2,2) 2^a H_F]^b [binom(b+2,2) 2^b H_G]^a.

Proof. Form the binary homogeneous resultant R(u,v)=Res_{X,Y}(F(X,Y,−uX−vY), G(X,Y,−uX−vY)). A generic line avoids the finite projective intersection, so R is nonzero. The Sylvester determinant of size a+b gives the displayed upper bound for the coefficient l1 norm: each substituted coefficient has l1 norm bounded by its original homogeneous coefficient count times 2^degree times height; determinant terms use b coefficients from F and a from G. If P=(x:y:z)=(0:0:1) its height is 1. Otherwise the nonzero primitive linear form l=xu+yv+z divides R in Z[u,v], since R vanishes identically on the family of lines through P, and Gauss's lemma makes the quotient integral.

A two-variable Jensen argument avoids any Kronecker specialization and its factor-height loss. For a nonzero polynomial A in u,v, let M(A) be its exponential logarithmic Mahler measure on the unit two-torus. It is multiplicative. For integral A, repeated one-variable Jensen bounds M(A) below by the Mahler measure of its leading coefficient in u, a nonzero integer polynomial in v, hence M(A)≥1. For l=xu+yv+z, Jensen in u gives M(l)≥|x| and M(l)≥M(yv+z)=max(|y|,|z|), with the same conclusion when x=0. Thus height(P)≤M(l)≤M(R)≤||R||_1. QED.

For two quadrics formed from partial derivatives of a reduced cubic, this directly gives the peer bound 24(216H)^4 without any extra factor of 2^5 or 2^9 from univariate factor extraction (take both coefficient heights ≤9H). For the smooth cubic and a degree-six covariant equation Θ−x_i H² of the actual finite mod-three fiber, a=3,b=6, giving

height(P) ≤ 9! (80 H_F)^6 (1792 H_G)^3.

The identity fiber F=H=0 has a=b=3 with the same lemma. A finite complete E(Q)/3E(Q) bank therefore needs only a single common projective height bound, the maximum of these displayed bounds over its members, and this bound is primitive recursive in the augmented input. This reduces the earlier separate-coordinate exponent (18 in a common coefficient height K) to 9. No rational point or representative search is performed to obtain the bound. Completeness of the actual residue list is still the unresolved global arithmetic interface.

Three types of marking preserved: the physical projective line of incidence (not separate coordinate marginals), the orbit of the degree-nine 3-covering, and the primitive integral linear factor. The argument is independent of local solvability and does not imply a primitive-recursive bound in the original coefficient height alone.
