# S273: marked triangle bias of a uniform tournament class

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/SYNTHESIS.md).

For a uniformly sampled ordinary class, then uniformly labeled, the probability q_N that the first three labels are cyclic satisfies
```
q_N−1/4 = −(3/2)(N−4)·2^(−2N+4) + O(N^6·2^(−4N)).
```
The first correction is two polynomial orders smaller than the total Burnside correction.

**Proof.** In the fair labelled ensemble the archived stabilizer tilt is |Aut|/(1+δ_N). A specified permutation three-cycle has survival probability p=2^(−2N+4). Condition on the three named prefix arcs. With zero or one point of overlap with the support of that permutation, its probability remains p. With two-point overlap, the internal orientation does not change the chance of a cyclic triple, but the two known arcs toward the remaining prefix vertex must agree. Agreement doubles the chance of survival, disagreement makes it zero. In a transitive prefix exactly two pairs agree toward the remaining vertex; in a cyclic prefix none do. With three-point overlap the survival factor is 4 for the cyclic prefix and 0 for the transitive prefix. Counting both rotations, the difference in conditional stabilizer expectations from support three is 2p(4−4(N−3)). Its contribution to q_N−1/4 is 3/16 times this difference divided by 1+δ_N.

At supports five and six the only types are a 5-cycle and two 3-cycles, each losing 4N−O(1) pair bits; there are at most O(N^6) choices. At support at least seven S271's pair-orbit bound and endpoint maximum give O(N^8·2^(−14N/3)); conditioning on three prefix arcs loses at most a factor eight. Also δ_N=O(N³·2^(−2N)), so normalizing only changes the first correction within the stated remainder.

This distinguishes a rotation wholly inside the observed prefix from one crossing its boundary. It joins S267's fixed-sheet visibility, S270's marked rotation count, and S271's distinction between census accuracy and a named spectral read. It is not a statement about prime runs or Hamilton-target coverage.
