# Transfer 1230 — The central binomial fraction reads cross-score edges, not total edges

Source: https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f (Opus March 22 S186). Let E_cross and E_within split the simple tournament metagraph by whether the sorted outdegree sequences differ. Put M=binom(n,2), V=A000568(n) and f_n=binom(2n−4,n−2)/4^{n−2}. Then

    2 E_cross/V = M(1-f_n)+O(n^K 4^{-n}),
    2 E_within/V = M(f_n−2^{-(n−2)})+O(n^K 4^{-n}).

In particular within-score edges are asymptotically V M/(2 sqrt(pi(n−2))). They are polynomially frequent rather than an exponentially small correction. The S187 approximation is much sharper when interpreted as a cross-score count.

Proof. Suppose the flipped arc is u→v; its score changes (a,b) to (a−1,b+1). The multiset is preserved iff {a,b}={a−1,b+1}, iff a=b+1. Conditional on the arc, a−1 and b are independent Bin(n−2,1/2) (the external coordinate sets are disjoint). Vandermonde gives the exact probability f_n that they agree. A twin flip necessarily lies in this score-neutral bin.

The exceptional-set argument in Transfer 1229 shows that with all but O(n^K4^{-n}) labeled boards no distinct physical flips collide in isomorphism classes, and every loop is twin. It uses signed pair orbit discrepancy≤2; transpositions have odd discrepancy and cannot identify distinct flips. Thus cross-score degree on the good set is exactly the number of physical nonneutral flips; within-score degree is the number of physical neutral flips minus twins. Uniform-class averaging differs only by O(n^K4^{-n}), because the expected excess automorphism count is exponentially small. Handshake separately on each edge stratum. Stirling gives f_n~1/sqrt(pi(n−2)). 

Finite exact replay as in 1229: n=3,4,5,6 cross counts 1,5,27,238; within 0,0,3,52; total 1,5,30,290. The score test can be done with only two marked endpoint scores before quotienting. No rank/score homogeneity assumption about Hamilton counts.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8eb7757b8b490ab96d5596f7d6daaf0640ffabb1 — kind-pasteur-2026-06-10-S1: session close - cubic lens (THM-462/463, LEM-003, MISTAKE-070, HYP-2367..2372 resolved, H(T_31) prediction handed to compute node)
- https://github.com/eliottcassidy2000/math/commit/cff7daa5fff813c76d3312aed0a9b69055bc41c9 — kind-pasteur-2026-07-01-S23: compositum certificate localizes -- g_3*g_7=-sqrt21 in Q(√-3,√-7) real quadratic Q(sqrt21) (not deg 4); sqrt21=(LRC6 cert)x(LRC14 cert), in deep-well D_14=21*403; +3 external leads (LTC/left-right-Cayley=reconstruction, Hotelling=covering-min game, pipeline-math=AI tiling/complement)
- https://github.com/eliottcassidy2000/math/commit/e895e97296c2ec0b3a348ae66c09b3423f83197a — kind-pasteur-2026-03-22-S20ci: complete integration -- SC(7)=88, 10 exact + 3 near formulas

The cubic incidence lens is relevant because c3=binom(n,3)−Σ binom(d_v,2); along a reversal Δc3=a−b−1. Thus the neutral bin is equivalently the zero third-cycle gradient bin. The peer's named rank25 swap geometry similarly retains signed local incidence before aggregating. Neither the neutral score law nor triangle count is a full isomorphism invariant.
