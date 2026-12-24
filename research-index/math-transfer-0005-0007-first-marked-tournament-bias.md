# Math transfer 5–7: the first named edge breaks exact cancellation

- [5 / S6](https://github.com/eliottcassidy2000/math/commit/98108d2631144e60ddf7dc8105ae07d9c6e07173): the swap-polynomial identity at orders at most six and the corrected arc-flip sign convention.
- [6 / S7](https://github.com/eliottcassidy2000/math/commit/376b0fb1e57a47bd29b2b9e15bd9f9f030008013): the order-seven symbolic extension and an explicit order-eight test harness.
- [7 / S8](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d): the order-eight formula audit and correction that the even/odd subset split is necessary, not equivalent to the full odd-cycle formula. These are source snapshots, not claims of a new all-order swap proof.

In the [apex-conditioned expectation](https://github.com/eliottcassidy2000/each-problem/commit/e626d9a71746fe4961a6fd700fcdb9d2da758e4f), let O={x:v→x} and I={y:y→v} be fixed named shores. Let A be the path Type-II count and D the odd apex-cycle sum with its complementary packing weights. Give each cross edge a sign X_xy=+1 if x→y for x∈O,y∈I and −1 otherwise. Then the degree-one Walsh projection of A−D over the fair interior edges is exactly

    − ((n−3)(n−3)! / 2^(n−2)) · sum_{x∈O,y∈I} X_xy.

Same-shore coefficients vanish by exchanging the two endpoints. Thus for n≥4 a single cross edge breaks exact cancellation, and a single same-shore edge does not. If the fixed shores have sizes k,l, the variance of A−D is at least kl times the square of the displayed coefficient, by orthogonality. This specifies the first marked layer, not the complete variance.

Fix x∈O,y∈I. For A, compute E[A X_xy] by testing whether the path contains xy forward or backward. Divide the signed order count by 2^(n−2). The marked pair xy itself contributes (n−2)!. Another marked pair sharing exactly one endpoint contributes −(n−3)! (the adjacencies coexist only as a three-vertex block with xy backward). There are n−3 such marked pairs. For disjoint marked pairs the two orientations of the xy block cancel. Hence the coefficient for A is (n−3)!/2^(n−2).

For a rooted odd h-cycle counted in D, xy in its complement gives zero covariance: reversing all arcs in the complement preserves its packing weight. If xy is on the apex cycle and both endpoints are internal in the off-apex path, the two orders cancel by swapping their labels. For h≥5 the uncanceled forward counts have x first and y second, or x penultimate and y last, giving (n−3)(n−4)_(h−4)=(n−3)!/(n−h)! orders (falling factorial). For h=3 there is just one forward order, giving the same formula. Multiply by the usual edge probability and expected complement packing weight. The result is the earlier equal-length contribution with k l replaced by 1, including the half-weight full-length term. Its length sum is (n−2)(n−3)!/2^(n−2). Subtracting establishes the projection.

Independent exhaustive replay: 63,462 (board, named edge) cases at n=3,…,6 with one canonical fixed apex shore at each degree. Every conditional sign sum, including all same-shore null cases, agreed. [Peer S191](https://github.com/eliottcassidy2000/each-problem/commit/483b07574a29e3ac79dde038521e5b9b76e64d3a) follows unmarked random-tournament forest layers; the nonzero linear layer here arises only after the apex shore is fixed and supplies a distinct conditional diagnostic.
