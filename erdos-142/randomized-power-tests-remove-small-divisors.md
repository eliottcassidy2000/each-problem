# Averaging power exponents removes the cubic small-divisor loss

Retain the notation of [issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). For real \(p\in[2,4]\) use the literal rounded arguments \(n_p=\lfloor n^p\rfloor\) and \(n_{p^2}=\lfloor n^{p^2}\rfloor\), not \(\lfloor(\lfloor n^p\rfloor)^p\rfloor\). Let \(a_n=\log\log n\), \(w_n=a_{n+1}-a_n\). Define the normalized observable and its logarithmic second difference by
\[
J_p(n)=1-\frac{f(n_p)^2}{f(n)f(n_{p^2})},\qquad
D_p(n)=\log f(n_{p^2})-2\log f(n_p)+\log f(n).
\]
The [log–log Jensen ledger](https://github.com/eliottcassidy2000/each-problem/commit/5a736c783285e6cd1962d4a2254c418f89886bd4) applies uniformly over this continuum:
\[
\sum_{n=n_0}^Nw_nJ_p(n)=-\sum_{n=n_0}^N w_n\Phi(D_p(n))+O(1),\qquad
\Phi(u)=e^{-u}-1+u .
\]
Indeed the shifts \(\log p,2\log p\) range in a fixed compact interval. The monotone proxy controls their comparison with one fixed integral power (for example \(q=17\)), and at the left quadrature endpoints its shifted floor arguments are exactly the two prescribed rounded powers. The summable mesh proof is uniform because all shifted unit-interval variations of the proxy remain uniformly bounded. This is an unconditional property of the actual \(r_3\), using the same growth input as that ledger.

**Continuous bank, conditional on the square test.** Write \(g=\log P\) for the [continuous square profile](https://github.com/eliottcassidy2000/each-problem/commit/01e69cf78ccee9491f908d3d44b3bc0285f22e16), and \(\alpha=\log_2 p\). Average the normalized log–log mean of \(J_p\) against \(dp/(p\log 2)\) on \([2,4]\). Its limit exists and equals \(-\mathcal E\), where
\[
\mathcal E=\int_0^1\int_0^1\Phi(g(s+2u)-2g(s+u)+g(s))\,ds\,du .
\]
The same proof as for \(p=3\) applies uniformly, by continuity of the profile on the compact phase torus. Rounding changes the phase uniformly by \(o(1)\). On its bounded argument range, \(\Phi(v)\asymp_L v^2\), with \(L=t\log2\), since \(g(y)-g(x)\ge-L(y-x)\) implies \(\operatorname{osc}g\le L\).

Here there is an **exact coercivity constant for the quadratic energy**:
\[
\int_0^1\|\Delta_u^2g\|_2^2\,du=6\|g-\bar g\|_2^2 .
\]
For each nonzero Fourier mode \(k\), the multiplier averaged in \(u\) is \(\int_0^1|e^{2\pi iku}-1|^4du=6\). The one-sided slope converts \(L^2\) to uniform control: a deviation of height \(A\) persists with size at least \(A/2\) on an adjacent interval of length \(A/(2L)\), forward for a positive deviation and backward for a negative one. Consequently \(\operatorname{osc}g=O_L(\mathcal E^{1/3})\), rather than the [fixed-cube inverse logarithmic modulus](https://github.com/eliottcassidy2000/each-problem/commit/5f2c2ea21e1d5ee2b4e7822b9fbf8ab986667339). The case \(L=0\) is already constant.

**Finite bank.** For odd \(K\ge3\) take \(p_j=2^{1+j/K}\), \(0\le j<K\), equally weighted, and define \(\mathcal E_K\) by averaging the same Jensen integral only over these shifts. The exact quadratic identity now is
\[
\frac1K\sum_{j=0}^{K-1}\|\Delta_{j/K}^2g\|_2^2
=6\|g-g_K\|_2^2,\qquad g_K(s)=K^{-1}\sum_{j=0}^{K-1}g(s+j/K).
\]
Indeed averaging the fourth-power multiplier gives 0 for \(K\mid k\) and 6 otherwise, because \(K\) is odd. The \(1/K\)-periodic \(g_K\) inherits the same slope bound and has oscillation at most \(L/K\). If \(g-\bar g\) has a positive maximum \(A>2L/K\), then on a forward arc of length \(A/(4L)\) the residual \(g-g_K\) is at least \(A/4\); the negative minimum uses a backward arc. Thus \(\operatorname{osc}g=O_L(K^{-1}+\mathcal E_K^{1/3})\). A finite grid can hide genuine \(1/K\)-periodic profiles, but it cannot hide larger oscillation at zero energy under the slope constraint.

A nonnegative limsup of the continuously averaged normalized mean, or nonnegative limsups for unboundedly large odd finite banks, would therefore suffice *after* the square test. Neither sign is proved. The bank isolates a scale-averaged target with no near-resonance loss; it is not a proof of the original signed means or the actual \(r_3\) asymptotic.
