# Transfer 737–739: a score shadow that loses an exact global bit

Sources: [S102](https://github.com/eliottcassidy2000/math/commit/5418b063bb3c49344a7c4e0785396959cf72bb00), [S103](https://github.com/eliottcassidy2000/math/commit/61d3ab0abdfc32b077916ef493f122dd9818f3f8), [S104](https://github.com/eliottcassidy2000/math/commit/9661b7a487cce8dc66480fce9e03414e9de5a8d4). S103 correctly scopes the empirical Hamilton-path variance recovery, but the displayed increasing values of n(1−OCR) are not by themselves an asymptotic lower bound or a disproof of O(1/n). Independent labeled subset-DP enumeration at n=6, grouped by sorted scores, reproduces S104's exact explained-variance ratio 460807/480480 across 22 score classes.

## An exact obstruction to S102's unrestricted observable claim

In a uniform labeled tournament, choose sign + for i→j when i<j, and − for j→i. Let \(Z\) be the product of all these edge signs. This is one named global bit, the top Walsh monomial. The conditional signed histogram of named score vectors is exactly
\[
 \sum_T Z(T)\prod_i x_i^{d_i(T)}
    =\prod_{i<j}(x_i-x_j).
\]
The identity expands independently at each pair. By the Vandermonde determinant, the right side has coefficients ±1 at the permutations of \((0,1,\ldots,n-1)\), and zero elsewhere. Those score vectors each determine a unique transitive tournament (remove the vertex of score n−1 and induct). Thus every nontransitive named score fiber has exactly equal numbers of the two signs; at a transitive fiber the bit is determined.

For n≥2 the unconditional mean is zero and variance is one. The explained fraction \(\mathrm{Var}(\mathbb E[Z\mid d])\) is exactly \(n!/2^{\binom n2}\), and the mean unexplained variance is \(1-n!/2^{\binom n2}\). If only sorted scores are stored, the conditional mean is zero even in the transitive class: half its labelings give each permutation sign. So sorted scores retain literally no information about this fair bit. This does not contradict the large recovery ratio for H, nor imply the same obstruction for an unlabeled converse-even observable. It cleanly distinguishes complete pairwise data from a theorem for a named family of observables.

For comparison, [two marked Hamilton endpoints](https://github.com/eliottcassidy2000/each-problem/commit/3c71b6e3fa535d8d911dec6b0c2c7bb01615cc68) keep the orientation of the boundary blocks instead of taking the global top monomial. The next scoped question is how much of that named endpoint count survives the score projection, rather than whether a universal variance theorem exists.
