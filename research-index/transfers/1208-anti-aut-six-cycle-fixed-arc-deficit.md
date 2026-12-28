# Transfer 1208 — anti-automorphism fixed-arc deficit, rare 6/10-cycle corrections

[Opus S214](https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670) gives a correct anti-Burnside sequence and notes T_anti/SC→floor(n/2). The exact allowed anti types, distance-one index, folded multiplicities and existence threshold were already derived in [transfer 1111](https://github.com/eliottcassidy2000/each-problem/commit/eb444605b8f911878f723c1462329df990902d91). Here we give the leading **and next** quantitative deficit, not merely convergence or a repeat of that formula.

Write n=2m+ε, ε∈{0,1}. Choose a self-converse isomorphism class uniformly and an anti-automorphism within it uniformly. By orbit–stabilizer, an admissible permutation type λ has mass proportional to 2^c(λ)/z_λ. Every such type consists of ε singletons and even parts 2r_i, r_i odd, Σ r_i=m. The count of times an unordered edge is fixed is m_2, the number of transpositions. Let D=m−m_2. Its expectation is m−T_anti/SC.

Define relative weights to the all-transposition type:
```
p = (4/3)(m)_3 · 2^(-(2n−6))               // one 6-cycle
q = (16/5)(m)_5 · 2^(-(4n−20))             // one 10-cycle
r = (8/9)(m)_6 · 2^(-(4n−24))              // two 6-cycles
```
where (m)_j is the falling factorial. Then as n→∞,
```
E D = 3p + 5q + 6r − 3p² + O(poly(n) 2^(-6n)).
Var D = 9p + 25q + 36r − 18p² + O(poly(n) 2^(-6n)).
Pr(D=0) = 1−p−q−r+p² + O(poly(n) 2^(-6n)).
```
In particular the first deficit is 4(m)_3 2^(-(2n−6)), and the typical anti-automorphism is an involution with exponentially suppressed noninvolution probability quantified by the full orbit cost.

## Proof

In the parametrization above the unordered coordinate orbit count is c=m+2Σ_{i<j}gcd(r_i,r_j)+εk, k=#parts. Baseline c0=m²+εm, z0=2^m m!. Defect d=m−k is nonnegative even. For d=2 the only type replaces three transpositions by one 6-cycle. Its internal loss is 6, exterior loss 4(m−3), central loss 2ε; total 2n−6. Its denominator ratio z0/z is (4/3)(m)_3, and D=3. For d=4 the only replacements are one 10-cycle or two 6-cycles. Internal losses are 20,24 respectively, exterior losses 8(m−5),8(m−6), central loss4ε; denominators give q,r and D=5,6 respectively.

To bound the rest, let t be the number of nontrivial odd r_i and R their sum; then d=R−t, R≤3d/2. The cross-orbit deficit against the m−R remaining transpositions alone is 2d(m−R). For bounded d≥6 this is ≥12m−O(1). More generally for d≤m/4 it is at least (5/4)dm, which suffices for d≥12; for d>m/4 use c≤m k+ε k (sum gcd≤sum min≤m(k−1)/2), giving deficit at least m d. The denominator ratio is at most 2^d m!/(m−R)!≤(2m)^(3d/2). The number of types for fixed d is at most 2^(O(d)) (partitions of d into positive even summands). These bounds show that the sum of relative weights of all d≥6, even multiplied by D²≤m², is O(poly(n)2^(-6n)). Expanding the exact normalized moments in p,q,r yields the formulas, including the denominator correction −3p² for the mean and −18p² for the variance.

For completeness, exact signed-orbit counts (n,SC,T_anti,raw physical converse-distance-one sum from transfer1111):
```json
[[2,"1","1","1"],[3,"2","2","2"],[4,"2","4","6"],[5,"8","16","8"],[6,"12","32","40"],[7,"88","256","48"],[8,"176","688","760"],[9,"2752","10944","720"],[10,"8784","43776","45184"],[11,"279968","1398784","27648"],[12,"1492288","8950592","9038432"],[13,"95458560","572706048","3361664"],[14,"872687552","6108632064","6126538880"],[15,"111698291584","781882400768","1336511488"]]
```
The third column is a fixed-arc Burnside total. The fourth includes neutral marks on SC parents and is not the simple number of collapsed edges. For n8 the folded graph class census is not itself given by this formula. No all-order edge-count identity beyond the previously proved ledger is asserted.

## Cross-index

- [S189 anti-Burnside merger](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738) supplies exact finite type weights, now expanded into the rare orbit defects.
- [S18e corrected sigma-star cycle action](https://github.com/eliottcassidy2000/math/commit/2ec047645d17572ec471152a1c6b537f1d0cf32c) distinguishes physical directed cycles from just their supports: here the one 6-cycle carrier costs six internal bits, distinct from its exterior constraints.
- [S190 three Burnside averages](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee) motivates exact class normalization; subtracting p² is necessary rather than summing type weights as probabilities.

This complements the raw-loop rare-event correction from transfer1206 and the peer's distinction between weighted and unweighted physical registers. It does not infer that fixing many arcs selects an extremal Hamilton class.
