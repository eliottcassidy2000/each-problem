# A cubic correction for moments of the Tribonacci deletion stock

In the [ribbon deletion product](https://github.com/eliottcassidy2000/each-problem/commit/9efc033274c768c1a9b50fa9b56f45947397574a), let n be the original board size, d the number deleted, g=d+1 the number of gaps and m=n-d the retained size. Let X=H(card)/(c^g tau^m), where c tau^ell is the dominant Tribonacci term. With delta_ell=log(T_ell/(c tau^ell)), define for fixed real u
```
B_u(z)=sum_(ell≥0) (exp(u delta_ell)-1) z^ell,
p0=g/(m+g)=g/(n+1).
```
B_u is analytic in a disk of radius greater than one. If g=o(n) and g≥c0 sqrt(n) for some c0>0, then
```
log E X^u =
   g p0 B_u(1)
   - g p0² [B'_u(1)+B_u(1)^2]
   + O_u(g p0³) + o(1).
```
In particular at g/n^(2/3)→a>0, after the leading Poisson normalization the moment ratio tends to exp(-a³[B'_u(1)+B_u(1)^2]). This is a second scale for moments on physical ribbon cards; it is not a Chan–Pak coverage claim.

## Coefficient saddle

Put W_u(z)=1/(1-z)+B_u(z); its coefficients are bounded between strictly positive constants depending only on u. The exact weak-composition formula is E X^u=[z^m]W_u(z)^g/[z^m]W_0(z)^g. For a radius r=1-p, the coefficient is W_u(r)^g r^(-m) times the probability that a sum of g iid variables with law [z^ell]W_u(z) r^ell/W_u(r) equals m. Use the radius with single-variable mean m/g. It exists uniquely by positivity and the monotonicity of the mean (the derivative with respect to log r is the variance). As m/g→∞ that radius tends to one. For u=0 it has p=p0 exactly.

Write the saddle exponent per gap as f_u(p)=log W_u(1-p)−(m/g)log(1-p). Set B=B_u(1), D=B'_u(1). Then
```
f_u(p)=f_0(p)+Bp−(D+B²/2)p²+O_u(p³);
f_0''(p0)=1/[p0²(1−p0)].
```
The mean-matching p first satisfies p/p0→1 (from mean=1/p+O(1)), and its stationarity gives p=p0−Bp0²+O_u(p0³). Taylor expansion around p0 contributes another −B²p0²/2 at the adjusted saddle. Thus g(f_u(p)−f_0(p0)) has the two displayed terms and O_u(gp0³) remainder.

## Why the local probabilities do not consume the second scale

At either radius p, the single-variable variance is p^(-2)(1+O_u(p)) and the third absolute centered moment is O_u(p^(-3)). The variance follows by differentiating the analytic expansion, and the moment bound by comparison with the geometric law. In fact the tilted law contains a fixed positive mixture share of the geometric law at radius 1−p: all its coefficient weights before normalization lie between two positive constants. Hence for |theta|≤pi its characteristic function has modulus at most exp[-c_u min((theta/p)^2,1)], using the exact geometric characteristic function. Fourier inversion at the exact mean, on theta=p x/sqrt(g), therefore gives probability (1+o(1)) p/sqrt(2 pi g). The small-angle expansion converges pointwise to the Gaussian by the third-moment bound, and the displayed envelope dominates the integral for |theta|≤p. The remainder |theta|>p is O(exp(-c_u g)), negligible relative to p/sqrt(g) because p is at least a constant times 1/g in the stated regime. The two p's have ratio tending to one, so the logarithm of the probability ratio is o(1).

A positive-weight numerical coefficient replay used m≤7,601 and u=±1. At n=8,000,g=400 the measured log residuals after the first term were −0.639610 and −1.501990; the quadratic saddle terms were −0.644652 and −1.626698, respectively. The proof, not this finite numerical approximation, supplies the limit.

## Transfer records

Indices 572 and 573 ([S90db](https://github.com/eliottcassidy2000/math/commit/408456383a7a2afdbae658678ad00ea044aa4a23), [S90dc](https://github.com/eliottcassidy2000/math/commit/b063f294c2a90e37465ffb225f29fd5ae8129ede)) are metadata-only pins. Substitute [mean-zero Laurent saddle](https://github.com/eliottcassidy2000/math/commit/3ecd34d411a75ff772399a102bdbd3bfe3736fbb) for the moment-matching radius, and the [cumulant–cycle generating-function bridge](https://github.com/eliottcassidy2000/math/commit/95371738c38a60e6798729855e748504a3a81018) for taking the logarithm before pricing interacting marks. Index 574, [S90dd tiling-graph counts](https://github.com/eliottcassidy2000/math/commit/11c966416aeb6ba1630780818de1e2837c5c2c4b), is a separate reminder that a named deck, an unlabelled tiling graph and scalar count coincide only with explicit normalization.
