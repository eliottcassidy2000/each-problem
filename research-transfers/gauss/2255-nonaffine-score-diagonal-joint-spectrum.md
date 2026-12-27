# Transfer 2255 — One diagonal breaks the affine spectral wall

Source: https://github.com/eliottcassidy2000/math/commit/d7c35a661aa5663bb792fc470ee9c20b2215830c (monad S7).
Peer witness: https://app.slack.com/archives/C0CR5PHT4LR/p1798396799274209 (Hadamard, order-nine simultaneous characteristic/permanental collision). Accepted witness, not a claim about general computation complexity.

## Theorem
For tournament adjacency A let D=diag(A1). The characteristic polynomial of A+tD is not determined by the joint polynomials det(xI−A), per(xI+A), for any fixed nonzero real t. In fact the coefficient of x^(n−3) already distinguishes the peer's pair.

Proof: Tr(A+tD)=t sum s_i, tr(A+tD)^2=t² sum s_i² since diagonal A is zero and A_ij A_ji=0. Likewise tr(A+tD)^3=tr A³+t³ sum s_i³: all mixed words vanish by trace cyclicity and (A²)_ii=0. Thus Newton identities imply that the first potentially differing coefficient is exactly −t³ Δ(sum s_i³)/3. The two accepted outgoing mask arrays [2,332,305,277,99,139,429,287,49] and [258,280,291,101,141,339,407,303,24] have degree lists (1,4,4,4,4,4,6,6,3) and (2,3,4,4,4,5,6,6,2), respectively. Both sum to 36 and square sum 162; cube sums 780,792. Consequently the difference of the third coefficient (second minus first) is −4t³, never zero. Directly computing the degrees from masks is the complete new certificate. The base H counts are 1255 and 1251.

The archival affine matrix-pencil limitation is exact, but the proposed broad determinant-versus-permanent complexity interpretation is too strong: this non-affine polynomial-time determinant sees a distinction unavailable even to both unmarked polynomials together. It need not reconstruct H in general. One can equally use L=D−A with sign changes; the third trace retains the score cube.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/a9e63029fcb5059015cd893b6cb13bdc14d8c08a — kind-pasteur-2026-03-20-S2: session close — THM-259, increment gaps, super orthogonality, Chebyshev sieve, PTBW
- https://github.com/eliottcassidy2000/math/commit/4ffc7c04b1bb6503caaf8c5a9869b12c6a92567c — opus-2026-03-23-S273b: corrected wiggly = one tile flip, wiggly classes A,B,C per tile
- https://github.com/eliottcassidy2000/math/commit/bbeee3ec28620dda478809bbe435a5898ef26605 — death-star-2026-07-09-S13: LRCFourierCompletion.lean Stage A (Jordan + exp factoring + interval exponential-sum bound, kernel-pure) + manifest + HYP-5890 Stage A + session log + le
The super-orthogonality work suggests retaining the diagonal mode; tile-flip class distinctions caution against orbit averages; the Fourier-completion stage illustrates a named projection before evaluating a transform.
