# Contracted-path mixed derivative test for missing Hamilton cubes

2026-12-31, extension of [the exact all-level flag census through eight](https://github.com/eliottcassidy2000/each-problem/commit/61c87e5b6334cb983a7fe7d1cab4357b9b65522a).

Let T be a tournament and F a set of orientation coordinates (undirected pairs). Write T^S for the board obtained by reversing S subset F, and
D_F H(T)=sum_{S subset F} (-1)^(|F|-|S|) H(T^S).
If F is minimal under inclusion among missing faces whose proper subfaces all have constant H(T), then D_F H(T)=H(T^F)-H(T) !=0. Hence the exact mixed derivative tests such an obstruction without identifying numerical levels with holes.

**Linear forest and contraction.** Expand H as sum over all vertex orders of the product of directed adjacency indicators at each consecutive pair. A term has nonzero mixed derivative only if EVERY edge in F occurs consecutively in that order. Such a set is necessarily an undirected linear forest (a union of vertex-disjoint paths); in particular any F containing a cycle or degree-three vertex has identically zero mixed derivative, for every T. Each nontrivial component of the linear forest must occur as a contiguous block of an actual Hamilton order, in one of its two linear orientations. Singleton vertices are blocks too.

For each component path P choose an orientation, and put its sign w(P)=product over its marked edges of (-1) when the chosen traversal agrees with the original arc, +1 otherwise (the derivative of that arc's indicator). Collapse all components into blocks with a specified starting and ending endpoint. Count the permissible block permutations in which every successive block satisfies the actual directed adjacency ending(P)->starting(Q) of T. The mixed derivative is the sum of these block permutation counts weighted by the product of w(P). This is an exact signed bijection for the terms, not an approximation:
```
for each orientation of the nontrivial marked path blocks:
    build adjacency of block ports from the original T;
    count Hamilton orders of the blocks by subset DP;
    add that count times product of block signs.
```
The block count uses n-|F| blocks and 2^(number of nontrivial components) orientations, substantially cheaper than evaluating 2^|F| full n-site Hamilton counts when a connected long mark is present. Cross block arcs have not been flipped. The block relation need not itself be a tournament; ordinary directed Hamilton DP still applies. For a minimal missing face, this signed sum directly equals the unique remaining corner discrepancy.

**Exact cancellation.** If a marked path component has odd edge length and its two endpoints have identical out/in adjacency to every vertex outside that path component, then D_F H(T)=0. Reverse just this block: its external admission to any sequence of other blocks is unchanged (including at the first and last block), whereas its sign changes by (-1)^length=-1. This gives a fixed-point-free sign reversal. Only the endpoints need the identical-contact property, not internal vertices. Thus any minimal missing clique must avoid this condition, as well as the linear-forest constraint. A single spanning marked path has D=0 at odd length and D=±2 at even length by the two orientations. The derivative is always even for nonempty F by Redei parity.

In particular for a triple nonflag clique the only possible marked subgraph types are three disjoint edges, a length-two path plus disjoint edge, or a length-three path. For higher missing cliques the same structure cuts the possible search banks down before any full Hamilton computation. This is a finite structural restriction and exact test, not an all-order flag theorem.

**Efficient neutral-edge test.** For a fixed board, precompute D(S,u)=# paths on S ending at u and A(S,u)=# paths on S starting at u. To test orientation i->j vs its reverse compute
C(i,j)=sum_{S: i in S,j notin S} D(S,i) A(V-S,j).
This counts the Hamilton permutations using consecutive i,j with all unmarked edges correct (the marked cross-edge itself is not tested in either subset). Thus a flip is neutral iff C(i,j)=C(j,i). The entire neutral bank is obtained with one pair of subset DPs. A **non-exhaustive** deterministic random check of 40,000 order-nine boards and 20,000 order-ten boards found respectively 398 and 50 neutral pairwise-linked triples, none with a missing third corner. This is not a census and does not extend the proved rank-eight bound; the structural compiler above is the actual result.

Three archive lenses: [corrected even-run degree](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). This links minimal flag failure to an actual signed path-block gluing statistic rather than arbitrary numerical Hamilton gaps.
