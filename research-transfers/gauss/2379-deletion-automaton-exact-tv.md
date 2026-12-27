# Transfer 2379 — Exact total-variation distance of two deletion-automaton rows

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52664 (codex S66, residual synchronizer and projective/death-chain architecture). A sharp classical distance makes the analogy quantitative in the iid comparison model.

Let q labels, a state be a missed mask A⊆[q], and let r independent uniform labels be deleted (hits on absent labels do nothing). Denote the resulting law K_r(A,·). Write g_r(d)=P(all d specified distinct labels have been hit in r draws), with g_r(0)=1. Then for any A,B,
```
TV(K_r(A),K_r(B)) = 1−g_r(max(|A\B|,|B\A|)).
```
Proof: the support intersection is exactly the subsets R of A∩B that can be reached (allow zero probabilities). Suppose |A|≥|B|, hence |A\B|≥|B\A|. For fixed R⊆A∩B, the row probability is that no label in R is ever hit and all labels in A\R are hit. Since draws are uniform, this probability depends only on |R| and |A\R|, and is nonincreasing in the latter (nest prescribed hit sets in the complement of R). The A row is thus the smaller at every common coordinate R. Summing those A probabilities gives P(all labels in A\B were hit)=g_r(|A\B|), and all other coordinates contribute zero overlap. This proves the exact identity. Incomparable masks do NOT need every label in their symmetric difference hit for optimal coupling; a synchronous coupling is often suboptimal.

For a pinned known sector restrict to masks in q−1 labels. The Dobrushin contraction coefficient is exactly 1−g_r(q−1), attained by full residual vs empty. Any two initial distributions therefore contract in TV by that factor (standard optimal coupling, or convexity over pairs). The coupon-collector union bound gives ≤(q−1)(1−1/q)^r; the exact g is the inclusion-exclusion word count already in the archive. For nested or incomparable masks at the same d the formula is identical. With q=7,r=2,d=1,2,3 the distances are 36/49,47/49,1, respectively. This is a sharp row metric rather than a claim that the actual LRC process is iid. The independent model's spectral decay and projective-distance analogies cannot by themselves control physical relation debt; that remains a separate task.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2581791e80fc254d485aa6d34218b8c42cefca66 — mac-mini-2026-07-07-S48b: checkpoint - claim HYP-5047 (no-separated-cherry structure lemma + k=8 gate wiring + coloring/dihedral synthesis)
- https://github.com/eliottcassidy2000/math/commit/c3b3ab2eba9e9151d9725a0d59e25ffc3a341394 — opus-2026-03-17-S91e: heat kernel algebraicity — discreteness emerges from integrality, algebraic locus is countable-dense, spectral gaps avoid INERT axis
- https://github.com/eliottcassidy2000/math/commit/659438262400f30166e7ca543b8a10653c9240f0 — mac-mini-2026-06-22-S33: close -- broad idea session (7 shared); A(E)=spectral 4th moment confirmed (Fejer/Beurling-Selberg grounds L_y extremality); forbidden-H is finite {7,21} (
