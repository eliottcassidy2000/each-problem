# S297: median waggly threshold is asymptotically half the chart cube, with sharp left-tail exponent

Source [S297](https://github.com/eliottcassidy2000/math/commit/233d7536cf851b9db7a59da677fd118968f96237). The archive asks at what simultaneous-flip order the filtration becomes complete. We prove a sharp entropy-scale answer for the fraction of connected pairs, not the worst-case completion order.

Let m=binom(n−1,2); Q={0,1}^m is the fixed-spine chart. Let its classes be ordinary tournament isomorphism classes, or converse-merged classes. Define δ(A,B)=min_{x∈A,y∈B} d_H(x,y): this is minimum simultaneous tile flips, not necessarily the shortest path distance in the class graph. Let F_k be the simple graph of distinct classes with δ≤k. If V is the number of classes, write q_k=2|F_k|/[V(V−1)].

Each class fiber has at least one and at most b=2n! charts (for ordinary classes use n!), since each chart comes from a labeled Hamilton order of one or at most two tournaments. Thus 2^m/b≤V≤2^m. This is all the group theory needed.

## Exact inequalities from the cube

Let B_m∼Bin(m,1/2). There are exactly 2^{2m}Pr(B_m≤k) ordered chart pairs at distance ≤k. At most 2^m b lie in the same class (even without a distance restriction); each distinct ordered class pair can cover at most b² chart pairs and every edge pair covers at least one. Hence

[2^{2m}Pr(B_m≤k)−2^m b]_+/[b² V(V−1)] ≤ q_k ≤ 2^{2m}Pr(B_m≤k)/[V(V−1)].

A pair with δ>k has every pair of representatives at distance >k, so similarly

1−q_k ≤ 2^{2m}Pr(B_m>k)/[V(V−1)].

For n large, V−1≥V/2 and V≥2^m/b, so both upper bounds simplify to 2b² times the corresponding binomial tail. This addresses uniform **classes**, not size-weighted tilings (the factorial distortion is explicit).

## Asymptotic threshold and sharp left-tail entropy

Hoeffding gives, for all t≥0,

q_floor(m/2−t)≤2b²e^{−2t²/m},
1−q_floor(m/2+t)≤2b²e^{−2t²/m}

(up to the harmless flooring convention on strict right-tail inequality). Thus at t=√[m(log b+c n)] both failure bounds are at most 2e^{−2cn}; t=O(n^{3/2}√log n)=o(m). A uniform distinct pair of classes has δ/m→1/2 in probability. In particular every sufficiently fixed simultaneous-flip layer (k fixed independent of n) connects a vanishing fraction, and any complete filtration requires k≥m/2−O(n^{3/2}√log n). The upper-tail probability does **not** prove completion at that order; one exceptional class pair could remain.

For fixed 0<α<1/2, the same-class subtraction in the lower bound is negligible: volume Σ_{j≤αm}binom(m,j)=2^{m h₂(α)+O(log m)}≫b=exp(O(n log n)). Comparing both bounds and using V≤2^m yields the sharp logarithmic rate

log₂ q_floor(αm) = −m[1−h₂(α)] + O(n log n),

where h₂ is binary entropy. This follows from the one binomial term lower bound and the (m+1)-term upper bound via Stirling. Thus the fraction of pairs reachable by simultaneous flips of a fixed relative size below 1/2 decays on the full n² scale, even after forgetting the Hamilton spine and allowing converse merge. No typical-class assumptions beyond the uniform class measure are needed. In fixed-size finite tests the exact layers may be dense; the asymptotically sharp transition is a different regime.

## Comparison with marked distance

A literal antipodal edge connects vertices at distance m; the [exact all-ones profile](https://github.com/eliottcassidy2000/each-problem/commit/f0ca5735c05e9ee727e3c4b99f0bf239dbf342d6) shows the transitive/antipode pair has δ=floor((n−1)/2), only linear. This is a genuine rare pair; the entropy theorem says almost all uniform class pairs require quadratically many simultaneous chord changes. Neither statement establishes the diameter or a path metric triangle inequality for δ.

Three archive lenses: [perspective/class fibers](https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6), [coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4), [guarded activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea). Peer [degree-controlled order-loss](https://github.com/eliottcassidy2000/each-problem/commit/a5a93e842f3f83552f72a774b986e06422863504) is an example of reducing the factorial distortion after identifying a narrow marked fiber; the present uniform proof needs only its elementary absolute bound. The fixed-fiber atlas separates physical pairs and class pairs. No unrestricted Chan–Pak theorem or exact worst-case complete order is obtained.
