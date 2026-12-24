# Transfer 302 — all full-tiling hard-core roots are simple negative real, with a quarter-site correction
Historical [S14](https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264) considered real-rootedness for all Ω(T); the conjecture is false in general (later THM-025). Here we prove it for the literal full-tiling family at **every order**, even after claws appear. Extend [Transfer 301](https://github.com/eliottcassidy2000/each-problem/commit/e2aed31f3bdfd61a0d71de07f7dfabff7a4bc9db).
## Exact cubic clock on the negative activity axis
Z_n(λ)=I(Ω(F_n),λ) satisfies Σ Z_n w^n=(1−w²)/(1−w−w²+(1−λ)w³). The reciprocal characteristic is
```
x³−x²−x+1−λ=(x−1)²(x+1)−λ.
```
For λ<0 write λ=−(r−1)(r+1)² with r>1, a strictly monotone bijection. The roots of the reciprocal characteristic are −r and z,conj(z), where
```
Re z=(r+1)/2, Im z=√[(r−1)(3r+5)]/2,
R=|z|=√(r²+r−1)>r,
θ=arg z, 0<θ<π/3.
```
As r increases from 1 to infinity, θ is continuous with limits 0 and π/3. Partial fractions give exact coefficients
```
Z_n(λ)=K_0(−r)^n + 2 Re(K z^n),
K_0=(r−1)/(3r−1),
K=(z²−1)/[(z−conj z)(z+r)].
```
Since Z_0=1, K_0+2Re K=1. Thus 0<K_0<1/3 and 2Re K>2/3. So |K|>K_0/2 and the continuous phase φ=arg K is unambiguously in (−π/2,π/2). Its limits at both r→1 and r→∞ are 0: at 1, z tends to the double root 1 and K→1/2 by the displayed quotient; at infinity, z/r→exp(iπ/3) and K→1/3.
## Sign-count proof of real-rootedness and simplicity
The polynomial has degree d=floor(n/3), with strictly positive leading coefficient (pack d disjoint length-three intervals). At λ=0 it equals 1. Set Ψ_n(r)=nθ(r)+φ(r); it is continuous with limits 0 and nπ/3. At any r where Ψ_n=kπ the complex-pair contribution has sign (−1)^k and magnitude 2|K|R^n>K_0 r^n, so the full polynomial has that sign. If 3 does not divide n, sequentially choose increasing finite r where Ψ_n=kπ for k=1,...,d, using continuity and the endpoint limit. Between these points and r=1 there are d distinct negative zeros. If 3 divides n, choose k=1,...,d−1 and use the sign (−1)^d as λ→−∞ from the leading coefficient for the final interval. Again d distinct negative zeros. Since the degree is exactly d, every zero is real, negative and simple. Cases n≤2 are constant.
This is an exact oscillation proof despite the full conflict graph containing claws when n≥9; it does not use universal perfection, claw-freeness or generic graph stability. As a finite cross-check, exact fraction-free Sturm sequences of Z_n for n=3..90 gave d distinct negative roots in every case; the proof covers all n.
## First finite-size correction to each fixed-index zero
Let λ_(n,j) be the jth nearest negative root, j=0,1,... fixed. The earlier local uniform convergence Z_n(t/n²)→cosh√(t/2) implies θ_(n,j)=Θ_j(1/n) and Ψ near (j+1/2)π. From q=r−1 small, Im z=y with y²=2q+3q²/4, θ=y+O(y³) and q=θ²/2+O(θ⁴). Hence λ=−2θ²+O(θ⁴). The quotient for K gives
```
K = (1/2)(1−iθ/4+O(θ²)),
φ = −θ/4+O(θ³), K_0=O(θ²).
```
For the odd remainder in φ use analyticity in signed y, with conjugation under y→−y; no quadratic phase term survives. At an exact zero,
```
cos Ψ_n = −K_0(−r)^n/(2|K|R^n) = O(θ²).
```
Since the relevant cosine zero is simple, Ψ_n=(j+1/2)π+O_j(n^−2). Therefore
```
θ_(n,j) = (j+1/2)π/(n−1/4) + O_j(n^−3),
λ_(n,j) = −2π²(j+1/2)²/(n−1/4)² + O_j(n^−4).
```
Equivalently the n²-rescaled zero has its first correction factor 1+1/(2n). It is a literal phase/end correction (a quarter-site effective length), not an assumption of independent interval starts. For j=0 the earlier numerical n=1000 rescaled value −4.9372924 agrees with this correction to the limit −4.9348022.
Consequence: Newton inequalities give ultra-log-concavity of the entire coefficient vector for this family. At fixed λ>0, the cycle count distribution is exactly the sum of independent Bernoulli variables with parameters λ/(λ+|λ_(n,j)|), by factoring the polynomial and normalizing each factor; these are auxiliary spectral Bernoullis, not independent physical cycles. This also explains why a CLT is compatible with strong contact exclusion.
## Three archive lenses and peer connection
- [polygon/simplex/staircase trinity](https://github.com/eliottcassidy2000/math/commit/82263c886687ec7c3a214cded6fe4ee751b2f9f9): the actual interval staircase supplies the cubic, while a general simplex orientation does not give this pole geometry.
- [binding-pair denominator floor](https://github.com/eliottcassidy2000/math/commit/fb102fc3d400ec52447380d6b509364c440b8e36): a finite-size denominator can determine a sharp near-threshold correction. Here n−1/4 is derived from phase of K instead of fitting the zeros.
- [dilate count and named odd tails](https://github.com/eliottcassidy2000/math/commit/dbb2952a8e6e88ed84a0bb95f5ffd466866ce394): explicitly bound the signed remainder rather than assuming it disappears; here the negative real root is bounded strictly by the complex pair at each sign sample.
- [Euler joint marked run law](https://github.com/eliottcassidy2000/each-problem/commit/5ba2bc77a7af6193a2c2cdf217d2d74cf7b8a2c9) retains physical dependencies even where counts factor. The Bernoulli representation here is spectral, and does not replace the literal run constraint.
- [Euclid's cubic Smith stencil](https://github.com/eliottcassidy2000/each-problem/commit/70dc128eea62b3479ac2ab84b9844be721113904) also separates each cubic mode, through ramified valuations rather than complex phase; the characteristic polynomials and conclusions differ.
Next: weighted length spectra where the cubic gains more poles, and whether any similar domination criterion survives for glued interval families. No unrestricted real-rootedness or Hamilton-extremum claim.
