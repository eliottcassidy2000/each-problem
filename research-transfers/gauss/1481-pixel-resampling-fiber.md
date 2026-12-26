# Transfer 1481 — Exact pixel-coordinate resampling fiber
Source: https://github.com/eliottcassidy2000/math/commit/61817796bfd016b57730dc4c34ee11b80b3c92d5

The archive corrects pointer-to-canvas coordinates under CSS scaling. For integer screen address coordinates there is an exact resolution limit, distinct from correcting the scale factor.

Let screen width S and image width W positive integers. Map screen pixel centers j=0,...,S−1 to source pixel i=floor(W(j+1/2)/S). The exact number of screen positions assigned to source pixel i is
n_i=ceil(S(i+1)/W−1/2)−ceil(Si/W−1/2).
Proof invert the half-open interval i≤W(j+1/2)/S<i+1, count integers in it. No clamping needed for this center convention. Each n_i is either floor(S/W) or ceil(S/W), with total S. If S≥W, every source pixel selectable, while if S<W exactly S source pixels selectable (all n_i∈{0,1}), and W−S cannot be individually addressed by the discrete pointer without additional context or zoom. The map is injective when S≤W, surjective when S≥W; both only when S=W. Continuous pointer coordinates need not obey the screen-center assumption, so this is a stated quantized model.

The pattern of n_i is periodic with period W/gcd(S,W), since shifting i by that amount shifts both ceiling arguments by integer S/gcd(S,W). For a rectangle, independent horizontal and vertical maps give exact products n_i m_j. The pullback of a source image to displayed screen-center samples is injective iff both dimensions are large enough. Otherwise each missed pixel can vary independently with no effect on the displayed sample array. For q symbols and source N=W·H, observed distinct coordinates R=min(S,W) min(T,H), the exact fiber of display samples has size q^(N−R), so worst-case recovery requires (N−R) log₂ q additional bits. A hit test uses the exact original coordinate scaling and boundary convention; this result says no choice of interpolation or rounding can make a deterministic map from fewer than N q-ary sampled sites injective on arbitrary images.

Example W=8,S=5 yields source indices 0,2,4,5,7 (missing1,3,6). In each dimension periodic balanced counts are a rational-mechanical word, so the pointer-grid alias is a literal Beatty-type cut. This is coordinate information, not a claim that arbitrary continuous input motions or browser event handling behave this way.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d6432d087b1efcdd2f064a985c8152d0e8f56cb7 — klein-2026-06-29-S17: HYP-3598 -- the descent's finite families = ALL 127 nonempty Z_7-cores (verified+constructive); per-level apex floor 4cos^2(3pi/7) attained+unavoidable (doublets always arise, THM-590); only full-Z_7 is the gap-0 cusp; floor = bounded product (4cos^2)^d . cap^d
- https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9 — kind-pasteur-2026-03-15-S116c: rapidity — hydrogen=music, temperament=algebra, 8 scripts
- https://github.com/eliottcassidy2000/math/commit/035e094a7474ee51a65411c4e0319c68bce95f13 — kind-pasteur-2026-07-16-S128 (cont.30): the H-drift coordinate FOUND -- (H, c5): 5E[dH] = 12 - H - 6c5 exact at n=5 (split fiber explained); n=4: 6E[dH] = 12 - 4H; drift graded by the odd-cycle tower; HYP-6985
The finite cyclic residue core, rapidity algebra and H-drift read all separate an actual coordinate transformation from a pooled observation. The latest within-shell Collatz cutoff also obtains a true gain by tracking the exact physical position instead of charging every integer at the shell endpoint.
