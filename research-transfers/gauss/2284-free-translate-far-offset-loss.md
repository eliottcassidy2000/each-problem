# Transfer 2284 — Exact free-translate loss when a far offset is added

Source: https://github.com/eliottcassidy2000/math/commit/7e7c48cc4e0661e07592356ea70b60e4d1f8000c (local contraction fails; non-monotone wide-spread route).
For a finite set of circular phases E(x)={e x mod1:e∈E}, integer offsets E, define f_ℓ(E(x))=Σ_i(g_i−ℓ)_+ over cyclic gaps g_i, 0<ℓ<1. This is the measure of translations y for which the interval of length ℓ beginning at y contains no E-point (endpoint convention irrelevant). It is the full free-window length, not merely the largest gap. Let F(E)=∫ f_ℓ(E(x))dx.

## Exact pointwise law and uniform finite error
For a fixed phase configuration and independent uniform new point z, the surviving free-translate length has expectation (1−ℓ)f_ℓ(E), exactly, by Fubini: each formerly free interval loses it precisely when z falls within its ℓ-length. Equivalently the gap g's total loss integrated over the position of z inside it is
 ∫_0^g [(g−ℓ)_+−(s−ℓ)_+−(g−s−ℓ)_+]ds=ℓ(g−ℓ)_+.
On the event that a large gap exists, the only way adding one point destroys all large gaps is if there was exactly one g>ℓ with g≤2ℓ. The necessary splitting central segment has length 2ℓ−g≤ℓ. Thus independent far points preserve that event with probability at least1−ℓ, not merely preserve positive expected width.

For actual integer far offset w>0,
 |F(E∪{w})−(1−ℓ)F(E)|≤4Σ_{e∈E}|e|/w.
Proof: f_ℓ is the complement volume of the union of length-ℓ arcs with endpoints at the points. Moving one point by circular distance h changes an arc by symmetric-difference measure ≤2h. Thus changing x by at most 1/w with z fixed changes total free length by ≤2Σ|e|/w, regardless of z. Split x into w equal cells, write x=(j+z)/w so the new point wx mod1=z. Compare integrand with old points fixed at j/w, integrate each z. By exact independent-point law the midpoint sum (here left sample) equals (1−ℓ) mean f_ℓ(E(j/w)). Compare to the true integral F(E) by the same Lipschitz constant, giving total ≤4Σ|e|/w. This is a simple non-monotone decorrelation bound even for moving E as long as offset sum is small relative to w. It does not require dissociation or assert local contraction monotonicity.

Likewise restricting x to a fixed measurable union of h intervals adds at most 2h/w to the error (boundary cells in both comparisons). For independent uniform further strangers the exact multiplicative factor iterates; for actual simultaneous growing strangers this cannot be iterated without a separation estimate. At ℓ=1/7 the free-translate factor is 6/7. The gap events and free-window measure are different observables, though both bounds retain a physical gap interpretation. This does not prove the global AP extremal claim for the archive's other functionals or cover all coordinated growth.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/79139ac92fb333d6be2f516d51a693ed1563cc79 — mac-mini-2026-06-21-S20b: session-log capstone -- consec-max wall dissolves; corrected architecture = 5 finite per-row Delsarte cap bounds (binding k=8); drill + reframe harvested
- https://github.com/eliottcassidy2000/math/commit/75712daa48eeee5e45922358c44c33d795417a5b — opus-2026-03-25-S340: TIC v2 — vectorized filters, color transforms, 95% real-image win rate
- https://github.com/eliottcassidy2000/math/commit/e153c5379bc859af42de03f032e61d63b7a22cd1 — kind-pasteur-2026-03-21-S18x: Where the Tower Reaches — 8 domains from proteins to consciousness
The finite per-row Delsarte architecture separates limiting product from residual relation loss; the vectorized-filter archive reinforces exact bounded changes rather than independence; the tower architecture distinguishes independent branches from a simultaneous correlated limit. The previous cluster error bound works with an observer core; this variant is an exact width functional with no indicator discontinuity in the free phase coordinate.
