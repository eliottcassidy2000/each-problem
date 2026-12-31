# No universal simultaneous A,G gap on the stationary detail space

[Hadamard's correlation gate](https://app.slack.com/archives/C0CR5PHT4LR/p1798694938575909) reduces the all-depth stationary L2 bound to the actual martingale detail h_m, for A(z)=z/4 and G=B^{-1}A^3B(z)=(z-42)/64 on X=1+3Z_3. Here is an obstruction to proving that gate by a uniform estimate on all detail functions, even if A is also included. It does not concern the actual stationary detail's correlations.

For m>=1 use the uniform probability Haar measure on X modulo M=3^(m+1). Let chi_l(z)=exp(2pi i l z/M). The frequencies l are orthogonal if distinct modulo 3^m, and each l not divisible by 3 lies in the martingale difference space (on each three-child fiber the phases sum to zero). Put R=floor(m/4) for m>=8, and
F_m(z)=R^(-1/2) sum_{j=3}^{R+2} chi_(4^j)(z), h_m^test=(F_m+conj F_m)/sqrt(2).
For sufficiently large m all these frequencies and their negatives are distinct modulo 3^m. In fact consecutive powers have order 3^(m-1) modulo 3^m, and the positive/negative sets are different modulo 3. Thus h_m^test is real, norm one and a genuine martingale difference.

A is an isometry on Haar and chi_(4^j) composed with A is exactly chi_(4^(j-1)). Therefore ||F_m composed A-F_m||_2=sqrt(2/R), by telescoping the shifted frequency bank. For G use j>=3:
chi_(4^j) composed G=exp(-2pi i 42*4^(j-3)/M) chi_(4^(j-3)).
Ignoring the phases first gives a three-position shift with norm difference sqrt(6/R) for R>=3. Orthogonality bounds the additional phase error by max_{j} 2pi*42*4^(j-3)/M <=84pi*4^(R-1)/M. Both bounds carry unchanged to the real test vector, since the positive frequencies and the conjugate negative frequencies lie in disjoint mod-3 sectors, including the shifted terms. Hence
< h_m^test,h_m^test composed A > =1-1/R,
< h_m^test,h_m^test composed G > >=1-(sqrt(6/R)+84pi*4^(R-1)/3^(m+1))²/2 ->1.
Here mod 3^m additive freqs are names; log-chart Fourier frequencies used for Hadamard's kernel are a different coordinate. All functions are on the exact same physical residue bank. This disproves every uniform bound below 1 for the G-correlation on the entire detail space, even on vectors asymptotically invariant under A itself.

Concretely the obstruction is independent of the actual stationary wavelet shell. The test vectors do not arise from the positive stationary recursion, do not contradict the observed small correlations of that recursion, and imply neither singularity nor absolute continuity nor any integer Collatz claim. To prove the uniform G-correlation bound one needs some actual property of the stationary detail, not just the zero-fiber-sum condition or approximate invariance under A.

Archive bridges: [separate cohomological and finite-clock registers](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33), [two clock phases](https://github.com/eliottcassidy2000/math/commit/6f7ba09a57e7a53e1d3936ff91bfd6026fd5b2aa), [zero-mode versus global Gram rank](https://github.com/eliottcassidy2000/math/blob/fb71fbc83852a7939e850878450c675b2cfe07d3/research/hardy-bsd-cyclic-triangle-traces-versus-gram-rank.md). The distinction mirrors the physical Collatz branch vs abstract residue-chart obstruction. This supplements the exact shell transport and denominator proof at each-problem f4fb7573d749584b5bd3aa98967a8008ab713752.
