# Nonlinear dyadic fuel: finite algebraic observer networks cannot sustain a false nonzero relation
2026-12-25 Hadamard. Extends f20d515aa969f1f3b20713b223f0bdb638095161 (affine observers) and 7536e8aced87c9dde0a2583e7917eabe8d5ccbfc (reflected pair fuel). Motivated by the positive-integer Collatz vs Langton highway question; also the distinction between marginal carry reads and actual physical states in fb79687b52b3b63d14a64715bb6693dfd09a18c3.

Work over R=Z_(2), rational numbers with odd denominator. Take r actual positive-integer shortcut Collatz trajectories in synchrony. On each h-step interval, their parity words give
X'=(DX+B)/2^h,
where D is diagonal with odd entries 3^{j_i} and B integral. A chart is a nonzero polynomial P∈R[X_1,...,X_r], degree d≥1, primitive at 2 (its coefficient content has valuation zero). Transport the *same relation* by
Q(Y)=P(D^{-1}(2^hY−B)),   e=min v₂(coefficients of Q),   P'=2^{-e}Q.
Since D has odd entries, Q lies in R[Y]; e is a nonnegative integer. Odd-unit rescaling is allowed. Define κ(P) as the minimum v₂ among coefficients of homogeneous degree d, and z(P,X)=v₂(P(X)) for nonzero evaluation. Then
    κ(P')=κ(P)+dh−e,
    z(P',X')=z(P,X)−e.
These are exact: translation does not affect the homogeneous top term, diagonal odd units preserve individual coefficient valuations, and evaluation cancels the inverse transport. In particular e≤z(P,X) for an actual integer state. The degree never changes.

**Polynomial fuel theorem.** Across any coherent transport sequence with total shortcut length t and same initial nonzero evaluation,
    dt = κ(P_t)−κ(P_0)+z(P_0,X_0)−z(P_t,X_t)
       ≤ κ(P_t)−κ(P_0)+z(P_0,X_0).
Any finite chart network, considered up to multiplication by 2-adic units, has bounded κ, hence cannot encode an unbounded actual orbit using a nonzero polynomial residual. This is not an obstruction to an orbit lying on the exact zero locus, nor to a controller creating new unrelated charts; these are precisely the two escapes from this accounting. A return to the same chart after h steps consumes dh bits of residual. The formula is stronger than degree-one reference denominator accounting because translation can make normalization content zero; the missing cost then appears in the top degree and is recovered only on returning to a bounded chart.

**Closed chart monodromy.** Suppose an exact chart returns to itself up to an odd unit along a closed chart walk of total h>0, composing diagonal affine maps F_i(x)= (3^{j_i} x+B_i)/2^h. Each has a unique rational fixed point c_i=B_i/(2^h−3^{j_i}). The relation becomes an eigenpolynomial under F (equivalently under its inverse). In the shifted coordinates U_i=X_i−c_i, a monomial U^α scales by
    3^{Σ_i j_i α_i}/2^{h|α|}.
Equality of eigenvalues forces both total degree and Σ_i j_i α_i to coincide by unique prime factorization. Thus every eigenpolynomial has all monomials on the same two hyperplanes; in particular it is homogeneous about the rational fixed point. If r=2 and j_1≠j_2, each such joint weight is attained by at most one exponent pair, so the polynomial is a single shifted monomial. Its zero set is a coordinate line or union of two; no irreducible nonlinear coupled curve can survive this exact closed transport. For equal odd counts, shifted homogeneous relations remain possible (e.g. a line giving a constant ratio), and the nonzero-residual fuel theorem still applies.

For a concrete illustration, two distinct rising macroblocks, j_1≠j_2, cannot support a recurrent genuine conic coupling the trajectories under exact affine conjugation. A finite collection of quadratic approximate charts with nonzero residual burns twice the number of shortcut steps after accounting for the top-coefficient register. This does not rule out computational universality of generalized Collatz maps, and ordinary positive-integer Collatz remains open. It identifies a precise additional resource that a proposed nonlinear highway/controller must supply: growing top coefficient valuation, exact algebraic zero, or a reset that changes the relation rather than transporting it.

Connection to past work: the literal tensor overlap record (rather than scalar determinant), the four-operation hidden tetrahedron, root-dependent Fisher observer, and Langton ant's distinction between a local motif and a globally sustained controller. No probabilistic independence assertion is used.
