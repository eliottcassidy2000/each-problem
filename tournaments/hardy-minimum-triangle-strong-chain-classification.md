# Strong tournaments with minimum triangle count are cut chains

Archive [S35c9 / merged S41](https://github.com/eliottcassidy2000/math/commit/bc7339090e0b262353b42e004ecd7f5477ea7db5) obtains a large finite Hamilton gap. This replaces part of that search by exact structure.

Sort scores d_1≤···≤d_n. Strong connectivity implies Σ_{i≤k}d_i≥binom(k,2)+1 for 1≤k<n, since at least one arc leaves every prefix. The vector e=(1,1,2,...,n−3,n−2,n−2), with the obvious n=3 interpretation (1,1,1), meets every bound exactly. Thus e majorizes d, and strict convexity of the squared-score sum, combined with c3=binom(n,3)−Σ binom(d_i,2), proves c3≥n−2 with equality iff d=e.

In equality, every sorted prefix has exactly one arc from its lower-score side to its higher-score side. Begin from all arcs descending in the order. Each ascending exceptional arc i→j covers exactly the cut interval {i,...,j−1}; these intervals partition all n−1 cuts, so they form a chain 1=i_0<i_1<...<i_q=n. Conversely, reverse only the corresponding chain arcs in the descending transitive tournament. The score sequence is e. Strong connectivity follows from the upward chain and descent edges: all interior sites of a gap can reach its lower endpoint and be reached from its upper endpoint. For a gap of size one these paths are trivial at the chain sites; the all-unit chain has a return from n to 1 (n≥3), and every chain can return since n→1 is present unless the sole upward arc is 1→n, in which case n→interior→1. Hence all these boards are strong. There are exactly 2^(n−2) ordered chain choices, not necessarily distinct unlabeled classes.

An exact Hamilton dynamic program enumerated all chains from n=3 through 12 (2046 labeled ordered boards). The minimum counts are
n: 3,4,5,6,7,8,9,10,11,12
H: 3,5,9,15,25,45,75,125,225,375
ties: 2,4,8,8,4,20,12,4,36,16.
This is an exact finite classification **within the minimum-triangle strong stratum**, not the full strong minimum. The observed pattern suggests a composition-law proof.

For n=8 a strong H=25 board would have c3=6, since the usual strong-cycle bound c_l≥n−l+1 gives c3≥6,c5≥4,c7≥2, and OCF H≥1+2(c3+c5+c7). Thus it would be one of the 64 chains, but every such board has H≥45. The cycle-rich n=8 minimum 25 can arise from two size-four strong SCCs each of H=5, with all cross arcs one-way; it is not attained by a strong tournament. This sharpens the scope of the historical min-H census, with no new unrestricted Hamilton-spectrum claim.

Related [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) also charges deviations across literal cuts; the [all-order low-count SCC bound](https://github.com/eliottcassidy2000/each-problem/commit/9e885922e324eaba0be4dfa246e7d1cd1bcc2b6f) yields the general strongly-connected cycle count threshold.
