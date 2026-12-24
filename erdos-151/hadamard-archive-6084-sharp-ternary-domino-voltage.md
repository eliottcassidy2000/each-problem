# 6084 — sharp ternary domino voltage budget

Source: [sharp palette budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cayley_domino_sharp_palette_budget_20261210/README.md), [minimum domino linear voltage theorem](https://github.com/eliottcassidy2000/math/commit/393859dbbcdcf90e832421c9b91b3b797f7d92a1), [named ternary tree / gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wedge_aliquot_quarter_clock_rh_bit_20261209/README.md). The archive's Q≥4 bound was sharp but Q=3 had a gap (ceil(M/3) versus the obstruction ceil(M/2)). The gap is now closed.

## Theorem
For any prime p and Q≥3, on a path of Q-state positions with one forbidden permutation per successive edge, arbitrary state marks in F_p and M nonconstant mark positions, the set of obtainable additive voltages has size at least
min(p, 1+ceil(M/2)).
This is sharp for every M and p using the source's repeated one-minority mark obstruction. The uniform threshold for all p voltages is exactly 2p−3, including Q=3. Constant positions may appear anywhere.

## Proof via a three-state endpoint bank
Normalize forbidden permutations as in the source, so only identical successive letters are forbidden. It suffices to prove the Q=3 case: alternatively the proof below works directly for any Q≥3. Let A_i be the attainable voltage set with last symbol i after the current prefix, U their union, m=max_i |A_i|. Use artificial initial bank A_i={0} before the first position; the recurrence is exactly
A'_i=c_i+union_{h≠i} A_h.
Here c_i is the mark at the next position. We only continue while m<p, since m is nondecreasing (at least Q−1 successor sets have size at least m) and saturation implies the full global voltage set thereafter.

Define a potential P=2(m−1)+epsilon by three exceptional-state rules:
- epsilon=−1 if U has size m and exactly one endpoint set attains m;
- epsilon=+1 if |U|>m and **every** endpoint set has size m;
- epsilon=0 otherwise.

Initially m=1 and epsilon=0. We show every nonconstant mark increases P by at least one, and constant marks do not decrease it. When a transition reaches m'=p, stop; if an earlier prefix already saturated, the final output contains every residue. For transitions that remain nonsaturated:

**Case 1: |U|=m.** A maximal endpoint set equals U, and m'=m. If exactly one set attains m then at least Q−1 successor sets attain m (any exclusion except the unique maximal one retains U). The new epsilon is at least zero, hence P increases by at least one even without richness. If at least two sets attain m, every exclusion retains U, so all successors are translates of U. If the marks are nonconstant, these translates cannot all coincide: a proper nonempty subset of a prime cyclic group has no nonzero translation stabilizer. Thus the new epsilon is +1, and P increases by one. Constant marks give identical translated sets and preserve epsilon=0.

**Case 2: |U|>m.** Some excluded-index union contains both a maximal endpoint set and an element outside it (Q≥3 allows avoiding the two corresponding indices), hence m'≥m+1. If old epsilon=0, the possible new epsilon is at least −1 and P increases by at least one. If old epsilon=+1 and m'≥m+2, P increases by at least two. It remains to consider old epsilon=+1 and m'=m+1. Every old endpoint set has size m. At most one excluded-index union can have size m: if two such unions do, they share at least one entire m-set (Q≥3) and are equal; together they contain every old endpoint set, contradicting |U|>m. Therefore at least Q−1 successor sets attain m+1. In particular the new epsilon cannot be −1, and P increases by at least one.

This proves the claimed potential increase. If the final bank is nonsaturated, M≤P. In every state P≤2(|U|−1): for |U|=m the offset is nonpositive, and if |U|>m the gain of one is more than covered by the next integral union size. Consequently |U|≥1+ceil(M/2). If any endpoint set saturates the bound is trivially capped at p. This argument uses actual last-symbol fibers, not a palette-independent subclass of legal words.

## Sharpness and scope
Mark symbol zero by 1 on M consecutive rich positions, all other symbols by 0. No legal word can have consecutive zero symbols, so the count of ones is ≤ceil(M/2), and all integers from zero to that value occur by choosing that many nonadjacent odd sites and alternating two other symbols elsewhere. This works over every prime p, with residue set size min(p,1+ceil(M/2)). At M=2p−4 the set misses a residue; at M=2p−3 the theorem forces all residues. Three symbols already suffice for the extremal and universal behaviors.

The finite controls before discovering the potential included exact normalized endpoint-bank enumeration at p=5 (10 rich steps) and p=7 (12 steps, allowing constant marks), with no counterexample. The theorem is analytic and removes the need to assume an independent parity-palette subbank. It is specific to an additive voltage on a path whose forbidden permutations normalize simultaneously. It gives no noncommutative word or uncut cyclic result unless the last-first compatibility is separately enforced.
