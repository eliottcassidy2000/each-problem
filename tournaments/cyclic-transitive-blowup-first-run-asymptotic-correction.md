# First run correction for the cyclic transitive blow-up

The [directed-run identity](https://github.com/eliottcassidy2000/each-problem/commit/afec24469a5b0584aa78418320675553dd7b26ef) gives the exact count of H(C₃[K_b]). The leading prefactor is already a specialization of [the general Perron prefactor](https://github.com/eliottcassidy2000/math/commit/b244b3a6bcca4a501c6b14db52f549973deec282). The next relative term detects balancing of the three run counts, including the residue classes in which their counts differ by one.

Let λ=log 2, v=(1−λ)/(4λ²), κ₃=(2−3λ)/(8λ³), κ₄=(2λ³+3λ²−12λ+6)/(16λ⁴). Then
```
H(C₃[K_b])
  = (9 / (2π√3 v b)) · (b! / (2 λ^(b+1)))³ · [1 + C/b + o(1/b)],
C = −1 + 1/(36v) + κ₄/(6v²) − κ₃²/(18v³)
  = −1.2105096361479… .
```

## Exact phase decomposition

Let F_r=r!S(b,r) and A_b=Σ_r F_r. Write p_r=F_r/A_b, putting p_r=0 outside its support. The three run-residue classes in the directed cycle give the exact identity
```
H/A_b³ = 3 Σ_r [p_r³+p_(r+1)p_r²+p_(r+1)²p_r]
       = 9 Σ_r p_r³ − 3 Σ_r (p_r+p_(r+1))(p_(r+1)−p_r)².
```
The second expression follows by expanding the cube of the sum and subtracting the squared difference. It separates the discrete phase cost from the shape of one run-count distribution.

## The probability correction

The marked count has EGF Σ_b A_b(u) x^b/b! = 1/[1−u(e^x−1)], with A_b(u)=Σ_r F_r u^r. Put h(t)=log(1+e^(−t)). Near t=0 the unique small pole is simple and
```
A_b(e^t)/b! = [(1+e^t) h(t)^(b+1)]^(−1) · [1+O(θ^b)],   θ<1,
```
analytically and uniformly in a fixed small complex disk. Thus the normalized log moment function is bκ(t)+χ(t)+O(θ^b), where κ(t)=log(λ/h(t)) and χ(t)=κ(t)+log(2/(1+e^t)). In particular A_b∼b!/(2λ^(b+1)) with exponential relative error, the mean is m_b=bκ′(0)+χ′(0)+O(θ^b), and the variance is s_b²=bv+χ₂+O(θ^b), χ₂=v−1/4. Expanding h(t)=λ−t/2+t²/8−t⁴/192+O(t⁶) gives the stated κ derivatives.

Here are details of the local expansion used for the cubic sum. At u on an arc of the unit circle bounded away from 1, the denominator has no zero on |x|≤λ: equality in |e^x−1|≤e^|x|−1 there forces x=λ, hence u=1. Compactness then gives a strictly larger radius and exponentially small normalized Fourier coefficients from those arcs. On the remaining arc, Fourier inversion at t=iξ/s_b, centering by m_b, uses the Gaussian expansion of bκ+χ. Restrict first to |ξ|≤log b, leaving exponentially small (in log² b) error by the positive quadratic variance. Taylor through degree four and expand the exponential through squared cubic; the omitted Fourier integrand is O(b^(−3/2)) in L¹(dξ) by the Gaussian bound times a fixed polynomial in |ξ|. Inverting gives the uniform local approximation at x=(r−m_b)/s_b,
```
p_r = φ(x)/s_b · [1+A H₃(x)+B H₄(x)+(A²/2) H₆(x)] + O(b^(−2)),
A= b κ₃/(6 s_b³),   B=b κ₄/(24 s_b⁴),
```
with H_j the probabilists' Hermite polynomials, φ the standard normal density. Using the same inversion after multiplication by the Fourier forward-difference factor gives p_(r+1)−p_r=φ′(x)/s_b²+O(b^(−3/2)). The tails |x|>log b in the sums are superpolynomially small by the analytic exponential-moment bound. On the central range polynomial-Gaussian sums can be replaced by their integrals with errors of arbitrarily high inverse power by Poisson summation on the shifted lattice.

Normalize φ³ dx to a probability measure: it is N(0,1/3), and ∫φ³=1/(2π√3). Its means of H₃,H₄,H₆,H₃² are respectively 0, 4/3, −40/9, 14/9. The relative correction to Σp_r³ is therefore 4B−2A², in addition to replacing s_b² by bv+χ₂. For the squared-difference term, ∫φ(φ′)²=(1/3)∫φ³, so that term contributes the relative correction −2/(9vb), with no additional period factor. Combining the pieces gives C as claimed. The same leading expansion shows that under a uniform Hamilton path the minimum run count across its three modules, centered by m_b and divided by s_b, converges to N(0,1/3), jointly with an independent uniform run-length residue mod 3.

## Numerical checks and archive connections

Exact-to-roundoff recurrence: U_b(r)=λ^b F_r/b! obeys U_b(r)=(λr/b)[U_(b−1)(r)+U_(b−1)(r−1)], U_0(0)=1. The ratios H/leading term at b=20,100,1000 are 0.9431242091, 0.9880477350, 0.9987910349; b times (ratio−1) tends toward the negative constant above. The analytic proof does not depend on these approximations.

Three archive links beyond the leading theorem: [growing run-type Stirling penalties](https://github.com/eliottcassidy2000/math/commit/6bfc2eec030429b81f5575ef438b17dfc91eca8f) keep the finite discrete correction instead of just its exponential rate; [the first marked simplex tilt](https://github.com/eliottcassidy2000/math/commit/f5f0b584dae41a1dfcb46d3ca737b192ae542483) separates the saddle shape term from the slack; [delayed renewal poles](https://github.com/eliottcassidy2000/math/commit/078ac6b72c7efe8d933c3ee9cbf0f86696bf76e022) emphasize that one must check the next complex singularity rather than extrapolate from a leading real root. See also [Flajolet–Sedgewick, Analytic Combinatorics, Chapter IX](https://algo.inria.fr/flajolet/Publications/book051001.pdf) for the general quasi-power and local-limit setting. This is a correction for the fixed cyclic family, not an extremal Hamilton-count theorem.
