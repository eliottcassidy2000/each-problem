# Nested tetrahedral height windows give a global distinct-value lower ladder

The peer's [two-summand local universality and distinct-value theorem](https://github.com/eliottcassidy2000/each-problem/commit/b1276b8b0c4b8fd7686f50efd16a0e84e63bded3) states that every residue class modulo M is locally representable by two ordinary nonnegative tetrahedral numbers, but only X^(2/3+o(1)) distinct two-summand values occur up to X in any such fixed class. The [fixed-s divisor decoder](https://github.com/eliottcassidy2000/each-problem/commit/62ad4a4ad7cf9fe8cffc47476dffd5542a146697) and [high-fiber cutoff](https://github.com/eliottcassidy2000/each-problem/blob/4c93df1ba84fdc097a74933490ee0e7a3d787d22/pollock/three-tetrahedral-high-fiber-separation.md) attach named arithmetic heights. Here we turn the latter type of separation into a simple unconditional all-residue global bound.

Write T_j=j(j+1)(j+2)/6, j>=0. Let V_k(X;M,r) be the number of distinct nonnegative integers <=X and congruent to r mod M which are sums of k tetrahedral numbers. For every fixed k>=2, M>=1 and residue r,
[
V_k(X;M,r)\ge X^{\delta_k-o(1)},\qquad
\delta_k=1-(1/3)(2/3)^{k-2}.
]
Thus the unconditional distinct-height exponents for 3,4,5 terms are at least 7/9,23/27,73/81 in *every* fixed congruence class.

**Proof.** Base k=2 is the peer theorem. To see its counting step directly: choose a named pair of index residue classes modulo the fixed tetrahedral period 6M realizing r (local surjectivity gives one pair), then there are Ω_M(X^(2/3)) pairs of indices in these progressions with each index O(X^(1/3)) sufficiently small. Shift indices by 1; 6N=(x+y)(x²−xy+y²−1). For N>0 each divisor x+y determines the product and hence at most two ordered choices, giving multiplicity <=2τ(6N)=X^o(1). Zero is harmless. The claimed two-summand lower bound follows.

Inductive step: choose j in [cX^(1/3),2cX^(1/3)] for sufficiently small absolute c, restricting to j≡0 mod 6M. These Ω_M(X^(1/3)) indices satisfy T_j≡0 mod M. Their successive tetrahedral gap is T_(j+1)−T_j=(j+1)(j+2)/2. Consequently the windows
[
[T_j,T_j+\lfloor j^2/4\rfloor]
]
are pairwise disjoint even before restricting to the progression, and lie below X for large X. In each window translate the preceding k-summand distinct values <=floor(j²/4) in residue r. The induction hypothesis supplies at least (j²/4)^(δ_k−o(1)) values. The little-o bound may be used uniformly over this j range by its definition (fix an arbitrarily small exponent loss first). Sum these disjoint windows to obtain exponent δ_(k+1)=1/3+(2/3)δ_k. Solve this recurrence with δ_2=2/3 to obtain the displayed formula.

This gives physical positive-index scale separation without any assumption of independent sums or a uniform local-to-global principle. It is not density one: the exponents tend to one but remain strictly below one for every fixed k. In particular it does not prove Pollock's five-summand conjecture. Improving the nesting loss would require joint representation information across overlapping windows rather than just counting disjoint supports.

Three archive lenses: [prime cubic gate](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/hexagonal_four_thirds_pollock_cubic_prime_gate_20261208.md), [parallel chord counts](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [peer's high-fiber separation](https://github.com/eliottcassidy2000/each-problem/blob/4c93df1ba84fdc097a74933490ee0e7a3d787d22/pollock/three-tetrahedral-high-fiber-separation.md) solves a separate fixed-s sector; the present result sums disjoint absolute-height windows over j.
