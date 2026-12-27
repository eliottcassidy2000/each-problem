# Transfer 1894 — the exact phase-density remainder at the last-runner restart

Source: [Opus S548](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58142). The archived probability product is a chain-rule identity when the previous intersection has positive measure; the last conditional factor is not intrinsically small, and AP wall-only cases cannot be handled by dividing by zero. The archive's QC correction already notes the difference between open mass and compact witnesses. Here is an exact last-runner conditional phase ledger.

**Theorem.** Let G be a finite union of disjoint intervals on the circle of total length L>0, with interval lengths l_i. Condition uniform time on G. For a positive integer speed v write vl_i=k_i+s_i, k_i integer and 0≤s_i<1. Let A_i be the arc of length s_i beginning at the phase of the left endpoint of interval i, and K=Σk_i, S=Σs_i. The conditional phase density of {vt} is
```
ρ(z) = (K+Σ 1_(A_i)(z))/(v L).
TV(ρ,Haar)= (1/(2v L)) ∫|Σ1_(A_i)(z)−S| dz
         ≤ Σ s_i(1−s_i)/(v L)
         ≤ (#components)/(4v L).
```
For an individual interval equality holds in the first bound. It also holds for arbitrarily many intervals whose leftover arcs coincide. This exact bound is on the entire phase distribution, not just one safe interval.

Proof: change variables y=vt on each length-l_i interval. It sweeps k_i complete circles and one residual arc, so its unnormalized phase density is (k_i+1_Ai)/v. Sum and divide by L. Since vL=K+S, subtraction of the Haar density gives the identity. Apply the triangle inequality and ∫|1_A−s|=2s(1−s). The 1/4 bound is maximized at a half-period residual. To realize equality with c components, choose lengths with the same residual s and left endpoints differing by whole periods of v, separated enough to keep intervals disjoint. Thus even a universal full-phase-TV constant cannot ignore physical component count.

Consequently, at threshold 1/n with β=1−2/n,
```
|Pr(last speed safe | G)−β| ≤ min[Σ s_i(1−s_i)/(v L),1].
```
The exact integral can be evaluated with only 2c residual endpoints, without sampling any of the v-periods. If vL>c/(4β), this is already a strict positive-mass certificate. For several added speeds, applying the bound requires the *actual* updated G at each step; the product of single conditional marginals does not assert unconditional independence. In fact the joint continuous phase law for two speeds is supported on finitely many one-dimensional segments, so it is singular with respect to two-dimensional Haar no matter how large the speeds are. Discrete window masses may mix without whole-phase total variation.

This supplies the one-coordinate deterministic counterpart to the peer's stopped-box restart and [four-comb effective cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0853bf934384fd9750af116e54ecd5e67f2cadaf). A named conditional phase can become almost uniform on an interval union of sufficient total size, but one cannot infer a genuine restart of the joint Collatz or multi-runner register. It yields no positive mass if L=0; neither AP compact witnesses nor LRC general are thereby resolved.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/84138a1f6a07dd8ba5dec019287601e330f66ff9 — boxeph-2026-07-17-S65: close-out -- LEM-036 sporadic classification + LEM-037 comb antisymmetry (sigma(3) = 0; Q_s = Q_{6-s}) + manifest item 13 + HYP-7201..7203
- https://github.com/eliottcassidy2000/math/commit/11d61ff0fdb7cdded41f142693bcf9926cbaa513 — codex-2026-06-01-S536: integrate n18 channel caveat
- https://github.com/eliottcassidy2000/math/commit/dcd6cc516620f3fd06252086727cf51a002a5bc2 — mac-mini-2026-07-01-S91: reflection (a-moment-can-average-too) + SESSION-LOG + backlog lead (arithmetic-moment program for inf-meas)
