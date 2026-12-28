# Transfer 1124 — exact path/cycle fugacity crossover, susceptibility reversal and the sixth-root boundary layer

Source [Kind-Pasteur S20d](https://github.com/eliottcassidy2000/math/commit/4097bef826de75ffbd22507fe748927f8c561a5c), chronological index860/raw861. The finite path/cycle independence-polynomial values are mathematically meaningful; their interpretations as aromatic rigidity or quantum partition functions are analogies, not chemical or quantum-mechanical proofs. The reported crossover "near 120°" is a coarse comparison, and can be corrected exactly. Throughout I(P_n,z), I(C_n,z) are ordinary graph independence polynomials; no assumption that all such conflict graphs arise from tournaments.

## 1. Exact complex crossover at six and limiting angle
P_6(z)=1+6z+10z²+4z³, C_6(z)=1+6z+9z²+2z³. Write x=cos θ. Direct Laurent autocorrelation of coefficients gives
```
|C_6(e^(iθ))|²−|P_6(e^(iθ))|²
=−(4x+5)(4x²+8x+1).
```
On x∈[-1,1] only x=−1+sqrt(3)/2 is a zero. The ratio of moduli is smaller than one for 0≤θ<arccos(−1+sqrt(3)/2), larger afterwards. The **exact angle is 97.699329946…°**, not 120°. The P6 polynomial has no unit-circle zeros, e.g. path recurrence gives roots −1/(4cos²(kπ/8)), k=1,2,3.

The general transfer roots λ±=(1±sqrt(1+4z))/2 satisfy
```
P_n(z)=(λ_+^(n+2)−λ_-^(n+2))/(λ_+−λ_-),
C_n(z)=λ_+^n+λ_-^n.
```
Choose the square root with positive real part for z=e^(iθ), 0≤θ<π, so |λ_+|>|λ_-|. Uniformly on any fixed closed subarc away from π,
```
C_n/P_n → L(z)=(λ_+−λ_-)/λ_+²
```
exponentially, including the first θ derivative (a polynomial prefactor in n is harmless). Put a=|λ_+|²>1. Because λ_++λ_-=1 and |λ_+λ_-|=1,
```
|L|²=[2(a+a^-1)−1]/a²,
|L|²−1=−(a−2)(a²+1)/a³.
```
Also |1+4z|=|λ_+−λ_-|²=2(a+a^-1)−1, decreasing strictly as θ rises from 0 to π, hence a strictly decreases. At the unique crossing a=2, |1+4z|=4, so 17+8cos θ=16. The **limiting crossover is arccos(−1/8)=97.180755781…°**. The derivative there is nonzero by both monotonicity relations. Thus for any fixed subarc [0,π−δ] containing this angle in its interior, there is exactly one crossing for all sufficiently large n (uniform derivative control locally and a strict sign margin off its neighborhood). No claim of a unique crossing arbitrarily close to π for every finite n.

## 2. The endpoint has a genuine mod-three boundary layer
At z=−1, λ±=exp(±iπ/3). The ratio r=λ_-/λ_+ equals ω=e^(−2πi/3), and (d/dθ)log r at θ=π equals 1/sqrt(3), from differentiating the square-root formulas on the upper semicircle. Hence with fixed u>0 and θ=π−u/n, r^n→ω^n exp(−u/sqrt(3)) along each n mod3. Write b=exp(−u/sqrt(3)). The limiting **squared** ratio of moduli is respectively
```
n≡0 (mod3): 3(1+b)²/(1+b+b²);
n≡1 (mod3): 3(1−b+b²)/(1−b)²;
n≡2 (mod3): 3(1−b+b²)/(1+b+b²).
```
Proof is direct substitution into L(z)(1+r^n)/(1−r^(n+2)); |L(−1)|²=3. This extends the known period-six evaluation at −1 to a scaled complex boundary and explains why convergence is not uniform there. As u decreases to zero these squared ratios tend to 4,∞,1 respectively. For any u>0 the third ratio is >1 by 2(1−b)^2>0 after cross multiplication; the others are also >1. These are limiting absolute values, not a claim of full complex phase equivalence.

## 3. Real-fugacity occupancy inequality and genuine susceptibility reversal
For real z>0 let p∈(0,1) satisfy z=p/(1−p)^2, so λ_+=1/(1−p), λ_- =−p/(1−p). Then
```
R_n(z)=C_n/P_n=(1−p²)(1+(−p)^n)/(1−(−p)^(n+2)).
```
For odd n≥3 this decreases strictly with p, since both positive numerator factors decrease and the denominator increases. For even n=2m≥4 put y=p²=e^(−s), s>0. Then
```
R=(1+y^m)/(1+y+...+y^m)
 = [1+Σ_{j=1}^{m−1} y^j/(1+y^m)]^-1.
```
Pair the summands j and m−j. Their sum is cosh((m/2−j)s)/cosh(ms/2), which decreases strictly with s because logarithmic derivatives have difference |m/2−j| tanh(|m/2−j|s)−(m/2)tanh(ms/2)<0. A self-paired middle term is half the corresponding expression. Thus as p increases the denominator grows and R decreases. Since z increases with p, this holds for every positive fugacity. Consequently the expected independent-set occupancy μ=zI'/I is **strictly smaller on the cycle than on the same-size path for all n≥3 and all z>0**. This proves and extends the source's single-fugacity six-site inequality.

But the true response of occupancy to log fugacity is var(N)=(z d/dz)^2 log I, not I'/I itself. The difference in means is Δ=μ_P−μ_C>0. As z↓0, deleting the one newly forbidden endpoint-pair contributes z² to P−C, so Δ=2z²+O(z³) and Δ's logarithmic derivative is 4z²+O(z³)>0. For even n, each polynomial has the same degree m, so Δ→0 as z→∞. Since the functions are rational, Δ has a first nonzero asymptotic coefficient c z^-k with c>0,k≥1. Its logarithmic derivative is then negative for all sufficiently large z. Thus at least one variance-susceptibility crossover occurs for *every even n≥4*: the path has larger variance at low fugacity, the cycle has larger variance at high fugacity, despite the path's larger mean at every z! This is a genuine response reversal, not a chemical rigidity result. At n6,z=2 the means 188/85,132/65 and variances approximately .519862,.491361 reproduce the source's mean values. At z=10 the variances are .197553,.268680, the reverse order.

## Replay
The exact n6 autocorrelation polynomial above establishes its crossing algebraically. Independent complex recurrence checks of crossing angles (n=6,12,30,60,120) give 97.699329946,97.243610872,97.180756055,97.180755781,97.180755781 degrees. At u=1, for n=300,301,302 the absolute ratios are 1.973145,3.403771,1.097246 versus limiting 1.974203,3.428427,1.097744. Numerical checks are illustrations; the formulas prove the compact convergence and boundary layer without interpolation. This is separate from arbitrary tournament independence polynomials and from any general Lee–Yang theorem about such conflict graphs.

## Archive lenses
- [Fibonacci-fractal path/cycle conflict graph](https://github.com/eliottcassidy2000/math/commit/eb628b9f330ee4ee2d6b22bd8d3bcf03ba0c329e) supplies the transfer-root perspective; independent-set graphs here are specified literally.
- [Sixth-root categorical Fibonacci period](https://github.com/eliottcassidy2000/math/commit/dfaf7bc68a595fbe83e04b3aa40f46f374b28c46) gives the exact endpoint period used in the new scale.
- [Trace-square separation of packing data](https://github.com/eliottcassidy2000/math/commit/025d3c22652bd479c08a8905e2bd068661655e2e) distinguishes higher response from a first scalar mean; the variance crossover gives a direct path/cycle model of that distinction.
- [Transfer 1122 degree-two path/cycle determinant](https://github.com/eliottcassidy2000/each-problem/commit/104e49deb673f3fa0d415bd054933ec4d830a6a2) is another exact path/cycle boundary distinction but of score covariance, not independence-polynomial fugacity.

Next: prove or disprove a unique real positive susceptibility crossover for even n, and resolve all finite-n complex unit-circle crossings in the shrinking sixth-root boundary. No tournament extremality, general analytic continuation, or physical chemistry conclusion asserted.
