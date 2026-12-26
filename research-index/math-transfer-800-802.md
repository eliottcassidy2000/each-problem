# Transfers 800–802: two reversed tiles, exact all-order interactions

Sources: [S20aj](https://github.com/eliottcassidy2000/math/commit/e8d60926dd755fe8e607970074676896f64002d6), [S20ak](https://github.com/eliottcassidy2000/math/commit/56cf46cbae33145cf0a83e7810cb46cc44ffa5f8), [S20al](https://github.com/eliottcassidy2000/math/commit/6e2cc456f8ed8910f2433012ce6bdf376dcd0b42). The archive gives the one-tile count and finite two-tile interaction tables. Below is a closed two-tile formula and its unique all-order maximizer.

Use vertices 0,…,n−1 in transitive order. A tile reverses a nonadjacent forward arc a→b, so its interior gap g=b−a−1 is positive. Flipping an adjacent arc is not a tile; it merely swaps neighboring ranks, giving the same class. For a single tile, the reversal-using Hamilton paths have two increasing runs, with the interior vertices assigned independently to either run. All vertices below a are forced before b→a and those above b after it. The count is H=1+2^g. The reversed interval [a,b] is the only nontrivial strongly connected component, with transitive singletons before and after. Thus the board is self-converse iff a+b=n−1: reversing the interval order supplies the internal anti-isomorphism; the two exterior sides have to match. There are floor((n−1)/2) non-loop blue neighbors, not just the outer blue edge. All nonadjacent flips give distinct ordinary isomorphism classes by interval length and starting position. Their labelled orbit sizes are n!/3 for a directed triangle and n! otherwise: for interval size ≥4 only the two extreme score pairs have any tied scores, and a two-vertex edge forbids either pair swap.

## Two tiles: exact correction

Write the second reversed arc as c→d and exchange the tiles if necessary so a≤c. Let g=b−a−1,h=d−c−1, and write H=1+2^g+2^h+Δ. All exponents below are nonnegative.

| Endpoints | Correction Δ |
|---|---|
| b≤c (separated or touching) | 2^(g+h) |
| a=c, b≠d | −2^j−1[j=0], where j=abs(d−b)−1 |
| b=d, a≠c | −2^j−1[j=0], where j=c−a−1 |
| a<c<d<b (nested) | 2^(l+r+1)(3^m−1), with l=c−a−1,m=d−c−1,r=b−d−1 |
| a<c<b<d (crossing) | 2^(l+r+1)3^m−1[r=0]2^l−1[l=0]2^r, with l=c−a−1,m=b−c−1,r=d−b−1 |

Proof: split Hamilton paths by the backward arcs actually used. The zero-backward contribution is one. With one backward arc, two increasing runs give its isolated count, minus the paths that traverse the *other* tile forward. With both backward arcs and four distinct endpoints, there are three increasing runs in either backward-edge order when the tiles overlap. Each vertex in the middle open interval can go in any of the three runs, and each vertex in the two outer open intervals has two choices; all other unpinned vertices are forced. Listing a vertex in an eligible increasing run uniquely fixes its placement. This contributes 2^(l+r+1)3^m. For nested arcs, the only excluded single-arc paths are those using the outer reversal and inner arc forward; its endpoints must be consecutive in one run, so all m interior vertices lie in the other. With both run choices this subtracts 2^(l+r+1). For crossing arcs the corresponding forward adjacency across the right endpoint can occur only when the right open gap is empty and costs 2^l; the other adjacency costs the reflected 2^r when the left gap is empty. For a common low endpoint (take b<d), the two backward arcs cannot coexist; using d→a loses exactly 2^(d−b−1) paths that would leave a via b, and using b→a loses one only when d=b+1. Reflect for a common high endpoint. Separated intervals multiply the isolated path counts. With touching intervals, both backward arcs force the consecutive block d→b→a, and contribute 2^(g+h) paths; neither single-backward count is blocked. This covers all relative orders.

## Unique maximum with exactly two tiles

For n≥5 the maximizer is the fully nested pair (0,n−1),(1,n−2), and its H is
```
2^(n−2) + 2^(n−4) + 2·3^(n−4) − 1.
```
For nested pairs, moving any gap vertex from l or r to m improves the nonlinear correction by 2^(l+r)(3^m+1) and increases the inner one-arc contribution; adding an unused exterior vertex to m also improves it. This yields the displayed pair. For crossing pairs, moving a vertex from l or r to m increases at least one one-arc term, and increases the both-backward term by 2^(l+r)3^m. The only possible new subtraction in such a move is ≤2^(other flank), so the move is strictly beneficial. The strongest crossing case has l=r=0 and m=n−4, and is below the nested value by 2^(n−4). Shared endpoint cases are bounded by 1+2^(n−2)+2^(n−3), strictly smaller when n≥5. Separated or touching cases have g+h≤n−3, so convexity in the gap split with g,h≥1 bounds their product by 3(1+2^(n−4)), also smaller. All displayed inequalities are strict outside the named optimum. At n=4 all three pairs give H=5. Exact subset DP checks all 2,376 pairs for n=4,…,11. The successive maxima are 5,15,37,93,241,645,1777,5013. This is a two-flip Hamming-shell result about boards near the transitive tournament, not a global maximum at fixed n.

## Exact replacement for the S20aj sampled order-seven census

The [previous transfer's signed and reachability registers](https://github.com/eliottcassidy2000/each-problem/commit/d440d103a0ded35a5eab0879dbaa37afaca01590) give exact width 35 rather than largest H level. The ordinary simple quotient has 456 classes, 4,086 undirected edges, 136 level edges, one strict source (H=1), and eight strict sinks with H=123,135,159,159,159,171,175,189. Only the last is a global maximizer. Exactly 15,448,542,053,450 strict paths lead from the transitive class to it; longest length is 39. These are direct adjacency paths, not arbitrary comparability chains. To reproduce, partition all 2^21 masks into orbits by adjacent relabeling transpositions, each of which swaps the relevant edge bits and complements the swapped pair. Compute H on orbit representatives by the usual last-vertex subset recurrence. The archive's “no decreasing arcs” follows just from orienting an undirected edge uphill, and is not a monotone accessibility proof.

## Lenses

- [Even-run Walsh blocks](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665) and the [peer's named quadratic apex update](https://github.com/eliottcassidy2000/each-problem/commit/9335ce12acccd67f3ca6c7dafafd2517d30ce24d): the exact nonlinear term comes from retaining actual simultaneous transitions, not summing two marginal flips.
- [Nonlinear composition in a finite prediction chart](https://github.com/eliottcassidy2000/math/commit/0e83e6de3eb5009fcc379afb6681a2147f9a81b8): the correction cost here depends on which runs can both use the same named site, just as an interaction must be priced before adding more features.
- [Address derivative atlas](https://github.com/eliottcassidy2000/math/commit/63142f29d985297f3cf7e158e4e6abbb67c03d89): the inner displacement is measurable only after the endpoint-address pattern is retained; equal tile gaps alone can have different corrections.
