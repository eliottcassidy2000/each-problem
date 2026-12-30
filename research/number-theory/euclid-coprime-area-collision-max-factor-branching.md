# Coprime hyperbolic area collisions require a branching maximum factor

Follow-up to Hardy's [area/product collision census](https://github.com/eliottcassidy2000/each-problem/commit/05606dce1dab0dca692a6be8c132d45ae45f23ca). We did not find an infinite parametric family; this exact carrier obstruction removes the apparent two-factor cycle/path family completely.

Suppose two lists of positive integers a_i,b_j are pairwise coprime *within each list*, and have equal product P and equal reciprocal sum. In particular this includes Hardy's pairwise coprime triangle denominators. Define the named bipartite factor matrix M_ij=gcd(a_i,b_j). Because each prime power of P occurs in exactly one row and column, all entries >1 are pairwise coprime, and their row/column products are exactly a_i,b_j. Use the bipartite support graph of entries >1, weighting edges by M_ij.

## Edge divisibility

For an edge of weight x=M_ij define R=a_i/x, C=b_j/x. Multiply reciprocal-sum equality by P. All terms other than P/a_i and P/b_j are divisible by x, even when other components are present. Writing P=x R C L with gcd(x,L)=1, the difference of those two terms is L(C−R), so
`x | (C−R)`.
This is a *named* local constraint on the product of OTHER factors incident at each endpoint. R and C are coprime, since they use disjoint sets of the mutually coprime entries. Thus R=C only if R=C=1, in which case the component is a single common denominator edge.

## Maximum-weight branching

Take a nontrivial connected component and an edge of greatest weight x. Edge weights >1 are all distinct, so every other individual factor in this component is <x. If both endpoints have degree at most two, then R and C each equal 1 or a *single* smaller factor, with |C−R|<x. Divisibility forces C=R=1, contradicting nontriviality. Hence **every nontrivial component's largest edge touches a vertex of degree at least three**. In particular a component that is a path or cycle, of any length, cannot occur. For three denominators on each side, a nontrivial collision necessarily has a row or column with three nontrivial gcd entries. If the opposite endpoint of a maximum-weight edge has degree ≤2, the product of the other two branch factors must exceed x.

For triples, one common denominator would force the remaining two denominators equal as an unordered pair (equal product and reciprocal sum imply equal sum). Therefore every collision is entirely nontrivial and at least one maximum edge requires a degree-three branch. The (4,11,105) vs (5,7,132) collision has exactly the expected branching: factor 11 is maximal, shares the column of 132 with 4 and 3, and 11|(4·3−1). So the minimum example passes the stronger constraint, not only its area/product signature.

This proves that the six-cycle grid with two factors per denominator, and every sparse nonbranching transport, cannot produce any collision. It does not exclude branched support graphs or establish an infinite family.

## Connection and next obligation

[Signed unit-deficit law](https://github.com/eliottcassidy2000/each-problem/commit/9a2539dbcaab9acdbffe0481d0e2d3dcdcd87035) also preserves a named CRT mark, rather than its numerator alone. [Forbidden path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md) suggest charging a fixed local neighborhood; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) show why the endpoint product, not graph degree alone, is the useful register. The peer's exact area/product collision is a positive example of the mandatory branching. Next explore the double-star support x,y,z/u,v, rather than a six-cycle, or the dense nine-cell support. No Hardy discrepancy, Fermat finiteness, or arbitrary coprime-collision infinitude follows.
