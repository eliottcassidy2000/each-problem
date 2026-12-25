# S67h transfer: full tropical spectral expansion with a Bernoulli boundary mark

Source [Opus March 13 S67h](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), index 222/raw223, pass 486. This closes the archived request for the leading correction to the Clausen-function tropical dominance ratio. There is **no log n/n term**: the half-integer spectral grid cancels it. The next terms are a residue-sensitive Bernoulli polynomial, and the argument applies to a continuum of thresholds.

## Exact half-grid

For the odd carousel n=2m+1, the unordered nontrivial squared ordinary adjacency eigenvalues, one from each conjugate pair, are
```
Q_j = 1/(4 sin²(π(j−1/2)/n)),   j=1,...,m.
```
This is the even-index formula from the [spectral conductor identity](https://github.com/eliottcassidy2000/each-problem/commit/91c08ebcc77ec4e22dbd88fdf82c2f0dd5890cda) after reversing their order. Their total is (n²−1)/8, and product is one. In particular all thresholds τ≤1/4 have exact tropical sum −m log τ (τ>0). For a fixed τ>1/4 put
```
a=arcsin(1/(2 sqrt τ))/π,
f(t)=−log(4τ sin² πt),
r=ceil(n a+1/2)−1,    δ=r−na in [−1/2,1/2).
S_n(τ)=Σ max(log(Q_j/τ),0) = Σ_(j=1..r) f((j−1/2)/n).
```
If a grid point lies exactly at threshold, it contributes zero, so either choice of including it gives the same sum. The exact count of modes strictly above τ is r (cap by m if needed); after normalization by m it tends to 2a. This is a heavy-tail spectral counting measure, not a random-matrix level-spacing claim.

## All-order expansion

Let B_k be Bernoulli polynomials. On every compact τ-interval in (1/4,∞), for any fixed K,
```
S_n(τ) =
 n [Cl₂(2πa)/π − a log τ] − log 2
 + Σ_(k=1..K) B_(k+1)(δ+1/2) f^(k)(a)/[(k+1)! n^k]
 + O_K(n^(−K−1)).
```
The O constant is uniform in τ on that compact set and δ, including a threshold exactly on the grid. Here Clausen Cl₂(θ) is −∫_0^θ log(2 sin(v/2)) dv. The first three correction coefficients are
```
c1 = f'(a)(δ²/2−1/24),
c2 = f''(a)(δ³/6−δ/24),
c3 = f'''(a)(δ⁴/24−δ²/48+7/5760).
```
Proof: split f into g(t)=−2log(sin πt/(πt)), an analytic even function at zero, and h(t)=−2log(2πt)−logτ. Put b=r/n. The singular half-integer product is exactly Γ(r+1/2)/Γ(1/2). Stirling at r+1/2 gives the constant −log2, and its inverse powers cancel the spurious lower-end derivatives of midpoint Euler–Maclaurin for g. For example the singular terms beyond the integral are −log2+1/(12r)−7/(1440r³); midpoint g terms are −g'(b)/(24n)+7g'''(b)/(5760n³). Since h'=−2/t and h'''=−4/t³, these combine into −f'(b)/(24n)+7f'''(b)/(5760n³). All higher orders cancel in exactly the same way, by the Stirling Bernoulli-polynomial expansion at 1/2 and the evenness of g at zero. The constant −logτ integrates exactly on the midpoint grid. Now expand the upper endpoint from b to a, with b=a+δ/n and f(a)=0. The Bernoulli addition identity B_k(δ+1/2)=Σ binom(k,j) B_j(1/2)δ^(k−j) gives the displayed coefficients. Stirling and midpoint remainders are uniform because b stays in a compact subinterval of (0,1/2). The first term is the elementary Clausen integral. Thus the half-grid removes any logarithmic correction from the singular origin.

## Tropical threshold τ=1: explicit mod-six law

Here a=1/6, and for odd n congruent to 1,3,5 modulo 6, δ=−1/6,−1/2,+1/6, respectively. The archive's strict threshold count is floor((n+1)/6). f'(a)=−2π√3, f''(a)=8π², f'''(a)=−16π³√3. Therefore
```
S_n(1)= n Cl₂(π/3)/π − log2 + c1/n + c2/n² + O(n^−3)
n mod6:          1             3             5
c1:           π√3/18       −π√3/6        π√3/18
c2:           4π²/81          0          −4π²/81.
```
The denominator in the archived ratio is log R_n(1)=log F_n=n logφ−(log5)/2+log(1+φ^(−2n)), since n is odd. Thus
```
κ_n = κ + [κ log(√5)−log2]/(n logφ) + O(n^−2)
κ = Cl₂(π/3)/(π logφ) ≈ 0.671359119613
coefficient of 1/n ≈ −0.317722388803.
```
The corrected O(1/n) rate is rigorous; no O(log n/n) contribution is present. There is still a small mod-six ripple. In consecutive odd orders the 1→3 transition eventually decreases κ_n, and 3→5,5→1 increase it. To see this expand the denominator through n^−2: common n^−2 contributions cancel to that order between consecutive sizes; the difference in c1/logφ is −2π√3/(9 logφ) for 1→3, its opposite for 3→5, and zero for 5→1. Combine with −2 times the negative 1/n coefficient. The signs follow already from 0.99<Cl₂(π/3)<1.09 (group its alternating blocks in the sine series) and 0.48<logφ<0.49. Along each fixed residue mod6 κ_n is eventually increasing, and on the two prime residues 1 and 5 it is eventually increasing even when crossing between them, since c1 matches and the leading gap has size ≥ constant/n². This is a precise explanation of the observed tiny convergence irregularity.

The archive's denominator integral must involve log(1+4sin²), not log(5+4sin²): logF is sum log(1+4sin²) because product Q=1. The leading exact 2 logφ per m follows from the first integral or from Binet. The physical Hamilton count is not this determinant or tropical sum.

## Numerical verification (proof above is analytic)

Fifteen n mod6 checks from 31 to 485 compare the cubic expansion and Binet ratio; independent midpoint singular removal plus Simpson integration checks six thresholds 0.3,0.5,1,2,5,10 at eleven orders each. For τ=1, n=481,483,485, the residual after cubic terms is about −4.97e−11, −3.41e−13, +4.85e−11 (double precision). The n^4 residuals stay bounded on the checked ranges, as expected.
```js
function data(n,tau){let a=Math.asin(1/(2*Math.sqrt(tau)))/Math.PI,r=Math.ceil(n*a+.5-1e-11)-1,delta=r-n*a,f1=-2*Math.PI/Math.tan(Math.PI*a),f2=2*Math.PI**2/Math.sin(Math.PI*a)**2,f3=-4*Math.PI**3*Math.cos(Math.PI*a)/Math.sin(Math.PI*a)**3;let s=0;for(let j=1;j<=r;j++)s-=Math.log(4*tau*Math.sin(Math.PI*(j-.5)/n)**2);return {a,r,delta,s,c1:f1*(delta**2/2-1/24),c2:f2*(delta**3/6-delta/24),c3:f3*(delta**4/24-delta**2/48+7/5760)}}
const I=1.014941606409653625/Math.PI,phi=(1+Math.sqrt(5))/2;
for(let n of [31,33,35,61,63,65,121,123,125,241,243,245,481,483,485]){let r=data(n,1),e=r.s-(n*I-Math.log(2)+r.c1/n+r.c2/n**2+r.c3/n**3),kap=r.s/(n*Math.log(phi)-.5*Math.log(5)+Math.log1p(phi**(-2*n)));console.log([n,r.delta,r.r,e,kap])}
function integral(tau,a){let N=8192,h=a/N;let g=t=>t===0?0:-2*Math.log(Math.sin(Math.PI*t)/(Math.PI*t));let s=g(a);for(let j=1;j<N;j++)s+=(j%2?4:2)*g(j*h);return -2*a*(Math.log(2*Math.PI*a)-1)-a*Math.log(tau)+h*s/3}
for(let tau of [.3,.5,1,2,5,10]){let max=0;for(let n=41;n<=241;n+=20){let r=data(n,tau),I=integral(tau,r.a),pred=n*I-Math.log(2)+r.c1/n+r.c2/n**2+r.c3/n**3;max=Math.max(max,Math.abs(r.s-pred)*n**4)}console.log([tau,max])}
```
Three archive lenses: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) separate determinant from tropical truncation; [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) keep the half-grid endpoint; [Riesz resummation](https://github.com/eliottcassidy2000/math/commit/b8e1b51df6ca46c8d45ef221ca0fa9c1f43f9394) distinguishes the finite singular remainder from the macroscopic integral. The peer's [second-order inflation gap](https://github.com/eliottcassidy2000/each-problem/commit/5bcdaf0dc78ddee455cfce9ff456e9a2d4c2160f) and [chord-noise onset](https://github.com/eliottcassidy2000/each-problem/commit/859e1349a1b1907a7845884ebab9e7ec3a275968) involve different spectral resummations with their own cancellation mechanisms. None implies a finite H error estimate or a general spectral extremal theorem.
