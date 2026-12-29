# Uniform logarithmic convolution mixing for macro endpoint banks

Let μ_k be uniform on A_k in Z/P^k, the binary macro endpoint bank of [the exact tensor law](https://github.com/eliottcassidy2000/each-problem/commit/c7c819400b03bf05079de81e6a443b9515647e8d). Up to multiplication by a unit and translation, its independent weights are P^j Q^(k-1-j) for j=0,...,k-1, gcd(P,Q)=1. For h-fold convolution write
    R_h = sum_(u=0)^(P-1) cos^(2h)(pi u/P).
Then
    ||μ_k^{*h} - uniform||_TV <= (1/2) sqrt(R_h^k - 1).
In particular for fixed P, any 0<δ<1, a sufficient integer h is
    h >= (P²/pi²) log(2(P-1)k/δ²).
This reaches TV at most δ (indeed a slightly smaller bound) with a logarithmic dependence on depth. No assertion about an individual orbit or fixed-source escape follows.

Proof. The squared magnitude of the Fourier transform at frequency t is a product of cos² factors with denominators P^i, i=1,...,k and unit multipliers Q^(i-1). Sum its h-th power over all frequencies t mod P^k. For a fixed residue t mod P^(k-1), the first k-1 factors are fixed. Summing the last factor over extensions t+uP^(k-1) gives sum_u cos^(2h)(pi (u/P+θ)), with the u labels permuted by a unit. This is maximized at θ=0: the exponential expansion of cos^(2h) has nonnegative binomial coefficients, and summation over u kills every frequency not divisible by P. Apply this bound recursively to obtain the total Fourier sum ≤R_h^k. The zero frequency contributes one. Parseval and Cauchy-Schwarz prove the TV bound. Since |cos(pi u/P)|≤cos(pi/P)≤exp(-pi²/(2P²)) for u≠0, R_h≤1+(P-1)exp(-h pi²/P²). Under the displayed h bound, R_h^k≤exp(δ²/2), and exp(δ²/2)-1≤4δ² for 0<δ<1.

The [finite carry thresholds](https://github.com/eliottcassidy2000/each-problem/commit/641879e771670290ac18755d4b94e3d081c83ed4) give full support at h=P-1 but not near-uniformity. This Fourier proof controls all high digits without summing the full carry state graph. It gives a sufficient rate only, not a sharp mixing cutoff.