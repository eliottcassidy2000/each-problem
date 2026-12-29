# All-odd-prime domination for primitive square-sum trees

For every finite tree and every odd prime p, the primitive square-sum local factor is at least the independent-integer coprimality factor. Equality holds exactly for trees of diameter at most three. At p=2 all trees tie. The claim concerns the tree Euler factors, not Hamiltonicity or a graph with cycles.

## Proof

Write t=1/p and let (z,s,n) be a positive conditional survival message at root values zero, nonzero square, nonsquare. The square-sum edge transport K is the verified three-state map with rows (0,1−t,0), (2t,(1−3t)/2,(1−t)/2), (0,(1−t)/2,(1+t)/2). The independent edge map on (z_i,m_i) is ((1−t)m_i, t z_i+(1−t)m_i). In either model a vertex multiplies its incoming child messages componentwise. Put m=(s+n)/2 and a=t z+(1−t)m; define a_i analogously for independent messages.

The square messages always satisfy n≥s and z≤m. Indeed under K the new n−s is 2t(m−z) and the new m−z is t z+(n−s)/2. Both are nonnegative; products preserve n≥s and m≥z by two-point positive association (or by repeatedly multiplying two increasing functions of one fair bit). All entries are positive by induction since the transition rows have positive sum. In the independent model m_i≥z_i is preserved and likewise under product.

Inductively compare the two observers m≥m_i and a≥a_i, not the three pointwise states. Under K,
```
m' = a + t(n−s)/2,
a' = a − t² z = (1−t)a + t(1−t)m.
```
For the independent map these hold with the spread term zero. Thus edge transport preserves both inequalities.

At a product vertex, m_prod≥∏m_j≥∏m_{i,j}. Its unconditional mean is at least t∏z_j+(1−t)∏m_j. To compare this lower bound with the independent product, replace one scalar pair at a time. With products Z,M of the other coordinates (square or independent) we have M≥Z. The change in the product mean is exactly Z Δa+(1−t)(M−Z)Δm≥0. This proves the two-observer induction.

For a tree with a four-edge path root at its midpoint. Two child branches then contain at least one edge below the child, so each child has m>z: K gives strict inequality for every positive input with n≥s, and products preserve it. Each of those child transports therefore has positive n'−s'. The product positive association at the root is strict with two positive spreads and all factors positive. Hence a>a_i. Diameter at most three means a star or a double star (including small degeneracies). Root at a center; at most one child has depth one below itself, so its edge transport is the only possibly nonzero spread at the root. Each of its input leaf factors has zero spread and agrees with the independent scalar pair. That edge preserves both scalar equalities, and root association is equality with at most one spread. At p=2 squaring is a permutation so the label process is the independent model.

Related: [the leading defect and diameter boundary](https://github.com/eliottcassidy2000/each-problem/commit/1811d5c4b306b3b12db9bfd08619c1b6566fccd9), [the fifth coefficient](https://github.com/eliottcassidy2000/each-problem/commit/7b05f32b235f43e3a2a1160e2f9fa29cd79b7902). The key extra feature is cone preservation by multiplication even though pointwise domination fails.
