# S396: higher Mellin cancellation does not repair the q-packet inverse loss

Source: [S396 actual log triangle q-decomposition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/log-triangle-q-decomposition-s396.md). Its zero-area q is exactly the difference of the two equal-area triangle packets q_1-q_2. [S395](https://github.com/eliottcassidy2000/each-problem/commit/2fc4deb1ffc3649c321a57ea80a2fa3d3e932806) identifies the normalized log packet as K*nu, K(t)=2e^(2t)1[t<0], and proves a sharp square-root W1 inverse modulus. Here we show that matching arbitrarily many log moments does not fix this inverse exponent, with explicit leading constants.

Fix r>=2, h>0 small, and use the normalized signed scale law
[
 \sigma_{r,h}=2^{1-r}\sum_{j=0}^r(-1)^j\binom rj\delta_{jh}.
]
Its positive and negative parts are each probability laws, denoted nu+,nu-. Translate the entire bank by -rh if a log support in [-1,0] is required as h tends to zero. The signed triangle mixture q=sum_j sigma_j q_(exp(jh)) has zero mass. Its Mellin transform for s>-2 is exactly
[
 \int x^s q(x)\,dx=\frac{(1-e^{sh})^r}{2^{r-1}(s+2)},
]
up to the common translation factor. In particular the first r-1 log moments (and the zeroth mass) match exactly for the two laws, also after convolution by K. Nevertheless
[
 W_1(\nu_+,\nu_-)=h,
quad
 W_1(K*\nu_+,K*\nu_-)=
 \begin{cases}2h^2+O(h^3),&r=2,\\[2pt]
 \dfrac{r}{2(r-1)}h^2+O_r(h^3),&r\ge3.
 \end{cases}
]
Thus the exponent 1/2 remains sharp on this much more constrained class even when the number of exact matched moments is prescribed arbitrarily large (fixed r). The constants distinguish two from three and higher cancellation orders.

## Proof

Let F be the signed CDF of sigma. On [jh,(j+1)h) it equals 2^(1-r)(-1)^j binom(r-1,j), j=0,...,r-1, by the alternating Pascal identity. Consequently its L1 norm is h.

Let I(t)=integral_{-infty}^t F. Since r>=2, the signed first moment is zero, hence I is compactly supported. Each cell joins ordinates of opposite sign (allowing zero at an end), of absolute scaled heights h*2^(1-r)*a_j and h*2^(1-r)*b_j, where a_j=binom(r-2,j-1), b_j=binom(r-2,j). The area of the absolute piecewise-linear segment is h^2*2^(1-r)*(a_j^2+b_j^2)/(2(a_j+b_j)). Now a_j+b_j=binom(r-1,j), with fractions j/(r-1) and (r-1-j)/(r-1). Summing gives
[
 \|I\|_1=\frac{r}{4(r-1)}h^2
]
using sum_j binom(r-1,j) j(r-1-j)=2^(r-1)(r-1)(r-2)/4. The latter is a direct second factorial moment of fair binomial counts (99 exact integer identity checks for r=2,...,100).

The output signed CDF G=K*F=K'*I=2K*I-2I by the exact differential identity of S395. For r>=3, sigma annihilates quadratic polynomials, and I''=sigma implies integral I=0 by integration by parts. Consequently K*I=integral I(t)[K(.-t)-K(.)]dt. The translation bound ||K(.-t)-K||_1<=4|t| and support length rh give ||K*I||_1=O_r(h^3). The norm is therefore 2||I||_1+O_r(h^3), as claimed.

For r=2, I is a nonnegative triangle of area h²/2, supported on [0,2h]. K*I is nonnegative with that same integral, but its mass in [0,2h] is O(h³) because K is bounded by 2. Outside the support G=2K*I, while within the support G differs from -2I in L1 by O(h³). Adding both contributions gives 4||I||_1+O(h³)=2h²+O(h³). These estimates depend only on the actual support and exact signed flux, not on heuristic Fourier cancellation.

Archive connections: [S396 flux counterterm](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/log-triangle-q-decomposition-s396.md) is the first difference; [S395 sharp smoothing](https://github.com/eliottcassidy2000/each-problem/commit/2fc4deb1ffc3649c321a57ea80a2fa3d3e932806) is the inverse modulus; [S394 positive mixture rigidity](https://github.com/eliottcassidy2000/each-problem/commit/1cf6a5ac6b97a0e70a128698625cebd820c7a347) uses another cone, where two moments can identify a single exponent. This bank realizes alternating Pascal/binomial cancellation and shows why higher moment agreement is not in itself a stronger physical transport certificate. It is not a proof of a Collatz, Gilbreath, or Hardy conjecture.
