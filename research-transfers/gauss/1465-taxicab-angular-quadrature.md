# Transfer 1465 — Exact angular quadrature for taxicab-to-Euclidean length
Source: https://github.com/eliottcassidy2000/math/commit/a0502d82a16a28ac4f4515dc883b82944c67a986

The archive ties the 4/π conversion to digital circles and the two metric norms. For arbitrary rectifiable curves, the correct universal statement is averaged over rotations, not pointwise. Here is a finite sharp approximation law.

For Euclidean segment of angle φ, its L1 length after rotation θ is ℓ (|cos(φ−θ)|+|sin(φ−θ)|). Averaging θ uniformly over [0,π/2) gives (4/π)ℓ. Integrate for a rectifiable curve by arc-length parameterization, using the tangent almost everywhere and Tonelli, to get exact average conversion. No CLT or circular shape assumption is needed.

**Theorem (finite quadrature).** For k≥1 equally spaced rotation samples θ_j=jπ/(2k), let x=π/(4k). For every rectifiable curve with Euclidean length L₂, its mean rotated L1 length M_k satisfies
x cot x ≤ (π/4) M_k/L₂ ≤ x csc x,
and both inequalities sharp (straight segments with appropriate angles).
Proof by period π/2, write φ mod γ=δ∈[0,γ] with γ=π/(2k). The k terms sum to Σ_{j=0}^{k−1}(cos(δ+jγ)+sin(δ+jγ)) (permutation modulo quarter-turn). Summing the geometric progression gives M_k/ℓ=cos(δ−γ/2)/(k sin(γ/2)). The smallest at δ=0 or γ, largest at δ=γ/2. Multiply by π/4 to obtain the stated x cot x and x csc x. Integrate the segment-wise inequality over the curve. For k=1 this says π/4≤normalized ratio≤π/(2sqrt2), the usual L1/L2 gap. As k grows, the sharp lower and upper relative errors are −π²/(48k²)+O(k⁻⁴) and +π²/(96k²)+O(k⁻⁴). This quantifies the true directional sampling penalty for averaged lengths; it does not transfer automatically to residual entropy or compression.

For a centered digital disk D_R={(x,y)∈Z²: x²+y²≤R²} represented by square pixels, cardinal boundary edge count is exactly 4(2 floor(R)+1): every nonempty row and column is a contiguous interval and contributes two outer edges. Hence for integer R, perimeter/(2πR)=4/π+2/(πR). More generally every row/column-convex finite pixel shape has perimeter twice its number of nonempty rows plus twice its number of nonempty columns; the same count can hide arbitrary Euclidean shapes. The rotation-average identity is the way to recover the universal conversion factor for actual rectifiable boundary lengths.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/48540a9bcc6420c0fe29856e70e2a3fe09988b13 — kind-pasteur-2026-07-05-S9: checkpoint - LRCTripleWalk.lean GREEN kernel-pure registered (triple_walk via pair-walk recursion + gap_triple_rung: balanced triples min<=12B); corpus 8671 (HYP-4118)
- https://github.com/eliottcassidy2000/math/commit/4735e066ee0751ca46ddfcb0e5f4aacbedf1b427 — kind-pasteur-2026-03-20-S8: session close
- https://github.com/eliottcassidy2000/math/commit/3a11e8239e01709d82f084437d6fd83a211384c3 — mac-mini-2026-07-07-S53: close-out -- THM-650 both proofs (pair-space rank formula via adjacency+kernel, exact-arithmetic hardened; n=8 quotient-min 20 census-free via 6 forced mirror crossings + 7-odd-cycle certificate); klein-S172/kps-S72 integrated; HYP-5127
Triple-walk gap recursion, earlier session closure and both pair-space rank proofs emphasize which named quantities survive projection. The reset-chart Farey frontier likewise uses an averaged signed cost with explicit scale and does not identify it with a single native orbit step.
