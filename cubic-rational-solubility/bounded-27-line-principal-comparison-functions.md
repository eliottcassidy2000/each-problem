# Bounded principal-divisor comparison functions on the split 27-line cubic surface

This closes the bounded-function interface in the torsor descent computation of [Astra §1](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). The source explicitly allowed enumeration with divisor tests. Here the search degree is fixed from the actual line divisor, so exact linear algebra suffices. It complements the [bounded S-unit generation](https://github.com/eliottcassidy2000/each-problem/commit/c48ebf58a865e44129034ff6def4a9c0a5dceb48) and [Euler's presentation algorithm](https://github.com/eliottcassidy2000/each-problem/commit/e6affb266533dbe938be3c02c14adf1398b80746).

## Proposition

Let X be a smooth cubic surface over a field M of characteristic zero over which all 27 lines are defined. Given a principal divisor D supported on those lines, write D=D_+-D_- with each part effective and disjoint. Put m=sum of negative multiplicities (the lines have hyperplane degree one). If m=0, D=0. Otherwise one can find homogeneous forms P,Q of degree m over M such that div(P/Q)=D, by bounded exact linear algebra.

For each occurrence of a negative line choose a plane containing that line and another intersecting line, so that the plane section is supported on three lines, counted with multiplicity (the residual degree-one component is also an M-line). Each line has intersecting partners in the standard 27-line configuration. Let Q be the product of those m linear plane forms. Then div_X Q is supported on the 27 lines and contains D_-. Calculate its exact multiplicities by the plane-section factorization.

Because D is principal, choose f with div f=D. Then fQ has no poles as a rational section of O_X(m), hence extends to a global section by normality. Moreover restriction of degree-m forms from projective 3-space onto H^0(X,O_X(m)) is surjective, by the hypersurface exact sequence and H^1(P^3,O(m-3))=0. Thus there exists a homogeneous P, nonzero modulo the defining cubic, satisfying

    ord_l(P) >= ord_l(Q)+D(l)        (all 27 lines).

Every right-hand side is nonnegative. Conversely these 27 inequalities suffice. Outside those lines P/Q has no poles since Q has no divisor there; the difference div(P/Q)-D is effective and has hyperplane degree zero, hence vanishes. This uses only ampleness of the hyperplane class and the fact that principal divisors have degree zero.

## Literal finite linear constraints for line order

To check ord_l(P)>=k use an affine coordinate chart at the generic point of the line, with line equations x=y=0 and rational line parameter z. The cubic equation has shape

    F(x,y,z)=x A(z)+y B(z)+terms of order >=2 in x,y,

with A or B nonzero over M(z) by smoothness. Swap x,y if necessary, so B≠0. Work over M(z). The formal implicit recurrence determines y(x) modulo x^k: the coefficient at each new order is determined by one linear division by B(z). This identifies the completed local ring at the generic point with M(z)[[x]], and ord_l(P)>=k is exactly the zero condition on the first k coefficients of P(x,y(x),z).

Each such coefficient is linear in the unknown coefficients of P. Clear the finitely many denominators in z and equate numerator coefficients, producing a finite system over M. Use homogeneous forms modulo multiples of F (a monomial basis of the quotient in degree m) to eliminate identically zero restrictions. Any nonzero nullspace element solves the desired principal comparison. No high-order integer search or unspecified divisor test remains. The expansion orders and all polynomial degree growth are bounded primitive-recursive functions of m and the finite input degrees. The construction of Q uses only intersections of the given lines and factorization of a degree-three plane section.

## Uniform application to the Picard comparison cocycles

Choose six skew exceptional lines E_1,...,E_6, and L=E_1+E_2+L_12, where L_12 is the line meeting E_1,E_2 corresponding to the transform of the line through the two blowup points. Then L,E_1,...,E_6 are the standard Picard basis classes, represented here by divisors with at most three line summands. An arbitrary one of the 27 line classes has L-coordinate in {0,1,2}, and each E_i-coordinate in {-1,0,1}. Galois acts by permuting the 27 line labels; thus the coefficient absolute value in the image of any chosen basis divisor is at most six, uniform over every g. The principal correction

    g D_i - sum_j a_ji(g) D_j

is a signed combination of at most 3+7*6*3=129 line occurrences, counted with multiplicity. Thus m<=129 suffices for every principal comparison. In fact smaller bounds follow from the actual basis type, but this conservative absolute cap is enough.

For each named g and i compute the divisor coefficients, select Q from the tritangent planes, solve the exact jet-linear system, and substitute the resulting ratio into the descent cochain equations. The transition comparison functions needed for the split frame torsor are therefore compiled with a fixed degree cap and finite number-field arithmetic. Their constant cocycle values can be read by evaluating rational identities; arithmetic of algebraic field elements and bounded polynomials suffices.

This proves a primitive-recursive interface given the explicit splitting field, line equations, Galois action, and integral-basis arithmetic. It does not independently prove existence of the comparison divisor class (that is the Picard basis calculation), nor a complete primitive-recursive solver for every cubic, nor the IΣ_1 formalization of the Hasse principle or Sha theorem. The remaining original-equation compilation includes fixed-degree algebraic line/splitting data and global descent charts.
