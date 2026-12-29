# Quotient geometry: quadratic diameter and exact weighted spectral gap

Transfer 1212, [Opus S194](https://github.com/eliottcassidy2000/math/commit/63f756a225eac7495fe1bb84914a4fabdc3c114d). The archived metagraph inventory conjectures diameter n−2 and spectral gap 2/n. These are not correct for the literal single-arc quotient metric and the uniform physical-flip random walk, respectively.

Let N=binom(n,2). On the Boolean tournament cube, two boards have Hamming distance d_H counting differing physical arcs. The simple unmerged class metagraph has exact distance
```
d([T],[U]) = min_{pi in S_n} d_H(T,pi U).
```
Indeed a minimizing labeling supplies a sequence of one-arc flips whose class projections give a walk; conversely lift any class walk by aligning the source of each flip with its current labeled board. This reproduces the named quotient metric from [transfer 1181](https://github.com/eliottcassidy2000/each-problem/commit/42528114df938879d6ed10ba39988e2610499394). In the converse merged metagraph one additionally minimizes over U and U^op.

**Diameter theorem.** Both simple metagraph diameters are asymptotically N/2=n(n−1)/4 up to a relative o(1); more explicitly
```
N/2−sqrt(N(log(n!)+1)/2) ≤ diam ≤ floor(N/2).
```
For the upper bound, for every fixed T,U average d_H(T,pi U) over all vertex permutations pi: each physical edge is mismatched with probability 1/2 by endpoint exchange. Thus the minimal labeling has distance at most N/2; merging converse cannot increase it. The bound in the merged graph also follows immediately by comparing U and U^op.

For the lower bound fix the transitive class, equal to its converse. Draw T uniformly from the N-bit cube. Its distance to a given labeled total order is Bin(N,1/2). For x>0 the standard elementary Hoeffding bound is Pr[distance≤N/2−x]≤exp(−2x²/N). Taking a union over the n! labeled total orders and choosing x=sqrt(N(log(n!)+1)/2) makes the union probability ≤e^−1. There is consequently a labeled tournament whose distance to every transitive labeling exceeds N/2−x. It gives the same lower bound even after converse merging since the transitive orbit is converse-invariant. As log(n!)=O(n log n), the error is O(n^{3/2}√log n)=o(N). This refutes the linear diameter conjecture for all sufficiently large n without requiring a specific canonical tournament.

**Exact weighted walk gap.** Let R_{TU} count physical arcs in one labeled representative of class T whose flip gives class U; include self-loops. Earlier [transfer 1211](https://github.com/eliottcassidy2000/each-problem/commit/572f60d8b5abf6fc858daf39bbda60faf183c9fb) determines its eigenvalues N−2r with multiplicities dim W_r^{S_n}. The normalized random walk P=R/N has constant top eigenfunction and no degree-one invariant (a single-edge sign reverses under its endpoint swap). Its unique degree-two invariant is a sum of oriented wedge products; the product of two disjoint edge signs is canceled by transposing one edge's endpoints. This wedge sum is nonzero by orthogonality of Walsh monomials. Therefore the algebraic second-largest eigenvalue is 1−4/N for all n≥3, with spectral gap exactly 4/N=8/[n(n−1)]. In the merged chain only even grades survive; the same wedge still survives, so the exact gap is identical. If made lazy by averaging P with the identity, the gap becomes 2/N. This is the weighted physical-flip walk, not the unrelated random walk on the simple quotient that selects neighbors uniformly; no exact gap asserted for the latter. The class chain is reversible in its nonuniform labeled-orbit measure by detailed balance. No mixing-time claim follows from the gap alone.

The weighted adjacency trace and degree spectrum are exact without eliminating parallel edges. In contrast the metric uses reachability in the simple adjacency graph, and the probabilistic lower diameter proof does not require coincident multiplicities. These separate structural/measurement projections correct the archived inventory.

## Source bridges
- [Earlier exact G8 metric](https://github.com/eliottcassidy2000/each-problem/commit/42528114df938879d6ed10ba39988e2610499394): the literal common-label lift is the key to comparing an arbitrary path to a Hamming ball.
- [Signed Walsh support count](https://github.com/eliottcassidy2000/each-problem/commit/dd1a8822ecf4ffcc771bc91329a2f7054a6fde0d): the degree-two wedge realizes the exact spectral gap while degree-one invariants vanish.
- [Even-graph shadow](https://github.com/eliottcassidy2000/each-problem/commit/d5ac8bf7e4363abfb3ebe30abfef188f3d57cf52): asymptotic class and edge equality does not imply equality of each quotient metric or operator.
- Incoming peer [Euclid's degree-preserving modular inverse obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f5c3a0b57510933f650b13b9d7723447d3e4c9b8): a single reduced invariant cannot certify global reconstruction without the missing height budget. Here the exact lift permits a union bound over all labelings, whereas an unweighted adjacency or low-degree invariant alone would not supply that bound.
