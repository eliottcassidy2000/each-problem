# Exact interval cost for the binary two-mark ledgers and their apex

In the [two-mark first-collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/9b5e82069337c83214eba059bb8c552765d585c6), let k be the number of binary interior half-gaps, and write x_i=q_i-1 in F2. A query reads the XOR of a contiguous interval of x; reading half-gap parity instead changes it by the known interval-length parity. Let S_L,S_R be the two integer ledgers of boundary cells. For k>=2 the exact worst-case budgets, even with adaptive feedback, are:

| target | queries |
|---|---:|
| either individual ledger, or the pair | k |
| signed difference | k |
| first collision for equal marks h_L=h_R>=k+1 | k-1 |
| first collision for unequal marks h_L,h_R>=k+1 | k |

At k=1 the ledgers cost one each or jointly, and the signed difference and either nonclipped apex are constant.

Proof. Every later row of the binary interior is the forward difference over F2. Its left edge at depth j is a linear form on x_1,...,x_(j+1), with last coefficient 1, and its right edge is the analogous suffix form. The initial row contributes a known +1 to each ledger. Thus the left forms alone are an invertible triangular bank: S_L=1 forces all its bits zero and hence x=0. The right alone is analogous. Any adaptive transcript with d interval queries is an affine subspace of dimension at least k-d, since the selected queries are fixed along that branch. The unique minimum of either ledger forces k reads; singletons attain it.

Write D=S_L-S_R. Their common final bit cancels. The maximum k-1 requires all k-1 noncommon left bits to be one and all noncommon right bits zero. The latter force x_2,...,x_k=0 by suffix triangularity and the former then force x_1=1; that word really attains the maximum. Likewise -k+1 is attained only by the last unit vector. This proves the signed lower bound. When both marks are at least k+1 none of the fronts folds; the apex is |h_L-h_R-D|. For unequal marks the maximum is unique, forcing k reads.

For equal marks the apex is |D|. Its top fiber contains exactly the first and last unit vectors, forcing k-1 queries. The simultaneous endpoint toggle z=e_1+e_k complements every noncommon left and right bit, because each such form contains precisely its own endpoint with coefficient one. It sends D to -D. Read the k-2 interior singletons and the full interval parity; the two remaining possibilities differ by z. Either gives the same apex. Moreover every optimal fixed bank has kernel exactly <z>: the maximal fiber forces it. Each query therefore touches either both endpoints or neither, forcing the full interval plus an interior basis. In an optimal adaptive bank the same constraint holds along a maximal-output branch.

Checked the endpoint-toggle identity and the two maximizers on every binary word for 2<=k<=15 (65,532 words). This is an arbitrary-bit observer theorem. It gives neither the prime-realizable worst case nor the read cost when the marks are small enough to fold.

Related descriptions: [short-strip first-hit cost](https://github.com/eliottcassidy2000/each-problem/commit/8002b3e9e3fa21d58bbc0704d43b60be1b3b8c89) tests a zero/first-hit predicate instead of the collision height; [fine-grid lone bottleneck](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13841-L13847) motivates testing worst-case rather than generic behavior; [finite dispatch bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38420-L38426) separates message/branch count from proof of the predicate; [matched Betti value with two different classes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67017-L67023) parallels the loss of a named orientation in the absolute value.
