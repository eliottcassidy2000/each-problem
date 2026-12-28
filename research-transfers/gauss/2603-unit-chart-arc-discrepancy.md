# Transfer 2603 — Unit-chart counts have an exact arc-discrepancy certificate
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47988 (S154 multi-chart boundary-moment ledger). Status: elementary number-theoretic theorem; no assertion that the physical safe set is large enough in every row.

Let U be a disjoint union of k open intervals (a_i,b_i) inside (0,1). For a positive modulus D≥2, let N_D(U) be the count of reduced unit points j/D in U. For one interval the exact open-grid count at denominator m is ceil(mb)−floor(ma)−1. (If this is negative use zero; for 0<a<b<1 it is already nonnegative.) Thus
N_D(U)=Σ_(d|D) μ(d)Σ_i [ceil((D/d)b_i)−floor((D/d)a_i)−1],
and
|N_D(U)−φ(D)μ(U)|≤k·2^ω(D).
To prove, impose gcd(j,D)=1 by Σ_(d|gcd(j,D))μ(d), then count the multiples j=dl in the intervals. The bracket differs from (D/d)(b_i−a_i) by at most 1. Summing the principal terms gives φ(D)μ(U). For intervals that cross zero, split at zero, which is never a unit point. Endpoints have been handled exactly, so the theorem does not assume general position or replace reduced residues by all grid points.

For D=p^e, only d=1,p survive and error≤2k. Consequently any positive safe set is witnessed by every sufficiently large prime-power unit chart, once p^(e−1)(p−1)μ(U)>2k. This is a quantitative multi-chart escape assertion. Being all-covered on a fixed denominator is therefore not a positive obstruction. The bound can be improved by summing the actual signed floor residuals; here the sign is physical and depends on the full rational endpoints. A taut equality-only row has no open U so the theorem correctly gives no strict witness. This complements the exact periodic endpoint residue budget in transfer 2599, working in the dual direction: fix intervals and vary unit denominators.

At threshold 1/Q and speeds at most B, one positive interval has length at least 1/(QB²). Therefore for an arbitrary prime p a reduced positive-grid witness is guaranteed whenever p^(e−1)(p−1)>2QB², with the inequality applied to just one interval (k=1). This is a constructive bound on the precision of a witnessing grid, not an upper bound on speed height.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b2a6f575f4e1efcdb28b9fb667794fec5791b218 — Apex bridge: a local witness has to be preserved when moving from one chart to another.
- https://github.com/eliottcassidy2000/math/commit/8c9815c782245bc876bd756d00d21421e14912a6 — Build-cache resume: a finite omitted bank needs an auditable boundary, not a silent deletion.
- https://github.com/eliottcassidy2000/math/commit/7ae646f9866383ead8b16ed34c6d5b71c7ab4f6e — Bonferroni coefficient wall: positive interval mass and a signed residual are separate quantities.
