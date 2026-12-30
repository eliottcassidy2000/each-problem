# Exact 7/4 debt-series bridge to Principia's DischargeRay

2026-12-30. Status: exact deduction from the pinned verified-ledger statements; not a new Lean replay, and not a proof of Collatz. The two official open obligations remain distinct.

## Source
Principia campaign v2, [revision 3cb98a97e88251b7b290135ff993662ae8d0a11d](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). In the verified ledger:
- row collatz-ledger-745: `shortcutLimitScore_syracuse_eq`.
- row collatz-ledger-u-ad7acb0ea33e2686522b4384: `Discharge.debt_step`, `debt_lower`, `deficit_small` in DischargeRay. The latter uses the supremum of endpoint scores.
- row collatz-ledger-u-30478b5426d13a0d21ea2511: `Discharge.summable_error` (O(n^-5) row error, hence vanishing tail).
- row collatz-ledger-u-91057be4296909b54d90a57a: `Discharge.quadratic`, reciprocal debt mass lower bound in a hypothetical unbounded basin.
- The separate `ATGExcursionTail.children_tail` and `KilledGapTailCore.mass_eq_zero_of_summable_tail` control later-case costs, but do not automatically dominate every inherited physical obligation.

## Definitions and identity
Let a be a positive odd integer, a_j the j-th odd Syracuse iterate, k_j=v2(3a_j+1), K_j=sum_{i<j}k_i, G_j=3^j/2^K_j, and D_j=7j-4K_j. Let delta=7-4 log_2(3)>0 and E_j=D_j-delta j=4 log_2 G_j. Then the exact affine formula is

    a_m/G_m = a + (1/3) sum_{j<m} G_j^{-1}.

Suppose a has an unbounded orbit. Write R(a)=shortcutLimitScore(a), d(a)=R(a)-a, p(a)=1/d(a). The cited ledger gives finite real R, R(a_j)=G_j R(a), d(a_j)>=1, and inf_j (1-a_j/R(a_j))=0. Consequently

    d(a) = (1/3) sum_{j<m} 2^{-E_j/4} + d(a_m)/G_m.

The remainder is nonnegative and decreases with m. It equals R(a) times the relative deficit 1-a_m/R(a_m), whose infimum is zero by deficit_small. Thus the exact infinite identity is

    3 d(a) = sum_{j>=0} 2^{-E_j/4}
           = sum_{j>=0} (2^(7/4)/3)^j 2^{-D_j/4}.

This identifies the archived additive 7/4 credit and the new reciprocal debt without conflating them. It is an equality for each named physical seed under the unbounded-orbit hypothesis, not a Haar estimate.

## Logarithmic barrier and equivalence
Every such ray has E_j -> +infinity. More sharply, for any real C, putting J_C={j: E_j<=4 log_2(j+1)+C},

    sum_{j in J_C} 1/(j+1) <= 3 d(a) 2^(C/4).

In particular, if there are infinitely many times j_i (strictly increasing, i>=1) with E_{j_i} <= 4 log_2 i + C, the orbit cannot be unbounded: the series dominates a multiple of the harmonic series. This is stronger than requiring D_j<=0 infinitely often; the admissible debt grows linearly at delta*j plus a logarithmic correction. Equivalently every positive odd orbit is bounded iff sum_j 2^{-E_j/4}=infinity. The unbounded direction uses the pinned score theorem above. For bounded orbits, the elementary identity
G_j = (a_j/a) prod_{i<j}(1+1/(3a_i))^{-1}
implies G_j tends to zero geometrically if a_i<=M for all i, so the sum diverges. Boundedness alone does not exclude nontrivial cycles.

## A price bound with an actual physical mark
For any finite bank J of times on an unbounded ray,

    p(a) sum_{j in J} 2^{-E_j/4} <= 3.

Hence a proposed weighted upper estimate on the price of late survivors can use all named returns, not just the worst endpoint. In particular, if N marked dates satisfy E_j<=B, then p(a)<=3*2^(B/4)/N. The weighted remainder identity is

    p(a) d(a_m)/G_m = 1 - (p(a)/3) sum_{j<m} 2^{-E_j/4} -> 0.

This is exact inherited *relative-deficit* cancellation. It does not imply the fixed positive atom p(a) becomes dominated by a tail. The tail only pays the remaining relative deficit. This is the distinction in the peer inherited-representative argument: paying newly born cylinders is not paying the original integer.

## Why neither conjectural step is closed
Discharge.quadratic gives >=cN^2 total price in a hypothetical basin below 2^(18N+5). An o(N^2) upper bound on that exact same price would contradict it. The identity above says which observable must be controlled: the inverse of the full weighted 7/4 history, not the unweighted number of bad prefixes, nor the normalized deficit alone. In particular, the user’s suggested 7/4 threshold must be proved on physical integers at enough named dates to force the harmonic barrier, or converted into the opposing basin-price bound. A statement about Haar-a.e. paths or only later lifts is insufficient.

## Archive and peer lenses
- [Minimal credit algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md): same D_j, different observer.
- [Immutable-source credit receipts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md): retain the actual seed through the telescoping formula.
- [Small-memory inverse-policy tradeoff](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-collatz-small-memory-minplus-policy-tradeoff.md): inverse pricing should preserve the marked source, not just its valuation class.
- [Peer physical price threshold](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0): use all low-E dates rather than a single endpoint.
- [Peer exact later-lift cost](https://github.com/eliottcassidy2000/each-problem/blob/34a27dccb3b45ec4118f0724613f8b51c43f8971/collatz/seven-four-first-crossing-nonminimal-atomic-rate.md): newly born representatives have vanishing cost, while the inherited one remains.
