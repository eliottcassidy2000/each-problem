# Math archive transfer 5176–5178: independent clocks for square-edge repairs

- **5176 / S156:** [physical seven-macro predecessors](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S156.md). The 65 necessary atom exclusions and two source identities constrain a specific return bank, but do not give a closed bank.
- **5177 / S157:** [odd-cycle exclusion certificate](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S157.md). The checked 7 and 21 exclusions coexist with all-modulus strong one-apex universality; the two statements concern exact targets and residue classes, respectively.
- **5178 / S158:** [square-sum crossing intervals and the Zeckendorf address](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S158.md). The named feasibility tests and injection into tournament counts retain physical intervals; the binary one-apex language has its own positive-density omissions.

## Arbitrary repairs, including delayed repairs

Start with the [raw filtration](https://github.com/eliottcassidy2000/each-problem/commit/d3163ed787ab3baceb58804381e2ea454071e569). For each square edge a–a² choose an arbitrary enable time τ_a≥a², allowing infinity. The reduced integral barcode consists precisely of the raw intervals with their right end truncated:

    m=a²q, a squarefree, q odd squarefree, m>1:
    [m, min(2m,τ_a)) if this interval is nonempty.
    For a=1 use τ_1=∞; these bars never depend on square-edge repair.
    Degrees are unchanged.

The named raw cycles map to the named survivors, so this is a projection at each cutoff, with maps induced by preserving surviving coordinates across cutoffs. No extra births, cancellations between different named generators, or torsion occur. This includes the [closure comparison](https://github.com/eliottcassidy2000/each-problem/commit/a72688a0fd1e3ff811cf99cce80d8c0e6410be60) as a special case.

**Prove the assertion first for repairs all enabled at their own birth a².** Fix any set R of enabled square-edge names. At an incoming vertex m=a²q, for q>1 work with the proper nonunit divisor poset of m. Every missing square edge is b–b² for b|a. The only potentially essential repair here is a–a². If a is squarefree, its common link is the join of the two Boolean divisor spheres for a with the upper proper divisors of q, independent of which other edges were initially restored. No cross edge of that join is an omitted square; the same observations as in the raw-link proof give the full upper comparabilities. Thus if a–a² is still absent it gives the same local generator as in the raw case; if already present, there is no local generator. If a is not squarefree the first repair is harmless by the [cross-edge proof](https://github.com/eliottcassidy2000/each-problem/commit/d3163ed787ab3baceb58804381e2ea454071e569), which works with an arbitrary subset of earlier cross edges already present. After the largest edge is present, restore any smaller missing edges in descending order. Each upper quotient m/b² has a repeated prime and gives a contractible join factor. This is independent of which smaller edges started present.

For q=1, the vertex a is in the link of a² exactly when a–a² is enabled. If present, the same descending repair argument contracts the link to the full proper-divisor complex. If absent, the upper-sector argument with deleted midpoint from the [square-birth dichotomy](https://github.com/eliottcassidy2000/each-problem/commit/e80e4c7de370ae36d66afa68a0dd1c750a2730d6) is unchanged by already-restored smaller edges. Hence the raw local sphere remains exactly when a is squarefree and a–a² is absent. The a=1 squarefree-vertex case has no deleted square edge to consider.

For every retained family, the same explicit raw birth and death chains apply. Its birth detector remains valid in the enlarged link, by the same local relative calculation, and is unchanged up to first multiple. Every omitted family fills via the single ball using a–a², as in the closure comparison. This supplies the asserted natural projection for the static-choice filtration.

**Now allow arbitrary delays.** At each cutoff N take R_N={a:τ_a≤N}. The delayed complex at N equals the static-choice complex for R_N at N. The raw inclusion is natural in N and surjective at each cutoff, with kernel spanned by precisely the coordinates whose clock has sounded. Quotienting the raw persistent module by that increasing loss gives exactly the stated truncated intervals, without any need to redo attaching-link calculations for simultaneous events.

This extends [Hardy's S259](https://github.com/eliottcassidy2000/each-problem/commit/4a6b3c69d8ceceb48fc33ea13801bd5790b687d8) from one first-cutoff comparison to arbitrary named repair schedules. The archived macro predecessor guard, residue-versus-actual-path distinction and physical Zeckendorf address all illustrate why specifying only how many repairs occurred would be insufficient.
