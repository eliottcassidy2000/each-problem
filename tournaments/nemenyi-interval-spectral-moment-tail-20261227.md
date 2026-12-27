# Transfer 612 — Opus S66: exact spectral moment tail

Source: [S66 output](https://github.com/eliottcassidy2000/math/blob/48e850df2e4ddb0a397332bde30510b2e6e646fa/05-knowledge/results/rmt_free_probability.out). Its top-pair estimate misses a nonvanishing tail, even at moment two. Trace counts closed walks, not simple cycles.

For n=2m+1, the interval adjacency nontrivial eigenvalues have absolute values
`r_j = 1/(2 sin(pi(2j-1)/(2n)))`, j=1,...,m, each twice. This follows from the geometric series; frequencies of odd parity give cotangent imaginary parts, even parity give tangent, and pairing gives the listed odd indices. Define M_q = (2/(n-1)) sum r_j^q.

For fixed q>1, dominated convergence gives
`M_q / n^(q-1) -> 2 (1-2^(-q)) zeta(q)/pi^q`.
Indeed (r_j/n)^q -> (pi(2j-1))^-q and sin x >= 2x/pi on [0,pi/2] supplies an absolutely summable bound. For q=1, subtract 1/x from csc x; the difference is bounded on [0,pi/2], hence M_1 = (log n)/pi + O(1). For 0<q<1, integrable Riemann sums give M_q -> (2/pi) integral_0^(pi/2) (2sin x)^(-q) dx. The q=2 constant is 1/4, not 2/pi^2; exact M_2=(n+1)/4 by Parseval. The largest conjugate pair accounts asymptotically for only 8/pi^2 of M_2.

For n prime 3 mod 4, Paley's nontrivial radii are all R=sqrt(n+1)/2. Consequently M_q(I)/M_q(P) ~ 2^(q+1)(1-2^-q)zeta(q)n^(q/2-1)/pi^q for q>1; equality at q=2, exact Jensen ordering on either side of two. The radial Wasserstein distance squared to the Paley point mass is exactly 2R^2-2R M_1, hence (n+1)/2 - sqrt(n+1) log(n)/pi + O(sqrt n). This is radial transport, not complex-plane transport.

The phase-reduced spectrum connects to the earlier half-order entropy threshold, since squared-radius weights turn q=1 into Renyi order 1/2. None of these moments alone orders simple Hamilton counts in arbitrary tournaments.
