# S6652: All-order individual triangle query lower bound

Source record 1950, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_entropy_triple_decoder_20261202/README.md

## Exact extension

The archived theorem says labelled cyclic-triple bits determine all ordered path-cover counts. Without the separate site-cut baseline, the full binom(n,3) bank is necessary for universal exact H, even adaptively in the worst case. Answer every query transitive. A transitive input has H=1. For each unqueried triple C, construct an ordinal sum of a directed triangle on precisely C and singleton vertices outside it. The sole cyclic triple is C, since all intercomponent arcs are uniformly directed and every other triple is transitive. This alternative has H=3. They produce identical answers along the entire all-zero transcript. Therefore every physical triple must be queried along that transcript before certifying H=1. The upper bound is the archived interval-inversion theorem; this lower bound does not apply once extra complete-cut entropy is supplied. It separates genuinely indispensable named reads from arbitrary linear-sketch information.

Status: proved in the stated model. Source read at pinned snapshot.
