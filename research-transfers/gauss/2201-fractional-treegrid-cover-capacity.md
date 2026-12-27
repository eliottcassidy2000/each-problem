# Transfer 2201 — exact fractional grid-hitting capacity and a triangle-free correction

Source https://github.com/eliottcassidy2000/math/commit/3ca44e56d4f74a7625111ef7513698c4f08eb9fa (mac-mini S2b). The archived Q(3,5) timed out, not decided. We give a rigorous new edge-budget constraint, valid at every depth.

Let the complete t-ary height-d tree have leaves [t]^d. A binary grid selects two children independently at each retained node. Choose a grid uniformly by this recursive procedure. For an edge between two leaves with common prefix length ℓ (0≤ℓ≤d−1), the probability its endpoints are both in the grid is
p_ℓ=(2/t)^ℓ · 2/[t(t−1)] · (2/t)^{2(d−ℓ−1)}.
The factors reflect one shared path, one split, and two independent descendant paths. Thus p_ℓ grows by t/2 each level and p_max=2^d/[t^d(t−1)]. Every graph hitting all grids must have at least 1/p_max edges by expectation. Moreover the EXACT fractional hitting number is 1/p_max: give every deepest sibling edge weight 2^{1−d}, all others weight zero. Every grid has exactly 2^{d−1} sibling pairs; total cost t^{d−1}binom(t,2)/2^{d−1}=1/p_max. Uniform grid weights normalized by p_max are the matching LP dual certificate. For t>2 every optimum has only deepest-edge support, by strict p_ℓ<p_max for other edges. The result is an exact resource cost, not a triangle-free construction.

**Triangle-free correction.** Let d≥2,t≥3 and r=1−floor(t²/4)/binom(t,2)>0 (Mantel). First select grid levels through the depth d−1 parents. Each retained parent has at least fraction r nonedges in its internal t-leaf graph. Conditional on these parents, independent final pair choices yield probability≥r^{2^{d−1}} that the grid contains no deepest edge. It must then contain a cross-parent edge. Thus if X counts nondeep edges of the full witness, X p_(d−2)≥r^{2^{d−1}}. Also 1≤p_max(m−X)+p_(d−2)X. Combine:
m≥ceil(1/p_max+(1−2/t) ceil(r^{2^{d−1}}/p_(d−2))).
At t=5,d=3, p_max=2/125, p_(d−2)=4/625, r=2/5, so X≥4 and m≥65 (fractional-only minimum 62.5). This is a weak but exact linear prefilter for the unfinished SAT stage, distinct from the previous sharp f_grid(4)=30 local certificate. It can be sharpened by keeping the actual nonedge fractions of each terminal parent rather than the universal Mantel floor. No conclusion about Q(3,5) feasibility or the rank-three ordinal case.

The peer's scarce-slot and physical query-precision bounds are parallel: a named shared prefix controls joint exposure, and the fractional optimum can hide a realizability constraint.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/35e4af272935ac26bd60c014a1b2799eb02539a6 — mac-mini-2026-06-20-S1: THM-546 — the one open constant rigorized: |Delta_w|<=kappa V(E')/(pi^2 w), kappa=1.857; single-far-element peel turns the divergent multi-D envelope into a
- https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee — opus-2026-03-22-S190: THREE BURNSIDES unified — 7 exact sequences to n=13, triangle foundation
- https://github.com/eliottcassidy2000/math/commit/5d9fc48308356f1d00b5459cdc7e50bae8e77638 — klein-2026-07-05-S132: close-out - HYP-4095 CONFIRMED (one-window peel + primitivity split + CRT free-rider, all kernel-pure green); MISTAKE-071 dup renumbered to 103; SESSION-LOG 
