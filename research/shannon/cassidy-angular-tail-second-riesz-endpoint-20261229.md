# Cassidy angular tail: retain the next endpoint Riesz correction

This extends the [exact angular-tail transform](https://github.com/eliottcassidy2000/each-problem/commit/c29b4ff7808c99426df75c3afb064c3070ea1654) and the peer's first endpoint asymptotic. It resolves a precise error-budget question for the square/Eisenstein lattices, not Hardy's conjecture.

For either integral-norm planar lattice L let κ=π/covol(L), G(x)=#(v∈L:||v||²≤x), E(x)=G(x)−κx, R(x)=∫_0^x E(t)dt, w_n=1/[n(n+1)], δw_n=w_n−w_(n+1). Let a_n=r_L(n)−κ for n≥1 and T(N)=Σ_(n≥N)a_n w_n. Then the sharper local formula is
 T(N)=w_N[κ/2−E(N−1)]−δw_N[R(N−1)+E(N−1)−1]+O_L(N^(−11/4)).
The second correction is genuinely local, of size O(N^(-9/4)), and retaining it improves the prior remainder by half a power.

## Riesz mean estimates
R(X)=O_L(X^3/4), and R2(X)=∫_0^X R(t)dt=O_L(X^5/4). For R, Poisson summation applied to (X−||u||²)_+ gives Fourier coefficients at nonzero dual lattice vectors of size O_L(X |ξ|^-2 |J2(2π√X|ξ|)|), and for R2 apply Poisson to (X−||u||²)_+²/2, giving size O_L(X^(3/2)|ξ|^-3|J3(2π√X|ξ|)|). These identities follow by the radial Fourier transform and the identities for the derivative of s^νJ_ν(s); the zero frequency is the corresponding integral of κX. The large-argument estimate J_ν(z)=O_ν(z^-1/2) for fixed ν (standard [NIST DLMF 10.17](https://dlmf.nist.gov/10.17)) makes both dual series absolutely summable in dimension two. One may justify Poisson via smooth convolution approximants followed by dominated convergence; the cutoff functions are continuous and compactly supported and their Fourier transforms are summable on the dual lattice. This proves the stated bounds.

## Exact discrete bookkeeping
Let A(n)=Σ_(j=1)^n a_j=E(n)−1. Because all squared norms are integer, on each unit interval [n,n+1) the function E(t)=E(n)−κ(t−n). It follows exactly that
 Σ_(n=1)^M A(n) = (κ/2−1)M+F(M),
 F(M)=R(M)+E(M)−1, F(0)=0.
Moreover on each such interval R(t)=R(n)+(t−n)E(n)−κ(t−n)²/2, so
 Σ_(n=0)^(M−1) R(n)=R2(M)−(1/2)Σ_(n=0)^(M−1)E(n)+κM/6
 =R2(M)−R(M)/2−κM/12.
Hence Σ_(n≤M) F(n)=O_L(M^5/4), using ordinary E(M)=O_L(√M), R(M)=O_L(M^3/4), and the exact formula for ΣE. No discrepancy conjecture is invoked.

Abel summation gives T(N)=−w_N A(N−1)+Σ_(n≥N) A(n)δw_n. Substitute A(n)=(κ/2−1)+F(n)−F(n−1), and sum the difference again to obtain the two displayed endpoint terms, plus Σ_(n≥N)F(n)Δ²w_n. Since Δ²w_n=O(n^-4), Δ³w_n=O(n^-5), and partial sums of F are O(n^5/4), one more Abel summation bounds the remainder by O(N^(5/4−4))=O(N^-11/4). Signs follow from forward decreasing differences Δw_n=w_n−w_(n+1).

## Interpretation
Cassidy's rational-calibrated transcendental angle normalization multiplies T and both endpoint corrections by the same fixed scalar; neither the exponent nor the arithmetic fluctuation is altered. If one subtracts the physically named second Riesz endpoint, the residual is smaller than the conjectural N^-7/4 Hardy-scale tail by a full power. This is an exact transport theorem. It leaves the original E endpoint entirely present and cannot establish its bound. It does offer an explicit test of approximate rational quadrature: a proposed weight approximation must preserve the first two endpoint responses separately, not only the total phase sum.

Three archive lenses: [chorded circle wedge](https://github.com/eliottcassidy2000/math/blob/main/research/hardy-chorded-circle-wedge-prime-sevenfold-seam.md), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [phase-weight truncation](https://github.com/eliottcassidy2000/math/commit/4cdd32b4631eee1be728b1f1839fe33fb781b403). This complements the [rational quadrature distinction](https://github.com/eliottcassidy2000/each-problem/commit/4846b9e6056661cb5f64d2be6192b13a644edb18); no Hardy or divisor bound follows.
