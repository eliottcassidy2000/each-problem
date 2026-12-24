# Exact limit sets of tournament two-path majority dynamics

Source: [March 14 S71](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) and the frozen 04-computation/tournament_dynamics.py (simultaneous updates, keep old edge on a mediator tie). Contrary to universal rapid transitivization, every nontrivial regular tournament simply alternates with its converse. In fact these are all the recurrent behaviors, after taking ordered joins.

Write d_i for the outdegree and s_ij=+1 if i→j and −1 otherwise. The signed difference of two-path mediator counts is d_i−d_j−s_ij: every other vertex contributes A_ik−A_jk. Hence for a gap at least two the higher score wins, at gap one the edge is unchanged, and at equality the edge reverses. Write δ=d'−d. The exact Lyapunov increment is

    Σ_i (d'_i)^2 − Σ_i d_i^2
      = 2 Σ_{strict inverted edges flipped} |d_i−d_j| + Σ_i δ_i².

Equal-score reversals contribute zero to the linear term. Thus every nonstationary score update raises the score energy by at least two. More importantly, equality in the Lyapunov law means **no strict inverted flips and unchanged degrees**. Then only arcs within tied score classes reverse. The next update sees exactly the same degrees and reverses those arcs back, so a single zero increment certifies period at most two. The transient number of steps is O(n³), for example at most 1+(Σ_{i=0}^{n−1} i²)/2. The bound on score energy follows by counting triples: Σ binom(d_i,2) is the number of transitive triples.

**Exact classification without a false cross-order assumption.** Recurrent boards are exactly those with (i) every inversion between distinct scores has score gap one; and (ii) every tied score class induces a regular tournament. The forward map reverses just the internal regular blocks; all cross arcs are kept. Sufficiency follows from the degree computation. A fixed point has singleton score classes, hence scores are 0,…,n−1 and the tournament is transitive. Every other recurrent board lies in a 2-cycle. To reconstruct all such boards, choose odd class sizes, consecutive score labels where sparse cross inversions are permitted, and solve the degree constraints on that adjacent-class bipartite edge system. This is an integral circulation problem after adding a source for optional flows and a sink (or directly impose the prescribed net imbalance at every vertex). Inside each class choose any regular tournament. This is a sharper replacement for the old 1–2-step sampling assertion.

Roots S60 score-energy layers, S67j exact weak/strict landscape, S70 signed path support. Compare Gauss S194: grouping by named parts is exact only after accounting for the mixed cross-part data, not merely the internal regular factors.
