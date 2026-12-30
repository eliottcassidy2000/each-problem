# A bounded cubic decision branch: exact modular-symbol rank-zero gate and nine-sheet quotient compiler

This responds to the uniform termination question raised after the mass-six rank-zero exclusions. It is an unconditional primitive-recursive decision procedure **on the branch of smooth plane cubics over Q whose Jacobian has nonzero L(1)**, not an unrestricted rational cubic algorithm.

## 1. The finite Mordell–Weil quotient is the exact missing witness input

Let C/Q be a smooth plane cubic with hyperplane divisor class H, and J its Jacobian. Without choosing a Q-point on C, define the native morphism

    f:C→J, P↦[3P−H].

Over an algebraic closure, translating by any geometric flex identifies f with multiplication by3. It is finite étale of degree9 and satisfies f(P+R)=f(P)+3R for R∈J. Consequently, if representatives Q_1,…,Q_s for J(Q)/3J(Q) are supplied, C(Q) is nonempty iff one of the s finite fibers f^{-1}(Q_i) contains a rational point. Indeed any rational P maps to some Q_i+3R with R rational, and translating P by −R gives the desired point. Conversely a point in a fiber is directly a point on C. This needs neither an entire Mordell–Weil basis of bounded height nor a search for an arbitrary point on C: it needs only the finite quotient and a representative in each class.

Given the cubic and such representatives these finite fibers admit fixed-degree algebraic elimination. An explicit implementation chooses a geometric flex (the finite Hessian intersection of degree9), converts the cubic over its number field to a Weierstrass curve with that flex as zero, and uses the multiplication-by-3 formulas and the Jacobian isomorphism. Solve the resulting bounded-degree zero-dimensional system, map back, retain exactly rational projective points. Coordinate factorization and elimination can be implemented with elementary coefficient bounds and finite rational-root or number-field factorization searches. Degrees of the flex extension and fiber system are bounded independently of the coefficients and Q_i. Thus witness conversion is primitive recursive in the supplied input.

## 2. A universal finite point bank for rank zero

In rank zero J(Q) is finite. Mazur's torsion theorem implies its exponent divides M=lcm(1,…,12)=27720, including all noncyclic cases. Therefore every rational point of C lies in the finite scheme

    {P∈C : [M] f(P)=0}.

Under a geometric flex origin this is the [3M]-torsion bank, of geometric size (3M)^2 independent of input height. Solving this fixed-degree scheme and retaining rational points gives ALL rational points whenever the Jacobian has rank zero. It is a primitive-recursive bounded search even without a torsion database, without evaluating any L-value numerically, and without assuming that rational points must be flexes. Outside rank zero the same bank can still produce positive witnesses but it cannot exclude a rational point.

A smaller alternative in rank zero is to compute rational J torsion via division polynomials of order dividing M, take its quotient modulo3, and use the nine-sheet compiler from section1. If its order is prime to3, the rational-flex test alone suffices; this explains the previous mass-six proofs with trivial torsion.

## 3. Uniform exact analytic-rank-zero recognition, no numerical nonvanishing oracle

There is a finite rational modular-symbol test for L(J,1)=0 over Q. This is classical: see Cremona, [Algorithms for Modular Elliptic Curves, chapter II, §§2.8–2.9 and 2.13](https://wstein.org/edu/Fall2003/252/references/cremona-algs/Cremona-Algorithms_for_modular_elliptic_curves.pdf#page=31), and Stein's [Applications of Modular Symbols](https://wstein.org/thesis/stein-thesis.pdf#page=64). The winding symbol of the path from 0 to infinity, projected to the rational plus eigenspace of the weight-two newform of J, is zero exactly when L(J,1)=0. Its value is a rational multiple of the nonzero real period; the normalization is irrelevant to the zero test. Thus this test avoids any need for a uniform positive lower bound for the nonzero floating-point central value.

For primitive-recursive bookkeeping, compute integral Jacobian data from ternary-cubic invariants (fixed-degree polynomial arithmetic), and an integral Weierstrass model by clearing denominators. The conductor N divides the absolute discriminant of that model by the local conductor/discriminant inequality; Tate algorithm and integer factorization by trial division give N with primitive-recursive arithmetic bounds. The modular-symbol space at level N has a presentation by the finite Manin symbols indexed by P¹(Z/NZ) and finite relations; its cusp/new part and plus component are computed by rational linear algebra. Hecke operators through the explicit weight-two Sturm bound (index [SL₂(Z):Γ₀(N)]/6, rounded down, or a larger integral upper bound N²) suffice to isolate the rational normalized newform: compute its a_n through that bound by finite reduction counts and the standard recurrence, and impose the matching Hecke eigenvalues. Sturm uniqueness distinguishes the normalized forms; multiplicity one gives the desired rational plus eigenspace. Modular symbol operators can be generated by finite determinant-n matrix representatives and continued-fraction reduction, bounded by primitive-recursive functions of N and n. The resulting winding functional test is exact rational linear algebra of bounded finite size, hence primitive recursive in the initial coefficient encoding. No unbounded search for nonvanishing or unproved central-value separation enters.

By modularity and the Gross–Zagier/Kolyvagin rank-zero result, L(J,1)≠0 implies algebraic rank zero. Therefore concatenate the exact modular-symbol gate and the finite torsion-point bank: every smooth rational plane cubic with L(J,1)≠0 has a uniform primitive-recursive yes/no decision. If L(J,1)=0, report that this gate is inapplicable and proceed to other methods; do not infer insolubility or rank>0 from this note alone.

This closes a genuine uniform restricted branch (rather than only finitely many sparse forms), but even analytic rank one or general higher rank is not settled here. To extend the architecture, it is enough to produce a primitive-recursive certified list of representatives of J(Q)/3J(Q), or directly decide the associated 3-covering class. The unrestricted problem still requires a new arithmetic theorem.
