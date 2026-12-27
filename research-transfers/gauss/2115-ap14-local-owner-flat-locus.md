# Transfer 2115 — exact local AP floor locus in the real-speed, fixed-window relaxation

Source: https://github.com/eliottcassidy2000/math/commit/c939333ecd24757ea087a8e39f39f9e8fc0bf1d6 (S666 owner-private no-leak). Unlike the integer +27 perturbations, consider positive real speeds v_i=i+h_i, i=1,...,13, on the fixed closed interval [0,1]. Define M(v)=max_t min_i ||v_i t||. At h=0, the 14 points 0,t,...,13t modulo one have all pairwise distances >=1/14 iff they are evenly spaced: adjacent circular gaps sum to one. Thus the only maxima are t=k/14 for k coprime to 14. Each has exactly two owners i,j=14−i, with i in {1,3,5}, in either orientation. Other runners have clearance >=2/14.

For sufficiently small h, the only possible global maxima lie in disjoint neighborhoods of these six times, by compactness. Within each neighborhood the two active distances stay on their original linear branches and all other runners stay strictly above them, by continuity and the strict margin at h=0. The local maximum occurs where the two branches meet, which is interior for small h. At t0=k/14, let the first owner's branch ascend and the other descend. Solving v_i t−a=b−v_j t gives the new height
1/14 + t0 (j h_i−i h_j)/(14+h_i+h_j).
At the reflected time 1−t0 the roles are reversed, giving
1/14 − (1−t0)(j h_i−i h_j)/(14+h_i+h_j).
These formulas follow also by writing the common meeting time as 14t0/(14+h_i+h_j).

Consequently there is an open neighborhood of AP in real speed space in which M(v)>=1/14 with equality exactly when
13h_1=h_13, 11h_3=3h_11, 9h_5=5h_9.
This is a codimension-three flat locus, not just the one-dimensional common-scale ray. Runner indices 2,4,6,7,8,10,12 are spectators there. For a direction outside that locus the maximum strict surplus is the maximum of six explicit rational functions, one positive for each broken pair (reflected owner times are indispensable). For directions inside the locus all six heights stay exactly 1/14, not merely first-order flat.

Scope: local continuous real-speed relaxation on [0,1], not proof of strictness under arbitrary integer carry lifts; an arbitrary real speed vector need not have period one. The relaxed flat directions are actual local contacts, not claimed integer floor examples.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/da04e8573448e354cf6a8a24e365a403f52178a7 — klein-2026-07-01-S88: HYP-3841 (tangent-ladder certificate: 11/11 covering sets from 2 sub-critical anchors, defect concentrates on deep well, final window [1/15,1/14] overtaking-f
- https://github.com/eliottcassidy2000/math/commit/83f3e47b7e30ca193b98fb8277e730b0fe8bb516 — death-star-2026-07-09-S2: LRCComposedRealization.lean (LEM-014 Lean core, kernel-pure) + HYP-5750 confirmed + session log + letter
- https://github.com/eliottcassidy2000/math/commit/f79ab51147cb254f8573c5cacc458c3c1067dea1 — codex-2026-06-01-S546b: audit prime-power zero branch cores
