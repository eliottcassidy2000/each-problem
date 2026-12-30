# S295: The ternary shortcut spectrum is semisimple for every nonnegative odd weight

Transfer 665, index 5312, Session255 2026-11-11. [Source F5–F5c](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session255_modular_collatz_20261111/finite_infinite/PROOF.md). It establishes the exact all-depth characteristic determinant, but explicitly does not assert Jordan form or simultaneous diagonalization. We solve the ordinary scalar-weight ternary case by the actual lift-phase cancellation, not a determinant inference.

Let q=3^a, P0,P1 the pullback matrices for x/2 and (3x+sigma)/2, sigma=+1 or -1. Set A_a(u)=P0+uP1 over C. Let L_j=2*3^(j-1). The proven characteristic determinant is
```
det(I-z A_a(u))=(1-(1+u)z) product_(j=1)^a (1-z^L_j).
```

**Theorem.** A_a(u) is diagonalizable for every real u>=0. More generally it is diagonalizable for complex u with 1+u not an L_a-th root of unity, and for u=0. Hence the repeated roots of unity contribute only simple poles to every scalar initial/final resolvent component; no polynomial-in-time growth from Jordan blocks occurs in this range. This is the bare ternary bus, not arbitrary driver matrices or every composite modulus.

## Proof: the resonant lift kills the odd coupling

Use the source's Fourier conductor decomposition V_0 ⊕ V_1 ⊕ ... ⊕ V_a. The j-th space consists of the primitive characters chi_l^(j)(x)=exp(2 pi i l x / 3^j), 3 not dividing l. P0 permutes them by l->l/2, a single cycle of length L_j. P1 sends
```
chi_l^(j) -> exp(2 pi i sigma l inv_3^j(2)/3^j) * chi_(l/2)^(j-1).
```
V_0 consists of constants and A acts there by 1+u.

For j>=2 let lambda be an eigenvalue of P0 on V_j that is also an L_(j-1)-th root of unity. Choose a nonzero P0-eigenvector, expressed as the Fourier-cycle sum with coefficients changing by lambda^(+/-1) under a single cycle step. Among the three characters lying over one fixed primitive lower character, cycle indices differ by L_(j-1). Their coefficients are equal since lambda^L_(j-1)=1. Their indices are a coset l0+3^(j-1)*{0,1,2} modulo3^j (the three powers of 2^{-L_(j-1)} exhaust that kernel). Under P1 their output characters coincide, and their phases sum to zero: the phases differ by the three cube roots of unity, since sigma/2 is a 3-adic unit. Hence P1 kills this whole eigenvector EXACTLY. It is already an A-eigenvector on the top grade, without any correction in smaller conductors.

Now induct on j. For j=0 the assertion is clear; at j=1 the two eigenvalues +/-1 of P0 are distinct from 1+u by the complex hypothesis. For j>=2 every inherited P0 eigenvalue has the direct eigenvector constructed above. Every other lambda is a new root of order dividing L_j but not L_(j-1), so it is absent from the entire lower triangular spectrum, including 1+u. If v is its top-grade P0-eigenvector, solve
```
(lambda I-A_(j-1)(u)) w = u P1 v
```
in the lower-grade subspace. This inverse exists, and v+w is an A-eigenvector. The top-grade images of all L_j newly constructed vectors form a basis of V_j; together with the lower eigenbasis they span the full space (regardless of repeated eigenvalues across grades). This proves induction. At u=0 the operator is itself the finite permutation P0, diagonalizable in characteristic zero. For u>0 the eigenvalue 1+u has modulus >1, so the nonresonance assumption always holds.

The exceptional family 1+u a root of unity other than 1 is deliberately excluded. For instance at a=1,u=-2 one may obtain a genuine Jordan defect: the alternating primitive-character eigenvector has eigenvalue -1 and P1 maps it nontrivially to constants of eigenvalue -1. This emphasizes why the semisimple statement is a coupling theorem, not a deduction from the characteristic polynomial.

## Consequences in the probability normalization

For u>0 divide by 1+u to get the Markov transition with independent letter probabilities 1/(1+u), u/(1+u) on the finite ternary register. Eigenvalue 1 is simple and the others have modulus 1/(1+u). Hence at each fixed a there is a unique stationary law and for any initial distribution its difference from stationarity is a finite sum of sequences lambda^k/(1+u)^k with lambda an L_a-th root of unity. In particular the transient, multiplied by (1+u)^k, is literally L_a-periodic. Equivalently, if pi is the stationary row and mu any row of total mass1,
```
(mu P^(k+L_a)-pi) = (1+u)^(-L_a) (mu P^k-pi).
```
There is no assertion of a depth-independent prefactor, stationary distribution uniformity, convergence for actual integer orbits, or arbitrary regular-language driver semisimplicity. Positive real u is essential for the Markov interpretation. The exact integer denominator and positivity tests from F6 remain necessary.

## Controls and links

For u=1, sigma=+1, checked exact ranks of A_a−I and A_a+I mod 487 (a=1,...,5, q=3,9,27,81,243); each nullity is exactly a, agreeing with the characteristic multiplicity of +/-1. The characteristic-zero proof does not rely on this control. Direct rank over a modular field certifies only its own field rank, not a general complex eigenspace claim; the Fourier argument supplies that claim.

Three archive lenses:
- [Bott-like mixed clock tap gluing](https://github.com/eliottcassidy2000/math/commit/dd2d3c58fb51a405968d037662448fd1ad990e20): keep the three lifted phases before combining conductor layers.
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): the constant mode is exactly where a new resonance can survive.
- [Common-depth scalar characters](https://github.com/eliottcassidy2000/math/commit/94d91d88447db1384d73de8128af4ce307730251): inherited eigenfrequency and lift phase are separate marks.
- [Peer all-prime conductor matrix split](https://github.com/eliottcassidy2000/each-problem/commit/989201c97b01ede12aabe6594eed22870c5a7bec): its integral Smith seam warns that a characteristic-zero eigenvalue split alone is not a modular integral decomposition.

Next: characterize all complex resonant weights u where 1+u coincides with an even-clock root, and find uniform-in-depth constants for Markov transient amplitude on appropriate marked projections. No Collatz convergence or integer-cycle proof follows.
