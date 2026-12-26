# Transfer 1376 — weighted rare-Hamilton identity at fixed prime powers

Source https://github.com/eliottcassidy2000/math/commit/390dfe875c8fcee10344b3158b3f98601655e777. The chart row and labeled row are different masses. For an ordinary class C let a=|Aut C|, chart W=H/a, labeled L=n!/a. Then H=n!W/L exactly. In a merged row with multiplicity m_C=1 or2, both masses are multiplied by m_C, which cancels in their ratio. The raw-complement flow row has the same mass W and is not an independent equation for a or H. The identities imply E_chart(h/H)=1 with h=n!/2^(n-1); this is an expectation, not an unnormalized sum.

A sharper arithmetic identity is available at each fixed Hamilton value B. A tournament is the ordinal sum of its SCCs, in their unique topological order. Hamilton path count and automorphism order multiply over SCCs (a directed Hamilton path must pass through the components in that order, and automorphisms preserve their unique order). Any non-singleton strong component C has H(C)>=|C|, since a strong tournament has a directed Hamilton cycle and all its cyclic starting points yield distinct paths. For completeness, to see the cycle fact take a longest directed cycle; a vertex with mixed comparisons to it inserts between adjacent cycle vertices, so each remaining vertex is uniformly above or below it. Strongness forces a path from below to above among the outsiders, which inserts into the cycle, unless there are no outsiders. Thus for exact B there are finitely many ordered lists of non-singleton strong classes (C_1,...,C_t) with product H_i=B, sizes s=sum |C_i|<=sum H_i bounded in terms of B. Each list gives binom(n-s+t,t) ways to insert n-s singleton SCCs across the t+1 gaps; for n<s the count is zero.

For n sufficiently large the three exact polynomials
N_B(n)=sum_lists binom(n-s+t,t),
F_B(n)=sum_lists (1/product a_i) binom(n-s+t,t),
W_B(n)=B F_B(n)
count ordinary classes, labeled mass divided by n!, and strict chart masks with H=B respectively. For B=3^k, all nontrivial factors are powers of3 and at least3 (Rédei), so t<=k. Equality forces every core H_i=3, hence size3 and necessarily the directed triangle, a_i=3. There is exactly one ordered list at t=k, of total size3k. Therefore for fixed k>=1,
N_(3^k)(n)=binom(n-2k,k)+O_k(n^(k-1));
F_(3^k)(n)=3^(-k)binom(n-2k,k)+O_k(n^(k-1));
W_(3^k)(n)=binom(n-2k,k)+O_k(n^(k-1)).
The first-order chart and class counts actually have the same leading coefficient, even though most general tournament classes have chart counts H/a; in the maximum-component prime-power sector the factors H/a are exactly one.

Example B=3 gives exact N=n-2, labeled F=(n-2)/3, chart W=n-2. On all Hamilton=1 tilings (one chart mask), E h/H is large; the weighted prime-power formulas quantify that rare regime without mistaking it for typical concentration. For uniform source measure, the entire H=3^k sector has chart probability W_B/2^m and labeled probability n! F_B/2^M, with exact ratio B/h. This is a fixed-value asymptotic, not the Chan–Pak coverage problem.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/86430d35bad4c80f0fff28d5e1422da2499a2215 — kind-pasteur-2026-03-21-S18j: h+1 prime for all exceptionals — the +1 generates obstructions
- https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62 — opus-2026-03-24-S329: 45° dual bases — row vs range compression, adaptive gives 21% of naive!
- https://github.com/eliottcassidy2000/math/commit/18012009f98f47e576352d4c9495a87a6c11e4dd — opus-2026-07-05-S86: HYP-4146 DESERT LOCALIZATION -- sliver reduced to net-drift rigidity + thin co-incidence corner; resonance census exact (q<=6 immune, q=13 slack-dead); random clusters desert-free; consec deserts at 1/7,6/7 only; draft + numerics + logs
The exceptional +1 obstruction, row/range compression and desert localization distinguish fixed-value counts from a bulk distribution. Hadamard's large one-flip SC band is a useful contrast: many values have at least one witness, but this polynomial counts the entire class stock at a fixed prime power.
