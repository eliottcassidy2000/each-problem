# Shifted triangular count frames: exact spectral energy and stable reconstruction

Follows the complete rank theorem https://github.com/eliottcassidy2000/proven-conjectures/commit/3a2d331e6b36f6c585085bd99ee71a186f46f618 and peer's shifted-origin question. This is a finite measurement theorem, not recovery of a prime indicator without the stated measurements.

Fix modulus M and H>0. For each origin r in Z/M measure a full cyclic row convolution C_r f by the H shifts T_(r+j)−T_r, 0≤j<H. For a Fourier character of exact order d|M, let
 U_r=Σ_{0≤j<H}e_d(k[T_(r+j)−T_r]), gcd(k,d)=1 (trivial d=1 included).
Since T_(r+j)−T_r=T_j+rj, averaging squared magnitude over origins gives the exact identity
  λ_d=(1/M)Σ_r |U_r|²=Σ_{a mod d}|Σ_{0≤j<H,j≡a mod d}e_d(kT_j)|².
This follows by orthogonality of e_d(k r(j−l)).

For odd d, e_d(kT_j) is unchanged by j→j+d. Write H=md+s, 0≤s<d. Then
 λ_d = (d−s)m²+s(m+1)².
For even d, the same shift negates the phase since T_(j+d)−T_j≡d/2 mod d and k is odd. Hence each residue progression contributes either 0 or one unit after cancellation. With R=H mod 2d,
 λ_d = min(R,2d−R).
In particular all shifted origins vanish on a character exactly if d is even and 2d|H. This is a strictly smaller common kernel than that of the origin-zero observer. On every mode λ_d≥1 if H is odd; if H≡2 mod4 then λ_d≥2 for nontrivial even modes and odd modes are positive. H divisible4 has an unavoidable order-2 common zero when M even. This is a literal boundary triangle for the full redundant measurement ensemble.

## Stable inverse
Use the averaged squared norm (1/M)Σ_r ||C_r f||²₂, with normalized row-domain ℓ². The exact frame bounds are min_d λ_d and max_d λ_d=H² (constant mode). If H odd, pseudoinverse has norm ≤1, independent of M and H, in this averaged measurement norm. Unlike single-origin inverse, the ensemble reconstructs any input with ℓ² noise without a growing inverse tariff. This is a collection of actual clock rows, not a shortcut from one noisy count row.

A small random bank of origins suffices. For a fixed d, X_r=|U_r|²/λ_d satisfies 0≤X_r≤H: odd d, |U_r|²≤H² and λ_d≥H (sum of squared multiplicities); even d, only J=λ_d residual unit terms survive, so |U_r|²≤J² and X_r≤J≤H. Thus independent uniformly sampled origins, K in number, have per-mode empirical mean ≥1/2 except with probability ≤exp(−K/(8H)) by the bounded multiplicative Chernoff inequality. Taking K=ceil(8H log(2M))+1 and union over all M modes yields a positive-probability bank with every λ'_d≥λ_d/2. If H is odd this gives inverse norm≤√2. This is an existence result (repetitions permissible), not a claim of optimal sample complexity. For H≡0 mod4 some modes have zero and no number of origins repairs them unless another clock length is used.

Example H=2, origins r=0,1 give normalized polynomials 1+z and 1+z². Identity (1+z²)−(z−1)(1+z)=2 yields f=(C_1−shift(C_0)+C_0)/2, with uniform sup-error≤3ε/2 from these two row observations. The squared combined multiplier is 2+2cos t+4cos² t≥7/4. This exact two-clock case avoids the Boolean alternating ambiguity of the single Ψ observer.

Archive lenses: [spectator-pair deletion kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0), [finite residue Fourier kernel](https://github.com/eliottcassidy2000/math/commit/da6f178b17b88f513757f144a42b35b4b4183d1f), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Stable reconstruction needs the independent physical row measurements; it does not manufacture prime information. 
