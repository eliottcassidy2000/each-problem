# Transfer 617 — S67e: separate factorial scale from genuine spectral amplification

[Archive S67e](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) studied H/(p F_p) and reported an increasing apparent growth rate. Use the asymptotic of [Divoux–Wang, Theorem 1.4 and section 10](https://arxiv.org/html/2610.23755v1) and the [regular determinant specialization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). These are literature-dependent deductions, not independent verification of that preprint.

For odd n, interval H ~ C n!/2^(n-1), C=cosh(1)/cos(1). Binet F_n~phi^n/sqrt5 and Stirling imply
`H/(n F_n) ~ 2 C sqrt(10*pi/n) (n/(2e phi))^n.`
In particular log of this ratio = n log n - n log(2e phi) - (1/2) log n + log(2C sqrt(10*pi))+o(1). Superexponential growth is explained by the factorial scale relative to any fixed-base spectral recurrence; it does not itself show a new resonance.

For a uniform random skew circulant at odd n, nontrivial signed eigenvalue imaginary parts are sums of independently signed 2 sin(2pi j a/n), 1<=j<=m. Hoeffding plus the union bound gives maximum absolute value O(sqrt(n log n)) with probability tending to one. Hence normalized signed operator norm tends to zero in probability. The uniform regular determinant evaluation implies H/E_uniform_tournament H -> e in probability, since sum of paired squared normalized eigenvalues = (n-1)/(2n). The uniform upper bound from Theorem 1.4 makes these ratios uniformly bounded and hence also convergent in mean. Consequently
`H(interval)/E_uniform_skew_circulant H -> cosh(1)/(e cos(1)) = 1.050648193526...`.
The archive 2.44 value is a finite ratio to the mean over unrestricted random tournaments at order13, NOT the asymptotic ratio to the mean over uniform skew circulants. Exact computed ratios interval/circulant mean at n=5,7,11,13,17,19 are 1,0.980392,0.999202,1.004149,1.011349,1.014239. The genuine limiting spectral advantage relative to typical regular circulants is ~5.06%, not an unbounded factor. This does not decide the finite gap between cospectral boards or prove exact finite optimality.
