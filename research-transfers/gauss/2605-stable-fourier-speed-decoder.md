# Transfer 2605 — The divisor-curried Fourier read is a stable triangular speed decoder
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47770 (S157 full-bank Fejér scout). Status: exact recovery and noise bound for the Fourier coefficients through a given degree, not an LRC proof.

At h=1/14 write a(k)=sin(πk/7)/(πk). Let m_v be the number of occurrences of speed v (nonnegative integers; distinctness is not needed). For k≥1 the exact Fourier coefficient is c(k)=Σ_(v|k)m_v a(k/v). Since a(1)>0, the triangular Dirichlet convolution recovers every m_v for v≤D from c(1..D); speeds>D are invisible to nonzero harmonics. The zero-frequency coefficient separately records total n. No finite degree reconstructs the locations of the remaining speeds.

There is a uniform polynomial precision guarantee. Normalize b(k)=a(k)/a(1). Let b^{-1} be the multiplicative-convolution inverse in the monoid of positive integers, not a pointwise reciprocal. For the weighted absolute norm ||f||=Σ_(n≥1)|f(n)|/n², convolution is submultiplicative by direct factorization over positive integer products. We have b(1)=1 and
||b−δ₁||≤(1/sin(π/7))Σ_(k≥2) k^−3 ≤ (7/2)(1/8+∫_2^∞ x^−3 dx)=7/8.
Here sin(π/7)≥2/7 by the chord lower bound for sine on [0,π/2]. The geometric convolution series therefore gives ||b^{-1}||≤8. Reconstruct m=(c/a(1))*b^{-1}. If all available c(k), k≤D, have additive errors ≤ε, then at each k≤D
|Δm_k|≤ε/a(1) Σ_(d|k)|b^{-1}(d)|≤8 k² ε/a(1).
Thus ε<a(1)/(16 D²) proves exact recovery by nearest-integer rounding, for every speed up to D. The required absolute precision grows only logarithmically in D. This provides a certified inverse for the finite Fejér packet's underlying harmonic register, complementary to the forward negativity certificate. It applies even if the observed coefficients are noisy but bounded; no probability model is needed.

The high-frequency blindness from transfer 2604 remains exact: without more frequencies, arbitrarily different physical speeds above D produce the same nonzero-frequency chart. This is the harmonic analogue of Hadamard's finite prefix jet: an observed portion can have a stable exact inverse even though its remainder is not an absolute selector.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6348055db51318ed1c0ff0d001f95b507f8b4c52 — Schur triple extremum: a scalar transform can be sharp without retaining all labels.
- https://github.com/eliottcassidy2000/math/commit/84a158352c2cc537e42afbdb45160607e436cad2 — Octahedral symmetry lines: reconstruct the named directions before taking a scalar signature.
- https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397 — Spectral versus OCF chain: a stable finite spectral read has a separate reconstruction domain.
