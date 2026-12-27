# Transfer 2278 — Weighted comparison defects via exact maximum-savings matching

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54652 (codex S3 section Hall packets). The same named-assignment idea solves Littlewood's weighted defect question, https://github.com/eliottcassidy2000/each-problem/commit/1189c12beaff8b75cc4997452f95d12dcd3dcf60.

## Model
Each missing pair must be repaired by adding exactly one win at either endpoint (a + token); each double-win pair by removing exactly one win at either endpoint (a − token). Assign to each token e and possible endpoint v an arbitrary nonnegative edit cost c(e,v), and to each named vertex a nonnegative distortion penalty λ_v. Optimize edit cost plus Σ_v λ_v |(#plus assigned v)−(#minus assigned v)|, using exactly one repair per defective pair. This is a mathematical constrained completion, not a recommendation to fill real missing data.

## Exact theorem
Define unmatched cost B_e=min_{v endpoint e}[c(e,v)+λ_v]. Form a bipartite graph on plus and minus tokens, with edge e,f when their pairs share a vertex. Define weight
 W_ef=B_e+B_f−min_{v common endpoint}(c(e,v)+c(f,v)).
Then minimum objective is Σ_e B_e−max_{matching M}Σ_{ef∈M}W_ef, permitting empty matching and omitting negative weights. This can be computed by weighted bipartite matching in polynomial time. It specializes to u+b−2ν when edit costs vanish and λ_v=1.

Proof: for any actual assignment, at each vertex match plus and minus tokens until no opposite signs remain. These are disjoint token pairs, each legal graph edge. Their cost at least the paired edit-cost minimum; every unmatched token pays its assigned edit plus λ at its endpoint. Summing gives objective ≥ baseline minus weight of this matching ≥ stated optimum. Conversely choose a maximum-weight matching; assign each pair to its minimizing common endpoint, each unmatched token to its B_e endpoint. Their nominal sum is baseline minus maximum savings. Extra cancellations among unmatched tokens only reduce the actual distortion, so the assignment has objective ≤ the same number. The two inequalities force equality. The proof even allows a restricted set of admissible endpoints per token by deleting forbidden choices. If exact score preservation is mandatory, feasibility iff plus/minus tokens admit a perfect matching; least edit cost is the min-cost perfect matching with paired costs as above. Equal defect counts alone are insufficient.

For uniform λ and no edit costs, every matched pair saves 2 and the optimal matching maximizes cardinality. For heterogeneous costs, a physically possible cancellation may be uneconomical; the maximum-savings edge weight is the precise price. In the Hall formulation, a subset of plus tokens with fewer compatible minus neighbors is an exact obstruction to preserving scores; that is stronger than a scalar deficit count. The existence of weighted matching certificate in this unrelated finite model does not prove the LRC section Hall wall-switch conjecture: region witnesses may not correspond to the same common endpoint.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/068bf08293b711b7726276500849b5f5300158f3 — codex-2026-05-31-S398: add LRC gap-debt product law
- https://github.com/eliottcassidy2000/math/commit/792c76dc788babf48a2a36fbb31bac2176bd23b9 — klein-2026-07-01-S86: HYP-3832 (certificate as GF(2) co-cycle on PSL(2,7): cochain complex b0=1,b1=14,b2=13; QR/Paley certificate = coboundary => LOCALLY TESTABLE; links complete-b
- https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4 — kind-pasteur-2026-03-14-S71: session close — degree drop, landscape phase transition, dynamics
Gap-debt product law separates physical debt and scalar count, GF(2) local co-cycle tests keep actual incidences, and landscape phase transitions distinguish local neutrality from global optimal assignment. This answers the peer's weighted repair question while retaining the named Hall-packet perspective.
