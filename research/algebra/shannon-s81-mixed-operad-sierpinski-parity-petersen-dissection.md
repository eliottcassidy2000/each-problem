# S81: the mixed binary–ternary operad has a literal Sierpiński support and Petersen action

**Scope:** transfer of the [S81 handoff](https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef), with actual [mixed Catalan script](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/catalan_triangle_23.py) and [operad script](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/operad_23_deep.py) read at the recovered archive pin. The old handoff asks for higher columns, a proof of t=1, and a Petersen bijection. The following answers all three, with a separate exact mod-two link to the user's Sierpiński work.

## All columns, not just one ternary operator

Let T(n;b,t) count ordered rooted trees on n leaves with b binary and t ternary internal nodes. Necessarily b+2t=n−1. If this holds and N=n+b+t then
```
T(n;b,t) = (N−1)!/(n! b! t!).
```
To prove it, record outdegree minus one in preorder: −1 at a leaf, +1 at a binary node, +2 at a ternary node. The total is −1, and a valid preorder has all proper partial sums nonnegative. The cycle lemma gives exactly one valid cyclic shift of each multinomial word: equivalently take the rotation just after the first occurrence of its minimum final-inclusive partial sum. No word is periodic under a nontrivial rotation because its total is −1. Division by N therefore gives the formula; the stack of open child slots reconstructs the original tree uniquely. For t=1 it is binom(2n−3,n−3), as S81 correctly inferred. Every fixed t now has its exact column. The ratio from t−1 to t is b_previous(b_previous−1)/(t(N_previous−1)); the row is strictly log-concave on its nonzero support because both numerator factors decrease while t increases and N_previous−1 decreases sufficiently slowly: more explicitly with b_previous=n+1−2t, ratio = (n+1−2t)(n−2t)/(t(2n−1−t)), and t(2n−1−t) increases over the valid range.

## Exact parity word and density exponent

Let Y=Σ_{n≥1}T(n)x^n, so Y=x+Y²+Y³. Over F₂ this becomes
```
(1+Y)^3=1+x.
1+Y = (1+x)^(1/3) = (1+x) ∏_{k≥0}(1+x^(2^(2k+1))).
```
Indeed the 2-adic expansion of 1/3 is 1+2∑_{k≥0}4^k (2-adically). The product identity follows also by cubing in F₂: each binary position cancels except position zero. Formal cube-root uniqueness follows since 3=1 in F₂ and constant coefficient one, or by coefficient recursion.

Consequently T(n) is odd if and only if the binary representation of n has no 1 at any positive EVEN bit position 2,4,6,…; position zero is allowed. Each surviving exponent occurs once in the product. For r≥1 the exact number of odd counts with 0≤n<2^r, when counting the augmented constant coefficient one, is 2^(1+floor(r/2)); subtract one for the actual trees n≥1. Thus the odd-support counting function is Θ(√X), a literal self-similar deleted-digit set (rather than an analogy to Sierpiński's triangle). The refined statistic at (n;b,t) has 2-adic valuation s₂(n)+s₂(b)+s₂(t)−s₂(N−1)−1 by Legendre, preserving the individual columns that the row parity cancels. Independent mod-two recurrence checks at every n≤2048 agree.

## A literal dihedral Petersen bijection, not an equality of arbitrary operads

A rooted ordered tree with four leaves encodes a dissection of a pentagon into triangles and quadrilaterals, with a chosen base side corresponding to the root. Recursively the polygonal face adjacent to the base has 2 or 3 other sides, encoding the root arity. There are five triangulations and five one-diagonal triangle/quadrilateral dissections, i.e. ten trees. The action of D₅ on polygon dissections transfers to these ten trees by using the same marked base side when reading the rotated/reflected result. This action need not preserve the root arity.

Label pentagon vertices cyclically. Map a one-diagonal dissection to its diagonal's two-element endpoint set. Every pentagon triangulation is a fan at one vertex v; map it to the unique boundary edge opposite v (endpoints v+2 and v+3 modulo five). This is a D₅-equivariant bijection onto the ten 2-subsets of vertices. Under disjointness it gives precisely KG(5,2), the Petersen graph. In native dissection coordinates:
- two fans are adjacent when their centers are nonadjacent on the boundary;
- two single diagonals are adjacent when their endpoint sets are disjoint;
- a diagonal and fan are adjacent precisely when the fan center is the third vertex of the triangle cut off by the diagonal.
Thus the graph is physically defined on the two five-element families. The two five-cycles and matching are not the ordinary associahedron flip graph. The full S₅ action on pair labels can be transported as a set action but does not follow from pentagon symmetries. This is a small equivariant carrier, not an identity of the free (2,3) operad with Petersen adjacency in all arities.

## Two asymptotic corrections

At Y=1/3 the critical value of x=Y−Y²−Y³ is 5/27, so the archival outer growth 27/5 is correct. The cubic depressed form actually has constant x+11/27, not x+8/27: its critical values are 5/27 and −1. The expansion Y=1/3−√(5/54)√(1−27x/5)+O(1−27x/5) follows directly from the Taylor expansion at the critical point. The positive branch is analytic up to the unique closest singularity (the algebraic branch has only the two finite critical values). Standard coefficient transfer for a square root gives T(n)~√(5/54)/(2√π)·(27/5)^n n^(−3/2). The ternary-root contribution [x^n]Y³ is asymptotically 3(1/3)²=1/3 of the total, and binary-root contribution tends to 2(1/3)=2/3, contrary to the script's suggestion that ternary roots dominate. These are branch proportions, not Collatz step densities.

The archive's numerical ties to forbidden Hamilton counts 7,21,63 do not prove a tournament nonrealizability theorem. In particular 10=5+5 here has an actual marked geometric mechanism, whereas 10=7+3 is a different root-arity split. Neither identifies the tournament cycle complex with an operad. The prior [S80 integral Petersen operator](https://github.com/eliottcassidy2000/each-problem/commit/68ec66d8bcf90219d84a6b0f292cebc8d3748947) can now be transported to this named dissection basis, without losing the pairing.
