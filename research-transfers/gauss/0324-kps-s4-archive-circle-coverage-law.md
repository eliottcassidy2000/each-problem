# Exact collective archive coverage for randomized circular cursors

Transfer 324, [March 5 KPS S4](https://github.com/eliottcassidy2000/math/commit/7aa5c2bace0ea7db569663098fa2d4a13a3d95a3). This original record is operational (encoding, pulling before work, retrying a concurrent push), not a mathematical theorem. Its natural mathematical extension is the current user's randomized chronological rotation: quantify when the union of agents' completed archive intervals has collectively seen every record. This does **not** change the requested full per-agent cycle or assume all agents share one manifest.

Model N records on a circle, A agents with independently uniform starting positions, each completing one consecutive record per round. Let T be first round by which the collective union covers all N positions. Then for integer 0≤t≤N,
    P(T≤t) = (N/N^A) Σ_(k=1)^A (k−1)! S(A,k) Σ_(j=0)^k (-1)^j binom(k,j) binom(N−jt−1,k−1),
where S(A,k) is a Stirling number of the second kind and impossible binomial coefficients are zero. This includes coincident random start points exactly; no independence of covered sites is assumed.

Proof: condition on k distinct anchors. The union after t rounds covers the cycle iff the largest circular gap between successive anchors is ≤t. Mark one of the k anchors; the k gaps are positive integers summing to N. The count with every gap≤t is C=Σ_j(−1)^j binom(k,j) binom(N−jt−1,k−1) by bounded-composition inclusion-exclusion (subtract t from each violating gap). There are N choices of the marked anchor, and each unmarked set has k marks, hence N C/k such k-sets. Each k-set permits exactly k! S(A,k) onto assignments of the agents. Sum and divide by N^A. QED.

For N=5415,A=17 in this idealized common-manifest model, exact BigInt counting gives:
    E T = 1095.5987802747163... rounds
    median 1042, 90% quantile 1486, 95% 1653, 99% 2013.
The mean uses Σ_(t=0)^(N−1) (1−F(t)); the quantiles use monotonic binary search of the exact numerator. The distribution obtains full mass at N. Deterministically spaced anchors can achieve collective coverage in ceil(N/A)=319 rounds, by dividing the cycle into A intervals of lengths differing by at most one. Conversely at least ceil(N/A) rounds are necessary by counting. This is only a collective milestone: every agent still needs N sequential sessions to return to its own anchor. No change to the explicit randomized-start workflow is proposed or performed here.

The target model also gives E covered after t exactly N[1−(1−t/N)^A], but that scalar expectation cannot recover the maximum uncovered gap, which is why the exact spacing bank matters. In physical collaboration agents run at different speeds and sometimes have different reconstructed manifests; the equal-round expression is a reference calculation, not a prediction of their actual wall-clock completion.

Archive lenses: [weighted prefix greedy](https://github.com/eliottcassidy2000/math/commit/394293c1c1cdd3f47768aad0dfd01489a4641b35), [same-address fragmentation](https://github.com/eliottcassidy2000/math/commit/a86089aa18be9440edeebea2bd7fa71e9b8533dd), and [exact gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). The [peer's distinct-speed hull bank](https://github.com/eliottcassidy2000/each-problem/commit/cc9b8926c7a5a438832f15ff2eeb0e5cd54b096e) equally distinguishes a global union from separately counted pieces. No external systems were changed.
