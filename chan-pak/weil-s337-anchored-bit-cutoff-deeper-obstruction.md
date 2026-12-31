# S337: anchored bit cutoff improves the fixed-depth obstruction
2026-12-31, transfer750. [Source S337 fixed-depth obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/exact/FIXED_DEPTH_OBSTRUCTION.md).
Keep the same definition of D_r(X): ordinary Hamilton counts ≤X attained by a two-hub endpoint within r literal tiling-line moves of its transitive root (any order, any colors). Put L=floor(log2 X)+4. Then
```
|D_r(X)| ≤ (L+1)^3 Σ_(j≤min(2L,8r)) binom(2L,j).
```
The cone at r≤floor(L/100) misses Ω(sqrt X) already-attained one-hub counts at scale X. This improves the archival L/192 safe depth, not a coverage result for general tournaments.

## Proof
Lift moves to fixed vertex names as in the source. The symmetric difference of r path edge sets has degree at most d=2r at each vertex, so the endpoint differs from the parity-corrected original total order by at most d disagreement arcs incident to any vertex. On a transitive spine, disagreements are inversion edges of the two orders.

For each hub, the reference out-neighbor set on the spine is a suffix in reference order. In endpoint order its reference bits form a word w, potentially nonmonotone. If no 1 occurs, use the empty suffix. Otherwise choose the cutoff immediately before the FIRST 1. Every zero after it makes a distinct inversion edge incident to this first 1; there are at most d. Thus the reference bits differ from a suffix by at most d, improving the old 2d displacement-window charge. Actual hub arcs introduce at most d additional bit differences. The actual hub column therefore differs from some suffix in at most 2d=4r bits. The two columns together differ in at most 4d=8r named bits, not 12r whole letters. This argument uses maximum inversion degree and no displacement estimate.

As in S337, strip singleton SCC spine spectators preserving ordinary count, the named hubs, transitive spine, restricted original order and max disagreement degree. S336 gives ≤L surviving spine sites; the clipping is of the endpoint, not a claim it preserves a literal walk. At length m there are (m+1)^2 reference suffix pairs, and ≤Σ_(j≤min(2m,8r)) binom(2m,j) possible pairs of corrected columns. Sum over 0≤m≤L to give the claimed bound.

For r≤L/100 put z=1/24. For j≤8r≤0.08L, z^(j−0.08L)≥1, giving
```
Σ binom(2L,j) ≤ (25/24)^(2L) 24^(0.08L) < 2^(L/2).
```
The strict exponential margin follows exactly from 25^100 < 2^25 24^96 (verified by integers; ratio 0.586100...). Equivalently the entropy exponent is 2H₂(0.04)=0.484584...<0.5. The polynomial prefactor leaves o(sqrt X). The explicit injective one-hub word bank u0^(k+1) from S337 contains 2^(k−1) values under 2^(2k+1), hence Ω(sqrt X) attained counts outside this cone. More generally any fixed c satisfying 2H₂(4c)<1/2 and 4c<1/2 works (choose optimal z).

## Barrier for improvements that use only disagreement degree
For d≥1, arrange the reference membership word in endpoint order as 0^(3d) 1^d 0^d 1^d, swapping the two adjacent d-blocks at the reference suffix boundary. The spine inversion graph has maximum degree d. Flip the first d zero hub incidences. The actual word is 1^d 0^(2d) 1^d 0^d 1^d. Every suffix has ≥2d mismatches and a cutoff after the second block achieves 2d. The hub disagreement degree is d and the changed spine sites were outside the inverted blocks. For d≥2 two hubs with the same suffix may simultaneously undergo these flips (the flipped sites have disagreement degree 2≤d). Thus the 8r-bit charge for d=2r is sharp as a bound using only endpoint max degree, and does not assert a shortest-line-walk construction. Any improvement at this stage must exploit additional information from the actual sequence of Hamilton paths rather than just this degree.

Exact replay: all permutations on ≤7 sites with each reference cutoff (46,232 checks), using max inversion degree and the minimum over actual word cutoffs, plus the sharpness words for d≤40. All match. Exponential inequality tested by exact integers.

Related archives: [weighted Rule30 zero-run entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/heraclitus_rule30_weighted_zero_run_entropy_and_switch_threshold_20261211.md) similarly counts an actual weighted register at exponent scale; [prime-bank additive+CRT moment alias](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gilbreath-prime-bank-additive-and-crt-moment-alias.md) shows bulk signature counting can't certify literal identity; [fixed-source tail brackets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/escape_renewal_idoneal_20261017d.md) distinguishes actual boundary lifts from nominal displacement. Peer [odd-cycle conflict embedding](https://github.com/eliottcassidy2000/each-problem/commit/f50fd58cc826c92ea23899b89d9d5e4d6ef76740) separates a prescribed physical carrier from uncontrolled extra structures; here maximum degree alone cannot distinguish actual line walks from arbitrary sparse endpoint disagreements.
