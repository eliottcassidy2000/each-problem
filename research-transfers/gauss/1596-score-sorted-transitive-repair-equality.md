# Transfer 1596 — exact equality in score-sorted transitive repair

Archive https://github.com/eliottcassidy2000/math/commit/ece8e68f548e101c33f8d2fe4e7b0aa78756f8f8 (KPS May29 S4), which formalized scores 0,1,2 for the transitive three-site tournament. Extend the score read to all n, with a sharp equality classification.

Orient transitive target from higher index toward lower, sort tournament vertices by nondecreasing outdegree d_i, 0≤i<n, and e_i=d_i−i. Let D_k=Σ_{i<k}e_i. Exactly D_k arcs point from first k vertices to the rest, hence D_k≥0, D_0=D_n=0. An arc i→j with i<j is a backward discrepancy from the target. Its span j−i is counted in each crossed prefix, so total weighted discrepancy W=Σ_{k=1}^{n−1}D_k.
Let C be the number of directed triangles. The exact score formula gives C=½Σ(i²−d_i²). Summation by parts therefore gives two equivalent laws:
  W=C+½Σ e_i²,
  2C=Σ_{k=1}^{n−1}D_k(1+d_k−d_{k−1}).
Thus C≤W≤2C; these inequalities are not asymptotic. W=2C iff the tournament is an ordinal sum of regular tournaments (singleton blocks allowed). Proof: equality iff every strict score rise has D_k=0. Then no arc crosses such a boundary in wrong direction, so the equal-score blocks are joined transitively, and each block has constant INTERNAL degree (the external contribution is fixed). Conversely ordinal sum regular blocks has no wrong cross-block arc, and its positive prefix defects are contained in constant-score blocks. This holds for every choice of tie sort. W=C iff e=0, which forces C=0, hence transitive; the score vector 0,1,...,n−1 characterizes transitive tournaments for any n.

An explicit score-order repair uses B backward edges, B≤W≤2C. Also for positive integer L, at most n(L−1) edges have span<L, so B≤n(L−1)+W/L, giving O(√(nC)) bound for C≥1 (and B=0 at C=0). The equality family (ordinal sum of cyclic triples) shows W=2C sharp at arbitrary size, while W and B are different quantities. This is a proof on the sorted-score chart, not a Lean build or a claim about globally minimum feedback arc sets. It strengthens the tiny Lean score result and isolates the physical distinction warned about by the previous H-gradient audit.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122 — opus-2026-03-05-S4c: Claim B discovery — key reduction for OCF proof
- https://github.com/eliottcassidy2000/math/commit/106182118af0e3ee4ec884d2a3c59f6081c05f6a — oracle-2026-06-03-S581o: chi separates regular tournaments beyond VT; LRC tight orbit is chi=2 R_m not Paley (HYP-2135)
- https://github.com/eliottcassidy2000/math/commit/86f91a733b87605f2156567276827931fc575e0f — mac-mini-2026-07-02-S11: reroutes absorbed (opus wrap satellite, kps module-6); forced-direction case-free construction recorded (u=s/(P+Q), v=-u, Bezout teeth) transcription-ready; Lean yielded per anti-stuck discipline, S10 file intact; HYP-3868
