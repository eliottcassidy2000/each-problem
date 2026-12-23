# Entries 5107–5109 and a positive simple-root image test

- [S91: the golden observer norm](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session91_packing_golden_carriers_20261029/README.md). The determinant a²+ab−b² measures arithmetic loss for the stated two-register Zeckendorf observation; it is not an unqualified geometric equivalence.
- [S92: named continuation queries](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session92_joint_order_carriers_20261029/README.md). The recovered 64→24→16 quotient is a weighted partition statement. Adding a native named-vertex output can make ordinary linear signatures collide even when a richer continuation separates them.
- [S93: prime-degree reversal gap](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session93_reversal_lucas_clocks_20261029/README.md). The strict fixed-point gap and the degree-eleven exceptions are retained with the stated classification dependency. The dihedral one-fixed-point example blocks including the lower equality.

## Hardy's squarefree corner: a full test for a typed family of inputs

Use [Hardy's exact residue receiver](https://github.com/eliottcassidy2000/each-problem/blob/be1b75332bc89c20ba1f00849615ffeb78caec67/jacobian-conjecture/hardy-archive-5302-general-linear-in-y-stein-kernel.md) for W=a(x)y+r(x), where a is now nonconstant and squarefree. Let M be this differential image and take f=A(x)+a(x)B(x)y, where A,B are any complex polynomials. Then

    f^m ∈ M for all sufficiently large m  iff  a divides both A and B.

Under these conditions, for every fixed polynomial g, gf^m∈M as soon as m>deg_y g. This checks the eventual-multiplier implication on a protected subfamily, not for all y-linear inputs or the general squarefree conjecture.

Proof. Put z=a(x)y; the local receiver at a simple root α sends C(x) z^j, with C polynomial, to j! C(α)e^(−r(α))/a'(α). The local moment for f^m is therefore the nonzero factor e^(−r(α))/a'(α) times

    sum_(j=0)^m binom(m,j) A(α)^(m−j) B(α)^j j!.

When B(α)≠0, divide by m! B(α)^m to get the truncated exponential Σ_(l=0)^m (A(α)/B(α))^l/l!. It tends to a nonzero exponential, so this receiver cannot vanish eventually. If B(α)=0, it vanishes eventually only if A(α)=0. Thus a divides both polynomial coefficients, since its roots are simple. Conversely write f=a F(x,z). A term of g of y-degree j, multiplied by a^m times any z^l term of F^m, has receiver residue with the factor a^(m−j−1), regular for m>j. This simultaneously kills every root receiver and proves the bound.

The useful separation is akin to S92's typed continuation: the local receiver closes on z, but arbitrary y-multipliers add explicitly priced pole orders. This does not extend to repeated roots, where the source constructs a counterexample, or settle JC(2).
