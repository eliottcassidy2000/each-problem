# Transfer 978: exact one-flip score-energy martingale and conditional variance

Source: opus S92u https://github.com/eliottcassidy2000/math/commit/76f7dc37a58552ec1576a4f987c2b6b216ba73af. We use the actual uniform one-arc flip chain on labeled tournaments, or its lumped isomorphism quotient with orbit-size stationary measure. It is not an identification with perfectoid tilting or a Hecke action.

Let D=binom(n,2), S skew sign matrix, s=S1, E=||s||². For one uniform arc reversal, conditional on the entire tournament,
E[ΔE]=8−4E/D,
Var(ΔE)=16nE/D−16E²/D².
Proof: reversing edge i,j changes s_i by −2S_ij and s_j by +2S_ij, so ΔE=8−4S_ij(s_i−s_j). The sum over i<j of S_ij(s_i−s_j)=E; the sum of (s_i−s_j)²=nE because scores sum to zero. This gives both formulas exactly. Thus E−2D is an eigenfunction of the Markov kernel with eigenvalue 1−4/D (n>=3). There is no invariant linear Walsh function under all vertex relabelings: a transposition of an edge's endpoints negates that coefficient. All higher levels have eigenvalues 1−2k/D for k>=2, giving the exact upper spectral gap 4/D. This is not an absolute mixing bound.

At stationarity E E=2D; E[(ΔE)²]=64+16(n−4) E E/D=32(n−2). Reversibility and the eigenfunction give E[(ΔE)²]=2*(4/D)*Var(E), hence Var(E)=4D(n−2). The centered score energy autocovariance is exactly 4D(n−2)(1−4/D)^t for integer t>=0. The conditional variance retains more than just a gap lower bound; the squared score statistic alone suffices for the first two conditional increment moments, not for its full transition law. 

Archive connections: the permutohedral n14 obstruction warns that a scalar observer does not solve the original problem; the tournament zonotope gives the literal score movement along e_i−e_j; the gap-debt product law motivates retaining exact conditional second moments instead of claiming a general mixing time from one eigenvalue. Compare Hadamard's DRT norm-bound primary decoder: here a norm identity gives an exact dynamic observation.

- https://github.com/eliottcassidy2000/math/commit/ace6e9732561375acc5f46d0d919f99ceb6fa0da — opus-2026-06-01-S526: permutohedron n=14 proof attempt (honest negative)
- https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee — kind-pasteur-2026-03-22-S20bf: permutohedron deep -- polytope interpretation of everything
- https://github.com/eliottcassidy2000/math/commit/068bf08293b711b7726276500849b5f5300158f3 — codex-2026-05-31-S398: add LRC gap-debt product law
