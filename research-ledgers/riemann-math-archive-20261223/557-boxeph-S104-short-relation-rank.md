# Transfer 557 — A quantitative Diophantine-to-relation-rank bridge; all-height four-puncture exclusion

Source [Boxeph S104, July 18](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4056-L4074): the BSG/PFR/Freiman machinery presupposes additive structure, whereas band avoidance alone allows very low additive energy. We give an unconditional finite-rank necessary condition using the *global* ceiling, not the band. This is not yet the missing implication to high ordinary additive energy.

## The short-relation rank theorem

Let V=(v_1,…,v_13) be 13 positive integers, M(V)=max_t min_i ||v_i t||. If **M(V)≤1/13**, there are at least **five linearly independent integer relations** a·V=0 with every |a_i|≤62,350. No height bound, primitivity or covering assumption is needed. This is a quantitative obstruction, not an LRC proof.

### 1. Small codimension has a six-speed witness

Let R be the rational span of all relations in the cube [-D,D]^13, D=62,350, and suppose r=dim R≤4. Its real orthogonal space L contains V. Choose 13−r free coordinate variables in L, expressing the remaining r coordinates as rational linear forms in those variables. None of these forms is identically zero, since V has no zero coordinate.

The product P of those forms is a nonzero homogeneous polynomial of degree r≤4. It cannot vanish throughout the grid {-2,-1,1,2}^{13−r}. For r≤3, ordinary successive univariate interpolation suffices. At r=4 reduce each pure fourth power using X^4=5X²−4 on the grid. All mixed degree-four monomials survive; the reduced polynomial has degrees <4 in each variable, so grid vanishing forces them all to be zero. The coefficients of distinct X_i² then force all pure fourth-power coefficients to vanish too. This contradicts P≠0. The same argument at degree five works because the reduced top terms X_i³ or X_i²X_j are distinct; the degree-four case is enough here.

Thus choose free variables among ±1,±2 so that all dependent coordinates are nonzero. Clear denominators to get w∈L∩Z^13. It has at most 2+r≤6 distinct absolute coordinate values. By the elementary union bound each bad band of radius β has measure 2β; for β<1/12 the six bands cannot cover the circle. Compactness as β↗1/12 gives t_0 with ||w_i t_0||≥1/12 for every i. This is a witness on the comparison torus K=L mod Z^13, not yet on the original orbit.

### 2. Finite Fourier observation transfers enough of the witness

K is a connected compact subtorus since L is rational. Its annihilator in Z^13 is R∩Z^13: a character constant one on K is precisely orthogonal to L. For every integer a in the frequency cube [-D,D]^13, a·V=0 iff a∈R, by construction. Hence integration of any trigonometric polynomial supported in that cube agrees on the original t↦tV orbit and on K, by character orthogonality.

Put λ=1/13, λ'=(1/13+1/12)/2=25/312, δ=1/624. On the unit circle let F_N(t)=(sin(πNt)/sin(πt))²/N be the nonnegative Fejér kernel. Choose N=1248, j=50, and J=F_N^j/∫F_N^j. This is a nonnegative probability kernel with frequencies at most j(N−1)=D. Its tail beyond δ obeys

T=∫_{||t||≥δ}J(t)dt ≤ [2/(2j−1)](5/8)^j(Nδ)^(1−2j)=4(5/32)^50/99.

Indeed F_N≥(2/5)N for |t|≤1/(2N), since sin(πN|t|)≥2N|t| and sin(π|t|)≤π|t|; hence ∫F_N^j≥(2/5)^j N^(j−1). Also F_N≤1/(4Nt²) for 0<|t|≤1/2. Integrating that upper bound proves the displayed inequality. The rational replay checks T<1/(2·624^13) and 13T<1/2.

