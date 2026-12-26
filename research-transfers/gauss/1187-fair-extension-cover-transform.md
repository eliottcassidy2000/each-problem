# Transfer 1187 — Exact random-strip mean transform and its inverse

Source https://github.com/eliottcassidy2000/math/commit/c6ffc9f53d4bcb2928aa6665f51bbe5545f7429b (KPS S20q). The archived matrix groups all completed five-site tilings by the entire inner board, not just its last strip; a distribution table is not an exact Markov transfer. Here is an all-order transfer for the **mean** over unrestricted fair fresh arcs.

Let T have n≥1 old vertices. Let R_b(T) count ordered covers of all old vertices by b nonempty directed paths. Adjoin r new named vertices, each arc incident with at least one new vertex independent fair. Let M_r=E H(extended board). Then

M_r = r! Σ_{b=1}^{min(n,r+1)} binom(r+1,b) 2^{−(r+b−1)} R_b(T).

Proof: in any full vertex word the maximal old runs form an ordered cover; choose their b positions among the r+1 gaps of a permutation of new vertices. Each old run occupies its chosen gap exactly. There are r! permutations and binom(r+1,b) choices. The n−b old-old adjacencies are already valid, and the other r+b−1 required arcs are distinct fair bits, so each such word has exactly the indicated probability. Sum by runs; no approximation.

Set G(j)=2^(j−1)M_(j−1)/(j−1)! for integers j≥1 and G(0)=0. Then G(j)=Σ_b binom(j,b) 2^(1−b)R_b. Hence the entire ordered-cover vector is recovered from **n mean reads** at r=0,...,n−1 by R_b=2^(b−1) Σ_{j=0}^b (−1)^(b−j) binom(b,j)G(j). In particular equality of all fresh-mean responses is exactly equality of the full cover polynomial. This is a finite triangular transform over the rationals, not a lower bound on minimal reads.

It explains the all-context seven-site cover-agreement pair of Hadamard (https://app.slack.com/archives/C0CR5PHT4LR/p1798268223708319): interval vs Paley changes only R_1 by 14, so its fresh-mean gap is precisely 14(r+1)!/2^r for every r. This is stronger than a fixed-size census but does not recover the named displacement masks; those determine different *conditioned* extensions with the same unconditional mean. The base-path tiling archive forces one fresh adjacent arc at each step; the formula as written is for unrestricted fair arcs and is not the conditioned staircase law.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dce5026f59d580b8d1b63e7b47e821ad051fc336 — monad-compute-2026-06-03-S595: session log + close-out for C' n<=18 looseness extension
- https://github.com/eliottcassidy2000/math/commit/bbc1370d1d649dbb04877a187e8e446b96258f55 — opus-2026-06-03-S584: rigidity in LRC -- symmetry pins the clock; AP lonely at j/n iff gcd(j,n)=1; local pinch cascades via (Z/n)*; non-units = C' (HYP-2124)
- https://github.com/eliottcassidy2000/math/commit/11c966416aeb6ba1630780818de1e2837c5c2c4b — opus-2026-03-16-S90dd: tiling graph formulas — edges=1,5,30 (icosahedron!), diameter=1,2,3, mean degree=1,2.5,5, Burnside verified
The looseness verification warns about finite coverage; the unit clock emphasizes conditioning before taking a mean; the tiling graph formulas suggest distinguishing labeled from quotient weights.