# S304: rank-one distance dominance coexists with exponentially large same-height separated sets

Source [S304](https://github.com/eliottcassidy2000/math/commit/2858dbd0f8e2762031dbebbed658a5ceda773480) infers asymptotic one-dimensional geometry from a dominant distance-matrix eigenvalue, small landmark counts, and correlation of H with two radial distances at n≤7. We prove the opposite metric-embedding conclusion using the exact full-edit metric from [S299](https://github.com/eliottcassidy2000/each-problem/commit/adf6b97bcbc7d6e0eebca39dec028cd965eeb0dc).

Let N=binom(n,2), V ordinary or merged classes. Then V≥2^N/(2n!), d≤N/2 for the wiggly graph metric by random relabeling, and any metric ball of radius r has at most ∑_{j≤r} binom(N,j) classes. For the ball bound, fix a representative of the center. Every class at edit distance ≤r has some representative obtained by flipping at most r physical arcs of that center; merging converse causes no additional labels since an allowed converse representative may be chosen. This is a volume upper bound on actual classes, not on a size-weighted random tiling.

## Exponentially many distant classes with exactly equal scalar records

Fix 0<α<1/2. A tournament has 1≤H≤n!, automorphism order at most n!, and a score multiset encoded by an n-tuple of integers in [0,n−1] (≤n^n possibilities). Pigeonhole gives a common fiber of (H, |Aut|, score multiset) with at least 2^N/[(2n!)(n!)² n^n] classes (for merged classes these records can be taken canonically, e.g. sorted score multiset modulo reflection; H and Aut order are converse invariant).

Greedily pack this fiber, deleting the radius floor(αN) ball around each selected point. The size of each deleted neighborhood is ≤2^{N h₂(α)+O(log N)} by binomial entropy. Thus there exists a subset with at least

2^{N[1−h₂(α)]−O(n log n)}

classes, each pair at distance >αN and all sharing exactly the same Hamilton count, automorphism order and score multiset. Their diameter is at most N/2. This is an exponential-in-n² family with zero variation in H. Consequently H alone cannot approximate this genuine metric even up to a positive multiplicative distortion, because |ΔH| is identically zero on all these pairs.

If an embedding into R^d has distortion at most K (after rescaling its minimum pair distance to ≥αN and upper Lipschitz bound to K times the original metric), disjoint Euclidean balls of radius αN/2 centered at the packed points lie in a ball of radius KN/2+αN/2 about any one point. Volume yields packing count ≤(1+K/α)^d. Thus

d ≥ Ω_α(n²/log(1+K/α)).

For any bounded distortion K this requires dimension Ω(n²). The result applies to a single exact H/Aut/score fiber, not only to the ambient class collection.

## Landmark budget

For any landmark v, d(v,A) takes at most floor(N/2)+1 possible integer values. Therefore k landmarks can distinguish at most (floor(N/2)+1)^k classes, so any resolving family has

k≥ log V/log(floor(N/2)+1) = Ω(n²/log n).

The same counting lower bound applies within the exponentially large scalar fiber. The archived small-order landmark counts cannot extrapolate to a fixed-size or logarithmic landmark register. It is not an upper bound on the actual metric dimension.

## Why the distance spectrum really is dominated by the first mode

Uniform class distance concentration follows directly from the ball bound: for t≥0 and independent uniform classes,
Pr(d≤N/2−t)≤2n! exp(−2t²/N).
Integrating the truncated tail yields E[(N/2−d)²]=O(N log n!), including diagonal. If D is the V×V distance matrix and J the all-ones matrix, this gives
||D−(N/2)J||_F = O(V√(N log n!)).
The operator norm is at most this Frobenius norm, and min-max shows the dominant eigenvalue of D is (N/2)V[1+O(√(log n/n))], with every other eigenvalue in absolute value O(V√(N log n!)). Thus the leading spectral ratio is at least of order √(n/log n) whenever the denominator is nonzero. No exact n² ratio is claimed.

Crucially the rank-one matrix here is a nearly CONSTANT distance matrix. An exponentially large nearly equidistant space has precisely this sort of dominant eigenmode, and its embedding dimension can be huge; the exact packing theorem above demonstrates this for tournament classes. This is the distinction between aggregate spectral concentration and actual metric dimension.

Three archive lenses: [confluent tensor rank](https://github.com/eliottcassidy2000/math/commit/657c743d53817a091809b5c7b9273e14326203d3), [finite degree-profile false positives](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md). Peer [weighted order-loss permanent](https://github.com/eliottcassidy2000/each-problem/commit/a5a93e842f3f83552f72a774b986e06422863504) preserves marked data missing from a scalar quotient. No exact profile-injectivity theorem, finite landmark construction of optimal size, or Chan–Pak proof follows.
