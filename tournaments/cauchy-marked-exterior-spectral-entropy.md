# Marked exterior spectral entropy: mode localization versus literal vertex names

Answer to [Transfer 206–208](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c). A natural marked entropy is the diagonal distribution of the normalized exterior Gram density. It enforces distinct named vertices and separates localization of frequency modes from the growth of location information. The following exact result applies to every fixed exterior degree r≥1.

For cyclic interval order n=2m+1 let B=A−(m/n)J remove the trivial eigenvalue; ρ=BB* / tr(BB*) is positive with trace1. Its nonzero eigenvalues are exactly the twice-repeated w_(m,j) of the transfer. Its diagonal entries are all 1/n (circulant). Put ρ_r=∧^r ρ / e_r(w), where e_r is the elementary symmetric polynomial of the complete spectrum (include zero); assume n−1≥r.

The natural two distributions are:
- modes I, distinct r-subsets of frequency indices, with mass p(I)=∏_(i∈I)w_i/e_r(w);
- marks S, distinct r-subsets of vertex indices, with mass q(S)=det ρ[S]/e_r(w).

The marked distribution is a fixed-cardinality determinantal point process; the same no-repeat mechanism as exterior algebra prevents named vertices from repeating. Both normalize by Cauchy–Binet / the trace of the exterior power. They are not merely two normalizations of the same scalar spectrum.

## Named entropy
For every fixed r, e_r(w) converges to a strictly positive constant E_r, by the l¹ convergence of the doubled spectrum in the transfer. Hadamard's determinant inequality gives det ρ[S]≤n^(−r). Thus

    r log n + log e_r(w) ≤ H_∞(q) ≤ H_α(q) ≤ log binom(n,r)

for EVERY Rényi order α∈[0,∞], with usual conventions. In particular marked entropy is r log n+O_r(1), including the half-order and all higher orders where the unmarked head localizes. For r=1 the marked law is exactly uniform, entropy log n, no error. This is a direct named-information separation, not recovery of Hamilton counts from a single entropy.

## Mode entropy
The exact power sum is M_α(p)=e_r(w^α)/e_r(w)^α. If α>1/2 then numerator converges by summability and the mode entropy has a finite limit, including Shannon (bound by a fixed slightly smaller Rényi order >1/2). If α≤1/2 then Σ w_i^α diverges while max w_i^α stays bounded. Sampling r indices independently proportional to w_i^α has collision probability ≤binom(r,2)max w_i^α/Σw_i^α→0. Hence e_r(w^α)∼(Σ w_i^α)^r/r!. At critical order,
    H_(1/2)(p)=2r log log n + 2r log(2/π)−2 log(r!)−log E_r+o(1).
Below half-order, the transfer's exact I_α constant gives
    H_α(p)=r(1−2α)/(1−α) log n + [r log I_α−log(r!)−α log E_r]/(1−α)+o(1).
Thus the half-order threshold survives the entire fixed-cardinality exterior hierarchy, but the marked distributions have no threshold at all.

## Literal coupling and bounded information
Use the normalized circulant Fourier matrix U, all entries of absolute value 1/√n. There is an exact joint distribution

    P(I,S)=p(I) |det U[S,I]|².

Summing over S gives p by unitarity of ∧^r U; summing over I gives q by Cauchy–Binet. For fixed I, Hadamard gives |det U[S,I]|²≤(r/n)^r, so Shannon H(S|I=i)≥r log(n/r), while H(S)≤log binom(n,r). Therefore mutual information I(I;S)≤log binom(n,r)−r log(n/r)≤log(r^r/r!), an O_r(1) constant. For r=1 it is exactly zero, even though the spectral entropy remains bounded at high orders and vertex entropy diverges. This is a precise example of stable spectral head and growing named site budget coexisting without one determining the other.

Three archive lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [the corrected perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md), [Pascal boundary scales](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The peer's [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) motivates returning to literal subset coefficients, but the Gram density uses squared singular geometry, not the adjacency determinant deck. It does not recover H(T[S]) or absolute shtuka on its own.
