# Transfer 2366 — Arbitrary dependence, exact all-order mixed sector law

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53478 (codex S51, Stirling mixed-far hierarchy). The archived independent limit is a special case of a stronger pointwise identity retaining the actual missing labels and the complete equality partition of added labels.

Let M(t) be the missing-sector set of an arbitrary base B at time t, and let y_1(t),...,y_s(t) be labels of the new clocks, with arbitrary joint dependence (including repeated labels, actual arithmetic relations, and deterministic clocks). For s≥1 define the pointwise mixed difference of the full-cover indicator
D_s(t)=Σ_{U⊆[s]}(−1)^{s−|U|} 1{M(t)⊆{y_i(t):i∈U}}.
Then exactly
D_s(t)=(−1)^{s−|M(t)|} 1{{y_1(t),...,y_s(t)}=M(t)}.
In particular M=∅ gives zero for s≥1. Proof: any added label outside M cancels in pairs of subsets differing in that index. If some missing label is not available all terms vanish. Otherwise all added labels belong to M and their nonempty fibers partition [s]. The sum factors over missing labels; a fiber of size n contributes Σ_{∅≠V⊆[n]}(−1)^{n−|V|}=(−1)^{n+1}. Multiplication proves the identity. Integrate to get the physical mixed difference Δ_S(B). This is a single event per t, not a sum of 2^s indicators; no generic sign is asserted.

If the new labels are independent uniform, conditional on missing set size m the exact-support event has probability m! S(s,m)/7^s, recovering the archived formula. Under arbitrary dependence, |Δ_S|≤P(exact missing-label support achieved). If the appendage bank has at most r distinct labels pointwise, then only m≤r can contribute. For all identical new labels (one label repeated s times), the mixed difference is (−1)^{s−1} times the one-speed gain. For any s this is unchanged by the number of collisions inside each missing label beyond the parity sign. Compare the peer's synchronized layer orbit: without the named support constraint, conditional pair statistics cannot tell which joint subset covers all missing labels.

This gives a literal signed hypergraph read for multi-far curvature, not an estimate on actual balance or a proof of LRC14.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/76c68c22b111a5083cb0c8a5453dd321bf39d99f — kind-pasteur-2026-07-27-S136: coloring inventory + anti-Kakeya reframe of the stalk closure (descent verified)
- https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85 — codex-2026-06-26-S183: add LRC14 binding-pair switch carrier
- https://github.com/eliottcassidy2000/math/commit/acb60e8053d084b31fb16af3238f8c7045dbab52 — kind-pasteur-2026-03-25-S26: SEESAW ANALYSIS — S is NOT bounded, rigidity is the key
