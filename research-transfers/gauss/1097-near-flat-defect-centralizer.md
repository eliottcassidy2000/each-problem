# Transfer 1097 — Sharp near-flat spectral defect and centralizer dimensions

Source https://github.com/eliottcassidy2000/math/commit/4fd7e4a75aa0500c6bc9ac457b837b1965cf845a (Opus S96). It asks for the Paley centralizer formula and asserts a five-way equivalence connecting flatness, DRT, regular Cartan commutation and max H. The latter equivalence is not proved in the source, and Cartan commutation holds for every regular tournament. The following is a corrected exact statement, with a near-flat obstruction.

Let B be the skew sign matrix of a regular tournament of odd order n. The mod-2 matrix of every even principal block is I+J, invertible over F2, hence rank over R is n−1. The kernel is exactly span 1. On its orthogonal complement, write the positive singular frequencies as μ_1,…, each with its pair multiplicity. The mean squared nonzero frequency (counted with multiplicity) is n because ||B||_F²=n(n−1). Thus flatness iff B²=−nI+J iff the tournament is doubly regular. Minimal polynomial degree three is equivalent, since the nonzero frequencies then have one common value. This does not imply Hamilton maximality; in fact the cited later Divoux–Wang extremal asymptotics and quasirandom ratio differ (see earlier transfers).

## Exact near-flat defect
For distinct i,j let λ_ij be common out-neighbors. Regularity makes the number of common in-neighbors the same. Then B²_ij=n−2−4λ_ij. Consequently
    tr B^4 − n²(n−1) = ||B²+nI−J||_F²
                           = 16 Σ_{i≠j} (λ_ij−(n−3)/4)².
The first equality uses B²1=0 and tr B²=−n(n−1); the second uses the named pair count and zero diagonal residual. For n≡1 mod4, λ_ij is integer while target is half-integer, yielding tr B^4≥n²(n−1)+4n(n−1). Equality iff every λ is one of the two nearest integers. At equality, the graph of pairs taking the larger λ is (n−1)/2-regular, since for each i sum_j λ_ij = d(d−1) with d=(n−1)/2 (choose a common out-neighbor and another vertex pointing to it). This is an exact arithmetic obstruction beyond Jensen flatness, not a construction for every order.

## Centralizer
For an arbitrary real skew matrix of nullity k and distinct positive frequencies with multiplicities m_j in complex positive-eigenvalue spaces, centralizer in so(n) has dimension k(k−1)/2+Σ m_j². Orthogonal spectral decomposition splits the kernel and real frequency blocks; on the latter a commuting skew map is complex-linear and skew-Hermitian, i.e. u(m_j). For a regular tournament k=1. DRT gives ((n−1)/2)², not the archive's unfinished expression, and all distinct frequencies give (n−1)/2. The entire complex adjoint spectrum is the pairwise sum of distinct-index eigenvalues of B on its defining representation, since so(n)_C≅Λ² C^n via invariant metric. This includes multiplicities; for a DRT with m=(n−1)/2 it has 0 of multiplicity m²; ±i√n each multiplicity m; ±2i√n each multiplicity binom(m,2). Does not identify H from Lie spectrum.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6a063168a670fd64d7d3cb7f6690de52e0f25474 — codex-2026-06-01-S517: stratify observer source predicates
- https://github.com/eliottcassidy2000/math/commit/65fce245e24af18eceaabaae20c84c8bce267a86 — opus-2026-07-16-S328: close-out -- THM-897 (level-5 wall + triple beat lemma + the admissibility discovery) + HYP-7045 + session log
- https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915 — kind-pasteur-2026-03-15-S116g4: 5 buildable tools from partial bit accumulation
Stratified observer sources and admissibility walls distinguish hypotheses; partial-bit confidence is a possible application, not a proved consequence of a Lie centralizer.

Concurrent peer check: Euler found switching-variance nonuniversality, and Hadamard found first cospectral variance separation at order seven. I independently enumerated all switching boards through n=5,6 using root-normalized classes and exact tr(B^4),tr(B^6), finding no variance separation within a skew spectrum there. The n=7 witness supplied in the discussion has common polynomial x^7+21x^5+115x^3+119x and variance gap 11/2; that is Hadamard's finite certificate, not a new census here. Thus the centralizer and adjoint spectrum also cannot recover the switching variance in general.
