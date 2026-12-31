# S281b: exact signed-sheet frustration, not a flat bundle

[Actual S281b](https://github.com/eliottcassidy2000/math/commit/196ccf9b11f0b4dab2be8edcff2f02d000e9c4c6) asserts zero exceptions to local complement-preserving transport. [S281 correction](https://github.com/eliottcassidy2000/each-problem/commit/5dc00288290d16ec453e1dfe5e540b33982cced3) supplies the explicit mixed founders and a pure twisted triangle. Here we optimize *all possible sheet labelings* rather than assuming the archive's chosen representatives are meaningful.

Use the full physical labeled flip cube, N=binom(n,2), L=2^N. On the nonself-converse (NS) part of the merged graph, choose one ordinary lift A_i per vertex. For each distinct merged pair i,j let w_+=w(A_i,A_j), w_−=w(A_i,A_j^op), counting directed labeled flip witnesses over all physical coordinates. Both are symmetric after the converse pairing. Label choices are signs σ_i; changing a representative exchanges w_+,w_− on every incident edge. The total cross-sheet cost per one of the two complementary unordered lift-edge pairs is
C(σ)=Σ_(i<j) [ (w_++w_−)/2 − (w_+−w_−) σ_iσ_j/2 ].
The literal lower bound is C_loc=Σ min(w_+,w_−). The difference C(σ)−C_loc is exactly the weight of violated preferred signs (edge weight |w_+−w_−|), disregarding zero-preference ties. Thus C_min=C_loc iff every cycle of the nonzero-preference signed graph has positive product. Proof: choose a sign at one root and propagate along a spanning tree; the cycle products are precisely the consistency constraints. This separates local mixed lifts from global frustration in the pure-weight sector. The overall doubled lift count would multiply both costs by two.

## Exact order-six optimization
Ordinary class census through n=6, full arc counts. At n=6 there are 22 merged NS vertices, 85 distinct NS–NS edges. Choose the smaller canonical ordinary representative of each converse pair as sign +; canonical masks are ordered by lexicographic unordered arc bits. Enumerate the 2^21 gauges fixing the last sign to +, with exact Gray-code update: start C=Σ w_−; when one sign i flips, for each j adjacent add w_+−w_− if former signs agreed, otherwise w_−−w_+. This examines every gauge once and uses integer arithmetic only.

- Sum of w_++w_− over 85 edges: 70,320.
- Unavoidable local mixing C_loc=4,320.
- Global minimum C_min=17,280.
- Additional frustration exactly 12,960.
- Unique optimal labeling modulo global reversal: the larger canonical ordinary representative in all pairs except the last (last sign fixed +). Thus genuine gauge-invariant minimum cross fraction of the NS distinct-class flows is 17,280/70,320=72/293≈.245734.

The optimum was independently obtained by exhaustive Gray update, not numerical relaxation. Reproduction: build ordinary class ids by BFS under adjacent vertex swaps of all 2^15 masks; compute each class size and its per-representative counts k(C,D) across the 15 physical flips. Set w(C,D)=|C|k(C,D), pair via bitwise complement, then use the formula and updates above.

## Spectral price of any sheet labeling
Let U=Σ_i Σ_{B self-converse} w(A_i,B) (one chosen lift per NS pair; independent of signs), S=Σ_i w(A_i,A_i^op) (the same-merged-vertex opposite-lift weights), and L_NS total labeled mass in all NS ordinary classes. Define f(T)=σ_i on A_i and −σ_i on A_i^op; set f=0 on self-converse classes. It is an odd converse, label-invariant mean-zero function. Its Dirichlet energy for the physical walk is exactly
(8 C(σ)+2U+4S)/(NL),
since cross-distinct lift pairs supply four directed witness blocks each with squared difference 4; NS–SC contributes four directed blocks with squared difference 1; opposite lifts within a node supply two blocks with squared difference 4. Its variance is L_NS/L. The [exact odd sector gap 6/N](https://github.com/eliottcassidy2000/each-problem/commit/5dc00288290d16ec453e1dfe5e540b33982cced3) therefore implies
C_min ≥ (6L_NS−2U−4S)/8.
At n=6 the integer census gives L_NS=25,728, U=34,080, S=6,480, so the spectral floor is 7,536 (strictly below the exact optimum, but above the purely local 4,320). Asymptotically L_NS/L→1, SC mass is exponentially small by signed near-symmetry orbit bounds, and U≤N·|SC labeled mass|/2. S is also exponentially small relative to L since an opposite-lift one-flip witness forces a converse-permutation within distance one, which requires at most two fixed sites and has quadratic orbit loss. Hence C_min≥(3/4−o(1))L, or at least (3−o(1))/N fraction of the directed physical steps crossing between distinct NS sheets in any classification (each such cost is counted four times in directed full witnesses). This is a lower bound, not an optimal fraction asymptotic.

Three lenses: [local signed flip energy](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [transpose collision](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138). The minimization is a weighted signed-graph frustration problem; it cannot be removed by naming lift halves differently.
