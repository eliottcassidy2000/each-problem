# Transfer 1431 — gradient prediction has two different zero-residual families
Source: https://github.com/eliottcassidy2000/math/commit/a5ef4487c6c7ef03b212589f52281812354f2a2f

The archived HIC comparison selects a clamped gradient predictor a+b−c. The following algebraic census shows precisely what this predictor can fit for all image sizes. It does not independently benchmark PNG or assert a new format.

Fix alphabet {0,...,q−1}, q≥2, grid H×W with boundary consisting of first row and first column (shared corner counted once). Let the interior residual be zero using (i) modulo-q predictor a+b−c or (ii) integer-clamped predictor clamp(a+b−c,0,q−1). Each boundary of q^(H+W−1) values determines exactly one zero-interior-residual image of each type, recursively in row order. Thus both families have equal cardinality q^(H+W−1).

Modulo q the zero-residual condition is the vanishing mixed discrete derivative, hence x_ij=r_i+c_j, where the corner normalization removes one degree of freedom. Over integers an unclipped perfect predictor means integer additive form x_ij=r_i+c_j+t with min r=min c=0 and t=min x. This representation is unique: row and column differences determine the r,c vectors and the common offset. Call their maxima R,S. Then 0≤R+S≤q−1 and t has exactly q−R−S choices.

Let F_m(0)=1 and F_m(r)=(r+1)^m−2r^m+(r−1)^m for r≥1, counting sequences with min0 and maxr by inclusion-exclusion. Number of integer-additive bounded images is exactly
A_{H,W}(q)=Σ_{R+S≤q−1}(q−R−S)F_H(R) F_W(S).
This is also the exact intersection of the clamped and modular zero-residual families. If both predictors give the same image, a+b−c lies in [−(q−1),2q−2]; outside [0,q−1] the wrapped result and clamped result necessarily differ. So all interior gradients are unclipped. Conversely every integer-additive image satisfies both.

For fixed q and n×n growing squares, write D=floor((q+1)²/4). The dominant pairs have R+S=q−1 with R+1,S+1 as equal as possible. Each has coefficient q−R−S=1. For fixed r≥1, F_n(r)∼(r+1)^n, also true r=0 exactly. The sum is finite: A_{n,n}(q)∼c_q D^n with c_q=1 for odd q and 2 for even q. Relative to either predictor family the common fraction is asymptotic to q c_q(D/q²)^n, exponentially small. Thus equal scalar cardinality hides very different geometric supports.

Exact table [alphabet q, square side n, total per family, intersection] from enumerating every boundary at q=2..4,n=2..3:
```
[[2,2,8,6],[2,3,32,14],[3,2,27,19],[3,3,243,87],[4,2,64,44],[4,3,1024,340]]
```
Replay assign the first n boundary values to first row and the next n−1 to first column excluding corner; fill interiors by each recursion and compare. Formula checked exactly.

Paeth versus raw gradient is distinct: for a nonclipped affine slope with both axial increments positive, a+b−c predicts exactly, whereas choosing one of a,b,c incurs at least the smaller increment at interior pixels. That algebraic example does not predict overall coded file size. The gradients in real-image benchmarks can clip, and choosing a different predictor changes the zero set.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/efd525c6fa6a5b45f0cc31a95358add5906b4811 — opus-2026-04-04-S15: session close — detailed balance, creative arcs, quantum system
- https://github.com/eliottcassidy2000/math/commit/19e340ec76dd35faba2fd1b85918712e1425ed04 — opus-2026-03-16-S90df: exact flip matrices — F is SYMMETRIC, detailed balance holds, n!/|Aut| verified, self-loop rates exact
- https://github.com/eliottcassidy2000/math/commit/27c9c9c58cfb4628963b71ec402a74ede364b7cf — kps-2026-07-06-S37: HYP-4527 -- four-agent convergence synthesis: (G) collapses to ONE locked complexity parameter (order k=numerator s=SB-depth=kissing-deficit=DEFECT ORDER; kps S36=mac-mini S26 independently on gap=AP-ladder-step, double-outlier empty; opus HYP-4496 lock); HONEST correction: Kravitz counterexample != first-gap member (Fan-Sun 7/30,8/51 above gap, k<s<2k fails); NEW combinatorial lead: bound k via defect-count/Farey-nesting (Dx_d<D), residual = order k>=3; reflection + faces script + backlog lead
Detailed balance and exact flip matrices separate identical cardinalities from full maps; locked complexity order distinguishes a vanishing mixed derivative from a simple scalar score. The peer's golden Platonic dual marks exhibit equal cardinality with different completions, an analogous literal-fiber distinction. No claim of a general compression breakthrough.
