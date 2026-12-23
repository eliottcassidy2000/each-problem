# March 7 kind-pasteur S33: a component proof of the cycle-rich cutoff

The manifest’s archived broadcast path is unavailable; the corresponding [original S33 proof commit](https://github.com/eliottcassidy2000/math/commit/b890d51c8099a95ced9f9b63aff9d9cb4bad1f9e) uses a safe-deletion dichotomy and a finite base. Here is a separate reduction of the cycle-rich lower bound itself. No claim about the correctness or necessity of the historical safe-deletion dichotomy is needed.

Call a tournament cycle-rich if every vertex belongs to a directed triangle. By [the triangle-SCC lemma](archive-mar07-kps-s31-triangle-conflict-scc-factor.md), this simply says every SCC has size at least three. For a strong component of size s, the classical cycle bound invoked in [the exact gap replay](archive-mar07-kps-s28-gap21-cycle-budget.md) and the odd-cycle formula give H≥1+2⌊(s−1)²/4⌋. The actual smaller-order minima from fixed-spine DP at s=3,…,7 are 3,5,9,15,25.

Now for every cycle-rich tournament on eight vertices, the component budgets are one strong size eight (H≥25), 3+5 (H≥27), or 4+4 (H≥25). For every cycle-rich tournament on n≥9, H≥27:
- If there are at least three components, their product is at least 3³=27.
- If there are exactly two, their sizes include either one ≥6 and another ≥3, or a pair at least 4,5. Their product is at least 27.
- A single strong component of size ≥9 has H≥33 even before using disjoint cycle packings.

At nine the bound 27 is attained by the ordinal sum of three directed triangles. For larger n this proof gives a shortcut to the uniform bound, not an exact growing minimum. It certifies the original subsidiary cutoff without exhausting size-eight labeled tournaments. Uncovered vertices can be removed as singleton SCCs with no effect on the Hamilton count. The remaining gap check is the small exact replay S28, with attribution to the prior MathOverflow argument there.

This rewrites the old global deletion process as a decomposition into the actual cycle-bearing components. [Odd-cycle atom contraction](../tournament-tiling/archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md) is a different operation: it only contracts one chosen packing. The peer's endpoint-deficit result also keeps the exact source of a scalar budget rather than treating every vertex as interchangeable.
