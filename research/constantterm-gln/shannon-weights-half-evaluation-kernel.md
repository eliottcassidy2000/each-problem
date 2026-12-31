# GLN Weights: the exact contextual half-evaluation ideal

Full source read [Weights.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Weights.lean). No Lean kernel replay. The source's EvaluatesAtHalf predicate quantifies over every Laurent-polynomial context L and every exponent predicate P invariant under shifts of one coordinate i. This has a much simpler exact algebraic characterization.

Identify WeightRing with A=Z[X_j^±1 : j≥0] (each individual Laurent polynomial involves finitely many variables). Let σ_i substitute X_i=1/2 while retaining all other variables formally in Z[1/2][X_j^±1:j≠i].

**Theorem.** EvaluatesAtHalf(i,g',g) holds iff σ_i(g'−g)=0, iff g'−g∈(2X_i−1)A.

Necessity: take L=1 and the invariant predicate that the other-coordinate exponent vector equals a specified E. The resulting kept value is 2^(−tot E) times the corresponding Laurent coefficient after substitution. It vanishes iff that coefficient vanishes. All E are separately admissible predicates. Sufficiency: σ_i is a ring homomorphism, so if σ_i(g'−g)=0 then σ_i(L(g'−g))=0 for every context. Each invariant predicate is a union of those projected fibers; their finite supported contributions are all zero by the same formula. Thus the entire contextual condition is already tested by one context and a finite bank of coefficient fibers.

For the ideal equality, clear negative powers of X_i (which are units in A), and use the quotient A/(2X_i−1)≅Z[1/2][X_j^±1:j≠i]: X_i is identified with 1/2, X_i^−1 with 2, and every element of the target is represented. The inverse homomorphism is the universal localization sending 1/2 to X_i; these two maps are mutually inverse by their generators. Thus no denominators in the witnessing ideal beyond those represented by the original Laurent variable are needed.

## Several coordinates: a sharp difference between two observation modes

For a finite set I of independent axes, substituting all X_i=1/2 simultaneously has kernel Σ_(i∈I)(2X_i−1)A by the same quotient/localization argument. In contrast, requiring the contextual half-evaluation equivalence separately for each named i (retaining all other axes) gives kernel ∩_(i∈I)(2X_i−1)A = (∏_(i∈I)(2X_i−1))A. For the intersection formula reduce to a finite Laurent ring, a UFD. Each factor generates a prime ideal by the single-axis quotient above; distinct factors are nonassociate, so divisibility by all is equivalent to divisibility by their product. These ideals differ for |I|≥2: 2X_i−1 lies in the sum but not in the intersection. Thus two zero predicates after simultaneous collapse need not give separate context transparency.

The minimal bank of projected fibers is also exact in its linear model: if only a specified finite set of M projected exponents may occur, the coefficient map after half-evaluation lands in Z[1/2]^M and contains the M coordinate unit vectors. Over Q the rank is M, so fewer than M scalar linear reads cannot detect all contextual failures. This statement is about linear reads, not arbitrary compressed encodings.

Compare the [joint Kummer chart](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) and [tower sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): joint and separate observations carry different ideals. Combine with [weighted tail compression](https://github.com/eliottcassidy2000/each-problem/commit/b62d105f358506a80e0385e09b2e5d4708abd648) to keep both exact evaluation and norm. No assertion of an overall net-size bound or independent verification of the GLN comparator.
