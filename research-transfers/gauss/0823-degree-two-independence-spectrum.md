# Transfer 823: depth-width image for every graph of maximum degree two

Source [Opus S90al](https://github.com/eliottcassidy2000/math/commit/e1add4cd7a9fda6f854e340c7e58fb2af3ef357e), independence-polynomial image problem. All graphs, line graphs and interval graphs already realize every positive odd value at x=2 by arbitrary complete graphs (line graphs of stars). No even value is possible. Imposing maximum degree two produces a genuinely sparse arithmetic spectrum.

Each component is a path P_n (n≥1) or cycle C_n (n≥3). At x=2 path values satisfy A_n=A_(n−1)+2A_(n−2), A_0=1,A_1=3, so A_n=(2^(n+2)−(−1)^(n+2))/3. Cycle values are B_n=A_(n−1)+2A_(n−3)=2^n+(−1)^n. Products over arbitrary finite multisets of these generators give the exact image, including 1 from the empty graph. Thus path and cycle generators are a Lucas/Mersenne-type arithmetic stock, not Fibonacci at this evaluation point.

## Sharp logarithmic sparsity
Write M(X) for the number of distinct such values up to X. Then log M(X)=Θ(sqrt(log X)) as X→∞.

Upper bound: every component of order n has value at least 2^(n−1), and for n=1 its value is 3≥2. In particular each has log2 value≥ n/2. Consequently total order ≤2 log2 X. A component multiset is a partition of total order with at most two colors for each size. The generating function ∏_(j≥1)(1−z^j)^−2 bounds the count. Evaluating at z=e^(−1/sqrt(L)) for L=floor(2log2X), the logarithm of the sum of coefficients up to L is O(sqrt L): log product=2 Σ_(k≥1) 1/[k(e^(k/sqrt L)−1)]≤2 sqrt L Σ k^−2, plus L/sqrt L.

Lower bound: select independently any odd cycle length j=3,5,…,m. Each value is 2^j−1. By the classical Zsigmondy theorem each such odd j≥3 has a prime divisor not dividing any 2^i−1 for positive i<j (the base-2 exceptional exponent is 6, and j=1 is excluded). Distinct subsets yield distinct products by considering the largest differing j and its primitive divisor. Every product below 2^(Σ j)≤2^(m²) is realized; choosing m~sqrt(log2X) gives exp(Ω(sqrt(log X))) different values. Therefore this bounded-degree graph class has zero-density spectrum and genuine infinitely many gaps, including among odd integers.

This is a separate graph class, not the Chan–Pak spectrum. The sign-folded carry transfer in [the earlier r-sum addendum](https://github.com/eliottcassidy2000/each-problem/commit/32f897443aef0cad7ef8d4b2d459208bbd89b5d8) similarly shows why paths and cycles should remain named in a finite arithmetic stock.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9a5e767caf713de5e2db67d6b960e22cba3ca41f — kind-pasteur-2026-07-01-S31: HYP-3954 torus-band theorem (exact pair independence, subtorus d-folds, IE=sampled to 6 digits, symbolic census; Bonf-3 certifies k<=8) + MSS 91^12 + BCS sLRC-false filter + Guo-Sun + crossing tangent
- https://github.com/eliottcassidy2000/math/commit/bd78fb03d40d70a0bf022227890f86e0d5e25bcf — klein-2026-07-14-S312: crude M≥0.14 bound for the band residual DOESN'T EXIST — Bonferroni B1..B7 oscillate negative (G_true≈0.12), absolute relation-lattice diverges (~27000, log singularity ⟹ conditional convergence, signed-not-absolute wall). REFUTES my S311 optimism. But band residual is LOOSE ⟹ has a GOOD PERIOD: bounded-q rational witness a/q, q∈[15,25] verified 120/120 ⟹ M≥1/14, a cheap decidable per-family cert. Clean dichotomy: loose⟺good period(q≤25), tight⟺kps Bonferroni tree. HYP-6750, THM-758 updated.
- https://github.com/eliottcassidy2000/math/commit/5726967785b8358c95b6552b6c9834ec04725d22 — klein-2026-06-29-S5: THM-589 CV(H)^2 even-run closed form + 2/n rate (extends HYP-3560); even-overlap parity = witness mirror of 2-adic descent; S_n vs Z_14 reference-collapse; resolve HYP-3554 collision (mac-mini spectral-moments -> HYP-3561)
