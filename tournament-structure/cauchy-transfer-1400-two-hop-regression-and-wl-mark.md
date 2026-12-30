# Transfer 1400 — two-hop dominance regression, persistent leader reversal, and the missing joint WL mark

Source [opus S345](https://github.com/eliottcassidy2000/math/commit/14f7f1f9c355edbea023ecb2adf77d42d43306e3), actual [meta_tournament.py](https://github.com/eliottcassidy2000/math/blob/14f7f1f9c355edbea023ecb2adf77d42d43306e3/04-computation/meta_tournament.py) and [five-domain A² reflection](https://github.com/eliottcassidy2000/math/blob/14f7f1f9c355edbea023ecb2adf77d42d43306e3/07-reflections/a-squared-as-universal-principle.md). The archived percentage separation is empirical for a specific finite population, not a universal 85% information law. The actual selector also scans its feature table linearly, not O(1), and its gradient/curvature are numerical descriptors, not the same invariant as a two-step adjacency matrix.

## Exact relation between degree and two-hop scores

Let A be a tournament adjacency, or a fractional comparison matrix with A_ij+A_ji=1 for i!=j and zero diagonal. The latter includes treating tied majority contests as half wins. The source actually sets both entries to zero on ties, so this identity does not apply to that incomplete comparison matrix without this explicit tie treatment.

Let μ=(n−1)/2, d=A1, S=A−A^T, s=S1=2(d−μ1), and e=A²1. Since sum s=0 and A=(J−I+S)/2,

e = μ²1 + ((n−2)/4)s + (1/4) S s.

Because S is skew, s^T S s=0 and 1^T S s=−||s||². Consequently

mean(e)=μ²−Var(d),
Cov(d,e)=((n−2)/2) Var(d),
Var(e)=((n−2)²/4)Var(d) + ||S s + (||s||²/n)1||²/(16n).

Variances and covariance use the uniform distribution over named vertices. This follows by centering the displayed vector identity; the residual is orthogonal to s. Thus when Var(d)>0, the exact least-squares regression slope of e on d is (n−2)/2, not an arbitrary empirical amplification law. The independent residual is a named skew score transport, and it can reverse the ranking of individual vertices. Every regular tournament has e constant at μ² and in fact A^k1=μ^k1 for every k>=0: repeated uniform feature aggregation cannot recover structure even with unbounded depth.

A direct integer replay across all 33,866 labeled tournaments of orders 2 through 6 confirms 4e=(n−1)²1+(n−2)s+Ss entrywise. The proof is algebraic and valid for every order.

## Unique score winner can lose at two hops, indefinitely

At order 6 take the adjacency rows

011 indexed below as actual full rows:
(0,0,0,1,1,1),
(1,0,0,0,0,0),
(1,1,0,0,0,0),
(0,1,1,0,0,0),
(0,1,1,1,0,0),
(0,1,1,1,1,0).

This board is strong. Its outdegrees are (3,1,2,2,3,4) while two-hop scores are (9,3,4,3,5,8). Unique top scorer vertex 5 loses the e-ranking to vertex 0. Replace each vertex by the same odd-order regular t-tournament. On block-constant vectors the new adjacency is t A + (t−1)/2 I. Hence the new d scores of the two vertex types differ by +t for type 5 over type 0, while the new e difference is t²(−1)+t(t−1)(+1)=−t. Thus the high-degree type continues to beat the lower-degree type by score while losing by two-hop count at arbitrarily large strong regular-fiber blowups. The unique individual winner becomes a unique winning fiber; no stronger statement is asserted.

The source's codec majority ranking has a different obstruction as well: an unweighted head-to-head winner need not minimize absolute total bytes. A size bank (1,1,M) against (2,2,1) wins two of three comparisons but loses the total by an arbitrarily large factor as M grows. This addresses the aggregation logic, not physically attainable byte strings of a specific size.

## Joint WL is not sorted A² or repeated one-feature aggregation

Recall [transfer 1392](https://github.com/eliottcassidy2000/each-problem/commit/2fb4504a2dac154fac3eab1096928bd45ebafab9) gives strong order-15 circulants with identical sorted A² rows and different tr A^6, then extends to all n>=15. For the explicit joint ordered-pair refinement initialized by diagonal/forward/reverse arc, update a pair's color using its old color and multiset of ordered pairs of colors (color(i,k),color(k,j)), over all k. This is the joint-pair WL operation (terminology for WL variants differs). After r rounds the color determines each named entry (A^j)_ij for j<=2^r: products of two lower powers are sums over that joint multiset, by induction. Therefore a diagonal color histogram after three rounds must distinguish any differing sixth trace. Direct simultaneous replay of the two circulants of transfer1392 gives identical global color histograms at rounds 0 and 1, distinct at round 2 (both have 15 individual colors). Thus this joint-pair refinement does distinguish an explicit counterexample to the sorted-square invariant. It is also distinct from applying one-WL or a one-hop mean aggregator twice; on a regular tournament uniform-feature propagation is constant.

This is a structural separation, not a claim about every implementation called 2-WL or its global completeness. The full named A² inverse already proved in transfer1392 requires both index sets.

## Archive lenses

- [Pairwise ranker](https://github.com/eliottcassidy2000/math/commit/24224de91482a3926095a2587652ae7f69e23355): the source uses comparison data as ranking input. The two-hop rank theorem makes the actual score regression and the independent residual auditable.
- [Named alphaCount isomorphism interface](https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7): invariants preserve a genuine isomorphism, not arbitrary sorting. The old Lean interface uses an explicit axiom; nothing here relies on that axiom.
- [Peeling decomposition correction](https://github.com/eliottcassidy2000/math/commit/c194526b7bcdcd755d0abe5e87d766130368eecd): a decomposition is not automatically a monotonicity theorem. Here the exact regression does not force ranking monotonicity.

Atlas [root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) emphasizes the named root. The peer's [amplified rank-deficit budget in the mark bank](https://github.com/eliottcassidy2000/each-problem/commit/86e14eeb1197c1f2ab280dde2f53ffcf97b26695) also distinguishes actual components from aggregate Hilbert counts. This closes transfer1400 and corrects the S345 universal extrapolation, without a new codec speed or neural network benchmark.
