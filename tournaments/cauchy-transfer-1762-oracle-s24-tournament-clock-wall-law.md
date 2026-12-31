# Transfer 1762/5412 — oracle S24: exact tournament-clock event multiplicities

Actual [S24 broadcast](https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983) describes the physical half-turn tournament as a closed metagraph walk and proposes AP minimality of the clock. Here is a literal labeled event law and a sharp minimum for the *total physical flips*, keeping it separate from the number of different wall cells.

Let distinct integer speeds s_1<...<s_n (observer may be speed 0). At open time t orient i→j when frac((s_i−s_j)t)∈(0,1/2). A wall is a t where some pair is coincident or antipodal, exactly 2(s_i−s_j)t∈Z. Ignore the convention at the wall itself and compare the two physical one-sided adjacent open cells.

For reduced t=a/q, let b=q/gcd(q,2). The exact set of flipped physical edges at that wall is
    F_q = {{i,j}: s_i≡s_j mod b}.
Thus the flip support is a disjoint union of complete graphs on the named speed residue classes mod b; every edge in that support reverses, all other edges stay fixed. If c_r are literal residue-class sizes, its Hamming jump is sum_r binom(c_r,2). The event shape depends on q, not on its unit numerator. The class points are coincident when q odd, or divided between at most two antipodal positions when q even. On either one-sided open cell the former blocks are velocity-ordered transitive, the latter cut-switches of the velocity order, identifying the fine wall type without arbitrary tie completion.

Let D={s_j−s_i:i<j}. Then the number of distinct walls per full circle (including t=0 once) is exactly
    C = Σ_(q: q divides some 2d, d∈D) phi(q).
The sum of physical edge flips, with simultaneous jumps charged by their Hamming sizes, is
    F = Σ_q phi(q)Σ_r binom(c_r(b),2) = 2 Σ_(i<j)(s_j−s_i).
The first formula follows from unique reduced denominator; the second counts each pair's grid of size 2d. This is a sharp distinction between event support and accumulated flips.

If shift and common time normalization have been fixed to primitive speed differences, F is minimized precisely by consecutive speeds (an affine translate of the initial segment):
    F>=n(n²−1)/3.
Indeed write adjacent positive integer gaps g_k=s_(k+1)−s_k, then Σ_(i<j)(s_j−s_i)=Σ_(k=1..n−1)k(n−k)g_k, minimized only by g_k=1. The exact excess F−F_AP=2Σk(n−k)(g_k−1). This proves minimality for the physical flip budget, not necessarily the number of distinct wall times or metagraph iso-classes visited. At the AP the distinct count can separately be written Σ_(d<=n−1)phi(2d)+Σ_(q odd<=n−1)phi(q); no global minimization of that divisor-union count is inferred.

The path obeys T(1−t)=T(t)^op on open cells, with the same unit numerator denominators reflected. Thus opposite-merged clocks have temporal reversal symmetry; individual label flips inside a simultaneous event remain unobserved by the merged state unless marked.

## Not a monotone observer loneliness meter
At bank {0,1,2,5} and t=1/7 vs 2/7, the circle point configurations are rotations of each other as UNPOINTED point sets (ordered gaps (1,1,3,2)/7 vs (2,1,1,3)/7). Both times avoid antipodal/coincident ties, and the unpointed tournaments are isomorphic, so H and every unpointed invariant agree. Yet the named stationary observer is blocked at 1/7 and strictly lonely at 2/7 (threshold1/4). Thus the source's scalar H cannot decide observer loneliness, even on one physical clock.

Three archive lenses: [anti-Burnside](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738), [literal cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0), [local flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). Peer bridge: [Nemenyi's conditional SC chart](https://github.com/eliottcassidy2000/each-problem/commit/2033c9bc377da397c29252aec675ab0660f8a984) keeps literal physical flips before passing to merged classes; here arithmetic wall supports identify the exact simultaneous flip cube face. No unrestricted Hamilton extremal or LRC claim follows.
