# Quantitative positive-level regularity of the survival Fourier phase

Use [Plasma's surviving-word Fourier phase law and factorization](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_sharp.tex#L670-L1100), with fixed admissible c and r. Set
```
F(v)=|G(v)|^2=A(v) B(v),   A(v)=|S(u(v))|^2,   B(v)=|E(v)|^2.
```
A is nonconstant real analytic on a neighborhood of [0,1]; the source proves B is bounded and its variation is purely atomic. The jumps of F have lengths O((1+m)^(-3/2)) at the named phases v_m. Let R be the greatest order of a zero of A' on [0,1], or R=0 if there are no zeros. For every tau>0 and interval I of width h<=1 in [tau,infinity), the pushforward law nu of F satisfies
```
nu(I) <= C_tau h^beta,   beta=1/(3(R+1)).
```
This is a positive-level statement, leaving a possible atom at zero untouched. It does not assert that the exponent is sharp.

## Cut into derivative-sign sectors and account for the jumps

There are finitely many sectors on which A' has constant sign. Since B is nonnegative, the absolutely continuous derivative F'=A' B has that sign there. There is no Cantor part: the variation of B is dominated by a purely atomic measure and multiplication by smooth A adds only an absolutely continuous part. For the primitive Phi_I(y)=Leb(I intersect (-infinity,y]), the BV chain rule on each sector gives the integral of 1_I(F) F' as the difference of endpoint values of Phi_I(F), minus the signed jumps of Phi_I(F). One can use smooth primitive approximants from inside I and then monotone convergence; the source already proves the positive-level pushforward has no atoms, so endpoints do not affect the result. Taking absolute values sector-wise gives
```
int 1_I(F(v)) |F'(v)| dv
 <= O(h) + sum_m min(h, |Delta F(v_m)|)
 = O(h^(1/3)).
```
The last estimate is the same short-interval accounting as for the [unsigned phase density](https://github.com/eliottcassidy2000/each-problem/commit/f32734a3f18876c17cb635408bb8d151d9a182fa): split the series at h^(-2/3). The use of derivative sign before summing is essential.

Outside a delta-neighborhood of the finite zero set of A', analyticity gives |A'|>=c delta^R. If F is in I then B>=tau/max A. The complement therefore has phase mass at most O_tau(h^(1/3) delta^(-R)); the deleted phase neighborhoods cost O(delta). Choose delta=h^(1/(3(R+1))), or use the uniform derivative lower bound when R=0.

## Consequences for the empirical law

If D_N is the phase rotation discrepancy, the empirical law of |g_n|^2 is at W_1 distance O(D_N+N^(-1/2)) from nu: F is BV, so compose with a 1-Lipschitz test and use the source approximation. Smoothing thresholds as in the unsigned phase estimate then gives CDF error O_tau((D_N+N^(-1/2))^(beta/(beta+1))) uniformly for thresholds at least tau. For the source's certified multiplier-five nonvanishing cases this applies uniformly to all thresholds, by taking tau less than half the known positive squared minimum and using the same threshold smoothing near that gap. For general multipliers there is no conclusion at zero. The exact-carry [bounded smoothing comparison](https://github.com/eliottcassidy2000/each-problem/commit/81dfb409e5d8eb51559bd5d1a7411b0368b5f540) similarly distinguishes a coarse smoothing bound from a point atom; it is a parallel, not used for the proof.
