# External collision constraints for the 14-rung split ladder

Start with the [locally viable 392-leaf split ladder](https://github.com/eliottcassidy2000/each-problem/commit/cc547441a17600db0d717350198380db3eb579f2) and the [280-cell equitable quotient framework](https://github.com/eliottcassidy2000/each-problem/commit/c8558be68004b3f1d2d1dac8e02130b09ef4dc8a). Suppose a Moore completion admits that quotient and an **order-seven quotient automorphism** extending the two-rung rotation of the internal ladder, preserving the named head/leaf organization and permuting the 50 exterior branches as groups. It need not lift to an automorphism of the physical Moore graph. We do not assume a generic completion has this symmetry.

**Conclusion.** Exactly one exterior branch is fixed. Its four leaf cells must match the four internal rotation orbits. Among the 28 nontrivial orbits of exterior leaf cells, the sum of their internal orbit degrees is either 72 or 162; in the second case at least 25 of those orbit graphs are complete. These are necessary, not sufficient, conditions.

## Fixed exterior branches

Let B be the symmetric internal 28-cell adjacency block, weight 4 across a rung and weight 1 for the two same-shore unit neighbors. Let C be the 28 by 200 incidence to exterior leaf cells. Each exterior branch contributes four columns, completely partitioning the 28 internal cells into four groups of seven. Indeed each leaf has exactly one neighbor in a given exterior branch, by girth and diameter two (its unique two-step path to that exterior head), and each exterior leaf has seven neighbors in the seven named internal branches. All the leaf cells here have size 14, so equitability makes C binary with those row and column counts. The Moore quotient relation restricts to
```
CC^T = 56 I + 12 J - B - B^2.
```
The all-ones term is 14 J, reduced to 12 J by the length-two paths through the merged head cell.

A fixed exterior branch has four fixed columns: an order-seven permutation cannot permute four points nontrivially. Each column is a union of internal rotation orbits, and its size seven makes it exactly one of them. Index a rung by j modulo 14, and shore s in {0,1}. The vector x(j,s)=(-1)^(j+s) is constant on each rotation orbit and sums to zero. It has B-eigenvalue -6, so CC^T has eigenvalue 26 there. Each individually fixed branch contributes exactly 7||x||^2 to the quadratic form. All contributions are nonnegative. If f is the number of fixed exterior branches then 7f<=26. The action on 50 exterior branches also gives f=50 mod 7, so f=1.

## Rational character trace

Let Q denote the full rational equitable adjacency matrix and P the permutation matrix of the order-seven rotation. There are exactly seven fixed quotient cells (root, merged head, one exterior head, its four leaf cells) and 39 moving seven-orbits. Each nontrivial character of the permutation action thus has dimension 39. Its Q-eigenvalues are 7 and -8: the simple 57 eigenvalue lies on the trivial character. For rational Q the dimensions of the 7-eigenspace in all six nontrivial characters are equal by Galois conjugacy. Their common trace is t=15a-312 for an integer a, and the trace of QP^k is the same for every k=1,...,6 since the sum of the six primitive seventh roots is -1.

The total T=sum_{k=1}^6 tr(QP^k) is the sum, over all moving cells, of the number of neighbors in their own orbit measured by Q. No fixed cell contributes (all diagonals are zero). The H-leaves contribute nothing: a unit edge changes rung parity, and a quadruple edge changes shore. Exterior head orbits are independent. Only the 28 moving exterior leaf orbits contribute. Within each, adjacency is a symmetric cyclic binary pattern on seven different exterior branches, so its degree d belongs to {0,2,4,6}. Thus T=7 sum d and 0<=T<=7*28*6.

If t_0 is the trace on the invariant subspace, total tr(Q)=0 gives t_0+6t=0. For k != 0, tr(QP^k)=t_0-t=-7t, so T=-42t. Consequently sum d=-6t belongs to {72,162}: the trace t is between -28 and 0 and is 3 modulo 15. In the large case the deficit from 28*6 is just six, so at most three orbit graphs have any missing edge.

The next local test is to compare these orbit-degree cases with the marked cross-orbit C columns and the remaining Moore equations. This does not exclude the periodic split ladder without an exterior symmetry, or even exclude a completion that has the symmetry but obeys these necessary conditions.
