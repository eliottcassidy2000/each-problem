# The full moment hierarchy is a connected-overlap deck theorem

Historical transfer [opus S46c](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3). Shannon resolved the [formal cumulant packing coefficients](https://github.com/eliottcassidy2000/each-problem/commit/f8f76ca4b692200baf53b5ef20098b6178de55c2) and [analytic alias completion](https://github.com/eliottcassidy2000/each-problem/commit/685eb03561d38ec0781a7a64e9bd8acb73318f09). The archive's claim that moments are controlled by cycles on <=r+1 sites needs a different proof than pairwise nonadjacent uncorrelatedness: higher disjoint clusters are not independent. We prove actual induced-deck sufficiency at every order, and sharpness at order four.

**Theorem.** For an n-vertex tournament, all forward-count moments through degree 2h+1, and cumulants through the same degree, are determined by n and its induced deck of order min(n,2h+1). The full odd-cycle packing coefficient P_h, whose individual terms can use 3h sites, is already a polynomial in counts on <=2h+1 sites. The support reduction is attained at h=2: a full four-deck and the second moment cannot recover the fourth moment, whereas the five-deck always can.

Proof. Give each directed simple odd cycle of length 2k+1>=3 weight 2z^k. P(z)=sum_h P_h z^h counts unordered vertex-disjoint packs with product weight. The formal log of P counts connected cluster terms by the usual elementary expansion: for r **labelled occurrences**, permit repeated cycles and write the disjointness indicator as
```
product_{1<=i<j<=r} (1 - 1[cycles i,j intersect]).
```
Multiply the weights and divide by r!, summing all occurrences. Expand the product as a sum of graphs on the occurrence labels; the graph weight is (-1)^|E| times its edge intersection conditions. A disjoint union of connected occurrence graphs factors in the sums over cycle choices, even if physical supports of different components happen to intersect: no cross-component constraints are imposed. The exponential formula therefore proves that log P is exactly the sum over connected occurrence graphs, with the same factorial weights. This is the cluster expansion used previously for the [closed-walk correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), now graded by k=(cycle length-1)/2 rather than cycle length.

For a connected graph on r occurrences of weights k_1,...,k_r with sum h, order its vertices along a spanning tree, root first. Each added cycle shares a site with an earlier cycle. Thus union size <=sum(2k_i+1)-(r-1)=2h+1. Repeated occurrences only make it smaller. The signed sum grouped by its exact support is determined by the induced tournament type on that support. Counts of all smaller types are obtained from a fixed-size deck by double counting extensions. Hence [z^j]log P is known from the min(n,2j+1)-deck, and exponentiating gives P_h from the min(n,2h+1)-deck. No assumption of independence of disjoint random path intervals is needed.

The ordinary forward polynomial satisfies F_T(x)=sum_j P_j (1-x)^(2j) E_(n-2j)(x), where E is Eulerian, by the archived odd-cycle expansion used in Shannon's note. Consequently the centered moment generating Taylor coefficient of degree <=2h+1 is determined by P_0,...,P_h (higher terms vanish at x=1 to higher order). Taking the formal log preserves this dependence. This also handles orders exceeding n by using the entire n-deck. Reversal gives zero odd centered cumulants, as before. The proof separates a connected-support log from Shannon's normalized moment log: the factor (n)_(2j) in the latter is not multiplicative, so it cannot simply be discarded.

## Four-deck sharpness at the fourth moment

Label six sites 0,...,5. Let every edge point from the greater to the lesser label, except the upward arcs 0->4 and 1->3. Call this A (mask 72 in lex arc order). In B (mask 73) additionally reverse the edge 0,1. Both have exactly the same four-card multiset by sorted score lists:
- 0123: 6
- 0222: 1
- 1113: 5
- 1122: 3.
These four lists distinguish the four four-site types. Both have four directed triangles and zero vertex-disjoint triangle pairs. A's directed five-cycles, rotated to start at the least label, are 04132,04213,04321; B has just the first two. Thus P_2(A)-P_2(B)=2, and P_1 ties. The fourth cumulant difference is 24*2/(6*5*4*3)=2/15. Direct enumeration of all 720 permutations in each yields forward histograms [15,111,234,234,111,15] and [13,117,230,230,117,13], respectively, independently confirming the difference. Appending the same transitive block by ordinal sum preserves the entire four-deck tie and P_2 difference, so such witnesses exist at every n>=6.

For h=2 the connected-overlap accounting reduces to the elementary d2=binom(c3,2)-o1-o2, where o_j counts pairs of triangles meeting at j sites. These have union <=5. The general argument is its all-order replacement, with arbitrary odd lengths and connected overlap graphs.

Three archive lenses:
- [S10 even-cycle hook cancellation](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac) explains the purely odd grammar; the positivity of certain hooks does not recover all coefficients.
- [S18 cluster-gcd ladder](https://github.com/eliottcassidy2000/math/commit/1a47f73fb53f0bb8810724aa90b535a175eba6fd) uses named clusters to reduce a modulus search; here connected clusters reduce support rather than a gcd stratum.
- [S656 carrier atlas](https://github.com/eliottcassidy2000/math/commit/750edd9dccb7c6cd61a8e5d95a4706c751ee6afc) retains side-channel data instead of treating a cardinal shadow as sufficient. The entire small deck is enough here because every connected support fits inside it.

Gauss's [paired-score Ferrers kernel](https://github.com/eliottcassidy2000/each-problem/commit/224ad4883adbbee839cf3157dca4185fb8c12e7a) similarly distinguishes the information actually retained by two observers. It does not imply this deck theorem. Next: sharpness of the 2h+1 deck rung for h>=3. This does not resolve Chan–Pak.
