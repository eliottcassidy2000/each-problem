# Two-scale Poisson saddle for uniform staircase triangle packs

Sample a vertex-disjoint directed triangle pack uniformly from the deterministic paired staircase T_n. Let J be the triangle count, D=2n−3J its deficit, and s=(2n)^(1/3). In a fixed sufficiently small complex neighborhood of y=1,
```
 E[y^D] = exp(s²(y−1) − (s/3)(y²−1) + (4/9)(y³−1)) (1+O(1/s)).
```
The error is uniform on a smaller fixed closed disk and analytic there. Thus there is a two-scale Poisson-shaped normalization, with a signed order-s correction and a nontrivial limiting residue. Dividing only by exp(s²(y−1)) does NOT give a nonzero analytic mod-Poisson limit. This differs from the [uniform-tournament odd-cycle logarithmic law](https://github.com/eliottcassidy2000/each-problem/commit/5a85a627a877928a4c38ef4e68745faec97062f3).

For each fixed k≥1 the k-th cumulant of D is
```
   s² − 2^k s/3 + 4·3^k/9 + O_k(s^(-1)).
```
In particular (D−(s²−2s/3+4/3))/s tends to N(0,1); the variance is s²−4s/3+4+O(1/s). The triangle count is (2n−D)/3. The neighborhood assertion is local, not a global unit-circle approximation: D always equals 2n mod 3.

## Exact defect marking

The [triangle-only EGF](https://github.com/eliottcassidy2000/each-problem/commit/6f6592112a1ecd0becf563d89747ef92b03055c8) has components (one index, no triangles), (two indices, one triangle), and (three indices, two triangles). Their deficits are respectively 2, 1 and 0. Thus the numerator of E[y^D], with n! canceled, is
```
 a_n(y) = [u^n] exp(y²u+y u²+u³/6).
```

## Uniform saddle with minor arcs kept separate

Let r=r(y) be the analytic root near s of r³/2+2yr²+y²r=n. The implicit equation after scaling by s gives r=s−4y/3+O(1/s) uniformly. Put f(u)=y²u+y u²+u³/6 and b=r f'(r)+r² f''(r)=3n+O(s²). On the contour u=r exp(iθ) the exact exponent relative to the central value is f(r exp(iθ))−f(r)−inθ. Real part is bounded above by −c nθ² for small fixed |θ|: stationarity removes the linear term, Re b is comparable to n, and the third-order remainder is O(n|θ|³). The Gaussian approximation on |θ|≤n^(-1/2) log n, with the remaining central arc exponentially small in log² n, gives
```
 a_n(y) = exp(f(r)−n log r)/sqrt(2π b) (1+O(1/s)).
```
For the other arcs, outside fixed small neighborhoods of 0 and ±2π/3 the cubic term damps by Ω(n). Near ±2π/3 the quadratic term damps by Ω(s²), since Re[y r²(exp(±4πi/3)−1)]≤−c s² uniformly when y is close to 1. At distance δ from that center the cubic term is bounded above by −c s³δ²+O(s²|δ|), which can improve the exponent by only O(s). The linear term is also O(s). Thus these two secondary cubic saddles are still exponentially suppressed relative to the principal one. Branches for log and sqrt are chosen near the positive-real saddle.

## Expansion to the constant term

Define f_0(u)=u³/6−n log u. Then f_0'(s)=0, f_0''(s)=3s/2 and f_0'''(s)=0. Write r=s+α+O(1/s), α=−4y/3. The linear term in r−s−α in the total exponent is O(1) times O(1/s), because the order-s first derivatives cancel at s+α. Expanding therefore yields
```
 f(r)−n log r =
 f_0(s)+y s² + s(3α²/4+2yα+y²) + y α²+y² α + O(1/s)
 = f_0(s)+y s²−y² s/3+4y³/9+O(1/s).
```
The ratio of Gaussian denominators at y and 1 is 1+O(1/s). Divide by a_n(1). Cauchy differentiation after setting y=exp(z) gives the cumulants; setting z=i t/s after centering gives the Gaussian characteristic function.

Archive lenses: the [three-tone saddle certificate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hardy-artin-three-tone-exact-minimum-saddle-certificate.md) keeps a correlated saddle rather than independent phases; [biased birthday transport](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hadamard-biased-four-color-birthday-quadratic-coupling-20261223.md) distinguishes second-order tilt from a leading approximation; [dimer two-thirds window](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-sierpinski-dimer-two-thirds-coefficient-window.md) retains a third-order coefficient correction instead of merging it with the leading scale.
