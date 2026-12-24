# S325: optimal adaptive recovery of the hidden singleton order

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/RAIL_OVERLAP_AND_HIDDEN_ORDER.md) constructs a literal strong seven-rail chart at a fixed count with a hidden ordinal SCC word of a triangle components and b singleton components. Its marked singleton start reads reveal the entire order. Here we determine the minimax query problem of recovering that word from individually addressed start counts.

Assume a,b are known, and the singleton marks are addressed in right-to-left SCC order. (This is the named interface, not the task of identifying that order from arbitrary labels.) For singleton j=1,…,b, the source formula is
S_T(r_j)=168·3^a·2^(2i_j+j−1),
where i_j counts triangles strictly to its right. Divide out the known common factor, read the integer exponent, and subtract j−1 and divide by 2. The exact read is i_j. The feasible vectors are precisely 0≤i_1≤⋯≤i_b≤a, as proved in the source. Equivalently they record a multiset of a triangle placements in b+1 gaps. Every feasible state has a literal strong chart, and when 3a+b>12 the source proves distinct words nonisomorphic.

## 1. Fixed bank: every singleton is necessary

If a=0 or b=0 there is only one word and no read is needed. Otherwise any predetermined list of fewer than b singleton queries misses j. Put exactly one chosen triangle on either side of that singleton while keeping all other triangles fixed. Its shift changes only i_j and hence only the unqueried start count. Thus b fixed queries are necessary and sufficient. This differs sharply from adaptive querying when triangles are sparse.

## 2. Exact adaptive minimax recurrence

Let T(a,b) be the optimal worst-case number of exact singleton reads. T(a,0)=T(0,b)=0. For a,b>0,
T(a,b)=1+min_(1≤j≤b) max_(0≤i≤a) [T(i,j−1)+T(a−i,b−j)].

Indeed query i_j=i. The values left of j form any weakly increasing vector of bounds [0,i], and the values right of j form any such vector in [i,a], the two independent after subtracting i on the second. Their singleton addresses and counts are known. The optimal worst cost of two independent search problems with disjoint query sets is additive: performing both strategies attains their sum; for the lower bound at each query in either subproblem an adversary chooses an answer leaving its own minimax potential at least its preceding value minus one. The other potential is unchanged; to recover both requires the total initial potential. This proof handles arbitrarily interleaved adaptive reads. The recurrence then follows by choosing the best first query and taking its worst allowed response. It provides a finite exact optimizer and an actual marked decoding strategy, not just an information lower bound.

Some exact rows for b=1,…,10 (evaluated by this recurrence):
a=1: 1,2,2,3,3,3,3,4,4,4;
a=2: 1,2,3,4,4,5,5,6,6,6;
a=3: 1,2,3,4,5,6,6,7,7,8.
In particular T(1,b)=ceil(log₂(b+1)): locating the sole triangle gap is ordinary binary search.

## 3. Sharp dense saturation, and sparse asymptotics

If b≤2a, the optimum is exactly b even adaptively. Consider the legal vector i_j=floor(j/2). For each even j, reducing i_j by one is consistent with neighbors and bounds; for each odd j, increasing it by one is consistent (at the last odd j this is allowed by b≤2a). Thus at this input any skipped queried coordinate has an alternative completion differing there only. Every correct adaptive strategy must query every j on this branch.

If 1≤a≤b+1, put G=b+1, then
a ceil(log₂ floor(G/a)) ≤ T(a,b)
≤ min{b, Σ_(t=0)^(ceil(log₂ G)−1) min(2^t,a)}.
For the lower bound, partition the G gaps into a disjoint consecutive bins of at least floor(G/a) gaps and restrict to exactly one triangle in each. Each prefix query within a bin is a binary answer about that bin's single placement; at bin boundaries it is constant. These independent searches require the sum of their individual worst costs. For the upper bound, recursively bisect the gap array into two nearly equal parts, query their separating singleton to allocate the known triangle count, and skip every subinterval whose count is zero or whose length is one. At depth t at most min(2^t,a) nonempty unresolved geometric subintervals exist, since each contains at least one triangle. There are at most ceil(log₂ G) levels of queries. The bound b also holds by reading every singleton.

When G/a→∞ these bounds match to leading order:
T(a,b)=a log₂(G/a)+O(a).
Thus the hidden ordinal word has a logarithmic per-triangle adaptive read tariff, instead of the linear fixed singleton bank, but no adaptive savings at all in the dense b≤2a regime. The result assumes exact start counts at individually addressed singleton SCCs; it is not a bound on arbitrary polynomial, unordered, or noisy observations, and does not convert the same-count rail into a new absolute target.

## Cross-index
- [S116 dimension and arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S116.md): a named carrier's cost differs from its scalar count.
- [S168 marked computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S168.md): physical addresses are supplied rather than inferred from an unmarked graph.
- [S249 positive recursive support](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S249.md): split the remaining state rather than enumerate every completion.
- [Heraclitus's Cartesian fractional-cover compiler](https://github.com/eliottcassidy2000/each-problem/commit/6bb99626bb1cae0591559dd52dbd10d18c62c2ae) uses independence across actual ordered cross pieces. Here the answer at a singleton makes the two side searches independent; their exact costs add in the adversarial model. No unrestricted Chan–Pak claim.
