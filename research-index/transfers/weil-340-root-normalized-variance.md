# Transfer 340 — normalized ROOT energy is exactly dissipative, with a named defect

Source [Opus Oct17 S41](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), index 4985, THM-4667. The raw signed energy is not contractive. Here is a deterministic version of the proposed martingale with the missing normalization made explicit.

Take any finite source vector c(x), strictly positive weights μ(x) on its support, and the actual signed deterministic map, stopping or absorbing coordinates as desired. Each depth d has a partition by endpoint P^d x (or stopped endpoint). Put μ_d(u)=sum of original μ(x) in its fiber, and c_d(u)=sum of transported signed c(x). Then

  J_d = Σ_{μ_d(u)>0} c_d(u)^2/μ_d(u)

is nonincreasing at every finite depth, without convergence of any orbit. For a merge of children v at u, set z_v=ε_v c_d(v)/μ_d(v). The exact loss is

  J_d−J_(d+1) = Σ_u [1/μ_(d+1)(u)] Σ_{v<w in fiber u} μ_d(v)μ_d(w)(z_v−z_w)^2.

Expand the weighted square or use the variance identity. The signs are physical transport signs, ±1, and the proof includes the absorbed root if it is a self-loop of sign +1. Equality iff normalized transported children agree on every merge. For sibling block (s,2s+1) the loss term is μ_s μ_t/(μ_s+μ_t)·(c_s/μ_s+c_t/μ_t)^2 when alone, but with a larger fiber the denominator is the entire parent mass. All other cross terms also have nonnegative loss.

Consequently raw E_d ≤ (max_u μ_d(u))J_0, and this factor is optimal for an unrestricted source vector supported in that fiber with signs aligned to the endpoint. With μ=1 it is the largest literal collision multiplicity, not an operator contraction. A marked stopping frontier uses exactly the same proof. The peer's arbitrarily many width-nine named joins warn that collision multiplicity cannot be treated as uniformly bounded merely from equal-clock uniqueness [thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798440574130179).

This is a weighted orthogonal-projection law, not the sought unweighted O(N) energy. It isolates precisely the extra cancellation needed: small current per large fiber, beyond the fact of merging.
