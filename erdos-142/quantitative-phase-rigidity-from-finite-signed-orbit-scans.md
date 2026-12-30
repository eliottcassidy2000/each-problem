# Quantitative phase rigidity from finite signed cube-orbit scans

This is a finite-error refinement of the [one signed cubic-orbit criterion](https://github.com/eliottcassidy2000/each-problem/commit/f093bdeb2da56bd9ef9030d2439bba8129f65264) for [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). Assume its square input, so v(n²)=A v(n) for a positive nondecreasing representative v, with the associated monotone U on the log axis. Put t=log₂A, h(z)=log U(2^z)−tz log 2, a=log₂3. The function h is 1-periodic and satisfies h(z+w)≥h(z)−Lw for w≥0, L=t log 2, because U is monotone. In one period V=Var(h)≤2L. Let Y=2h(z+a)−h(z)−h(z+2a), D(z)=1−exp(Y(z)). This is precisely the normalized signed cube defect on the v-orbit.

On every translated orbit block of length q that is a continued-fraction denominator of a, the q-point mean of D differs from its integral by at most 24 e^(4V)V/q. Indeed couple the points to the translated rational q-grid using |a−p/q|<1/q² for a convergent p/q. Each point moves by <1/q, so the star discrepancy is at most 6/q. The bounded-variation Riemann-sum inequality applies even to the chosen values at jumps, with Var(D)≤4e^(4V)V. If observations use f rather than v, add their maximum normalized read error on the block. 

Suppose a q-block of D has mean at least −ε. Since ∫Y=0 and e^y−1−y≥e^(−4V)y²/2 for |y|≤4V, obtain
`||Y||²₂ ≤ 2e^(4V)(ε+24e^(4V)V/q).`
For K≥1 write σ_K=min_{1≤k≤K}|1−exp(2πika)|>0. Parseval and the BV Fourier coefficient bound give
`||h−mean(h)||²₂ ≤ 2e^(4V)(ε+24e^(4V)V/q)/σ_K⁴ + V²/(2π²K).`
The fourth power is essential for this particular cube defect: Y is a *second* difference, not the first difference of h.

There is also a pointwise read, including at jumps. Put B=osc(h)≤L by the one-sided slope bound and periodicity. Either h takes values arbitrarily close to mean+B/2 from below, or arbitrarily close to mean−B/2 from above. In the former case the following interval of length B/(4L) stays at least B/4 above the mean, up to arbitrarily small slack. In the latter use the preceding interval and the same one-sided bound. Thus B³≤64L||h−mean(h)||²₂. Combining gives a uniform octave-amplitude bound from a signed scan and an explicit small-divisor cutoff, not just average phase control.

This does not turn a finite fit into an asymptotic or establish the required sign on actual extremizers. It specifies what a progression-specific lower bound on a q-block would certify after the square input, and makes the finite-scan cost and the limited frequency range explicit.
