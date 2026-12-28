# Degree-57 Moore matching: no common regular group, even nonabelian

Consider the root-derived Moore matching problem for degree d and diameter two. The d fibers have d−1 labels each. Matchings π_PQ between them are reciprocal inverses, and for every P≠Q the d−1 permutations consisting of π_PQ and the π_RQπ_PR (R distinct from P,Q) are sharply transitive as a set of maps from the source fiber to the target. Put N=d−1. This is the literal two-step exhaustion condition.

The classical abelian translation obstruction strengthens as follows.

**Theorem.** If N>2 and the fibers have a common coordinate system X in which all π_PQ preserve the same nontrivial partition into b≥2 equal-size blocks and the induced action on the blocks is abelian and transitive, then the exhaustion condition is impossible. In particular, no solution can have all matchings in the regular translation group of any group of order 56.

Proof: an abelian transitive permutation group on the blocks is regular, since an element fixing one block commutes with the transitive action and hence fixes every block; faithfulness then makes it the identity. Identify the block labels with an abelian group A of order b. Each matching is addition of a_PQ, where a_QP=−a_PQ. Let s=N/b be the fiber-block size. The exhaustion condition on individual labels implies that the direct block offset a_PQ and the N−1 two-step block offsets a_PR+a_RQ visit each element of A exactly s times, even if individual matchings induce non-distinct permutations of the block set.

Write row sums z_P=Σ_{R≠P} a_PR and S=s Σ_{a∈A}a. Sum the exhaustion multiset in A:
```
S = a_PQ + Σ_{R≠P,Q}(a_PR+a_RQ)
  = z_P−z_Q−a_PQ.
```
Thus a_PQ=z_P−z_Q−S. Reciprocity gives 2S=0. But every two-step block offset now equals z_P−z_Q−2S=z_P−z_Q, independently of R. There are N−1 such offsets, contradicting multiplicity s=N/b≤N/2 when N>2.

For a regular group G acting by translations on itself, any nontrivial abelian quotient G→A supplies a preserved equal-block system: quotient cosets are the blocks and translations induce the regular action of A. For a group G of order 56, such a quotient always exists, by an elementary Sylow argument. The number of Sylow-7 groups is either 1 or 8. If it is 1, quotient by the normal order-seven subgroup is a nontrivial group of order eight and hence has a nontrivial abelian quotient (finite nontrivial p-groups cannot be perfect). If the number is 8, the 48 nonidentity elements of order seven are distinct across these subgroups. The other eight elements contain every Sylow-2 group and must equal each of them, making the Sylow-2 group unique and normal. The quotient then has order seven. Therefore every group of order 56 has a nontrivial abelian quotient and the theorem applies.

**Consequence for the 57-degree search.** No common group multiplication chart of order 56 can carry all reciprocal matchings, even if the group is nonabelian. This excludes a concrete larger family than constant additive coordinates. Any solution must use a more general permutation bank, with no common abelian transitive quotient action on a nontrivial block system. This does not exclude primitive permutation holonomy, nonabelian block actions, or Moore graphs themselves.

The proof uses the literal sharp transitivity condition on the marked fibers (each target label visited exactly once), not a scalar count. It complements the [published primitive Moore transport constraint](https://github.com/eliottcassidy2000/each-problem/commit/6ac3fc193bba9c2c946442132b0dce2719460216) and the [five-divisible nontrivial subdegree theorem](https://github.com/eliottcassidy2000/each-problem/commit/2f2fdda932050acc0f493994ed744558b54ba96d). The necessary block obstruction is independent of a Hamilton path correspondence or an asserted absolute geometric equivalence.
