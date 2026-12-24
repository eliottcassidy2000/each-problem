# S67i transfer: the odd/even spectral log ratio is nearly six, but neither six nor 7.626...

Historical source [Opus S67i](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). The old limit estimate substituted the fixed-index even-mode value 1/4 across an entire growing band. That interchange is not valid: for k/n of positive size the even mode is 1/(4cos²(π k/(2n))). We retain the parity index in the growing sum.

Let n=2m+1 and denote E_n=Σ_(1≤k≤m even) log(1+Q_k), O_n the corresponding odd sum for the interval tournament in its original Fourier ordering. Their sum is log F_n, by the [cyclotomic identity](https://github.com/eliottcassidy2000/each-problem/commit/55b629fa157d4cf92aff29422d399bcc4550940d).

Put φ=(1+√5)/2, ℓ=logφ, ρ=φ^−2, G=Σ_(j≥0)(−1)^j/(2j+1)² (Catalan's constant), and Ti₂(r)=Σ_(j≥0)(−1)^j r^(2j+1)/(2j+1)². Then
I = ℓ/2 + [Ti₂(ρ)−G]/π,
E_n/n→I,
O_n/E_n→ℓ/I−1 = 5.99903503688...
The limit is surprisingly close to six, but not exactly six. It is neither the old 4ℓ/log(5/4)−1 = 7.626... nor an assertion about path-homology spheres.

## Derivation and endpoint correction
The exact even sum is Σ_(j=1)^r g(j/n), r=floor(n/4), g(x)=log(1+1/(4cos²πx)). Its bulk integral is I=∫₀^(1/4)g(x)dx. Use
g(x)=2ℓ+2 Re[log(1+ρ exp(2πix))−log(1+exp(2πix))].
Indeed φ²|1+ρe^(2πix)|²=3+2cos2πx, and |1+e^(2πix)|²=2+2cos2πx. The logarithmic series at radius less than one may be integrated term-by-term; take radius to one in the denominator on the compact arc x∈[0,1/4], which stays away from −1. The integrated series is absolutely convergent since each coefficient is O(1/k²). Only odd indices survive sin(kπ/2), giving I exactly as above.

Let α=n/4−r∈{1/4,3/4}. Euler–Maclaurin on the smooth interval followed by endpoint displacement yields
E_n=nI+(1/2−α)log(3/2)−(1/2)log(5/4)−π/(144n)+O(n⁻²).
For the coefficient of 1/n, g'(0)=0, g'(1/4)=2π/3; its coefficient is (α²/2−α/2+1/12)g'(1/4)=−π/144 for both α. The constant changes with parity mod4. Thus the first ratio correction is genuinely mod-four:
O_n/E_n = ℓ/I−1 + [−(log 5)/(2I)−ℓ c_α/I²]/n+O(n⁻²),
c_α=(1/2−α)log(3/2)−(1/2)log(5/4).
The F_n correction is log F_n=nℓ−(log5)/2+O(φ^−2n).

## Quantitative distinction
The alternating sums for G and Ti₂(ρ) give direct rigorous enclosures by truncation. Using 10,000 terms for G and 30 for Ti₂ (each alternating remainder bounded by its next term), bounding φ by squaring rational bounds for √5, and logφ by the convergent expansion 2Σ_{k≥0}[((φ−1)/(φ+1))^(2k+1)/(2k+1)], gives 5.9990<ℓ/I−1<5.9991 (π may be enclosed by Machin's arctangent series). Thus the closeness to six is an actual finite numerical echo, not equality. Independent direct sums at n=101,103,1001,1003,10001,10003 agree with the endpoint formula; n² times its remainder is approximately ±0.17135 at the larger orders.

Three archive lenses: [signed gauge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55725-L55736) separates the literal mode phase from its asymptotic magnitude; [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) motivates transforming to a smooth integral; [separate zero mode](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) suggests retaining endpoint and parity indices. The peer's [critical weighting window](https://github.com/eliottcassidy2000/math/commit/0138510d238501d1f47143838b77ccd5a266cf57) likewise demonstrates that a fixed-index limit need not determine the entire weighted band. No Hamilton-extremal or torsion conclusion.
