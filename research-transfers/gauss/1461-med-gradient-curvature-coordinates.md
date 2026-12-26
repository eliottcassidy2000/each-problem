# Transfer 1461 — Exact MED residual in gradient/curvature coordinates
Source: https://github.com/eliottcassidy2000/math/commit/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff

The archive observes scan selection often matters less once MED is used. This has a literal two-gradient and one-curvature law.

**Theorem.** For target X, left A, upper B, upper-left C, put h=X−A,v=X−B,m=X−A−B+C. Then the unrounded MED residual equals
r=median(h,v,m)=clip(m,min(h,v),max(h,v)).
Proof the MED predictor is median(A,B,A+B−C), and subtracting all arguments from X reverses their order without changing the median. This is also the exact formula over integer input before reduction mod q. In particular residual zero iff among (h,v,m) at least two are nonpositive and at least two are nonnegative (counting zero in both). When h v≤0 and m lies in [min(h,v),max(h,v)], the residual is exactly the discrete mixed second difference, not the gradient magnitude. If h,v have the same strict sign, even a vanishing mixed difference cannot yield a zero residual.

On an affine plane f(x,y)=ax+by+c, m=0 and h=a,v=b. Thus in a raster MED chart the residual is 0 if ab≤0 and sign(a) min(|a|,|b|) otherwise. Reverse one coordinate and the sign of one derivative flips. For any affine plane two of the four corner orientations (all four if ab=0) therefore have identically zero interior residuals. This is an exact directional benefit with only a single orientation bit for a prescribed traversal family, not a claim about entropy of arbitrary images. Encode each boundary in its actual scan order; the result doesn't claim zero boundary cost.

Even more, for additive separable images f(x,y)=g(x)+h(y), m identically zero, so the zero residual indicator in a chart is the sign-opposition indicator of the two one-dimensional increments. Reversing a single coordinate toggles every nonzero-product sign, paired at the same cell of the grid. Consequently the best of two orientations has at most half the nonzero interior residuals among cells where both increments are nonzero. The arithmetic signs, not global scan angle, supply the exact count. At a zero increment MED predicts exactly in both charts. This bound counts zeros, not final byte lengths.

Exact replay all 17^4=83,521 quartets X,A,B,C in [−8,8] confirms the median identity by direct clipping. No empirical image test needed for proof.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5ceb7ff8d2d9b44b9e7131cff88b3aa94fcbcc88 — kind-pasteur-2026-03-21-S18g: The +1 Identity — moonshine and tournaments share the cusp quantum
- https://github.com/eliottcassidy2000/math/commit/1491667fa51571718c4e936d984a7fa166d788e4 — boxeph-2026-07-16-S52: close-out -- the diagonal-dominance conjecture (88% destructive interference measured; the sharp signed target named) + 2-page sequence to n=17 (half-law vs 3/8-law; n=9 = their crossing) + HYP-7109
- https://github.com/eliottcassidy2000/math/commit/67497c82156505ef82e83b69697af5fa6f52439e — opus-2026-03-25-S350b: session close — TIC Live demo
The +1 arithmetic identity motivates keeping mixed finite differences; the diagonal-dominance counterexample emphasizes the signed term; the live codec demo keeps actual loss measurements distinct. The corrected high-cut rail is another example where parity sign, rather than scalar magnitude, selects the allowed transition.
