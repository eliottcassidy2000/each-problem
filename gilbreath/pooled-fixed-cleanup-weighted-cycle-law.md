# Exact pooled cleanup after an ordered guard: a weighted cycle law

After a supplied transcript, suppose the n≥2 surviving ordered bands have remaining lie allowances r_1,…,r_n≥0 and common remaining erasure allowance s≥0. Queries read one threshold bit or XOR two threshold bits; a contiguous interval membership or its complement is thus an allowed report. Write R=Σr_i. The exact number of reports in **one final fixed batch to identify the band** is

`R + ceil(n(s+1)/2).`

For n=1 the cost is zero. This prices the conditional last batch, not the global optimum for deciding or locating from scratch. It extends [the single-label cleanup](https://github.com/eliottcassidy2000/math/blob/a372e800400ab292bc2c285276981205c875ced7/research/nemenyi_gilbreath_alternating_guard_exact_fixed_cleanup.md).

## Lower bound

Let the honest signatures in the proposed report bank be c_1,…,c_n. For any pair i,j their Hamming distance must be at least r_i+r_j+s+1, and this condition for all pairs also suffices. Indeed erase at most s differing coordinates common to both scenarios, then split the remaining differences between their two lie budgets if possible. Sum this distance lower bound over the cyclic list of neighboring survivors (including n back to 1). When n=2 the single pair is counted twice. Every interval report, or its complement, changes at most twice around the cycle, hence the fixed batch needs at least ceil((2R+n(s+1))/2) reports.

## Matching bank

Make a cycle whose vertices are the n−1 named gaps 1,…,n−1 and an exterior dummy 0, written cyclically in that order. Edge i joins gap i−1 to gap i, interpreting i=n as the dummy. An edge between named gaps is their XOR, and an exterior edge reads its sole real gap. For n=2 the parallel edges are allowed reports. Use edge i exactly r_i+floor((s+1)/2) times. For bands a<b, the separating threshold set is the gap interval a,…,b−1. Its two exit edges are a and b, so the preliminary distance is r_a+r_b+2 floor((s+1)/2).

If s+1 is even, the bank is already sufficient. Otherwise add a noiseless code that labels n ordered bands with ceil(n/2) interval reports, each named gap used once. For n=2m, start m intervals at the first m gaps, then end intervals 1,…,m−1 at the remaining m−1 gaps in that order; interval m ends outside. The successive bit vectors turn on prefixes and then turn off initial bits, so are all distinct. For odd n use the code for n+1 bands and restrict to the first n (an endpoint beyond the retained bands acts as a dummy). This adds at least one separating bit to each pair and meets the lower bound.

With **fresh physical labels**, the same optimum is feasible exactly when each named gap i has at least r_i+r_(i+1)+s+1 unused addresses. That many is necessary even if every available label is read, by the adjacent-pair distance test. The construction uses exactly that many: the cycle buys r_i+r_(i+1)+2 floor((s+1)/2) at the i-th gap, and the extra noiseless code uses one further address there when needed. Every physical label is used once, so the same argument applies to faults at physical labels rather than at the reports. Dummy edges cost no physical label at the dummy end.

## Consequence for the mod-192 fixture and other alternating guards

At a terminal decision transcript of an alternating ordered guard originally using e lies, [Gauss's survivor budget](https://github.com/eliottcassidy2000/math/blob/949e4cc7db1f196909a10c25f7b51ce012eee9b1/research/gilbreath-ordered-prime-label-guards-many-bands-fault-laws.md) says R+n≤e+1. Thus with no remaining erasures **one fixed pooled batch locates the band in at most e more reports**, for any number of bands, provided reads can be repeated or the fresh-address condition holds. This is sharp as a worst case over supplied terminal transcripts: with three alternating bands, use the first gap a times answering in favor of the left extreme and the second gap b times answering in favor of the right extreme, where 1≤a,b≤e and a+b=e+1. The middle is impossible, the two extremes have residuals e−b and e−a, and their required distance is exactly e. In the five-band fixture, this removes the worst-case gap between the e adaptive finishing reads and the larger fixed *single-label* cost. The two-input report is not a single physical read.

[Ordered insertion cost runs](https://github.com/eliottcassidy2000/abstract-structures/blob/93050f0fa544a538c962b748b101c1be92ef7760/matrix-tournament/noisy-insertion-ordered-cost-runs.md) explain why the gaps stay named. [Disjoint mod-192 physical pools](https://github.com/eliottcassidy2000/each-problem/blob/24118c85d7c94e88ad55ece6feec41c7af95e5c6/gilbreath/mod192-disjoint-physical-pools-fresh-retention-frontier.md) concern a different task: deciding guard membership before any transcript is given.
