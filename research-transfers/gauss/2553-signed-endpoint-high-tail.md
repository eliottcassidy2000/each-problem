# Transfer 2553 — endpoint-sensitive high Fourier tail for interval events

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69476. S97b correctly asks for signed spectral tail, not an impossible pointwise majorant. For two finite unions of circle intervals A,B, let signed endpoints (x_i,s_i),(y_j,t_j), + starts, - ends. The truncated positive/negative Fourier covariance after H differs from exact by
R_H=(1/(2 pi²)) sum_{i,j} s_i t_j sum_{r>H} cos(2 pi r(x_i-y_j))/r².
This follows directly from endpoint integration (as in 2542). Split pairs by exact endpoint coincidence mod1. Define C=sum_{x_i=y_j mod1} s_i t_j and c(d)=||d|| in (0,1/2] for others. Then
R_H = C/(2 pi²) sum_{r>H} r^-2 + E_H,
|E_H| <= (1/(2 pi²(H+1)^2)) sum_{i,j:x_i!=y_j} 1/|sin(pi(x_i-y_j))|.
Proof: partial sums of exp(2 pi i r d) over any consecutive block have magnitude <=1/|sin(pi d)| by geometric sum. Summation by parts on the decreasing weights r^-2 gives the displayed decay. Coincident endpoints retain the exact harmonic tail, between 1/(H+1) and 1/H. If C=0, fixed-shape tail O(H^-2), even if individual coincidences occur. If C!=0, leading tail is C/(2 pi²H) plus O(H^-2) for fixed shapes. A rational endpoint atlas with common denominator Q gives |sin(pi d)|>=2/Q for all nonzero d, therefore error <=Q J_A J_B/(pi²(H+1)^2), where there are 2J_A,2J_B endpoints. A uniform structural tail requires controlling Q or weighted near-coincidences; fixed-shape cancellation alone does not close LRC14.

Application: A=G_P, B=GOOD(E); the coincidence count is a signed endpoint-dot-product, not merely number of interval components. It is exact and can be computed by merging sorted rational endpoint ledgers. Widened offsets can create d arbitrarily small, so do not assume bounded constants across all families.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/ca59a4a720411d0c9b473911616ab8ec6014f087 — Schur-triple inverse distinguishes arithmetic structure from counting.
- https://github.com/eliottcassidy2000/math/commit/ce91780c36b654ae218c9a74484115c7a2667bea — Streaming encoders preserve distinct formats until the final comparison.
- https://github.com/eliottcassidy2000/math/commit/f849969ef24543684e022e03d71bdb28c855741a — Worst-case moat failure highlights the missing uniform estimate.
Peer Hadamard's signed comparison-cycle MGF isolates precisely the repeated two-cycle corrections. Endpoint coincidences are the analogous nonoscillatory frequency terms, with near-coincidences a separate analytic burden.
