# Exact triangle-neutral flip radius in a fixed Hamilton chart

Transfer of [codex June 15 S11](https://github.com/eliottcassidy2000/math/blob/167940dbbd3be350f0a9c4fbe55e8fef687b9d78/01-canon/theorems/THM-513-the-fkn-neighborhood-of-the-transitive-tiling-is-root-packeted.md), THM-513/HYP-2537. The radius-one root and radius-two packet laws have an exact global extension for triangles. More strongly, an entire sharp interval of flip energies is realized along one geodesic in the constant-cycle-count level.

Fix the directed Hamilton path 0→1→...→n−1. Ground state is the increasing transitive tournament; any chosen reversed arcs have i<j−1 (all consecutive arcs remain fixed). Let k be their count and d the number of directed cyclic triangles.

**Theorem.** If d>0 then
\[
1\le k\le \binom{d+1}{2}.
\]
Equality in the upper bound occurs precisely when the only nonsingleton SCC is a contiguous d+2 vertex interval with every nonconsecutive arc reversed. And for every positive d with n≥d+2 **every** integer k from 1 to binom(d+1,2) occurs. At order d+2 all these k are realized by an explicit nested chain of strong tournaments, each flip keeps the full outdegree multiset unchanged, hence keeps d unchanged. The chain is a Hamming geodesic between its endpoints. For larger n pad by singleton SCCs. If d=0 then k=0.

In particular for this low-triangle region the joint (d,k) lattice is exactly saturated below a quadratic upper fence; the Boolean energy and the actual cyclic defect are not proportional.

## 1. Global root-packet identity (all shells)

The ground score vector is b_i=n−1−i. For a flipped chord e=(i,j), write v_e=e_j−e_i, g_e=j−i−1, and u=Σ_e v_e. The score vector becomes b+u. Counting transitive triples by their unique source gives d=binom(n,3)−Σ_i binom(b_i+u_i,2). Since Σ_i u_i=0 and the ground tournament is transitive, subtraction yields
\[
d=-b\cdot u-\tfrac12\|u\|^2
=\sum_{e} g_e-\sum_{e<f}\langle v_e,v_f\rangle .
\]
Thus the positive interval roots and their pair inner products already give the **entire** triangle function, with no three-root or higher correction. Equal-oriented sharing contributes −1, opposite sharing +1, disjoint zero. This recovers THM-513's first two shells rather than extrapolating them.

For any individual reversal of arc a→b, its triangle-count change is s_a−s_b−1 (s current outdegree), again by the same transitive-triple identity. It is neutral exactly when the source has one more win than the destination; such a reversal exchanges those two scores, so preserves the entire score multiset. A neutral step is a unit score reflection, even when its two labeled locations are far apart.

## 2. Sharp bound and the equality characterization

The SCCs of a tournament are ordered uniquely, with all arcs going forward between distinct components. Hence the prescribed Hamilton path visits each component in one contiguous interval, in the SCC order. No reversed chord crosses components. An active (nonsingleton) SCC of size s_i≥3 admits at most binom(s_i−1,2) reversed arcs in its own path chart. Let d_i be its triangles. Then d_i≥s_i−2, the strong-tournament triangle bound (elementary proof rederived in [H9 subdivided core](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/tournament_H9_subdivided_S5_neutral_core_20261225.md), and in our previous conflict-defect transfer). For completeness, build a strong subset from a triangle; a mixed outside vertex adjoins with a new triangle, otherwise strong connectivity forces a pair U→a→b→U adding two sites and |U| new triangles. Induction yields the bound. Therefore
\[
 k\le\sum_i\binom{s_i-1}{2}
 \le\sum_i\binom{d_i+1}{2}
 \le\binom{d+1}{2}.
\]
The last inequality is strict if at least two d_i are positive, since the difference for two summands x,y is xy. Every nonsingleton SCC has d_i≥1, so equality forces exactly one active SCC, order d+2, and every possible nonconsecutive arc in that SCC reversed. Conversely in such a block a cyclic triple must be three consecutive sites: for i<j<k if either gap is ≥2, the outer edge and all but possibly one adjacent edge have decreasing orientation, giving a transitive triple. If both gaps are one, the consecutive edges go forward and the outer edge back, giving a cycle. There are exactly d such triples. The active SCC is strong by the spanning cycle using the retained long return. This proves equality, including padding. If d=0 the tournament is transitive, and the prescribed path uniquely fixes its total order; k=0.

## 3. One explicit all-energy chain

Set N=d+2 and start with every nonconsecutive arc reversed. Keep N−1→0 forever. Restore every other reversed arc j→i to i→j in lexicographic order of (i,j) with i<j−1. The base path plus the retained return gives a directed spanning cycle throughout.

Before restoring the first-row arc (0,j), 2≤j≤N−2, the current scores are s_0=j−1 and s_j=j: vertex 0 began with its one adjacent win and has restored j−2 additional arcs, while j has not yet lost any wins from restoration. For every later row i≥1 and free column j≥i+2, first note the starting scores of the all-reversed board are [1,1,2,...,N−2,N−2]. All earlier rows have been restored except the retained return. At the beginning of row i, vertex i loses its i−1 previous nonconsecutive wins and has score 1; after restoring j−i−2 chords in its own row, its score is s_i=j−i−1. The still-unprocessed column j has lost i wins to rows <i (if j<N−1), so s_j=j−i; for the final column j=N−1 it has lost i−1 wins because the return was skipped, again giving s_j=j−i. Hence s_j=s_i+1 in every restoration. Since the old arc is j→i, Δd=s_j−s_i−1=0.

This constructs a chain of exactly binom(d+1,2)−1 neutral flips, always strong, ending at the one-return tournament. The energies are the successive integers from binom(d+1,2) down to 1, and the original and final scores agree as multisets because every neutral restoration swaps consecutive scores. Each coordinate is restored exactly once, so this chain is shortest possible in the fixed-path labeled Boolean metric between those two endpoints (and between any two chain members). No assertion of shortest paths after forgetting the labels.

The H values along this chain need not stay constant: at N=6, d=4, the exact values from maximal reversal to the sole return are 17,15,15,17,15,15,17,15,15,17. Thus even this extremal c3 and score-multiset stratum has varying Hamilton count. It is a triangle-neutral geodesic, not a Hamilton-neutral one. Compare [the SCC restrictions for true H-neutral geometry](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/seven_path_fifteen_choices_20261130/GEOMETRY.md): keeping triangle counts can be easier than keeping all odd-cycle packing layers.

## 4. Independent audit and checks

Independent review verified the SCC argument, exact score/root formula, and lexicographic neutral chain. Exact enumeration of the fixed-path cubes at n=3..8 (2,131,018 boards) recovered every listed energy at triangle count d≤n−2 and no exterior energy beyond the sharp fence at those d. The lex restoration was separately stepped at n=3..30 (4,032 neutral moves, all reach the single return); the proof covers all d without this finite test. Subset DP on the n=6 chain produced the H list above. No claim of external priority for the general quadratic score identity or the SCC bound; the specific sharp constrained lattice and monotone attaining chain are the new synthesis.

This theorem concerns the actual fixed base-path chart, not distance to the best arbitrary relabeling, unrestricted tournament cycle extremality, or a proof of Chan–Pak.
