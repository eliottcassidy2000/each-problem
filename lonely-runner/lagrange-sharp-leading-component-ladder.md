# An explicit sharp-leading-order ladder for the smallest full-bank contradiction

The [simultaneous width bound](https://github.com/eliottcassidy2000/each-problem/commit/cbd02a96ce3a3f9f50db68f8d48a3b3308646923) gives the correct leading constant for a deterministic construction at **each fixed n≥5**. Use the open strict safe components of n−2 positive old speeds at threshold 1/n. An extra is nw, w any positive integer; its closed danger bands must cover each selected component. Let H be the minimum number of components with no simultaneous extra. The quantifier is all w, without largest-speed dominance.

Take k a positive multiple of n−1 and use

    2,3,…,n−2, M,       M = 2n(n^k−1)/(n−1).

This is primitive, and every integer through n divides some speed: M is a multiple of n and of n−1, since 1+n+⋯+n^(k−1) ≡ k mod n−1.

**Claim:** H≤k, while every r satisfying M>((n−2)/2)(r+1)n^(r+1) is feasible. Thus H/log_n M → 1. The lower bound follows by integrating the same symmetric body: every width is at most (n−2)/(nM), so require

    |n w c_i−z_i| + (n−2)|w|/(2M) < 1/n

at the r midpoints. Its volume is 2^(r+1)·2M/[(n−2)(r+1)n^(r+1)], giving the claim by the half-volume pigeonhole argument.

For the upper bound take the k points t_i=(1+n^(−i))/n, i=1,…,k. All slow speeds s have 1<s(1+n^(−i))<n−1; their time margins are at least 2/[n²(n−2)] (use s=n−2, i=1 for the upper constraint). Meanwhile

    {M t_i} = 2(1−n^(−i))/(n−1) ∈ (1/n,1−1/n).

Since 1/M is below the slow margins, each point belongs to a full M-safe component of length (n−2)/(nM). The points are in different components: even their least adjacent spacing times M equals 2(1−n^(−k))>1.

If nw covers all these components, each t_i is an interior point so ‖nw t_i‖ is **strictly** below 1/n, even for closed danger. Equality at the interior point would immediately leave that band on one side. Thus ‖w/n^i‖<1/n. Starting at i=1 this forces successively n|w, n²|w,…,n^k|w. Yet covering just one full component requires

    w ≤ 2M/[n(n−2)] = 4(n^k−1)/[(n−1)(n−2)] < n^k.

This proves the upper bound. It is the strict interior condition that permits base n rather than n−1. No assertion that the chosen k-tuple itself is irredundant. With the extra condition nw>M the same component gives a singleton contradiction instead.
