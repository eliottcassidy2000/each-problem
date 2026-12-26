# Strong odd packs: a weighted contribution from every odd cycle length
A strong n-vertex tournament containing k disjoint odd cycles has
[
H\ge 3^k+2\sum_{\substack{3\le l\le n\\ l\text{ odd}}}(n-l+1-k\mathbf1_{l=3})\,3^{\max(k-l,0)}.
]
First replace the marked odd cycles by one directed triangle each within its support. The marked triangles alone generate weight 3^k by the odd-cycle packing identity. Apply [Moon’s exact simple-cycle floor, Corollary 2.1](https://doi.org/10.4153/CMB-1966-038-7) at each odd length l. At least n−l+1 cycles exist, and exactly k of the marked choices are removed at l=3. Each additional cycle meets at most l different marked supports. It can therefore coexist with an arbitrary subset of at least max(k−l,0) marked triangles, contributing at least 2·3^max(k−l,0). Distinct additional cycles charge disjoint polynomial terms because each counted pack contains exactly one nonmarked cycle.

This strictly strengthens the [triangle-only bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798308609303129) for n≥5. At k=2,n=6 it already gives 17. At k=3 the floor is 53 for all n≥9 by monotonicity (n=9 has the terms 4,5,3,1 after removing the three marked triangles). The consecutive-interval tournament gives the upper bound 105 at n=9, so this does not settle the strong 3-pack minimum. The new bound does not count packs with two or more nonmarked cycles; that is the next place to improve it.