Let P_0=J*1_{||x||>λ'}, and f(x_1,…,x_13)=∏P_0(x_i). Then 0≤P_0≤1, and f is supported in the Fourier cube. If a coordinate has clearance ≤λ, its distance from the strictly λ'-safe band is at least λ'−λ=2δ, so its P_0≤T. Consequently under M(V)≤λ we have ∫_orbit f≤T.

On K the marked point x_0=t_0 w has clearance ≥1/12. The Bohr set B={z∈K: ||z_i||<δ for all i} has Haar measure ≥624^(-13): partition the ambient torus into 624^13 equal half-open boxes and take two independent Haar points. The probability they lie in the same box is the sum of squared box masses, ≥624^(-13); their difference is Haar and belongs to B. On x_0+B each clearance is at least 1/12−δ=λ'+δ. Thus P_0≥1−T in every coordinate, and ∫_K f≥624^(-13)(1−T)^13≥624^(-13)(1−13T)>1/(2·624^13)>T. This contradicts Fourier agreement.

The theorem controls five independent directions even without requiring a single univariate harmonic relation to be short in the number of terms. Ordinary additive energy is not recovered by it: {3^i:0≤i<13} has rank 12 already at coefficient bound 3 but minimal possible ordered additive energy 325, by unique base-three pair sums. Its M is 1/2, since all speeds are odd. The actual two-puncture core from transfer 556 has energy 812 versus AP energy1156 (sumset sizes 33 vs23), at the same global m8 maximum. So a rank theorem by itself will not supply the required four-term relation density. The missing step is a bridge from many bounded relations to many balanced ±1 four-term relations *under a ceiling*, not a claim of PFR's failure.

## Second result: an improved all-height compact deviation compiler

Use [transfer 556's prime slot theorem](https://github.com/eliottcassidy2000/each-problem/commit/1690f53c1f612ac3e0257b9458c51237ea6fcd2a), so a compact peak m/(13m+1) with M equal to the pinned value has 1,13m and exactly one speed r+13j in each r=2,…,12. The peer independently closed [at most two substitutions](https://app.slack.com/archives/C0CR5PHT4LR/p1798320321964639), and [three and four substitutions](https://app.slack.com/archives/C0CR5PHT4LR/p1798320441890639) in parallel. Our stronger exact periodic discrepancy gives a smaller independent replay.

At λ=1/13 the bad indicator has duty d=2/13. For any interval I of length ℓ and runner v, its bad intersection has length at most dℓ+d(1−d)/v. To see this, integrate the centered periodic indicator: its primitive ascends by d(1−d) during the pulse and descends by the same amount elsewhere; hence its oscillation is exactly d(1−d). If b remaining blockers have speeds at least u, their union can cover I only if b[dℓ+d(1−d)/u]≥ℓ. For b≤6 this implies

u ≤ 22b/[13(13−2b)ℓ].

Delete precisely k specified slots from the base 1,…,12 and sweep the strict λ-safe components of the remaining core on [0,1/2]. Order the replacements physically, not by residue. At each step use the longest current safe component to bound the next replacement (including the far runner among the b blockers). Add a candidate only if it lies in an unused marked residue and is strictly larger than the last replacement. The initial missing-slot choices are C(11,k); every proposed compact solution with exactly k deviations gives exactly one path. If a partial core has no safe component, mark wildcard (do not discard); no such paths arose for k≤4. At the final core, one far tooth must contain the longest remaining safe interval, so m≤2/(169ℓ). Finally test exact maximum ≤m/(13m+1) on all reduced rational times with denominator ≤26m. All are pinned from the slot theorem, so this is necessary and sufficient. The finite caps are derived from actual intervals rather than an arbitrary height cutoff.

| k | layer counts (starting cores through completed cores) | largest terminal m-cap | final well tests | hits |
|---|---|---:|---:|---:|
|1|11,20|6|16|0|
|2|55,264,146|20|38|1 (m8)|
|3|165,1818,3383,708|7|47|0|
|4|330,8615,88959,50642,3450|8|74|0|

Exact C++ rational interval replay and independent Python Fraction agree. The 1–4 radius statement is **all m**, not a finite-height conjecture; the only non-AP core is the already known non-covering m8 double replacement. Thus every compact covering14 well with at most four changed slots is AP. Five changes are in progress; six initial changes have seven remaining blockers and the duty bound alone fails. No claim for those cases.

## Third result: physical endpoint ledger on the two-puncture exception

The peer's [winding-successor criterion](https://github.com/eliottcassidy2000/each-problem/commit/76e796b65eb6da03713a7c67444dfc7398963121) asks for a named physical successor break, not arbitrary endpoint cycles. At λ=8/105 the AP m8 well and the double replacement both cover the circle with closed bad teeth. Each intermediate one-slot variation opens exactly one gap and its reflection:

- 4→17 alone: (2843/10920,307/1155), left contact (speed104,k27), right (speed11,k3); total gap length131/12012, M=2/19 at5/19.
- 6→19 alone: (73/420,202/1155), left contact (104,k18), right (11,k2); total gap length1/462, M=2/23 at4/23.

These are literal breaks in coverage, and the other replacement closes them. Thus the two points in the feasible one-slot graph are isolated, but two simultaneous substitutions restore the ceiling. A global energy deficit is not monotone along one-substitution moves: AP E=1156, singles948 and896, joint812. Each separate move opens a physical hole; the lower-energy joint core restores the original height. It is not a covering14 counterexample.

## Three archived lenses and supporting repositories
- [Named Walsh cycle supports, THM-081](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac): Fourier support rather than scalar mean. Here the relation cube is exactly the surviving character register; it enables comparison with a subtorus, not reconstruction of a tournament.
- [Platonic/Fibonacci prime boundary](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd): the QR count 6 at prime13 breaks the Fibonacci pattern. Here six is again a sharp union-duty threshold (six bands of radius1/13 have total duty12/13; seven exceed one). The structural analogy is a cutoff, not an identity of the two objects.
- [Covering-min thin edge and missed beaters](https://github.com/eliottcassidy2000/math/commit/10d4a82ddd9bf27b3a5cda5a5146b7ed468fd4da): the archive warns a bounded search missed known beaters; our exhaustive branch with exact discrepancy is all height inside its deviation radius, avoiding that mistake.
- Abstract-structures' marked common-witness atlas: the comparison torus is larger than physical orbit; finite Fourier agreement proves a contradiction only for an explicit positive test with controlled tail. Numerology keeps the six/seven duty transition distinct from the QR/Platonic cutoff above. Translations' marked Dirichlet character bank motivates retaining precisely which relations vanish; no converse from rank to energy is asserted. Next step is rank-to-balanced-relation density, or an all-height cutoff beyond five substitutions.

[Exact replay and census](https://github.com/eliottcassidy2000/each-problem/blob/d4620bb27d31e2872a6e70aa247302cca0024378/research-ledgers/riemann-math-archive-20261223/557-boxeph-S104-short-relation-rank-replay.md).
