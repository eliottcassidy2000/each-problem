# S46 transfer: named spectral escape dimension and exact near-regular Perron minimum at odd half-order

The historical [S46](https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae) spectral endpoint assertion holds only in the regular score class, as already corrected by [the exact score resolvent](https://github.com/eliottcassidy2000/each-problem/commit/a6a140a0959295cff8db6d818f65649bbf50527c). The following new result identifies exactly how many eigenvalues leave the critical line from the *named all-ones skew Krylov space*, and gives a sharp finite equality case for near-regular tournaments on 2m vertices with m odd. This complements the [sharp asymptotic Perron-loss theorem](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/ramanujan-tournament-sharp-asymptotic-perron-score-deficit.md).

## 1. Exact spectral escape dimension, at arbitrary order

Let A=(J−I+S)/2 be tournament adjacency, S real skew, u=1, s=Su. Put
```
V=span_R{u,Su,S²u,...,S^(n−1)u}.
```
**Theorem.** The number of adjacency eigenvalues (algebraic multiplicity) with Re λ>−1/2 is exactly dim V. The complementary critical-line block is normal, and no eigenvalue of A|V lies on that line. Thus the first missing spectral mode is a Krylov rank, not a scalar score threshold.

Proof: V and its orthogonal complement are invariant under S, since S is skew; both are invariant under J as u∈V. Therefore A decomposes orthogonally. On V-perp, J=0 and A=(−I+S)/2 is normal with all eigenvalues on the line Re=−1/2. If z in the complexification of V were an eigenvector of A with real part −1/2, then
```
Re λ = (|u* z|²/||z||²−1)/2
```
forces u*z=0. Hence Sz=(2λ+1)z. Normality of S implies z is orthogonal to every S^k u (apply the corresponding adjoint powers to z); thus z is orthogonal to V, contradiction. Every eigenvalue has an eigenvector, so there are no such eigenvalues of A|V even with possible generalized eigenvectors at other real parts. The result follows.

In particular regularity is exactly dim V=1. For a nonregular board, dim V=2 iff S²u is scalar multiple of u, namely S²u=−(||s||²/n)u. Equivalently the score vector has no further skew-compressed mode. In that case the two off-line eigenvalues are the two roots from the restriction of A to span(u,s), and the whole remaining block is on the line. Their real parts need not be endpoints.

The Schur triangular form gives also an exact departure identity. Set d_i=1+2Re λ_i. Under unitary Schur decomposition, A+A*=J−I implies each off-diagonal upper entry is w_i conj(w_j) for w=U* u, with |w_i|²=d_i. Hence
```
||A||_F²−Σ|λ_i|² = Σ_(i<j) d_i d_j = (n²−Σd_i²)/2.
```
This equals twice Σ_i(Reλ_i+1/2)((n−1)/2−Reλ_i), and vanishes iff regular. Not every score mode has equal spectral weight; the named Krylov space determines how many leak.

## 2. Sharp finite Perron minimum within near-regular tournaments

For n=2m≥4 assume near-regular, meaning s_i=±1, so ||s||²=n. Let ρ be Perron root, γ=2ρ+1, δ=n−γ. The established compressed resolvent bound gives
```
δγ ≤ ||s||²/n = 1,
```
with equality iff P S s=0 for P the projection perpendicular to u. Indeed from the exact compressed resolvent, with w=s/√n and K the compression of S, δγ=w^T(I−K²/γ²)^(-1)w; its maximum ||w||² is attained only on ker K. Alternatively the same inequality follows from Jensen in the full skew resolvent. Row sums m,m−1 give γ≥n−1, hence δ∈[0,1]. The function δ(n−δ) increases on this interval, and so
```
ρ ≥ (n + sqrt(n²−4) − 2)/4.
```
Equality iff S s=−u, equivalently dim V=2.

Write U={i:s_i=+1}, W={i:s_i=−1}; both size m. At i∈U, (S s)_i=2Σ_(j∈U)S_ij−1; at i∈W it equals −1−2Σ_(j∈W)S_ij. Therefore the equality condition is **exactly that both induced score shores U and W are regular tournaments**. This can occur iff m is odd. For odd m≥3, take arbitrary regular m-shore tournaments and a cross matrix whose rows and columns each sum (m+1)/2 in the U→W direction (circulant rows give an explicit construction). This produces near-regular scores and hence equality. Near-regular boards are strong for n≥4: a nontrivial uniform forward cut X→Y would force the average score on X to be (n+|Y|−1)/2≤m, hence |Y|≤1, and the average on Y to be (|Y|−1)/2≥m−1, impossible. The theorem does not address global spectral extrema among all irregular tournaments.

If m is odd, the exact labelled equality count is
```
binom(2m,m) · R_m² · B_m((m+1)/2),
```
where R_m is the labelled regular tournament count on m labels and B_m(d) counts binary m×m matrices with every row and column sum d. The high shore is intrinsic, so no division by shore interchange. The two off-line eigenvalues are exactly
```
(n−2±sqrt(n²−4))/4,
```
and all others have real part −1/2. This is a complete finite classification for the minimum in the near-regular class at n≡2 mod4. For n≡0 mod4 both shores cannot be regular and the bound is strictly separated. In that case ||P S s||² =4(||S_U 1||²+||S_W 1||²)≥4n, because their internal scores are odd; the named compressed-resolvent identity yields the explicit strengthening
```
δγ ≤ 1 − 4/(γ²+n(n−1)/2).
```
No claim of sharp equality for that progression.

## 3. Scope and next test
Compare [the half-dictionary spectral height](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-1555-the-half-dictionary.md), [the regular critical-line dictionary](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/regular_spectral/REGULAR_CRITICAL_LINE.md), and the [odd half-order saddle coefficient](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/hadamard_even_saddle_brualdi_li_not_extremal_20261212.md). The finite rank-two equality locus exposes why internal shore structure matters in an even almost-regular board. Next classify the least possible nonzero Krylov rank at n≡0 mod4 and its sharp Perron deficit. No Hamilton extremality, classical RH, or Chan–Pak consequence is inferred.
