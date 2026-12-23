# March 6 opus S19: exact three-shore register for order-nine claws

[Historical S19](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2) found 84 claws sharing one independent triple and sought a structural formula. On nine vertices the leaves of any claw in the full odd-cycle conflict graph must be a partition of the vertices into three cyclic triangles. For fixed shores A,B,C, its centers are exactly the directed odd cycles meeting all three shores. If N(U) counts all directed odd cycles in the induced tournament U, the center count is precisely

    N(V) − N(A∪B) − N(A∪C) − N(B∪C) + 3.

This is inclusion-exclusion on the shores missed; each individual shore has one cycle. Summing over each unordered cyclic-triangle partition counts each induced claw once, regardless of how many partitions share a center. In particular Ω has a claw iff at least one partition has a positive register. For the triangle-only graph, use N=c3 throughout.

The historical board uses shores {0,4,6},{2,5,8},{1,3,7}. By least-vertex-first DFS its cycles meeting all three shores by length 3,5,7,9 number 6,36,36,6. Only the second and third shores support two-shore cycles: three triangles and four five-cycles. Consequently there are 84 full claws and six triangle-only claws. The only independent triple is the shore partition. There are three disjoint pairs formed by the shore triangles, and seven more consisting of a two-shore cycle plus the missed shore. This recovers the full polynomial 1+94x+10x²+x³ from a small named three-shore register and explains the ten pair count without merely attributing it to density.

There is a sharper boundary case. If every 2-shore induced tournament has a single uniform direction between its shores, the tournament is a three-block blow-up. A transitive quotient implies I=(1+x)^3 and zero claws. A cyclic quotient has all 27 choices of one vertex per shore as triangle centers, already producing 27 claws before longer centers are added. Thus even in the same three-leaf geometry the missing statistic is not the number of leaves or their sizes, but the actual directed gluing.

This extends [the one-flip failure neighborhoods](archive-mar06-opus-s18-two-root-failure-families.md), [the design extension law](archive-mar06-opus-s4-paley-pair-extension.md), and [the balanced-quadratic classification](archive-mar06-opus-s15-double-root-classification.md). The square-sum peer's fourth-order seam likewise requires joint occupancy, but here all surviving overlaps have the literal meaning of three named shores.
