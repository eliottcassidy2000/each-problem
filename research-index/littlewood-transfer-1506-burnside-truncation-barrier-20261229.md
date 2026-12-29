# Transfer 1506 — Burnside perturbation cannot round exactly with a polynomial number of sectors

Source [Opus S26, 2026-04-05](https://github.com/eliottcassidy2000/math/commit/77c59ff651e63dd3b199f5bcf64505f1b065a0d2): the archived unresolved question asks whether identity plus finitely many corrections eventually yields exact A000568. Relative accuracy is excellent, but the absolute rounding barrier is superpolynomial, even if the chosen sectors depend on n.

## Theorem (positive cycle-type sector truncation)

Let T_n count unlabeled tournaments. Any approximation formed by retaining a subset of its exact positive Burnside cycle-type terms, then rounding to the nearest integer, must retain at least
2^{floor(sqrt(n/2+1))−1}
different terms for all sufficiently large n. The same obstruction holds for unlabeled simple undirected graphs and simple directed graphs with independent ordered arcs. This is a limitation of positive term truncation, not a lower bound on arbitrary exact counting algorithms.

Proof: choose t=floor(sqrt(n/2+1))−1; the sum of odd sizes 3,5,...,2t+1 is t(t+2)≤n/2. For any subset of these t distinct sizes, form a permutation type λ containing exactly the chosen odd cycles and enough fixed points f to total n. Thus f≥n/2 and all 2^t types are distinct, admissible for tournaments, graphs and digraphs.

For tournaments the exact Burnside contribution from type λ is 2^{o(λ)}/z_λ, where z_λ=∏ a^{m_a} m_a! is the centralizer size and o is the count of orbits on unordered vertex pairs. Each pair of individually fixed vertices is a singleton orbit, hence o≥binom(f,2). Since z_λ≤n!, each of these contributions is at least 2^{binom(ceil(n/2),2)}/n!, tending to infinity (log₂ of numerator is Θ(n²), of denominator O(n log n)). Therefore each individually exceeds 1/2 for sufficiently large n. All terms are positive, so omitting even one such term leaves a deficit >1/2 and nearest-integer rounding cannot recover T_n. The graph and digraph contributions obey the same lower estimate because individually fixed pairs again give independent orbit choices (ordered pairs for digraphs only increase the count). □

The lower bound is exp(Ω(√n)), independent of how the sectors are selected. Retaining the identity and k fixed low-support corrections therefore cannot become an exact-integer algorithm, even if the number of correct leading decimal digits grows rapidly. In fact the same omitted-term argument proves that any approximation excluding one of these sectors has absolute error at least 2^{binom(ceil(n/2),2)}/n!.

## Exact edge-orbit repair for A000088

For permutation cycle lengths a_1,...,a_k, the number of unordered edge orbits is
o_G(λ)=Σ_i floor(a_i/2)+Σ_{i<j}gcd(a_i,a_j).
Inside one a-cycle, unordered pairs are classified by circular distance 1,...,floor(a/2). For even a the antipodal distance is one orbit of size a/2; the other distances give size a. Across two cycles simultaneous shift has orbit length lcm(a_i,a_j), hence gcd(a_i,a_j) orbits. All graph bit assignments constant on these orbits are allowed. Therefore A000088(n)=Σ_λ 2^{o_G(λ)}/z_λ, summing over all partitions. For simple directed graphs with both arc directions independently allowed, the internal ordered orbits count a_i−1 and the cross term is twice the gcd sum; no loops.

In particular the first undirected graph corrections relative to the identity contribution 2^{binom(n,2)}/n! are:
- one transposition: binom(n,2)·2^{−(n−2)};
- two disjoint transpositions: 3 binom(n,4)·2^{−(2n−6)};
- one 3-cycle: 2 binom(n,3)·2^{−(2n−4)}.
These follow by direct orbit deficit and conjugacy class size. This repairs the archived missed edge-orbit factor and the graph leading coupling scale: the first correction is ~2n²/2^n, not n/2^n. They are individual sector evaluations, not an absolute-error truncation guarantee.

Three archive lenses: [S26 perturbation theory](https://github.com/eliottcassidy2000/math/commit/77c59ff651e63dd3b199f5bcf64505f1b065a0d2), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [discrepancy-height register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384-L70393). The [interval-assisted CRT reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/39935b517b7f2388b7a751e5b75fdd295d5da221) takes a genuinely different path: absolute intervals plus exact residue information can recover integers without rounding a low-order relative approximation. No complexity lower bound on other methods, no general computation of unresolved open problems.

## Independent review strengthening: EVERY admissible sector eventually matters

For any admissible cycle type with k parts, z_λ=(∏a_i)(∏m_a!)≤(n/k)^k k!≤n^k by AM–GM and the multinomial inequality. In all three models its orbit count is at least (n−k)/2+binom(k,2): every internal cycle contributes at least (a_i−1)/2 and every pair of distinct permutation cycles supplies at least one orbit. Thus
log₂(2^o/z_λ)≥n/2 + k²/2 − k(1+log₂ n) ≥ n/2 − (1+log₂ n)²/2 → +∞ uniformly over admissible types.
Consequently for sufficiently large n **every** admissible cycle-type term exceeds 1/2, and exact nearest-integer rounding requires retaining all of them. This replaces the subset lower bound by a complete necessity theorem. It still does not preclude grouping, modular methods, signed cancellations or other exact algorithms. Independent review PASS also for graph/digraph orbit formulas and the three correction terms.
