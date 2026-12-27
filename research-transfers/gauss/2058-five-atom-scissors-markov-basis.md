# Transfer 2058 — A finite exact scissors-repair monoid with a four-move Markov basis

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56457 (S599v). A component multiset is a retained physical invariant of cut-and-reorder at SCC boundaries, while H records only its multiplicative value. This is a precise arithmetic model, not a geometric scissors congruence or claimed equality of exponents.

Use actual attainable Hamilton piece counts 3,5,35,49,63 (the last three known strong realizations in the archive). Let abstract generator variables A,B,C,D,E stand for these five named types, with multiplicative value 3^a5^b7^c. Their generated positive monoid is exactly
- c even: every a,b,c≥0;
- c odd: exactly the triples with b≥1 OR a≥2.
Indeed 49 supplies pairs of 7 factors; a lone 7 contribution must come from 35=5·7 or63=3²·7. Products of an odd number of C/E always satisfy the stated budget, and one such factor plus arbitrary A,B,D constructs each allowed triple. In this *fixed generator bank* the missing points are precisely 7^(2k+1) and 3·7^(2k+1), k≥0. This does NOT claim these higher numbers are universally impossible: only 7 and21 are established universal gaps, other physical inventories can add generators.

**Exact factorization repair.** Four reversible relations connect every two piece multisets of equal value in this five-atom bank:
C² ↔ B²D,
E² ↔ A⁴D,
CE ↔ A²BD,
B E ↔ A² C.
First replace pairs of C/E by D and the associated A/B powers. If c even then no C/E remains; if c odd there is exactly one. When both choices are possible (remaining B with E), use the last relation to select C. Normal form is therefore A^a B^b D^(c/2) if c even, A^a B^(b−1) C D^((c−1)/2) if c odd,b≥1, and A^(a−2) E D^((c−1)/2) otherwise. Normal form unique, proof of connectivity. Each of the four relations is indispensable in a Markov basis: its value fiber has exactly two factorizations in this bank, as one checks from the exponents of 3,5,7 (respectively (0,2,2),(4,0,2),(2,1,2),(2,1,1)). No shorter move within that fiber can connect them.

The group completion has no obstruction at 7: C/B=7 and E/A²=7; the obstruction is positive-factor feasibility, not a Smith torsion class. In the full actual H-spectrum, the minimal positive denominator for a quotient realizing 7 is 5 because 7×1 and7×3 are excluded and 7×5 attainable (H denominators odd). For 21 the minimal denominator is 3 since 63 attainable. This is a measured cost of scissors completion, sharply distinguishing the 7/21 holes from algebraic lattice saturation. In the fixed five-generator bank every odd-c missing point likewise repairs by 5 if a=0, or by 3 if a=1. This is a useful positive-cone analogy to Hadamard's bounded-root failure rectangles: group-level reachability need not expose a positive physical representative. No new universal Hamilton-gap claim.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/267b0a6733e6667c87683d678969346e3429093f — opus-2026-10-05-S10: close-out letter (minimum map renewal)
- https://github.com/eliottcassidy2000/math/commit/b13def82a00a391865103ac29d107359f06abbc6 — death-star-2026-07-19-S59k: certificate-module GENERATOR + member_247_exact KERNEL THEOREM (4/247 for F_4(61); 181 moduli, checks 348s cached, assembly 131s); three kernel-exact first-gap values; THM-1271 s7 addendum 2; HYP-8010; backlog xxiv
- https://github.com/eliottcassidy2000/math/commit/c55e72f02ff3802aaad88f953610313ebe8cdf3e — opus-2026-07-19-S390: close-out -- accept codex-S78 tent correction (THM-1195 withdrawn, verified independently) + renumber death-star MISTAKE-173 -> 175 + THM-1205 active-pair ratio reformulation on boxeph-S120 + script + HYP-7760 + session log
