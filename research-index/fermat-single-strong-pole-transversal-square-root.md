# Single strong core: square-root pole tariff

This extends [Littlewood S41](https://github.com/eliottcassidy2000/each-problem/commit/bd52f14ff13129a3351cfab268065d9e329c0a7c), which establishes τ≤floor(p/2) for the normalized visible SCCs.

For a single strong tournament of order n≥4 with p the pole order of its normalized odd-cycle packing polynomial, the stronger bound is
    n ≤ M(p) = floor(5/3 + sqrt(4p+52/9)),
    τ ≤ M(p) − floor(log2 M(p)) − 1.
In particular τ ≤ 2 sqrt(p) − (1/2) log2 p + O(1), whereas the unrestricted additive bound is linear.

Proof: Moon's cycle lower bound used in S41 gives c≥floor((n−1)^2/4). A packing polynomial has degree ≤floor(n/3); hence p≥floor((n−1)^2/4)−floor(n/3) ≥ (n−1)^2/4−1−n/3 = n²/4−5n/6−3/4. Solving the quadratic gives M. A tournament on n sites has a transitive subtournament of size at least floor(log2 n)+1: choose any vertex, retain its larger in/out shore (size at least floor(n/2)), recurse there and adjoin the chosen vertex at the appropriate end. Deleting the complement hits every directed triangle and therefore every cycle. The integer function n−floor(log2 n)−1 is nondecreasing, giving the stated explicit estimate. Take the minimum with the earlier floor(p/2) bound at small p.

For several strong components apply this separately, using the actual component pole orders p_i: τ ≤ Σ_i min(floor(p_i/2), M(p_i)−floor(log2 M(p_i))−1); p alone cannot replace the list, as disjoint strong four-boards give equality in the linear tariff. This is an upper bound for one piece; no matching lower family with τ asymptotic to sqrt(p) is asserted. The source's Moser graph interface versus named vertex transversal is an independent example of why these counts differ.
