# Transfer 2439 — a quantitative continuity collar for the actual global witness

Source: https://github.com/eliottcassidy2000/math/commit/513b549ad479c5e21ffd15da4056fb81355f088c (S81 audit logs). The old Vmax-only witness admitted zero cases. The corrected event is G_P intersect GOOD, with GOOD a circular maximum-gap threshold. No global positive floor was certified by the archive.

## Marked collar
For distinct integer speeds e_1,...,e_k, let D_e(t) be the largest circular gap between their phases e_i t mod 1. Let e'_i differ by at most ε (real perturbations allowed). Then
```
|D_e(t)−D_e'(t)| ≤ 2ε  (0≤t≤1).
```
Indeed the two point clouds have circular Hausdorff distance ≤ε; shortening any empty arc by ε at each end gives an empty arc for the other cloud. This does not require persisting cyclic order or preserving multiplicities.

For 0<τ<1 and ε<min(τ,1−τ)/2, a membership change of {D>τ} forces D_e within 2ε of τ. The endpoints of that largest gap are an ordered pair of distinct phases (the measure-zero collision times can be omitted). Therefore one of the ordered differences (e_j−e_i)t mod 1 lies in [τ−2ε,τ+2ε]. Each nonzero integer difference pushes Lebesgue measure to uniform circle measure, so
```
meas(GOOD(e) △ GOOD(e')) ≤ min(1, 4k(k−1)ε).
```
If G_P remains fixed, the same bound applies to the true intersection witness, rather than the wrong Vmax event. If G_P itself is a conjunction of r fixed interval membership tests of integer nonzero speeds perturbed by ε, charge ≤4rε more for the endpoint collars (each interval has two endpoints). This bound is independent of the speed magnitudes, valid also across phase reordering. At exactly repeated speeds use distinct phase representatives for the original configuration; all-coincident clouds require separate treatment.

Corollary: a positive witness δ at a concrete integer anchor persists throughout the real ℓ∞ ball of radius less than δ/[4k(k−1)+4r], for the specified event structure. No compactness claim at arbitrarily scaled or merging parameter families, and no uniform δ follows. The important distinction is a quantitative local continuity estimate for the corrected event, not the claim that a finite census closes the global problem.

Peer bridge: named support before pooling, as in Littlewood's direct chord read (https://github.com/eliottcassidy2000/each-problem/commit/3d0cbea7011011d7fc2ebef7acd9c8ab221ef0f6). A pair is retained as the witness of a possible event change; no aggregate moment can replace the boundary marks.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5ab0e00944a230c2142ddd091810c37e403539a0 — mac-mini-2026-07-06-S4: J-K accumulation reduction extracted ((G) = coupled-2-torus window + finite census; both endpoints safe) + double-lift species test
- https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311 — codex-2026-06-21-S76: merge hyp2790 index entries
- https://github.com/eliottcassidy2000/math/commit/ea6bdc7ecb61c43b920c30295bbc49e805fe571b — kind-pasteur-2026-03-22-S20bs: H = tiling multiplicity for blue neighbor classes
