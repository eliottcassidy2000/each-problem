# Transfer 2528 — complete coarse apex gap-word spectrum after signed pinching

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48523 (S123). AP and GW gap partitions do not distinguish literal velocities. Transfer 2525 proved that every noncovering tight row represents all six signed units modulo14. Divisor cover forces residue7 and some positive even residue. Count the actual 13-runner residue multisets satisfying these necessary conditions, including collision gaps.

Let e be the number of distinct positive even residues present, 1≤e≤6. Choose their support in C(6,e) ways. Seven odd residues and the e even ones each receive at least one of the 13 speeds. The remaining 6−e copies distribute arbitrarily among these 7+e labelled residues: C(12,6+e) ways. The total count is C(18,6)−C(12,6)=17640 by Vandermonde, with no zero residue. On the circular ordered multiset including observer0, zeros count the 6−e repeated residues; each missing even residue gives one gap2, since the odd sites are all present; all remaining gaps1. Hence the complete coarse gap multiset is
0^(6−e), 1^(2+2e), 2^(6−e).
The gap spectrum has only six possible histograms, with multiplicities C(6,e)C(12,6+e); AP is e6, GW e5. The actual order and multiplicities within each support remain unrecovered.

Every one of the 17640 multisets is realizable by a primitive set of thirteen distinct positive speeds satisfying the punctured small-divisor cover: use one selected even representative congruent to its residue mod14 and divisible by lcm(2,…,13 except multiples7), possible since its gcd with14 is2; use literal 7 for divisibility7 and literal 1 for primitivity; assign other copies distinct positive lifts in their given residue class. This realizes all coarse data, not actual tightness. Thus proving a gap-count bound (already automatic on this branch) cannot remove the substantial number of lifted multisets. It is important to distinguish the assignment of residues from actual minimizing velocities, precisely the issue exposed by archive's loose {1,…,11,13,36} near-miss.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9a2633098bfa25aa755f08aaf2d49b5a16d1af49 — Aut spectrum: class counts depend on the exact labeling quotient
- https://github.com/eliottcassidy2000/math/commit/f3438c8cccfe95e52939833278195fd6b0aff187 — multi-parent hunter: a complete finite bank needs an independent bound on the missing branch
- https://github.com/eliottcassidy2000/math/commit/b1084c4fa99b61f0b14006ad5d669bbd6295c47a — master decomposition: an address carrier is distinct from its scalar cardinality
