# Transfer 1920 — resonance-component factorization for real runner orbits

Source https://github.com/eliottcassidy2000/math/commit/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10 (Opus S563 / HYP-2080).

The archived distinction needs a sharper intermediate case: a flow can be nonperiodic without being dense in the full torus. For example (1,2,sqrt(2)) obeys x2=2x1, so its closure is two-dimensional. Let real nonzero speeds v_i have rational relation lattice L={h∈Z^k:h·v=0}. The continuous flow closure H is the connected subtorus annihilating L. To see this, every Fourier character averages to 0 along the flow unless h·v=0, when its average is 1; uniform trigonometric approximation identifies Haar measure on H and gives density there.

Partition the coordinates into rational direct-sum blocks: the Q-spans of their speeds are linearly independent as subspaces of R, meaning the total span is their direct sum. Equivalently L is the direct sum of its block-supported relation lattices. The maximal splitting can be formed by connecting the supports of minimal rational dependencies (linear matroid components): every dependency is a linear combination of elementary minimal dependencies by successive support elimination. Thus H is the Cartesian product of the block subtori H_j. Each coordinate projection has full circle Haar since its speed is nonzero. The closed safe box at threshold α∈(0,1/2) factors. Consequently:
- its Haar mass is exactly the product of block masses;
- the maximum clearance on the *closure* is min of the block maxima;
- if every block admits strict clearance, a single physical time has strict clearance, and the long-time fraction of safe times is the product of masses. Boundary measure is zero, since each coordinate has uniform Haar projection.

A simple unconditional corollary at α=1/n, n≥3: if every rational dependence component has size b≤n/2, all blocks have positive strict safe mass. Each bad coordinate has mass 2/n. For b<n/2 use the union bound. At equality b=n/2≥2, two bad sets have positive overlap (their intersection contains an open neighborhood of identity in the subtorus, and Haar measure has full support); hence the union bound is strictly below one. This proves strict loneliness for those real speed families even when the flow has many exact dependencies and never fills the full torus. For n=14 it permits blocks of size up to seven, with arbitrary internal rank and arbitrary rational relations. It avoids the false assertion that no reset implies full density.

No claim that all nonperiodic flows meet the safe box by this argument: a single large connected dependence component is not controlled. No claim that the closure maximum is attained by the actual flow when only boundary hits exist. Rational scaling and block product are exact; numerical resonance counts do not imply monotonic safe measure.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d23b3b463049506228628c9098cfe5de0365486d — boxeph-2026-07-17-S78: close-out -- c7 wall theorem kernel-pure + LRCGridSampling (kps THM-984 hand-off: weight-1 sampling lemma) + HYP-7276
- https://github.com/eliottcassidy2000/math/commit/d9ef415cf122c0d7f15f39006b35f83ef0681fac — kind-pasteur-2026-03-23-S20cv: recursive tiling decomposition — apex controls H correction, apex=1 gives EXACT inclusion-exclusion
- https://github.com/eliottcassidy2000/math/commit/f3027c16880f20142f615b2e4bd115fd8434fe2c — klein-2026-07-09-S196: LEM-012 -- ELEMENTARY proof j*=O(k) for longest-AP>=k-5 (Dirichlet cluster + pigeonhole gap-split, no Weyl); recovers mac-mini exact-AP bound; near-AP (hard) branch of the capstone DONE; only dissociated L<=k-6 (easy, j*<=5) remains; LEM-010+status, 4 scripts

Grid sampling concerns the transfer from measure to literal hits; the recursive tiling overlap is an analogous direct-sum versus glued register distinction; the near-AP Dirichlet branch shows why a single large component needs a separate estimate. Fractional phase geometry, not reset length, supplies the actual structural invariant.
