# One-erasure perfect-matching switching decoders: exact optimal banks

Extends [Shannon's full decoder criterion](https://github.com/eliottcassidy2000/each-problem/commit/6987949bd7ccb336811ac377cd2292579cfe27bf) for the residual switching ambiguity x_ij=s_i+s_j+c over F2 with Σ s_i+m c=0, n=2m≥4, modulo simultaneous spin complement. Compare the [sparse two-anchor observer](https://github.com/eliottcassidy2000/abstract-structures/commit/79400d6634a0c9f46338e2628789a74170566fa4): here the exact physical bank matters, not random graph probability.

**Theorem.** One erased edge read can be tolerated with exactly n reads for every even n≥6 (one more than the unprotected minimum n−1). At n=4 the exact minimum is six, all edges. For n≥6 the complete list of optimal simple graphs on n edges is:
1. the disjoint union of two odd cycles;
2. one figure eight of two odd cycles sharing exactly one vertex, plus an isolate;
3. a connected odd-unicyclic graph in which **every vertex has odd degree**, possible only when n≡0 mod4.
The third type exists for every n divisible by4 with n≥8. The first type already works for every even n≥6. No assumption on edge orientations is needed because the residual ambiguity is binary.

## Proof
Deleting any one read must leave a decoding graph. Dimension n−1 gives n reads as a lower bound. For n edges, an originally decoding graph is either connected (unicyclic) or exactly two odd connected components with an odd cycle.

If disconnected, no bridge is possible since deleting it gives three components, forbidden by the decoder criterion. The sum of cycle ranks is two. Thus either both components are bridgeless unicyclic graphs, namely cycles, or one is a singleton and the other a connected bridgeless bicyclic graph. The cycles must be odd because the components have odd order and the other cycle must survive removal of one edge. The bridgeless bicyclic graph is either a figure eight or a theta (suppress degree-two chains). In a theta, deleting an edge on any of its three arms leaves the cycle formed by the other two; their length sums cannot all be odd. A figure eight works exactly when both cycles are odd. These prove (1) and (2).

If connected with an even cycle, either some bridge deletion leaves a disconnected bipartite bank (fails), or the graph is the even n-cycle itself. Deleting a cycle edge then leaves a path with bipartition sizes m,m, also fails. Hence the unique cycle is odd. Regard each cycle vertex as the root of its attached tree (possibly just itself). Every bridge deletion must separate two odd components, since the component containing the cycle stays nonbipartite. Hence every nonroot subtree has odd size. Every noncycle vertex therefore has an even number of children and odd degree. For consecutive choices of deleted cycle edge, the spanning-tree bipartition after deletion changes, up to swapping the sides, by flipping exactly the attached rooted tree at their common cycle vertex. Since n is even, swapping the global sides does not affect parity. The compatibility b+m odd for every cycle-edge deletion therefore requires each attached tree to have even order. Equivalently each cycle root has an odd number of children, and thus odd degree in the original graph. Conversely if all graph degrees are odd then the rooted subtrees off the cycle have odd size by induction (noncycle vertices have even child counts), while each complete attached rooted tree has even order. In each such tree all degrees are odd, including its root, so the cardinalities of its two bipartition shores are odd: either shore has degree sum equal to its odd number of edges. Every cycle-edge deletion chooses one of those odd shores per attached tree, so b is odd because the cycle has odd length. Thus the decoder condition is exactly m even. This proves (3).

At n=4 none of (1),(2),(3) can exist (minimum four-edge candidate would need at least six vertices for a pair of odd cycles or odd cycle with all attached trees even). A five-edge bank is K4 minus one edge; deleting the opposite edge leaves a bad 4-cycle. All six edges work because any five-edge deletion card is connected nonbipartite.

## Exact counts
For n≥6 the first two families contribute
    n!/8 Σ_(ell odd,3≤ell≤n−3) 1/(ell(n−ell)),
    n!/8 · (n/2−2)
respectively. The first is the unordered labeled bipartition into cycles; the second chooses the isolate, the common cycle vertex, and an unordered division of the remaining vertices into two even sets of size ≥2. For the connected type, choose an odd cycle length ell≥3 and the ell even rooted-tree sizes s_i≥2, summing to n. There are C(n,ell)(ell−1)!/2 cycle choices. For each chosen ordered tree-size tuple, fixing any ordering of the cycle vertices, the forest extensions number
    (n−ell)! ∏_(i=1)^ell T(s_i)/(s_i−1)!,
where T(s)=(s−2)! [z^(s−2)] cosh(z)^s counts labeled all-odd-degree trees via their Prüfer multiplicities. Include this term only when n≡0 mod4. In particular the optimum counts at n=4,6,8 are 1,100,24192 respectively (n4 counts the six-edge bank). Exhaustive 64 and 32768 graphs independently confirm the first two counts; n8 is from the explicit formula.

## Exact code distance for arbitrary read graphs
For any bank G, the minimum nonzero read weight is exactly the smaller of
    min_(empty ≠ S ≠ V, |S| even) |∂_G S|,
    min_(|S| ≡ m mod 2) (|E(G[S])|+|E(G[V\S])|).
Indeed c=0 gives an even-cardinality spin cut, while c=1 gives precisely its uncut measured edges with the indicated parity. The latter ambiguities are always nonzero on the complete graph for n≥4. This is an all-budget distance characterization: k erasures require distance≥k+1, k wrong reads require distance≥2k+1. In particular two additional reads beyond n−1 cannot in general protect against one *wrong* bit or two erasures: a binary linear [n+1,n−1,≥3] code would have a 2-row parity check, whose columns must be distinct nonzero vectors, hence at most three columns. Error and erasure budgets must not be conflated.

This classifies the physical protection bank; it does not establish any general tournament counting, Mac Lane, or Moore conjecture.
