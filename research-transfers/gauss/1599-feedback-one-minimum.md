# Transfer 1599 — sharp Hamilton minimum within the feedback-one strong family

Archive https://github.com/eliottcassidy2000/math/commit/105fca7233f54c5b2a5e00980d1863870fa1dfbe (Opus May29 S10). It reports two minimal n8 H63 classes. To distinguish this special family from a general strong extremizer, compute its own all-order minimum exactly.

Take a transitive tournament on m vertices ordered 0,...,m−1, add apex v with bit s_i=1 iff v→i. Strongness is equivalent to s_0=1,s_(m−1)=0: necessity because otherwise first or last is source/sink; sufficiency by spanning cycle v,0,...,m−1,v. All odd cycles pass through v. Let f(d)=2^max(d−2,0), d≥1. Odd-cycle count
  r(s)=Σ_{i<j:s_i=1,s_j=0} f(j−i),
since any increasing selection of an even number of intermediate vertices gives one odd directed cycle. H=1+2r(s).

For every strong word, the first-last contribution f(m−1) is unavoidable. Each interior bit at j contributes at least min(f(j),f(m−1−j)) to the two endpoint contacts: if s_j=0 it receives the first 1, if s_j=1 it sends to final 0. All inversions solely among the interior add nonnegative weight. Minimize by taking early zeros and late ones, with arbitrary choice on an equality index provided the interior stays nondecreasing. This simultaneously attains all individual minima and no interior inversions. Therefore
  r_min(m)=f(m−1)+Σ_{j=1}^{m−2}min(f(j),f(m−1−j)).
Closed form:
 m=2: 1; m=3: 2.
 m=2h+2, h≥1: 2^(2h−1)+2^h.
 m=2h+1, h≥2: 2^(2h−2)+3·2^(h−2).
All minimizing words characterized exactly by above rule: m=4 has 3 choices (two equality indices, no internal descent); m even≥6 unique; m odd≥3 two choices (one central equality index). For m=2 unique. Exhaustive signature replay up to m=13 [m,min,#minimizers]:
[[2,1,1],[3,2,2],[4,4,3],[5,7,2],[6,12,1],[7,22,2],[8,40,1],[9,76,2],[10,144,1],[11,280,2],[12,544,1],[13,1072,2]].
Thus the feedback-one strong minimum grows exponentially in n=m+1, unlike the unrestricted strong path-count minimization problem. At m7 it is H45, so H63 is not the minimal 8-site strong single-core board. The weighted endpoint cost is structurally parallel to the peer's strong-bridge contact charges, but every cycle in this family shares one vertex, whereas a bridge k-pack has k disjoint triangles.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/13096ad51128fdcf24e8db1b13549a7e0e55f7e8 — mac-mini-2026-07-16-S113: close-out -- THM-878 clock theorem PROVED (D(q) = 0 iff q in {7,13,14}) + THM-879 v-grid moment (log not absorbed) + LRC(14) Moebius-sinc closed (Q_s = O(r) at k=13 unconditional; k-uniform O(1) refuted ~log M) + HYP-7005 + backlog + session log
- https://github.com/eliottcassidy2000/math/commit/e49412ee9ccfa5709d444f5d70da55d3b0b06524 — opus-2026-06-03-S577: additive-circuit A/B meets C'/Phi -- the fold is the delta-clock; gap depressed only by 3-term; one residual (HYP-2114)
- https://github.com/eliottcassidy2000/math/commit/e5a4bedd151df8791964c688327641680d8e4fc9 — opus-2026-03-24-S326: fractal precision codec — 2.73:1 at n=5, savings INCREASE at deeper levels
