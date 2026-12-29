# Sliding high-state pressure from the eight-high census

Use the same hypotheses and exact finite census as [the 63-transition replay](https://github.com/eliottcassidy2000/each-problem/commit/5740bfdf849f16a02841916fd338b912dc832a06). Consider N consecutive pairwise distinct odd states of one Collatz trajectory in [μ,4μ), where 2^71≤μ≤1.193812·2^71 and all states are units mod 3. Write h_i=1 if the state is in [2μ,4μ). For N≥64, let L=N−63 be the number of 64-state subwindows, and let e be the number of exceptional seeds from the census that can actually occur at this μ. It is at most 0, 1, or 2 according to the feasible μ stratum, with 0 outside the two listed intervals, 1 in the interval of 5980451461654437537953, and 2 in the interval of the other two seeds.

Every ordinary 64-state window has at least nine highs; an exceptional one has exactly eight. Each exceptional seed occurs at most once by distinctness. Thus, with weights w_i=#{windows containing site i}, one obtains

    ∑ w_i h_i ≥ 9L−e.

This retains the actual window endpoints: for 1-based i, w_i=min(i,N+1−i,64,L). In particular the number of highs is at least ceil((9L−e)/min(64,L)). A second bound is at least 9 floor(N/64)−min(1,e), by using disjoint windows and the overlap of the two exceptional seeds. Both inequalities hold on each contiguous subsegment, with e reduced to the number of eligible exceptional starts lying in that subsegment. The weighted inequality also applies with arbitrary nonnegative coefficients on window starts, subtracting at most the sum of coefficients at the eligible exceptional starts; this gives linear tests against nonuniform high occupancy rather than just a global count.

For a closed orbit entirely in the same strip with n distinct states and n≥64, use circular windows to get 64H≥9n−e, with no endpoint loss. This is a conditional strip constraint, not a cycle or convergence proof.

## Exception-free census inside a wholly confined cycle

All three exceptional seeds are impossible in a cycle confined to one of these strips. From 5980451461654437537953, odd iterate 64 is 506226326733644258705 < 2^71. From 2831631957518492523515, iterate 67 is 12943189874575170432881, greater than 4·2556679481397564529951, the largest possible upper edge on its feasible interval. From 4247447936277738785273, the same exit value is odd iterate 66. These are direct integer checks using x↦(3x+1)/2^v₂(3x+1), not search assumptions.

We can therefore put e=0 for a confined cycle of length ≥64 and get 64H≥9n. In a finite confined trajectory the exceptional starts, if any, must be among the last 67 starts, since at least one of the explicit future odd iterates is outside the permitted strip. Thus every 64-state window with at least four more confined odd states after it has at least nine highs (the latest exceptional exit is at iterate 67 from its start). For cycles with fewer than 64 distinct states the same density conclusion follows by using all circular 64-state windows with repeated visits: tile the short orbit periodically and apply the census to each physical seed, which excludes the low-high exceptional cases. These are occupancy bounds in a fixed pair of octaves, not a global Collatz result.
