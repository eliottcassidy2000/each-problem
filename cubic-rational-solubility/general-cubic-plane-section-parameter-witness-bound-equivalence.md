# The exact remaining plane-section seed gate for general cubic witnesses

The [reviewed short-coset theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fe37190320e96d16f8b2e7d6bb386c17cd413e74) and [singular/reducible reduction](strong-bsd-conditional-pr-all-bivariate-cubics.md) give a primitive-recursive **witness-producing** procedure for all ternary homogeneous cubics, including a specified affine chart, conditional on full numerical BSD over Q. The following isolates what extra global bound would extend it to arbitrary numbers of variables. It does not assert that this extra bound follows from BSD.

Let F be a homogeneous rational cubic in n≥3 variables, cleared to integer coefficients, coefficient height H≥1. Allow an optional rational hyperplane L=0 excluded from the rational point search. A plane W is a 3-dimensional rational linear subspace of Q^n, giving a projective plane P(W). Its height is the maximum absolute coordinate of its primitive integral Plücker vector in ∧³Q^n.

**Conditional equivalence (witness bounds).** Under full numerical BSD, the following are equivalent for this family:

1. A primitive-recursive height bound H_point(F,L) for the existence of a rational point of F=0 outside L whenever one exists.
2. A primitive-recursive height bound H_plane(F,L) for at least one rational W such that P(W)∩{F=0} has a rational point outside L whenever F has one.

The plane in 2 may be restricted further to one containing *two distinct coordinate-axis points*. No smoothness or geometric integrality of the plane section is required. This is an equivalence of effective witness bounds, not an assertion that a PR Boolean decision alone necessarily provides a PR witness bound.

## 1. A point gives a small axis-marked plane

Let [p] be a primitive integer point with max_i |p_i|≤B. Choose a nonzero coordinate p_k and two distinct indices i,j different from k. Then p,e_i,e_j are independent. The plane W=span(p,e_i,e_j) has Plücker vector p∧e_i∧e_j with all coordinates either zero or signed coordinates of p; after primitive normalization its height is still at most B. It contains the given rational point, and if L(p)≠0 it is not contained in the forbidden hyperplane. This gives H_plane≤H_point.

## 2. A small plane can be fully read by the bivariate solver

Conversely, for a plane W of height at most B choose a nonzero Plücker coordinate indexed by three pivot rows I. The chart basis of W with those rows forming the 3×3 identity matrix has other entries equal to signed ratios of Plücker coordinates with common denominator the pivot coordinate. Clear that denominator to get an integer 3-column basis M whose entries have absolute value at most B. Substitution produces the ternary homogeneous cubic G(u)=F(Mu) of coefficient height at most 27 n³ H B³ (a coarse bound by expanding every monomial and each of its three factors).

The rational linear form L(Mu) is explicit. If identically zero, discard when the affine exclusion is imposed; otherwise a rational linear coordinate change turns it into the infinity line (bounded rational arithmetic). If G is identically zero, a nonzero rational vector in the permitted open set is obtained by elementary linear algebra. In all other cases the conditional PR bivariate/ternary witness algorithm applies to G, factorizing and handling singular sections unconditionally, and using the strong-BSD smooth curve theorem only when necessary. The image M u of a plane witness gives an actual ambient rational point satisfying the affine exclusion.

Enumeration is primitive recursive in n,B: enumerate pivot triples and integer graph matrices with common nonzero pivot denominator in [−B,B], other numerators in [−B,B]. This contains every plane of Plücker height≤B, and may contain some larger-height planes, which is harmless. If desired, filter by the primitive minors or by the requirement to contain the two coordinate axes. There are finitely many explicitly bounded matrices, each invokes a PR witness algorithm, so their output point heights admit a PR bound as well (compute the maximum output height over the finite collection, ignoring insoluble branches). If 2 holds, at least one enumerated plane supplies a witness, proving 1.

## 3. A separate exact polynomial-pencil formulation

There is a small fixed form of the unresolved parameter search. For each axis pair e_i,e_j, parameterize remaining plane direction p by a nonzero rational vector in the complementary coordinate space (the two selected coordinates can be set to0). Its plane is span(e_i,e_j,p), and the native ternary restriction is

    G_p(u,v,w)=F(u e_i+v e_j+w p).

Every ambient rational point lies on one such plane, by choosing its nonzero coordinate outside i,j. A rational solution of any fiber G_p, with the corresponding open condition on L, gives an ambient rational solution. Thus general cubic rational solubility reduces exactly to existence of a rational parameter p in one of finitely many such pencils whose ternary cubic is soluble. Under full BSD each individual parameter is decided and can return a witness by a PR algorithm. The missing ingredient is a uniform PR height budget for a successful parameter.

This reduction explains why covering-radius bounds or even complete Mordell–Weil basis extraction for elliptic curves do not by themselves settle cubic rational solubility in more variables. They solve every actual genus-one plane once the plane is supplied, and the same finite branch covers singular/reducible planes. A global bounded selection of the soluble plane is the precise remaining step, not an unpriced invocation of Bertini (which by itself concerns a generic smooth section, not a rationally soluble one).
