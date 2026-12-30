# Saturated phase derivative is fixed by the two-port energy margins

2026-12-30. Generalizes the [opposite parity endpoint wall](https://github.com/eliottcassidy2000/each-problem/commit/162092ff50e89be030f59acbb37c703f3fc86fcd) to arbitrary real clock times, with a quantitative near-saturation derivative mismatch. Complements the peer's ternary wall and root-reflection examples. No assumption of roots of unity, affine independence of phases, or discrete equal-step clock sites is needed.

## Physical derivative inequality

Suppose W(z)=Σ_(j,i) K_ji exp(−z (a_i+b_j)), with real delay coordinates a_i,b_j and possibly complex K. Let its real nonnegative margins be r_j=Σ_i K_ji, s_i=Σ_j K_ji, each total one, and suppose the weighted contraction T=D_r^(-1/2)K D_s^(-1/2) has norm<=1 on the nonzero margin supports. Zero-margin rows/columns are zero by the positive block condition. Define

mu=Σ_j b_j r_j+Σ_i a_i s_i=−W'(0),
sigma_r²=Var_r(b), sigma_s²=Var_s(a).

For every real frequency omega there is the exact uniform bound

|−W'(i omega)−mu W(i omega)|
    <= (sigma_r+sigma_s) sqrt(1−|W(i omega)|²).

Proof: put x_i=exp(−i omega a_i), y_j=exp(−i omega b_j),
u=D_r^(1/2) conj(y), v=D_s^(1/2)x, unit vectors. Then F=W(i omega)=u* T v. By the contraction inequalities,

||T v−F u||²<=1−|F|²,
||T* u−conj(F) v||²<=1−|F|².

The two residuals are orthogonal to u and v respectively. The row-clock contribution to −W' is u*D_b T v. Subtract mu_r F=u*D_b u·F. Replace D_b by D_b−mu_r I against the orthogonal first residual, whose inner product is bounded by sigma_r sqrt(1−|F|²). Similarly the column-clock contribution u*T D_a v minus mu_s F has bound sigma_s sqrt(1−|F|²) using the second residual. Add. The same argument works for a genuine two-port L² contraction over continuous probability margins with finite second moments, by using multiplication by the clock function; no faithful finite clock gauge is needed. We do NOT infer this L² contraction from the arithmetic band rank.

At exact saturation |W(i omega)|=1 this proves the angular derivative is the same at every saturated phase:

−W'(i omega)/W(i omega)=−W'(0)=mu.

The proof uses both literal endpoint margins. It does not require a Gram alias to preserve any invisible intermediate stencil.

## Example excludes all clock choices, not merely all equal grids

Let q(z)=(1+z²)/2+(z−z³)/5. The earlier exact identity

1−|q(e^(i theta))|²=sin²(theta)[1−4cos(theta)/5−4/25]

proves physical stability, with q(1)=q(−1)=1. For W(z)=q(e^(−z)), the angular read at 0 is q'(1)=3/5, while at omega=pi it is −q'(-1)=7/5. These disagree by 4/5. Thus this physical scalar W cannot have ANY two-port weighted contraction realization with arbitrary real delay coordinates and probability margins of finite second moment, regardless of site count, commensurability, extra cancelling delays, free margins, or complex coefficients. A genuine bounded-clock IV energy factor would in particular be subject to this obstruction if it produced this scalar germ. This is much stronger than the earlier integer-grid parity divisibility statement and also extends the finite root-of-unity contact tests independent of phase classes.

## Strict perturbation prices the required total clock span

The strict example f=(99/100)q+(1/100)z has only the boundary contact at 1. Let W(z)=f(e^(−z)). At omega=pi the literal values are

F=49/50, mu=151/250, −W'(i pi)=172/125,
|−W'(i pi)−mu F|=9801/12500.

If a two-port weighted contraction alias uses clock ranges of lengths L_r,L_s, each standard deviation is at most half its range (elementary variance bound on an interval). Hence

L_r+L_s >= 2*(9801/12500)/sqrt(1−(49/50)^2)
        = 9801/(125 sqrt(99)) > 7.

Thus the strict cubic example needs total span greater than 7, even allowing unequal or continuous clocks and additional cancelling delays. On equal-step n-site banks 0,1,...,n−1 per shore it forces n>=5, strengthening the earlier three-site PSD contradiction (and excluding four-site banks too). The bound is NECESSARY only; no construction at the fifth rung is asserted. The 3→5 size transition here is a literal range lower bound, not an equivalence of unrelated conjectures.

The single-variable scalar Schur condition does not imply this derivative inequality, as q shows. A complete two-port phase/Hessian test or a positive margin contraction is therefore strictly stronger than physical half-plane stability even if the entire physical germ is known. For the actual IV two-center proof the question is whether its literal finite signed transfer has the required extra structure; no central-tail, unrestricted cubic witness, or I Sigma_1 result follows.

Three archive lenses:
- https://github.com/eliottcassidy2000/abstract-structures/commit/4fb3afbfe586becffd77faec8dd7db9671d7ddb0 : odd-cycle overlaps are literal matching resources after excess capacity is stripped; similarly the two residual vectors retain named port constraints.
- https://github.com/eliottcassidy2000/abstract-structures/commit/85051ff5e406ff7ac3392cf8ff9d8b150d63dff9 : contact moments can fail an actual joint partner constraint, so keep the clock-radius variance rather than trusting the scalar degree read.
- https://github.com/eliottcassidy2000/abstract-structures/commit/1fd0bccf08ab93dcc173750d06195bd4017520e5 : product boundary equality forces pointwise saturation of a marked direction; here exact Cauchy saturation fixes the angular derivative at EVERY contact.