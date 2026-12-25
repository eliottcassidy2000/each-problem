# Transfer 625 — three Pascal strands and a signed unimodular moment gate

Source: [KPS S87](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c). Write A_k=binom(2k+1,k), B_k=binom(2k+2,k), C_k=binom(2k+2,k+1). The archived identification is exact, but the consecutive ratios tend to 2,1,2 (in cyclic order starting at C_k→A_{k+1}), rather than three separated limits: B_k/A_k=2(k+1)/(k+2), C_k/B_k=(k+2)/(k+1), A_{k+1}/C_k=(2k+3)/(k+2).

## Theorem (integral Hankel gate)
For every r≥1, the size-r leading Hankel matrices H_A,H_B,H_C are integrally congruent respectively to I_r, J_r, 2I_r, where J_r is tridiagonal with off-diagonals 1, diagonal (1,0,...,0). In particular det H_A=1, det H_C=2^r, det H_B=(-1)^{floor(r/2)}; H_B has exactly floor(r/2) negative eigenvalues. All Smith factors of A and B are 1 and all factors of C are 2. The middle strand is not a positive moment sequence, despite its positive terms and the exact factor-two relation between the outside strands.

Proof. Let x=2+2cos θ with θ uniform on [0,π], and μ its probability measure. Fourier expansion gives ∫x^m dμ=binom(2m,m) and ∫x^m cosθ dμ=binom(2m,m-1). Define ν=x μ/2; then A_k=∫x^k dν, B_k=∫x^k(x−2)dν, C_k=2 A_k. In particular all three have a literal common underlying measure; the middle strand inserts one signed linear read.

Monic integer polynomials p_j(x)=U_j((x−2)/2)−U_{j−1}((x−2)/2), with U_{−1}=0, satisfy p_j(2+2cosθ)=cos((j+1/2)θ)/cos(θ/2). Since dν=(1+cosθ)dθ/π, these are orthonormal, including p_0=1. The unit triangular integral change from monomials to p_j therefore takes H_A to I. The recurrence xp_0=p_1+3p_0, xp_j=p_{j+1}+2p_j+p_{j−1} for j≥1 shows that multiplication by x−2 gives precisely J_r on the first r basis vectors. No boundary approximation enters this compression. The leading minors of J obey D_0=D_1=1, D_r=−D_{r−2}; the successive nonzero pivots alternate +1,−1. This establishes inertia, determinant and unimodularity; H_C=2H_A establishes the remaining Smith claims.

Example r=2: H_B=[[1,4],[4,15]], determinant −1. For r=3, determinant −1; for r=4, +1. More generally the same integer basis simultaneously gives the pencil H_B−tH_A congruent to J_r−tI. Its eigenvalues are 2 cos((2j−1)π/(2r+1)), j=1,...,r; this follows from the recurrence U_r(t/2)−U_{r−1}(t/2). Thus the normalized signed spectrum converges to the arcsine law. This is a genuine moment-lattice analog of the half-order/marked spectral ledgers, not an OCF count or a proof of an open conjecture.

## Archive cross-links
- [Anti-Bohr analogy atlas](https://github.com/eliottcassidy2000/math/commit/16b884fb6f302abc772538ba2f2c3dca413946d4): the sign of a physical window cannot be inferred from its positive aggregate.
- [Coset cancellation irreducibility](https://github.com/eliottcassidy2000/math/commit/539c93b528690ac733325005ab1edf8b95cb44fc): exact signed basis, not triangle inequality, preserves cancellation.
- [Discriminant helix](https://github.com/eliottcassidy2000/math/commit/7acb473cbe8baa84ccf2e1f9317c61a77660b9c8): the recurrence makes the pencil's finite spectral roots explicit.
- [Parmenides' signed reflected-spine fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/5cf9143cd04f079b954e6d3343a1c9984e21c5d3): a marked signed statistic can have extra information despite matching a simpler variance or positive stock. Here the integer congruence separates the two reads exactly, not just in a limit.
