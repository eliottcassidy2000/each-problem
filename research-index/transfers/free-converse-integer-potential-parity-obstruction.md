# The signed integer-potential obstruction is a clash of frozen parities

This refines the [cardinal comparison repair](https://github.com/eliottcassidy2000/each-problem/commit/670282a69a7bda56e54de1fb91f92a66de81cdd7) and [half-integral rounding criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798357174134589). Even when the converse action is fixed-point-free on positive orbits, and integer potentials are allowed to be equivariant **modulo constants**, the extra unit of radius can be necessary. The obstruction is exactly incompatible forced parities.

## Tight components and the parity gate

Quotient the finite sign-preserving kernel. On the quotient let σ be the reversing involution and center the potential so x_(σi)=−x_i. At an integer radius r with real feasibility, the directed constraints are x_i−x_j≤c_ij for integers c_ij and coherent under reversal. Ignore the odd constraint momentarily: ordinary difference constraints give an integer feasible y. Averaging y with the signed image −y∘σ gives a coherent half-integral feasible x.

An integer potential equivariant modulo constants is equivalent to a centered potential in one of the two common lattices Z or Z+1/2. Indeed the sign-preserving kernel has zero additive shift by finiteness, and the negative coset has one common integral shift C; subtract C/2. In either common lattice a fixed quotient orbit, if present, must have centered value zero, excluding the half-integer lattice.

For a proposed lattice, keep coordinates of x already in it and round the others up or down by 1/2, with opposite choices at σ-partners. A constraint between one changed coordinate and one unchanged coordinate has slack at least 1/2, so cannot fail. An unchanged pair is harmless. Two changed coordinates can violate a constraint only if it was tight; then their rounding increments must have the same weak order as that directed bound. These are implications on the up/down choices, closed under reversing all arrows and taking σ. The implication graph is the reverse of the **tight difference graph restricted to changed coordinates**.

Failure occurs iff one strongly connected component contains i and σi (including a fixed site). In that case tight paths both ways force x_i−x_(σi) to be the very same value for **every** feasible potential. Indeed sum the inequalities along each path; the two path bounds at x are attained and opposite. Thus every centered feasible potential has coordinate i equal to x_i, which is in the wrong parity class. Conversely, without such a component the usual strongly-connected-component assignment to the implications gives valid rounding. Therefore:

    a target lattice is feasible iff no coordinate is frozen to the opposite parity.

Here frozen means constant among real centered feasible potentials at that radius. This gives a coordinate certificate for the integer obstruction, not just an unsatisfied Boolean formula. If both parity classes fail, at least one orbit is frozen integral and another frozen half-integral. At radius r+1, rounding each pair to integers always works (bounds change by at most one), so the obstruction accounts for the entire possible unit penalty.

## Fixed-point-free sharp example

Use four positive orbits A₊, A₋, B₊, B₋ of two vertices each, indexed by a∈{0,1}. The positive generator swaps the two indices simultaneously in all four orbits. The negative generator swaps plus and minus preserving the index, both on A and on B. It acts freely on positive orbits.

Set the skew cardinal comparisons, in the indicated forward directions, by

    C(A₊,a; A₋,b) = 0 if a=b, 2 if a≠b;
    C(B₊,a; B₋,b) = −1 if a=b, 1 if a≠b.

Set all other unordered contacts to zero and extend by antisymmetry. The positive action preserves C and the negative action negates it. At radius 1, the two parallel A contacts force 2x_A=1, and the two parallel B contacts force 2x_B=0. These values are feasible over the reals: all A/B differences have magnitude 1/2 and all within-orbit differences vanish. Radius <1 is impossible from either contact width. But neither common lattice contains both x_A=1/2 and x_B=0. The zero potential works at radius 2, proving a sharp unit penalty although there are no fixed quotient orbits. This is solely a finite comparison model.

## Archive comparisons

- [Analytic eta/Q duality and circle endpoints](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6855-L6860): a real optimum and its rational chart require separate attainment checks. Here the real centered optimum and the two common lattices may differ.
- [The danger-relation coboundary split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36261-L36266): retaining a relation can expose what a scalar target forgets. Here tight paths freeze an actual coordinate.
- [The Paley 1729 arithmetic countercheck](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55234-L55239): agreement on one named layer does not imply agreement on the next. The two free pairs force incompatible parities rather than one removable global half-shift.
