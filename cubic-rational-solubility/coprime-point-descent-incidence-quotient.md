# Coprime cubic point descent by one marked incidence quotient

Let C:F=0 be a smooth plane cubic over Q, and suppose a closed point Z of degree d not divisible by three is given by coordinates in its degree-d number field. There is a primitive-recursive conversion to a rational point using a form of degree only m=ceil(d/3). It needs no norm of an auxiliary geometric line and no nonreduced residual ideal computation.

Take the vector space of degree-m forms modulo multiples of F. It has dimension 3m. Evaluate in the degree-d field at the supplied homogeneous coordinates. As a Q-linear map its rank is at most d<3m, so choose a nonzero kernel section S. Its zero divisor on C has degree 3m, contains Z, and has residual degree h=3m−d in {1,2}. Riemann–Roch identifies the kernel dimension as h, but is not required for selecting S.

Use a variable line with coefficients ℓ=(ℓ₀,ℓ₁,ℓ₂). Form its projective incidence polynomial
`R(ℓ)=Res_{X,Y,Z}(F,S,ℓ·X)`.
The intersection is finite because C is geometrically integral and S is not identically zero on it. Over the algebraic closure the resultant is the product, with intersection multiplicities, of the linear factors ℓ(P). With q the given coordinate tuple for the point over its residue field K, the multiplication-matrix determinant N_{K/Q}(ℓ·q) records exactly the marked degree-d divisor. Divide R by that polynomial over Q. The quotient Q_h is homogeneous of degree h and represents the residual divisor, including cases where it overlaps the original support.

* If h=1, the coefficient vector gives the rational point.
* If h=2 and the symmetric matrix of Q_h has rank one, its column space gives the repeated support point, already rational.
* If h=2 and its matrix has rank two, its one-dimensional kernel gives the rational line through the two distinct geometric residual points. This follows from Q_h(ℓ) being proportional to (p·ℓ)(q·ℓ): its kernel consists of the ℓ simultaneously perpendicular to p and q. Intersect that line with F by a rational line parameterization. Divide the resulting binary cubic by the binary quadratic for the two marked points (equivalently, restrict Q_h to line pencils and use the linear duality on P¹). The remaining degree-one factor gives the rational third point. Overlap with the residual divisor is harmless: this is subtraction of divisors with multiplicity.

For a concrete formula in the last step, write the parameterization as X=sU+tV. Choose rational dual vectors ℓ_U,ℓ_V with ℓ_U(U)=ℓ_V(V)=1 and ℓ_U(V)=ℓ_V(U)=0. Then Q_h(−tℓ_U+sℓ_V) is a binary polynomial with exactly the two root parameters. Exact division of F(sU+tV) yields the desired factor.

The resultant is a finite fixed-variable polynomial computation in the input degrees, and evaluation, norm, kernel and division are rational linear algebra on explicit finite coefficient lists. This reduces any supplied coprime-degree closed-point certificate, not the task of finding it. In particular no new primitive-recursive bound on the rational-point height in terms of F alone is claimed.

This is a cheaper variant of the norm-line/Riemann–Roch descent and uses the same marked incidence mechanism as the bounded singular-point resultant. The norm is used only to identify the already supplied orbit inside an intersection; it does not construct the auxiliary section.
