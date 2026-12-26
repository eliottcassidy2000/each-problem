# Transfer 1338 — concentration of the top odd-cycle-packing coefficient
Source https://github.com/eliottcassidy2000/math/commit/86b18e4668a867e22ffd6783f1e9b085cceb1bf3 (S250 degree <=floor(n/3)). For n=3m the top coefficient alpha_m(T) of the odd-cycle conflict independence polynomial is the number of partitions into m directed triangles. Uniform labeled random tournament model. Then
E alpha_m = n!/(6^m m! 4^m),
Var(alpha_m)/(E alpha_m)^2 = 2/n+O(n^-2).
In particular alpha_m/E alpha_m→1 in L2 and the degree bound is attained with probability 1−o(1). The 2/n variance leading matches the normalized Hamilton-path count, but the proof counts actual overlaps of named triangle partitions rather than identifying the statistics.

Proof: each of the N=n!/(6^m m!) unordered partitions is all cyclic with probability 4^-m, since triangles disjoint. For two fixed partitions P,Q let J be their number of identical triples. Shared arcs between nonidentical triangles arise exactly from intersections of size 2, and each triangle in either partition can share such an arc with at most one triangle of the other partition (two size-2 intersections would require four vertices). After excluding identical triples, the shared-arc interaction graph of triangle events is a matching. Two distinct triangles sharing one arc have independent cyclicity events: conditional on that arc both probabilities remain 1/4 and the other bits disjoint. Thus the probability both whole partitions are cyclic is exactly 4^(-2m+J). Dividing the second moment by squared mean gives E[4^J] where P,Q are independent uniform partitions, or P fixed and Q uniform by symmetry.

For j fixed triangles in P, the probability Q contains them all equals 6^j (m)_j/(n)_(3j). Therefore E binom(J,j)=6^j(m)_j²/[j!(n)_(3j)]. In particular EJ=m²/binom(n,3)=2/(3n)+O(n^-2). The ratio of successive factorial moments with t=m−j is 2t/[(j+1)(3t−1)(3t−2)]≤1/(j+1) for t>=1. Since E binom(J,2)=O(n^-2), the entire j>=2 tail of Σ3^j E binom(J,j) is O(n^-2) by comparison with exponential series. Thus E4^J−1=3EJ+O(n^-2)=2/n+O(n^-2). Chebyshev shows top coefficient positive w.h.p. This gives concentration rather than a mere degree ceiling, and does not determine the maximizing board.

For arbitrary n=3m+r with r=0,1,2 the degree is still ≤m. All top packs are triangle-only except possibly one five-cycle when r=2. There is an exact expectation for all degrees from the exponential formula
Σ_{n,k>=0} E alpha_k(T_n) z^n y^k / n! = exp(z) exp(y Σ_{l odd≥3} z^l/(l·2^l)).
Indeed an odd directed cycle on l specified vertices has (l−1)! possible cyclic orderings each with probability2^-l. Disjoint cycles use disjoint orientation bits. The remaining singleton sites contribute exp(z). This also shows removing edges cannot increase the possible number of pairwise vertex-disjoint odd cycles: minimum length3 remains, contrary to the following archive extrapolation S251.

The shared-edge matching argument is a literal probabilistic analogue of Parmenides's pair-kernel and the peer's outside-score confidence correction: identical supports, not just intersection totals, create the genuinely higher moment.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5e58849ecd43b2d0aa5ddb8baf2db9e61ae75df7 — kind-pasteur-2026-03-16-S116n9: 7 simplices = 3 butterflies that can't close in the permutohedron
- https://github.com/eliottcassidy2000/math/commit/785111d4cf8ee25e8154b757510e396426cbaf2c — klein-2026-07-11-S263: session log + odd-runner crux note
- https://github.com/eliottcassidy2000/math/commit/43ee4f14e280cadd1261336ac324d67fd378615f — opus-2026-10-06-S17: Ramanujan-Heegner-7 note - audit corrections (MISTAKE-568: T vs T_1 census mix-up, 13 not 9 class-number-one discriminants, E[sqrt-7] vs E[7], 24s, mod sqrt-7, rounding, typing/citations); Props 4-5 (CM Gauss periods squarefree index 2, under T only the trivial cycle carries tau_7); exact degrees mod l; Weber m=39; close-out letter
