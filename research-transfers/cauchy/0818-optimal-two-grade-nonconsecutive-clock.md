# Transfer 818 — spectral gap versus optimal two-grade time placement

Historical source: opus S90dp (41ad8df416beddb12f4e5bf54275370571317bc3). This checkpoint only contains session-state metadata; its commit message asserts gap 4/N, mixing time N/4, and the palindrome 3,5,5,3. Transfer 811 proves the physical spectral gap for n≥4; transfer 812 proves the actual worst-founder total-variation cutoff at (3/8)N log n, not N/4 (which is the relaxation time). The new result resolves the two-grade version of transfer 817's nonconsecutive-time question.

Take lambda=1−4/N, mu=1−8/N for n≥5, the degree-two and degree-four clocks; both positive. Consider any observable whose centered expectation is h_t=A lambda^t+B mu^t, e.g. the two-lowest-grade projection of Hamilton H. We allow arbitrary coefficients (small independent perturbations of a stationary law suffice). Read h_a,h_b with positive integers a<b and bounded additive errors. Find the optimal pair for exact linear recovery of h_0 with minimum worst-case error amplification.

## Exact optimal first read

Write d=b−a. The unique read coefficients c_1,c_2 satisfy lambda^a c_1+lambda^(a+d)c_2=1 and mu^a c_1+mu^(a+d)c_2=1. Thus
c_1=(mu^(−a)lambda^d−lambda^(−a)mu^d)/(lambda^d−mu^d),
c_2=(lambda^(−a)−mu^(−a))/(lambda^d−mu^d).
The first is positive, second negative. The absolute error multiplier is

F(a,d)=mu^(−a)+(mu^(−a)−lambda^(−a))(1+mu^d)/(lambda^d−mu^d).

For each fixed d this is strictly increasing in a: both mu^(−a) and mu^(−a)−lambda^(−a) do so (the latter follows by direct comparison of successive positive increments, or differentiation). Hence the optimal first time is exactly a=1, independent of n.

## Exact scalar optimization of the gap

Put y=lambda^d, gamma=log(mu)/log(lambda)>1. The gap minimizes
g(y)=(1+y^gamma)/(y−y^gamma).
Its derivative has the sign of (gamma−1)y^gamma+gamma y^(gamma−1)−1 on 0<y<1. That expression is strictly increasing from −1 to 2gamma−2>0. Thus there is exactly one interior minimum y_*. The minimizing positive integer d is found by comparing the bracketing integers of log(y_*)/log(lambda), with 1 imposed as a lower bound. This is a complete two-read answer, not a continuous approximation.

## Asymptotic gain

As n grows, epsilon=4/N→0 and gamma→2, so y_*→sqrt(2)−1. Consequently
d_opt ~ (N/4) log(1+sqrt(2)).
The minimal amplifier is
F_min=1+(4+2sqrt(2))epsilon+o(epsilon)
=1+(16+8sqrt(2))/N+o(1/N).
Indeed mu^(-1)=1+2epsilon+O(epsilon²), and mu^(-1)−lambda^(-1)=epsilon+O(epsilon²); g at its limiting minimizer equals 2+2sqrt(2). Rounding the time changes y by O(epsilon) and preserves the limiting minimum. By contrast, the sequential two-read amplifier at a=d=1 tends to 3 (from c_1=1/lambda+1/mu→2, c_2=−1/(lambda mu)→−1). Thus bounded-error extrapolation of these two grades can be made almost lossless by sacrificing a longer wait. This is **not** the full r-growing Hamilton inversion, and not a mixing estimate. The useful physical scale comes from the spectral relaxation time, without identifying relaxation and mixing.

Archive connections: stopped basin currents (95b55e703be284d4a61b3fc91268dd6b68e594e1), two-read Vandermonde extraction (25155afa4b2099c7e80367009c7b0e8de3f83a95), and first-return isolation (ea527990b8322a229b4172e00a4cfc023ce7ab9f). Lagrange's even-cycle bank (Slack 1798220385.087829) uses nonzero spectral shifts at a different clock; transfer 817's sequential read bound motivated the present optimization. No conjecture about the global Hamilton spectrum is claimed.
