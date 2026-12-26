# Erdős #142: the measured phase Gram matrix replaces the coordinate return box

The [interval-local Chang basis](https://github.com/eliottcassidy2000/each-problem/commit/b1cce4b330546123c94872081af0b4fe2b7fc57a) compresses the retained negative Fourier spectrum into signed sums of k generators plus small physical frequency offsets. It then uses a coordinate tolerance proportional to ρ/k. A joint quadratic return replaces k by √k in the universal tolerance bound, and by a determinant of the actual weighted spectrum when its marked directions are concentrated. This improves a **sufficient** cheap-cover criterion, not the key estimate for actual extremizers.

## A torus return in a quadratic body

Let ω∈(R/Z)^k be any generator phase vector, G a positive semidefinite real matrix and τ>0. Choose λ≥0 with
```
tr[G(I+λG)^(-1)] ≤ τ²/8.
```
Then if
```
H+1 > 2·3^k sqrt(det(I+λG)),
```
some integer 1≤t≤H has a lift x∈[−1/2,1/2]^k of tω with xᵀGx≤τ².

**Proof.** Let X be the centered Gaussian with covariance (I+λG)^(-1). The expectation of XᵀGX is the trace above, so the quadratic ball XᵀGX≤τ²/4 has Gaussian mass at least 1/2. Each coordinate has variance ≤1. By [Royen's Gaussian correlation inequality](https://arxiv.org/abs/1408.1028), successive intersections of the centered coordinate strips give Gaussian mass at least p₀^k for the cube [−1/4,1/4]^k, where p₀=P(|N(0,1)|≤1/4). The same inequality combines the cube and the quadratic ball. The density of X is at most (2π)^(-k/2)sqrt(det(I+λG)), so their intersection has volume at least
```
(1/2)(sqrt(2π)p₀)^k / sqrt(det(I+λG)) > (1/2)·3^(−k) / sqrt(det(I+λG)),
```
using sqrt(2π)p₀≥(1/2)e^(−1/32)>1/3. The body embeds in the torus. Its H+1 translates by 0,ω,…,Hω must overlap if their volumes sum to more than one. A difference of the two body points is a lift of one of ±tω, and the triangle inequality for the G-seminorm bounds its norm by τ. Symmetry fixes the sign. This proves the assertion even when G is singular.

If tr G≤k, taking λ=8k/τ² and using AM–GM gives the universal sufficient H+1>2(3√(1+8k/τ²))^k. An elementary route to the same O(√k/τ)^k scale is to take a uniform cube of radius min(1/4,τ/(2√tr G)), then use its mean quadratic cost and Markov directly. The Gaussian argument provides the additional determinant refinement: if rank G=d, λ=8d/τ² suffices, and H+1>2·3^k(1+8tr G/τ²)^(d/2) is enough. Optimizing the trace condition keeps even more information than the integer rank.

## Insert the marked negative spectrum

Use the notation of the [symmetric negative-spectrum return](https://github.com/eliottcassidy2000/each-problem/commit/5946e9f788eadd63455c935847976d50928cc8ef): total retained negative weight W, discarded weight V, ambient group Z/P, C of density δ and B of density β. For each retained frequency choose a **single** signed representation
```
k = Σ_i ε_(k,i) Λ_i + j_k (mod P),
G = W^(-1) Σ_(retained k) ν_k ε_k ε_kᵀ.
```
Each ε entry is 0 or ±1, so tr G≤k (here k is the basis size). If W=0 there is no return constraint. Otherwise take ω_i=Λ_i/P, choose the residual aperture as in the local Chang argument so 2π|j_k|_P H/P≤ρ/2, and take τ=ρ/(4π). For the returned lift x, the remaining generator phases have squared angular norm bounded by 4π² W xᵀGx. The weighted triangle inequality shows that the total angular difference has squared norm ≤Wρ², even with all the residual phases added. Hence the exact symmetric blocker count obeys
```
T(t)+T(−t) ≤ P² W ρ² + 4P² V.
```
Using W≤3δβ/2 and the same discarded tail, this is the earlier cheap-candidate bound with a strictly smaller sufficient physical window. For a dense normalized rank-one bank, for example if every chosen signed vector is the same up to sign, only one determinant eigenvalue incurs inverse-accuracy cost, even if the original basis has many entries.

The fine negative mass is still retained, in accord with the [slow-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f3f416ae8fc70c36c41437d666ec67e02ce57e67). We have not shown that the measured determinant returns in time for actual near-extremizers, nor that the freshly cheap candidates share one cheap cover. Neither signed mean nor the fixed-length asymptotic follows.

Archive lenses: [projected-cube ellipsoid certificates](https://github.com/eliottcassidy2000/math/commit/47db5920a858b0c32e76cc80d19c6607ed75dd71) distinguish determinant from individual contact costs; [Gilbreath four-coordinate tensor rank](https://github.com/eliottcassidy2000/math/commit/c686495c99be20a3050d36133b259cab766c87c0) keeps one joint choice of local offsets instead of independently optimizing slices; [tube-weighted phase aliases](https://github.com/eliottcassidy2000/math/commit/d1b89016dfa90bddb91badc032729d4b75702d6f) retain the actual correlations among weighted coordinates. These are structural comparisons; the torus hit follows from the volume argument above.
