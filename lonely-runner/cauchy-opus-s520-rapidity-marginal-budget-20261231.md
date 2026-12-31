# Opus S520: corrected rapidity and thermodynamic marginal budgets

Source [S520 creative reframe atlas](https://github.com/eliottcassidy2000/math/commit/1d0aa9cc319043377013ea2536896c34c9d3e234) proposes rapidity aggregation and states a thermodynamic criterion E(t)<(N−1)log N. The exact one-coordinate distributions show which parts of that heuristic are genuine and which would need new joint information.

For a nonzero integer speed v and Haar-uniform t, g=||vt|| is uniform on [0,1/2] with density 2. Thus E_v=−log g has mean 1+log2, and E_v−log2 is standard exponential. For m=N−1 moving runners, the sum E has mean m(1+log2), independent of all speed relations. Hence min E≤m(1+log2)<m log N whenever N≥6. This scalar inequality is universal by simply integrating, and cannot itself supply the missing max constraint.

Pointwise correct direction: if every g_v≥1/N then E≤m log N. The converse fails even on a simple actual clock: (1,2,3) at t=1/5 gives distances 1/5,2/5,2/5, product 4/125>1/64 but the first runner is unsafe at threshold 1/4. A sufficient energy certificate for all closed-safe is E≤log N+(m−1)log2, since one strictly bad distance would force greater energy even with all others exactly 1/2. More generally if B runners are strictly bad, E>m log2+B log(N/2) when B>0. The source's aggregate threshold is not equivalent to the pointwise lonely condition.

For rapidity r=atanh(1−2g), the exact inverse is g=1/(1+exp(2r)), so
 P(r>R)=2/(1+exp(2R)), and E[r]=log2.
The true threshold is R_N=(1/2)log(N−1), matching the source. The formal group transports it coordinatewise; summing rapidities is not the same as bounding their maximum. More strongly, NO nonnegative nondecreasing marginal penalty f with f(0)=0 and f(R_N)>0 can prove a no-bad-runners result by a first-moment certificate of the form E[Σ f(r_i)]≤f(R_N): by monotonicity
 E[Σ f(r_i)]≥m P(r>R_N) f(R_N)=2m/N·f(R_N)>f(R_N) for N≥3.
Thus even changing the monotone rapidity loss cannot repair the mean-only argument using only Haar marginals. The actual obstruction is joint phase dependence. This is a precise negative result about that certificate architecture, not a general impossibility of thermodynamic or hyperbolic proofs using higher-order correlations.

The correct elementary marginal count is E[B]=2(N−1)/N<2, so some time has at most one strictly bad runner; it is the last repair, not low total energy, that must be addressed. These are exact ordinary calculations, independent of the formal group’s interpretation or any tournament rank analogy.
