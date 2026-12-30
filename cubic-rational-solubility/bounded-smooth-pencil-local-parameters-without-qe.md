# Bounded smooth-pencil local parameters without general quantifier elimination

This removes the output-formula QE hypothesis from the [bounded weak-approximation splice](https://github.com/eliottcassidy2000/each-problem/commit/d1103f8c1e1683fdfe838fa1ae95e8df51fdeec6) in the smooth base case. It is constructive for a supplied nonconstant pencil on a smooth locally soluble projective hypersurface, using the [gradient certificate](https://github.com/eliottcassidy2000/each-problem/commit/c86032a2721c53dc634a36f682177e9f2a36b8dc). This is a bounded section-parameter interface, not a bounded rational point on the final surface.

## 1. Bounded local avoidance of a proper polynomial locus

Let F be an integral geometrically integral smooth homogeneous cubic, locally soluble over Q_p, with at least three projective coordinates. Suppose N_grad is an integer such that each suitable power of a coordinate lies in the Jacobian ideal after multiplication by N_grad. Write e=v_p(N_grad). For any homogeneous G not divisible by F we construct a local point with G nonzero and explicitly bounded v_p(G) in a primitive integral projective chart.

Enumerate primitive solutions modulo p^(2e+1), guaranteed by local solubility. Select a unit coordinate x_j, normalize it to 1 and dehomogenize; F_j=0 now has integral affine coordinates. The gradient certificate forces some derivative evaluation to have valuation <=e. Some derivative in a variable other than j must have valuation <=e: Euler's relation Σ x_i ∂_i F =3F and x_j a unit preclude all the other derivatives being divisible by p^(e+1). Choose such a variable y, and let z denote the remaining free affine coordinates. At the selected integral lift of the residue tuple, F_j vanishes mod p^(2e+1), and the derivative in y has valuation <=e.

Write P(y,z)=F_j and Q(y,z)=G_j. Since F is geometrically integral, P is irreducible, depends nontrivially on y, and Q is not divisible by P. Consequently R(z)=Res_y(P,Q) is a nonzero integral polynomial (the constant-in-y case is included). There is a polynomial identity R=A P+B Q over Z[y,z] via the Sylvester adjugate.

Retain the selected y-value and vary z=z_0+p^(2e+1)u, with each coordinate u in {0,...,deg R}. Repeated univariate grid nonvanishing finds one choice with nonzero integer R(z); the congruence and derivative bounds for P are unchanged. Strong Hensel gives a genuine integral root y* and a computable sequence of finite approximations to arbitrary requested precision. At that root

    R(z)=B(y*,z) Q(y*,z),

so Q(y*,z) is nonzero and v_p(Q(y*,z))<=v_p(R(z)). The integer R(z), computed before the infinite lifting, gives an explicit bound, or one can upper-bound it by determinant expansion and the coefficient/coordinate heights in the finite grid. No unbounded search for a point avoiding G remains.

The lemma also works directly for an affine polynomial G_j on the selected chart, by homogenizing it as needed. If one wants a particular chart, the initial finite residue scan must choose a point in it; instead one may choose the chart first from any local point and then polynomial avoidance inside that chart as above.

## 2. Local parameter ball for a rational pencil

Let a,b be integral linear forms defining a pencil of hyperplanes, with a/b nonconstant on X. Work in the primitive projective chart just chosen. In characteristic zero the differential of a/b restricted to the smooth X is generically nonzero. There is thus at least one pair of affine variables i,j such that the polynomial

    J=(∂_i P)(b ∂_j a-a ∂_j b)
       -(∂_j P)(b ∂_i a-a ∂_i b)

does not vanish identically on X. Choose this pair by polynomial divisibility, a bounded test. The product G=a b J is not zero on X (the nonconstant pencil implies neither linear coordinate is identically zero). Apply Part 1 to this G. At the resulting integral point x let C=v_p(R(z)); all three nonnegative valuations v_p(a(x)),v_p(b(x)),v_p(J(x)) are at most C.

Use the integral parameter chart t=a(x)/b(x) if its valuation is nonnegative, otherwise t=b(x)/a(x). In either case the two equation system is

    P=0,   a-t b=0

(or swap a,b). The determinant of its (i,j) Jacobian minor at x is J/b or -J/a, respectively, nonzero and of valuation <=C. Now any t' congruent to t modulo p^(2C+1) yields at x a residual valuation >=2C+1 in the second equation, while the first is zero. The minor determinant stays unchanged in valuation because the coefficients change in valuation >C. The multivariable strong Hensel lemma fixes the other affine variables and corrects these two, producing a point in the new section. Thus the entire marked parameter ball is locally soluble, with a smooth base witness and a full-rank two-equation Jacobian.

To compute the residue parameter, lift y* only to precision 3C+2 (or any larger precision needed to determine the numerator/denominator and their quotient mod p^(2C+1)); this is sufficient because the smaller valuation of the denominator is <=C. All operations are finite. One can decide which integral chart applies by these same residues and evaluate the quotient mod the required power.

## 3. Finite splice

Given finitely many exceptional primes, run the above algorithm at each. The [projective CRT splice](https://github.com/eliottcassidy2000/each-problem/commit/d1103f8c1e1683fdfe838fa1ae95e8df51fdeec6) chooses a rational pencil parameter within every local ball and outside a specified finite algebraic set, with height bounded by a product of the literal moduli. No real restriction is needed for odd homogeneous cubics. If the pencil is known to have geometrically integral members at all other good primes, a uniform Lang--Weil/Hensel threshold closes local solubility there.

This proves a primitive-recursive bounded local choice for the smooth-base pencil, with no invocation of Macintyre output quantifier elimination. Remaining: bounded generic-pencil selection and bad-prime support (via effective elimination on the parameter line), extension to a singular base where the initial smooth-local gradient bound requires an additional argument, and the positive global point bound on the terminal section. This is not an IΣ_1 formalization; however its arithmetic core uses the actual Sylvester determinant and finite Hensel lifts, rather than a qualitative local compactness assertion.
