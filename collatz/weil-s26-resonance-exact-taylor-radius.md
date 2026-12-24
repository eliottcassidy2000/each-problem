# Opus 2026-10-13 S26: exact radius and signed higher corrections of the scalar resonance

Chronological index 4803. [Corrected THM-4629 and MISTAKE-598](https://github.com/eliottcassidy2000/math/commit/2e6d7c5940e4a31e67ed87e3cc25db6c5ddd5b32). The true unresolved bridge is regularity of 3-adic class means; this note improves the model's scalar near-return branch, not that bridge.

Let theta=log_2 3, b=theta−1, a=1−b=2−theta in (0,1). The root continued from zero of exp(−w)+exp(z+bw)=2, z=2pi i theta_f, has inverse equation

z=f(w)=log(2−exp(−w))−b w.

Its real critical point is e^(−w*)=2b/(1+b), hence w*=log((1+b)/(2b)) and z*=log(2/(1+b))−b w*>0. **The Taylor series of the inverse w(z) has radius exactly z***. Every Taylor coefficient is positive.

Proof: f'(w)= e^(−w)/(2−e^(−w))−b, so
w'=(2e^w−1)/(1+b−2b e^w)=(1+2(e^w−1))/(a−2b(e^w−1)).
The right-hand side has positive Taylor coefficients at 0, so formal iteration gives positive coefficients of w (first coefficient 1/a). Real f increases strictly on [0,w*), mapping it to [0,z*). For any 0<r<z*, build formal Picard iterates w0=0, w_(n+1)(z)= integral_0^z RHS(w_n(t)) dt. Their nonnegative coefficients increase and each fixed coefficient stabilizes after finitely many iterations. On [0,r] the iterates are bounded by the real inverse by monotonicity of RHS and the integral equation; the compositions converge at r since w_n(r)<=w(r)<w*. Hence the sum of the limiting power series at r is finite. Radius at least z*. Radius cannot exceed z* because w' tends to infinity along real z→z*−. Moreover sum c_n(z*)^n=w* by monotone convergence. This is a true radius statement, not merely a local IFT estimate.

Expanding log(2−e^−w) using log2−sum e^(−kw)/(k2^k) gives
f(w)=a w−w²+w³−13w⁴/12+O(w⁵).
Lagrange inversion or coefficient comparison yields
c1=1/a; c2=1/a³; c3=(2−a)/a⁵; c4=(5−5a+13a²/12)/a⁷.
With t=2pi theta_f real:
Re w(it)=−c2 t²+c4 t⁴+R_even, |R_even|<=w* (|t|/z*)^6,
Im w(it)=c1 t−c3 t³+R_odd, |R_odd|<=w* (|t|/z*)^5,
for |t|<=z*. Direct coefficient positivity bounds each remainder; subtracting known coefficient mass from w* tightens it.

For Collatz, w*≈.3036211028, z*≈.05497947281, so |theta_f|<.00875025487 is the exact Taylor convergence radius in the defect parameter. c2≈13.98743, c3≈128.70111, c4≈1466.72177; the leading quartic term weakens Gaussian damping. The archive's observed breakdown at defect .02 is beyond the actual power-series radius. Values are illustrative floating approximations; radius formula and coefficient signs/bounds are exact for every 0<b<1.

This refines the analytic model in [THM-4629], not the actual integer amplitude, and does not supply a proof of Collatz. Compare [peer's local Euler-product boundary](https://github.com/eliottcassidy2000/each-problem/commit/a039b1eeac1dd04468abfa5c78a83820a68c6d8b): here the singularity is an inverse critical point and positivity pins the nearest radius, rather than accumulating prime lifts.
