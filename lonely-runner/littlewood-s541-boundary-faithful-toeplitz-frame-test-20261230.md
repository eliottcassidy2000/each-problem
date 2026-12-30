# S541: boundary-faithful Toeplitz frame test, with an explicit degree budget

Transfer 1778 from [S541 Gabor × tournament](https://github.com/eliottcassidy2000/math/commit/5834a739723f6e974e603c8aa99abd13767340ac). The source identifies coverage with a frame lower bound. That is correct only for a particular frame construction, with *essential* rather than pointwise infimum. This matters precisely on tight LRC walls.

## Exact Fourier-window frame

For integer speeds v_1,...,v_m and rational threshold 0<h<1/2 define g_i(t)=1[||v_i t||<h] on the circle T; set C_h=Σg_i. Use the countable family of analysis vectors g_i(t) exp(2πikt), for every i and k∈Z, in L²(T). Parseval gives for every f
Σ_{i,k}|<f,g_i e^{2πikt}>|² = ∫ C_h |f|².
The frame operator is multiplication by coverage. Its sharp lower and upper bounds are ess inf C_h and ess sup C_h=m. Hence the lower bound vanishes iff the good set has POSITIVE measure, and the null space consists of L² functions supported there. The AP {1,...,n−1}, h=1/n, has only isolated weak witnesses at reduced k/n, so the lower frame bound is positive even though weak LRC holds. This is not a consequence of Balian–Low: our family is not the asserted full-plane single-window Gabor lattice, and compact support alone supplies no noncovering theorem.

## Finite, robust, weak-safe spectral test

Let h=a/b in lowest terms, V=max v_i, and M=max_t min_i ||v_i t|| (all positive distinct speeds, m>=1). The maximum is rational with denominator at most 2V: break each distance into linear pieces between integer and half-integer positions and split further at pairwise intersections. On every open cell the minimum is a single nonconstant affine function. A maximum must occur at an endpoint, whose denominator divides 2v_i or |v_i±v_j|. Parallel identical lines introduce no extra endpoints. Because min_i ||v_i t|| at any such endpoint has denominator dividing that endpoint's denominator, the stated bound holds. Therefore M<h implies h−M≥1/(2bV).

Put ε=1/(4bV), h'=h−ε>0, r=ε/V=1/(4bV²), and take D=ceil(8mbV²). Form the D×D real symmetric Toeplitz matrix
T_D[j,k] = Fourier(C_{h'})(j−k), 0≤j,k<D.
Then
- If M<h, C_{h'}≥1 everywhere, so T_D≥I.
- If M≥h, take a maximizer t₀. All distances are V-Lipschitz, hence C_{h'}=0 on the circular interval of radius r about t₀, up to harmless endpoints. The unit-norm degree-(D−1) polynomial p(t)=D^(−1/2)Σ_{j=0}^{D−1} exp(2πij(t−t₀)) has Rayleigh quotient at most 1/4. Indeed on circular distances x≥r, |p(t)|² ≤1/(4D x²) by |sin πx|≥2x, so its exterior mass is ≤1/(2Dr). Multiplying by m yields ≤m/(2Dr)≤1/4.

Thus weak safety is equivalent to λ_min(T_D)<1/2, with uniform quantitative separation. For LRC use b=n, m=n−1. This is an exact spectral decision procedure for each supplied speed vector, not a proof that every vector passes. Note it treats compact AP witnesses correctly by relaxing the threshold by less than half the maximum-clearance rational gap.

## Supplier-free finite arithmetic

Coverage Fourier entries are explicit: at z=0, 2mh'; at z≠0,
hat C_{h'}(z)=Σ_{i:v_i|z} sin(2π(z/v_i)h')/[π(z/v_i)].
The sine and π constants can be enclosed by rational Taylor series with bounded remainders (reduce angles modulo 2π, approximate π via Machin's formula). Approximate each real entry to ≤1/(16D) by a rational symmetric matrix S; the operator norm error is ≤1/16 by row sums. In the YES case S−I/2 has a strictly negative direction (λ_min≤5/16−1/2), in NO it is positive definite (λ_min≥15/16−1/2). Sylvester's criterion on the leading rational minors decides unambiguously. All dimensions, denominators and approximation precision are bounded by primitive-recursive functions of input speeds and a,b. This gives a literal finite resource budget independent of any assumed global LRC theorem. A direct wall-enumeration decision is cheaper, so this is a bridge to matrix or harmonic proofs rather than a competitiveness claim.

For illustration only, ordinary floating evaluation of the explicit Fejér Rayleigh quotient for the AP n=3,...,8 at t₀=1/n gives 0.019875, 0.011827, 0.008274, 0.006320, 0.005096, 0.004263 at the prescribed D=192,864,2560,6000,12096,21952. The rigorous bound is 1/4, independent of these numerical values.

Roots: [Verblunsky rank-two extremal chart](https://github.com/eliottcassidy2000/math/commit/487189c9622e0e5cc777f6b24c746749f80d75f8), [marked grid phase collision](https://github.com/eliottcassidy2000/each-problem/commit/5b0f521543caccc1c72ecbe3b8db474f55bd8aae), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's [adaptive moment bound](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) optimizes scalar coverage moments; this matrix instead retains time-localization and repairs isolated-zero invisibility. The actual speed-independent LRC theorem would amount to uniform failure of the NO-positive-definite case, still open. No statement about cubic global solubility follows from this finite rational-gap construction.
