# Three-mark cycle ledger for the Hoffman–Singleton outer S6 chart

Taking [Euler's independently replayed outer chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798511672029559) as input: the 15 physical perfect matching involutions on six leaf names correspond to the 15 transpositions on the outer six branch names; two disjoint outer edges correspond to physical matchings sharing a pair. For any three distinct transport marks, the physical product cycle type is determined by the outer three-edge graph, regardless of product order.

```
outer edges                     count   physical cycle type
triangle                         20      2,2,2
three disjoint edges             15      2,1,1,1,1
three-edge star                  60      4,1,1
three-edge path                 180      4,1,1
two-edge path + disjoint edge   180      6
total                           455
```
Proof: triangle products are outer transpositions; three disjoint edges yield triple transpositions. A tree of three edges on four names gives a 4-cycle in any order: remove a leaf and cycle-join its transposition to the other two. A path of two edges gives a 3-cycle, disjoint from a 2-cycle. Under the outer action transpositions and triple transpositions exchange. A 4-cycle must remain a 4-cycle because sign and order determine that odd class on six sites. A 3-cycle maps to a double 3-cycle: two adjacent outer transpositions correspond to disjoint physical perfect matchings, whose union is a hexagon and whose product is two 3-cycles. An outer 3+2 cycle then has square mapped to a double 3-cycle, so maps to a 6-cycle. Counts are choose 6,3=20 triangles, 15 perfect matchings, 6 choose(5,3)=60 stars, choose(6,4)*12=180 paths, choose(6,3)*3*choose(3,2)=180 two-edge paths plus edge. This uses unordered sets of three marks, not 6 ordered products per set.

For a hypothetical 57-degree branch with 56 leaf labels, if the marks are fixed-point-free involutions then any mark is an even permutation, hence any three-mark product is even. The above *literal odd six-label class ledger* cannot carry over unchanged. Separately, two disjoint perfect matchings on 56 vertices form alternating even cycles of lengths >=4. To maximize agreement with the six-label braid, at most 48 vertices can lie on hexagons: the remaining size is 2 mod6 and cannot be 2. Equality forces one octagon, so the pair product is exactly sixteen 3-cycles and two 4-cycles. In particular any such maximal-braid pair has product order 12 rather than 3. This is a conditional local marker restriction, not an existence contradiction for Moore-57, and does not assume that all actual degree-57 marks are involutions.

The [Petersen syntheme bank](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/weil-crypto-028-petersen-binary-matching-syntheme-banks.md) reads one-factorization incidence; the triple ledger now distinguishes triple products with the same pairwise commuting/don't-commute counts (notably star versus triangle: all three outer pairs intersect, yet the product orders differ).
