# Overlapping color charts: exact shore communication width

## Setting

The [erased-marker audit](https://github.com/eliottcassidy2000/each-problem/commit/c4fe66604d6897339a30b3f74559e06c2b7921c3) and subsequent peer reduction identify distinct physical RGB reconstructions on overlapping charts with independent sets of a bipartite conflict graph G=(L,R,E), provided the stored U,V,W agree at each shared named site. Inactive indicators are omitted. The reduction uses equality of A indicators on nonzero-U overlaps and B indicators on nonzero-V overlaps, followed by mutual exclusion within a chart. Here the graph is assumed already extracted correctly; no claim that arbitrary chart data agree.

## The exact cut theorem

For S⊆L put U(S)=N(S)⊆R. Let F={U(S):S⊆L}, M=|F|. Index the compatibility matrix K by S⊆L,T⊆R, with K[S,T]=1 iff S∪T independent. Then

* rank of K over every field is exactly M, and over the integers its nonzero Smith factors are all 1;
* the Boolean rectangle-cover rank, nonnegative rank and disjoint 1-rectangle partition number are also M;
* the number of maximal independent sets is M;
* exact deterministic one-way communication with Bob computing acceptance has worst-case fixed-message length ceil(log₂ M) in either direction.

Proof: rows with equal U coincide. Choose one S_U for each U∈F, and column T_V=R\V for each V∈F. Then K[S_U,T_V]=1[U⊆V]. Order F by any inclusion-compatible total ordering. This square minor is unit triangular. Its determinant 1 proves full rank and all nonzero Smith factors 1, including modulo all prime characteristics. The diagonal accepted pairs are a fooling set: two distinct U,V cannot simultaneously satisfy U⊆V and V⊆U. Hence any all-one rectangle covers at most one of these diagonal pairs, so M rectangles are necessary. The row-class rectangles {S:U(S)=U}×2^(R\U) partition the accepted matrix and are an explicit nonnegative rank factorization. Rank is a lower bound on ordinary real nonnegative rank. Sending the row class suffices; distinct rows must have distinct messages since some T distinguishes them.

For maximal independent sets, U gives the unique pair (S*_U,T_U), where S*_U={l:N(l)⊆U} and T_U=R\U. The union of the neighborhoods of S*_U is U: it contains the chosen S_U and none of its neighborhoods exceeds U. No further vertex on either shore can be added. Conversely every maximal independent set has this closure form. Exchanging shores shows their union-count widths coincide. In fact a minimum rectangle cover by inclusion-maximal rectangles is unique: each maximal independent set gives a maximal rectangle 2^S* × 2^T, and its pair (S*,T) is in no other maximal rectangle.

## Extremes and the physical count

The number of reconstructions is sum over U∈F of |{S:U(S)=U}|·2^(|R|−|U|), not just M. A matching of k independent conflict edges has M=2^k and 3^k physical reconstructions, whereas a complete bipartite graph with both shores nonempty has M=2 and 2^|L|+2^|R|−1 reconstructions. For a Ferrers graph (nested neighborhoods), M is exactly the number of distinct nonempty neighborhoods plus one. Sort left vertices by nondecreasing neighborhood inclusion, including equal rows, say l_1,...,l_a. Then the physical count is 2^b+Σ_{i=1}^a 2^(i−1+b−|N(l_i)|), grouping nonempty S by largest index. Any induced matching of size k, even inside a larger graph, forces M≥2^k by distinct restrictions to its right endpoints. These are exact integer statements, not asymptotic statistical approximations.

This also isolates the difference between an individual rectangle test and the counted global bank. A nonrectangular compatibility relation may nevertheless have a small *exact* factorization after sending the union-neighborhood index. That index always suffices, but retaining only its size does not.

## Source crosswalk

- [Bilateral observable seam](https://github.com/eliottcassidy2000/abstract-structures/commit/2392873940dbfc7f0796be977500bb211e32cf07): right-only signatures can merge states that a left attachment separates; here the full family of complementary columns provides a concrete separating basis.
- [Second dyadic seam cycle intersections](https://github.com/eliottcassidy2000/abstract-structures/commit/971e97765a867fef94fda7e5373d19f0f55b7299): equal aggregate weights cancel some terms, while literal endpoints preserve mixed constraints. Here union size is insufficient for the very same named-incidence reason.
- [Root versus simultaneous observation](https://github.com/eliottcassidy2000/abstract-structures/commit/0e7389495ee178e233c6961ce6c8b5e2aac13d07): individual feasible choices need not combine; compatibility is reconstructed only by a joint cut test.
- [GLn local rectangle gluing](https://github.com/eliottcassidy2000/each-problem/commit/ad6ab1d42d673d5f4526e836fc2c5811bbcb8a36): product relations admit separate local port reads. Our exact width handles a particular nonproduct global relation and proves the required seam register rather than replacing an actual tile relation silently.

## Replay

Enumerated all 689 bipartite graphs with both shore sizes 0..3, checked closure of all 2,444 distinct neighborhood unions and every pair of distinct unions for the fooling-set property, independently counted maximal independent sets, and checked the formula on all 369 nested-neighborhood graphs. The proof above holds for arbitrary finite G. No implication about the unbounded Gilbreath or RH statements is asserted.
