# Sliding high-state pressure from the eight-high census

Use the same hypotheses and exact finite census as [the 63-transition replay](https://github.com/eliottcassidy2000/each-problem/commit/5740bfdf849f16a02841916fd338b912dc832a06). Consider N consecutive pairwise distinct odd states of one Collatz trajectory in [μ,4μ), where 2^71≤μ≤1.193812·2^71 and all states are units mod 3. Write h_i=1 if the state is in [2μ,4μ). For N≥64, let L=N−63 be the number of 64-state subwindows, and let e be the number of exceptional seeds from the census that can actually occur at this μ. It is at most 0, 1, or 2 according to the feasible μ stratum, with 0 outside the two listed intervals, 1 in the interval of 5980451461654437537953, and 2 in the interval of the other two seeds.

Every ordinary 64-state window has at least nine highs; an exceptional one has exactly eight. Each exceptional seed occurs at most once by distinctness. Thus, with weights w_i=#{windows containing site i}, one obtains

    ∑ w_i h_i ≥ 9L−e.

This retains the actual window endpoints: for 1-based i, w_i=min(i,N+1−i,64,L). In particular the number of highs is at least ceil((9L−e)/min(64,L)). A second bound is at least 9 floor(N/64)−min(1,e), by using disjoint windows and the overlap of the two exceptional seeds. Both inequalities hold on each contiguous subsegment, with e reduced to the number of eligible exceptional starts lying in that subsegment. The weighted inequality also applies with arbitrary nonnegative coefficients on window starts, subtracting at most the sum of coefficients at the eligible exceptional starts; this gives linear tests against nonuniform high occupancy rather than just a global count.

For a closed orbit entirely in the same strip with n distinct states and n≥64, use circular windows to get 64H≥9n−e, with no endpoint loss. This is a conditional strip constraint, not a cycle or convergence proof.
