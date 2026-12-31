# S652: uniform-size tournament substitution partitions are actually unique

The archived [S652 node-square carrier](https://github.com/eliottcassidy2000/math/commit/65038cb7d0aedf4f15ec97a085e7bcf93d0c1631) computed the number of decorated base templates by Burnside. The potential missing mark is whether different equal-size module partitions can produce the same tournament. We prove that this does not happen: for **every tournament on mb sites and every b>=1, there is at most one partition into m modules of cardinality b**. A module is a set seen uniformly from every outside site. The full substitution partition, when it exists, is intrinsic, even for a decomposable outer tournament and transitive inner blocks.

## Proof
Suppose P,Q are two equal-size module partitions. Make a bipartite intersection graph whose vertices are their blocks and edges are nonempty intersections. A block meeting only one opposite block equals it (both sizes b), so its component is a common isolated pair. Otherwise every intersection is proper on both sides.

A Q-block can meet at most two P-blocks. Indeed, if it meets A in P properly, choose x in A outside Q. Since Q is a module, x sees all Q uniformly. The quotient orientation of A to any other P-block meeting Q determines that view. Therefore A must dominate all the other met blocks or lose to all of them. At most two vertices in a tournament can each be source or sink within that set. The same argument with P,Q exchanged gives degree at most two for both sides.

Thus a nontrivial overlap component would be an even cycle of intersecting blocks, with every degree two. Contract each Q-block in this cycle to the pair of P-blocks it meets. In the quotient tournament on P, each such pair {A,B} is itself a module: every other block C sees the Q-block uniformly, hence sees both A and B identically. Orient the pair edge by the P quotient.
At a given P-block A, its two Q intersections partition A. If A dominates the other P-block of one Q, then every site of A outside this Q must dominate the sites in its intersection with Q. Two outgoing pair edges would force each of A's two pieces to dominate the other. Two incoming similarly impossible. Therefore every P-block in the cycle has one incoming and one outgoing pair edge. Parallel pair edges (two P-block component) are impossible because they have the same quotient orientation. Otherwise the pair cycle is directed. Along a directed chain A->B->C whose adjacent pair {A,B} is a module and C outside it, A->C as well. Inducting around the directed cycle forces its first block to dominate its last block, contradicting the closing edge. No nontrivial overlap component exists.

## Exact consequences
A labeled tournament on N=mb vertices admits such a partition iff it is a lexicographic substitution into m equal b-site modules. The count of distinct labeled tournaments of this form is exactly
```
N! / ((b!)^m m!) * 2^(binom(m,2)+m*binom(b,2)).
```
First choose the unordered partition; then orient every inter-block pair and each inner block independently. Uniqueness proves no overcount. For m=b=n this is the exact labeled node-square carrier population, not a count of arbitrary n²-vertex tournaments.

The unlabelled count also equals the decorated-template Burnside count from the source, with no hidden alternative-partition collisions. For fixed outer isomorphism class T and K possible unlabelled inner b-site tournament types,
```
classes over T = (1/|Aut(T)|) sum_{g in Aut(T)} K^(number of cycles of g on outer sites).
```
Sum over outer isomorphism classes. Moreover each actual automorphism group maps onto the color-preserving outer stabilizer, with kernel the direct product of inner automorphism groups, since any isomorphism of compatible inner blocks lifts and the intrinsic partition cannot move otherwise.

## Independent finite check
Enumerate all labeled tournaments for (N,b)=(4,2),(6,2),(6,3); enumerate all equal-size partitions and count those with every block a module by literal exterior adjacency. No board has two such partitions. Number of realizable labeled tournaments 24,960,1280, exactly the formula. This proof gives the all-order result, not merely the small enumeration.

Three exact lenses: [fixed fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [balanced modules](https://github.com/eliottcassidy2000/each-problem/commit/635182681ac2abfef0f68f3c31c22dfd0599c79a). The source's decorated-template census is actual isomorphism count within this equal-block carrier. This neither proves that all tournaments of square order admit that partition nor that the scalar Hamilton count determines it.
