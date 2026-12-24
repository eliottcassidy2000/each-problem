# Co-even forests compile the no-universal domination deficit in logarithmic-square order

Archive rotation 149/5413, opus 2026-11-09 S89. Source: [THM-5040](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5040-sharp-even-graph-chan-pak.md), [HYP-9610](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9610-even-graph-domination-no-universal-and-dictionary.md). This extends the previously finite-exact containment in a growing near-top band, not the whole conjecture.

## Theorems

Let H be an isolate-free co-even graph (the edge-reversal character agrees with vertex permutation sign on Aut H). Put e(H)= number of subsets of size >=2 contained in an open neighborhood, so its complementary even graph G has no universal vertex and d(G)=2^n-n-1-e(H).

1. Among isolate-free co-even forests on n vertices, n>=6, the exact maximum excess is 2^floor(n/2)-2+(n mod 2). It is realized by a single subdivided star. Thus their minimum domination count is 2^n-n-1 minus this maximum. At n=5 the same formula holds, at n=4 the maximum is 0.
2. Every nonnegative excess e except 1,2,5 occurs in such a forest (allow n>=2), with order congruent to e modulo 2. For e>=8, writing L=floor(log2 e), it occurs on at most L²+3L-3 vertices, and hence on every larger order of the same parity. For e>=7 it also occurs on exactly e vertices. The small e=0,3,4,6 require at most 2,5,6,6 vertices respectively.
3. Consequently for each n>=6, the conjectured no-universal values in the entire near-top band e<=n, as well as all e>=8 satisfying L²+3L-3<=n and e≡n mod2, are realized; moreover all allowed values <=M(n-1) except the old X(n-1) exclusion are realized by isolated padding of the old even graph. Unsettled middle interval remains. The band grows as 2^(sqrt(n)-O(1)), unlike a fixed finite check.

## Proof

For a forest, two distinct vertices have at most one common neighbor. Thus e=sum_v(2^deg(v)-1-deg(v)). In particular e is additive across components; K2 adds zero. For a connected tree without a marked vertex, choose orientation outward from its unique high-degree hub when present: orientation sign is then trivial for every automorphism. Co-even is precisely vertex-even. Isomorphic rooted arms of even length may be permuted freely because swapping two arms permutes an even number of vertex pairs. An isolated odd-length arm causes no problem if unique. With a unique vertex of degree r>=3, there are no other automorphisms besides arm permutations.

For r>=3 let B(r,t), t>=-2, be the spider with arm lengths
- 1+((t+2) mod 2),
- 2+2 floor((t+2)/2),
- r-2 further length-2 arms.
At most one arm has odd length, and it is unique; the graph is co-even. The order is n=2r+2+t, and e=2^r+t. Indeed a tree contributes n-2 from sum(deg-1); the hub's extra contribution is 2^r-2r. Distinct r give nonisomorphic components. Swapping equal even-size components is allowed; equal odd-size components must be avoided (the complement-join sign rule of THM-5040 Lemma 5'). This construction uses no repeated hub degree. For e>=8, use the ordinary binary digits at r>=3, take B(r,0) for every 1-bit and absorb the residual e mod8 in t of just one of those components. The total excess is e, total order is sum_selected(2r+2)+(e mod8) <= L²+3L-3. There is no odd-component swap because all hub degrees are distinct. Adding any number of K2 components preserves co-evenness and e; thus one compiler gives an entire arithmetic progression of target orders. For e>=7, use the asymmetric three-arm spider (1,2,e-4) of order e and excess e. For e=6, B(3,-2) has e=6, order6 (correction: 2^3-2=6); e=4 use P6; e=3 P5; e=0 K2. P5 and P6 flips have vertex and edge signs equal. Exclusions 1,2,5 follow from the already audited HYP-9610 classification. This proves 2 and 3, using THM-5040 and its padding rule for the low band.

For the upper bound in 1, remove isolated K2 components, leaving m vertices and c nontrivial tree components. If empty, e=0. No vertex in a component can have two leaf neighbors: transposing those leaves preserves the reference edge orientation if the common neighbor is labelled first, but is vertex-odd. Thus every leaf is assigned to a distinct nonleaf, Lf<=floor(m/2). The remaining nontrivial trees have at least four vertices (P3 is not co-even). Let q=sum_{deg>=3}(deg-2)=Lf-2c. For f(q)=2^(q+2)-2(q+2), q>=0, f(0)=0 and f is superadditive on nonnegative integers by its increasing increments. Hence
 e=m-2c+sum_{deg>=3} f(deg-2)
 <=m-2c+f(Lf-2c)
 <=m-2+f(floor(m/2)-2)
 =2^floor(m/2)-2+(m mod2).
This is nondecreasing in m and bounded by the claimed n expression. B(r,-2) at n=2r and B(r,-1) at n=2r+1 attain it. At n=5 P5 attains; at n=4 only matching is co-even (P4, K1,3 fail). In particular the first four excesses 2^r-2, 2^r-1, 2^r, 2^r+1 have sharp minimal forest orders 2r,2r+1,2r+2,2r+3 for r>=3, by the max bound and parity.

## Checks

Exact digit arithmetic for every 8<=e<2^20 (1,048,568 integers; 8,912,896 selected blocks) verified the size, parity and excess budget. Independently constructed all 100 B(r,t), r=3..12, t=-2..7, explicitly enumerating neighborhood subsets and checked order/excess (no graph search assumptions). The upper bound is a structural proof, not extrapolation.

## Cross-session dictionary

- [Kind-pasteur S20n](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e): separating the almost-source/sink boundary from the inner H contribution in six-vertex scores. Here the analogous complement join keeps each interior hub contribution additive; one missing leaf-neighbor condition is what prevents a universal source. Not a path-count equality.
- [Klein S38](https://github.com/eliottcassidy2000/math/commit/4c6d06001f8d5212412c1a8b172ede2a284bbadb): Farey rung up-set, with a sharp minimum and additional radius-one constraints. Here matching padding gives a literal parity up-set in order, and the forest bound gives its exact first four adjacent rungs; no claim about lonely-runner equivalence.
- [Boxeph S44](https://github.com/eliottcassidy2000/math/commit/5bb61a5967b177bd4ea33f33307db28a399ab9b0): uniform seam fallback outside the compact core. The single-spider code handles small e at linear cost and bit bank replaces the large e region; distinct degrees are the explicit seam guard.
- [Euler's root-evaluation trace](https://github.com/eliottcassidy2000/each-problem/commit/c17362c0766ef4f0362e257098f8ec370bc30c30): complementing a signed tournament proof with a binary integer compiler. Instead of one-arc evaluation cancellations, the star contributions isolate powers of two before gluing; padding transports only the parity class. Typed analogy; separate predicates.
