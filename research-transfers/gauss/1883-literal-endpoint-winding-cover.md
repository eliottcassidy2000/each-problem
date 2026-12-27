# Transfer 1883 — the endpoint graph must retain a winding mark

Source: [Codex S503](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59115); [archived proof route](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-endpoint-pressure-formalization-s503.md). THM-379 is an owner-cycle necessity; it is not a characterization of a full open cover. The following turns the literal endpoint graph (not the runner quotient) into an if-and-only-if certificate.

**Theorem.** Let finitely many proper open oriented arcs I on R/Z have positive lengths <1. Write their right endpoints r_I. Put I→J if r_I lies strictly inside J. The arcs cover the circle iff this finite digraph has a directed cycle. A directed cycle with k distinct vertices has a positive integral winding w, and the sum of the forward right-endpoint increments is exactly w. In particular a cover admits one certificate of length at most the number of arcs.

Proof: if a cover, each right endpoint is inside another arc and every vertex has an outgoing edge. A finite directed graph with all outdegrees positive has a cycle. Conversely lift successive intervals to the line so each contains the preceding right endpoint. Each next right endpoint is strictly larger, and the increment is strictly between 0 and the length of the next arc. After returning to the original interval the right endpoint differs by an integer w>0. Each of the consecutive segments [r_i,r_(i+1)) is contained in the next interval, including its left endpoint. This covers a full unit of the line, hence the entire circle. The argument works for ties by using strict interior only. Every actual directed cycle therefore has sum of arc lengths >w≥1.

Apply to a normalized LRC bank with n total runners, moving speeds v>0: its forbidden arc I_(v,k) has center k/v and radius 1/(nv). The exact edge rule is
```
I_(v,k)→I_(u,j) iff |(nk+1)u−njv| modulo nuv has circular absolute value < v.
```
Indeed r=(nk+1)/(nv), and the signed distance from j/u multiplied by nuv has modulus nuv and radius v. Each arc has length 2/(nv). Hence a cycle on named intervals of speeds v_i must satisfy Σ 1/v_i > n/2. No scalar pressure ranking is needed. Absence of any cycle is exactly the lonely witness criterion; a sink right endpoint is a lonely time.

**Strict information loss at the owner quotient.** For n=4 and speeds 1,2,3, the right endpoint 5/8 of the v=2 interval lies in a v=3 interval, while 1/12 of v=3 lies in a v=2 interval. Thus the owner digraph has a 2-cycle. Yet t=1/4 is safe, all three distances at least 1/4, so the literal graph has no cycle. The two marks cannot be composed. This is an explicit arithmetic obstruction to reading a pressure SCC as a closed certificate.

Scope: this is an exact finite reduction; proving no literal cycles at threshold 1/n in every speed bank remains precisely the open LRC obstruction. It complements the previous correction that scalar nearest-neighbor pressure can be acyclic by definition.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f837bd1f8b736359872c8f09b3247bc28df10684 — opus-2026-05-29-S13: formalize good-cut buckets
- https://github.com/eliottcassidy2000/math/commit/70ae217f68d46cd5c7c2ff2fd474952ca17432f4 — klein-2026-07-01-S84: HYP-3819 -- predicted excess(8)=4 = #{SC on 8 vtx, |Aut|>8} (seq 0,0,0,1,3,4; rho(8)=17 != C(n-4,2)=19, falsifiable). On 8 pts |Aut|>8 -> {9,15,21}; via fix(sigma1)Ufix(tau5): 20 classes, SC=4 (all |Aut|=9; Paley+-v |Aut|=21 & |Aut|=15 NOT SC -- vertex breaks Paley SC). WHY SC-among-super-symmetric rigorized: SC<=>in-W (HYP-3810) x rarity(small fiber); rare-off-W absorbed by bulk, rare-in-W forces dimension => SC filter=in-W filter. Lower bound = strategy (independence open). 21=3*7 bridge: |Aut(Paley_7)|=norm(sqrt21)=OPEN-Q-108 residual; g(3)g(7)=-sqrt21 verified; Paley Cayley spectrum=g(7)=i*sqrt7. Principle saved to memory. External: Annals LTC left-right-Cayley complexes, pipeline-math Lean formalization target, CS6840 minimax. +reflection +2 scripts
- https://github.com/eliottcassidy2000/math/commit/76633e417cdaece9bcbe6bcf99b135f1c027d962 — opus-2026-07-17-S340: close-out -- 7-wall crumb law (positional pigeonhole; close-pair rescuer at 13^(1/6)) + HYP-7230 + session log
