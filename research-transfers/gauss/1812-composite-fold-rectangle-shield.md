# Transfer 1812 — exact composite folded-lane chart for the 18-runner program
Source: https://github.com/eliottcassidy2000/math/commit/0d7d18ae9b407bd45b35927bc504206ad4e28083 (Oracle S515b). The mod2 and mod3 viewpoints can be combined literally without assuming independent fold outcomes.

General lemma: at threshold 1/n with q≤n/2, fix s∈R/Z and look at q lifts t_j=(s+j)/q, j∈Z/q. Let v be a speed, g=gcd(v,q), d=q/g, b=v/g. The bad-lift set for v is either empty or exactly one congruence class j mod d (g lifts). It is nonempty iff ||b s||<d/n. Proof: v t_j=b(s+j)/d. Since b is a unit mod d, the possible phases are separated by 1/d. If ||b s||≥d/n, none is bad; otherwise choose the unique nearest integer k to b s with |b s−k|<d/n≤1/2. The bad lifts are precisely b j≡−k mod d. Ties at distance=threshold are safe, so strictness is correct. The formula works also at d=1 (every lift or none). This establishes the exact lane mark from the folded point.

**n=18,q=6.** Assume every speed divisible by6 is safe at the folded point s (i.e. ||(v/6)s||≥1/18). Then:
- Odd multiples of3 (g=3) each block one parity row, or none.
- Even nonmultiples of3 (g=2) each block one mod3 column, or none.
- Speed coprime to6 (g=1) each blocks one CRT cell, or none.
Let R be the set of blocked parity rows, C the blocked mod3 columns, U the set of unit-block cells. The exact number of surviving witnesses is
(2−|R|)(3−|C|)−|U∩(R^c×C^c)|.
Thus full obstruction requires the units to cover every cell in the residual rectangle (which may be empty). No product-law assumption. With one active row, one active column and at most one unit blocker there is ALWAYS a surviving lift: nominal weighted capacity 3+2+1=6 overcounts the shared cell. More generally if numbers of active outsiders in these classes are R0,C0,U0, at least max(0,(2−min(2,R0))(3−min(3,C0))−U0) lifts survive. This is the sharp combinatorial bound for the lane masks, without asserting all masks occur in a fixed bank.

**Shielded carriers:** if fold contains b=v/g (meaning original speed q b=q v/g), and that folded speed is safe at level d/n, then v has no bad lift. In particular a common fold-good point at clearance q/n shields all such paired multiples automatically. This is an exact arithmetic reuse test; it is separate from finding the fold-good point. When the fold is sparse enough to use an established lower-dimensional theorem the remaining row-column-unit test may be much cheaper than estimating joint probability.

For q=9, n=18, g=3 creates a full residue column of length3 and units block one cell; remaining 3-by-3 lanes are literal, not a nine-independent-event model. The gcd formula also applies to q=3 separately.

Replay: q=3,6,9, s=a/b, 1≤b≤12, 0≤a<b, 1≤v≤60. Compute residues v(a+j b) mod(q b), bad iff 18 min(r,qb−r)<qb. All 14040 cases agree with the existence and coset length rule. For all 2²·2³·2⁶=2048 row/column/unit masks compare direct six-lift enumeration with residual rectangle count. Exact.

This is a deterministic decomposition of physical lift choices, conditional on the chosen folded point. It neither proves that some folded point is good with an open residual rectangle for every bank nor disproves LRC18.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f5de9b89531a48e2dd2e01c3001cb98cc3e5bb35 — kps-2026-07-06-S19: HYP-4237 CONFIRMED -- LRCClusterGcdSharp.lean GREEN kernel-pure (sharp visit count (4/25)D+3w; gap_gcd_rung_sharp (25-4|S|)d <= 75 Sum_S, |S|<=6, pole 25/4 formal; k_bounded_of_stratification_sharp = end-to-end k-reduction for mac-mini HYP-4232/4242); corpus 8687
- https://github.com/eliottcassidy2000/math/commit/50d684474cadf6c2bb3110694d993e9419044ff1 — codex-2026-06-22-S87: incorporate concrete p0 PartA bridge checkpoint (commit 84def3de)
- https://github.com/eliottcassidy2000/math/commit/573856801228cc1116ba8da9fa4ca3d607b0a50b — codex-2026-06-22-S98: finite residue bases are atlases (commit f904afc0)

Peer bridge: Weil's separated-shore factorial tariff loses a factor when joint incidence is forgotten. Here the arithmetic 2×3 incidence gives a concrete overcount of the scalar blocker budget.
