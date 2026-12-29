# Quantitative joint transport for weighted upper and lower records

For a uniform distinct arrival order, at each j≥2 the high and low record marks are exclusive and each has probability 1/j, independently across times. Let K⁺,K⁻ be the two sums weighted by j−1. Although [one marginal](https://github.com/eliottcassidy2000/each-problem/commit/d7cdafb0cf69844fa607e3d2585bb88c011fa0cc) has an exact coordinatewise Poisson domination, two independent copies of that same partition do not suffice jointly: their total occupancy probability is 2/j−1/j², less than the required 2/j.

There is an exact replacement partition. On each half-axis use independent scale-invariant Poisson processes on (0,1]. Their total masses D⁺,D⁻ are independent standard Dickman variables. Split each at the same endpoints
```
u_j = sqrt(j(j−1)/(n(n−1))),  j=1,…,n.
```
For j≥3 the probability either process hits cell (u_(j−1),u_j] equals
1−(u_(j−1)/u_j)²=2/j. If both hit, choose a fair independent coin between them; if exactly one hits choose that mark. Symmetry gives each probability 1/j, and different cells are independent. At j=2 both processes have infinitely many points in the bottom cell, so choose either mark by a fair independent coin, as required. All bits thus have their exact original joint law.

For weights u_(j−1), let K̃⁺,K̃⁻ be the resulting weighted reads. Each is dominated by its own process mass on this coupling. With pair metric |x−x'|+|y−y'|, the exact Wasserstein-1 distance of (K̃⁺,K̃⁻) to the independent Dickman pair is
```
2(1−Σ_(j=2)^n u_(j−1)/j).
```
Pointwise domination attains the sum of the coordinate mean differences, which is a universal lower bound. This is an exact equality for the modified shell weights.

For the original w_j=(j−1)/n, we have u_(j−1)≤w_j and u_(j−1)≥(j−2)/(n−1), hence 0≤w_j−u_(j−1)≤1/n. Comparing on the same marks and using the exact marginal means gives the quantitative bounds
```
2 H_n/n ≤ W₁((K⁺/n,K⁻/n), (D⁺,D⁻))
        ≤ 2 H_n/n + 4 Σ_(j=2)^n (w_j−u_(j−1))/j
        ≤ (6 H_n−4)/n.
```
In particular the joint independent Dickman limit has sharp *order* log(n)/n in this metric despite exclusion at every finite time. The exact distance for the original weights is not claimed. This is the ideal record model, not empirical performance.
