# The exact extra spectral data in the simplex Σ observer

Source https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5 and its sigma_a2_connection.py. The finite c7 reconstruction via Σ moments does not generalize by itself. A rank-one formula isolates exactly what the simplex spectrum retains beyond the squared skew spectrum.

Write A for adjacency, K=A−A^T, s=K1, J=11^T, n order. The archived Σ has off-diagonal Σ_{ij}=n−2−(A²_ij+A²_ji) and diagonal zero. Since A=(J−I+K)/2, A²+(A²)^T=[(n−2)J+I+K²]/2 (mixed terms cancel). Off-diagonal substitution and K²_ii=−(n−1) give exactly
2Σ = B+(n−2)J,    B=−K²−(2n−3)I.
Let c=n−2. For n≥3 the determinant lemma gives the rational identity
det(tI−2Σ)/det(tI−B) = 1−c · 1^T(tI−B)^(-1)1.
Since B is real symmetric, the rational resolvent read is Σ_λ w_λ/(t−λ), where w_λ=||projection_λ 1||². Therefore **given the skew-square spectrum, the Σ spectrum is equivalent exactly to the marked spectral measure of the all-ones vector** (including zero weights). It is neither a full adjacency reconstruction nor a separate arbitrary collection of matrix moments. The converse is exact by division and partial fractions. Equivalently the sequence of moments 1^T B^r 1, with r below the number of distinct eigenvalues, reconstructs the weights by Vandermonde inversion.

In particular for regular tournaments K1=0, so all n units of this measure lie at B-eigenvalue −(2n−3); the Σ spectrum is completely determined by the skew spectrum. Its constant eigenvalue is (n−1)(n−3)/2, and the others are (σ²−(2n−3))/2 for the paired skew magnitudes σ. The n27 same-square witness 34/2054 has complete named Σ equality but different c7 as proved in https://github.com/eliottcassidy2000/each-problem/commit/c60a2653458954602afb24fb0c752c4106e16b84; thus no universal Σ spectral reconstruction of c7 follows. We also have the finer pointwise J5+3J4 compensation https://github.com/eliottcassidy2000/each-problem/commit/59c022caf1f285be0286bf61cdd8bae30c01c42d.

For nonregular boards,
Σ1 = ((n−1)(n−3)1−K s)/2, and
1^TΣ1 = n(n−1)(n−3)/2+||s||²/2.
This matches the archived n7 score formula after writing K=2A−J+I and s=2d−(n−1)1. Expanding the rank-one identity gives
tr((2Σ)^3)=tr(B³)+3c·1^TB²1+3c² n·1^TB1+c³n³.
For two same-skew-spectrum boards with equal score square norm, the cubic Σ gap is exactly (3c/8) Δ||K s||². This does not explain the archived ±48 gap without verifying those extra hypotheses (the record only handles a finite ambiguous bank). Rather, it identifies the next named spectral moment that the score sum fails to see.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa separate root-system registers, https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 Vandermonde extraction, https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5 named intersection diagonal. The determinant lemma here separates a named spectral measure from eigenvalue multiplicity. Gauss's binary Fourier-fiber law and Cauchy's named conductor read likewise separate physical marks, but not via this real symmetric rank-one perturbation. No universal Hamilton or c7 formula follows.
