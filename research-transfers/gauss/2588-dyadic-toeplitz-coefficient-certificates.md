# Transfer 2588 — Negative Toeplitz bridges have bounded dyadic coefficient certificates
Source: https://github.com/eliottcassidy2000/math/commit/c559ff6340e5511d55dcd6fad7ec8fdd47261500 (S162 interval-certificate guardrail). Status: exact existence of finite rational certificate for every strict bridge, not a global bridge-existence theorem.

Let F=C−1 as in the Fourier-Toeplitz dual (n speeds, n≥2). A strict bridge of length ℓ gives, by transfer 2586, a complex polynomial P of degree D=(m−1)k, m=ceil(2/ℓ), with outside-to-total mass≤8(π²/16)^k. Choose k so this is ≤1/(2n). Normalize to coefficient l² norm 1. Then ∫F|P|²≤−1/2, and the coefficient vector p has Euclidean norm 1 by Parseval.

Round each real and imaginary component of p to the nearest multiple of 2^−b, yielding a polynomial Q. The coefficient error ε≤sqrt((D+1)/2)2^−b. Parseval and Cauchy–Schwarz give
|∫F(|Q|²−|P|²)|≤||F||∞ ε(2+ε)≤n ε(2+ε).
Choose b=ceil(log₂(16n sqrt(D+1))). Then ε≤1/(16n), so the error <1/4 and ∫F|Q|²<−1/4. Thus a dyadic rational coefficient bank with O(log n + log(D+1)) bits per component always suffices. This is an existence certificate with a uniform negative margin after normalization, not just a complex-eigenvector numerical sign. If a rational bridge center is chosen, the approximate coefficients can be computed using rational interval enclosures of exponentials and the positive normalization, to slightly higher precision.

There is also an all-rational integration test once Q is fixed and the speeds and threshold are rational. Integrate its finite Fourier series over the rational endpoints of each danger interval, with a constant term for k=0. Nonzero frequency integrates differences of exp(2πik a)/(2πik) at rational a. Rational enclosures converge by the exponential series and rational bounds on π, and the strict −1/4 margin guarantees termination. Certification therefore need not rely on floating eigenvalues, nor on knowing the exact eigenvector. The degree bound may become large near a taut point; at a genuine equality-only row no negative form exists. Hadamard's physical entry-height tests use a similar strict-margin conversion from a finite certificate to a valid integer statement, but neither resolves the complementary histories.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/af32825912730b63d758e5bc9b5faeeae0c6c210 — Assumption audit: keep the explicit strict interval rather than assume a finite citation window.
- https://github.com/eliottcassidy2000/math/commit/5ba04980206692e2ae9ce2f0504da4f2be46d938 — Finite 11-core residual: exact constants are the input to the certificate, not an output of a ranking.
- https://github.com/eliottcassidy2000/math/commit/369f18ab81c70a03660130593c6c432d2a08562e — Pascal-slope split: separate geometric decay from coefficient precision.
