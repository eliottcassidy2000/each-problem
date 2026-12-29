# S38: Farey clearance distribution with a microscopic arithmetic boundary layer

[Source S38](https://github.com/eliottcassidy2000/math/commit/ff20a35c17e54271a5faa76ed4a3c01d08b39969) records the exact measure-zero unit witness of the AP {1,…,n−1}. Its grid argument checks only actual grid points; the Farey tent rule below also forces every maximizer onto that grid. Develop the older [Farey-level14 collapse slope and Mordell–Tornheim slice](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/03-artifacts/drafts/hp0cap-hpartA-new-strategies-macmini-S96.md) into a quantitative bulk-to-boundary distribution. Classical Farey gap limit theory is related (e.g. [Marklof, Smallest denominators](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/blms.13034)); the calculation below uses the clearance scalar rather than gap length. No literature priority or general Lonely Runner result is asserted.

## 1. Exact physical tents

Write N=n−1, f_N(t)=min_(1≤j≤N)||jt||. Consecutive Farey neighbors a/b<c/d of order N satisfy bc−ad=1, b+d>N. On their closed chamber
```
f_N(t)=min(bt−a,c−dt).
```
Indeed every candidate integer fraction e/j with j≤N lies outside the open chamber. If it is left, j t−e≥bt−a at both endpoints: at the left by nonnegativity, and at c/d by the integer determinant jc−de≥1. The two affine functions therefore preserve this inequality throughout. Right candidates obey the converse argument. The two named endpoints achieve the minimum. Thus the chamber maximum is 1/(b+d) at its mediant and the overall maximum is 1/(N+1), attained exactly by the reduced fractions with denominator N+1. This fills the off-grid omission.

Under Haar time, the chamber has probability 1/(bd), and conditionally its clearance is uniform on [0,1/(b+d)] (the two linear slopes produce constant density). Every ordered coprime b,d≤N with b+d>N occurs exactly once. Consequently for Z_N=Nf_N(t),
```
P(Z_N≥u)=Σ_(b,d≤N, gcd=1, b+d>N) (1−u(b+d)/N)_+ /(bd)      (0≤u≤1).
E[Z_N^r]=N^r/(r+1) Σ 1/[bd(b+d)^r], r>−1.
```
No clock independence assumption is used; each chamber carries its own literal pair.

## 2. Quantitative limiting law

Uniformly for 0≤u≤1,
```
P(Z_N≥u)=B(u)+O(log²(2N)/N),
B(u)=6/π² ∫_(0<x,y≤1, x+y>1) (1−u(x+y))_+/(xy) dxdy.
```
To verify the rate, apply Möbius inversion for gcd. For a real mesh size Q=N/k≥1 write the unconditioned sum as the two-dimensional Riemann sum on that same triangle with spacing h=1/Q. Its discrepancy is O(h log(2Q)) uniformly in u. Here is a bound that respects the singular corners: for each inner row x=b/Q≤1−h, y↦(1−u(x+y))_+/y is nonnegative decreasing on [1−x,1]. The inner quadrature error is at most O(h/(1−x)), including rounded interval endpoints. Multiplying by h/x and summing costs O(h log(2Q)). The excluded top strip x>1−h has at most one row and contributes O(h log(2Q)) both discretely (harmonic sum in y) and continuously. For the outer Riemann sum, put
```
G(x)=1/x ∫_(1−x)^1 (1−u(x+y))_+/y dy
    =∫_0^1 (1−u(1+x(1−z)))_+/(1−xz) dz.
```
It is bounded near x=0, and the absolute derivative is O(1+1/(1−x)) for x<1: the numerator derivative divided by denominator has absolute value ≤1, while the remaining derivative is bounded by ∫_0^1 z/(1−xz)^2 dz≤1/(1−x). The omitted top strip G-integral is O(h log(2Q)); the variation before it is O(log(2Q)). This proves the asserted quadrature error, also for noninteger Q. Summing k^(-2) errors gives O(log²(2N)/N), and Σ_{k>N} k^(-2)=O(1/N) handles the density tail. The primitive lattice density is 1/ζ(2)=6/π².

The exact limit simplifies to:
```
B(u)=1−12u/π²,                         0≤u≤1/2,
B(u)=12/π² ∫_1^(1/u) (1/v−u) log(1/(v−1)) dv, 1/2≤u≤1.
```
The change v=x+y yields ∫_{v−1}^1 dx/[x(v−x)]=(2/v) log(1/(v−1)). At u≤1/2 the positive part is unnecessary, and the integral of (x+y)/(xy) over the triangle is 2. In fact the finite bottom law for μ≤1/(2N−1) is P(f_N≥μ)=1−2μΣ_{b≤N}φ(b)/b; both endpoints of every internal Farey fraction count its reciprocal denominator, while the two boundary endpoints jointly give 2.

The limiting mean is 6log2/π². Integrate the conditional chamber mean: the limiting integral reduces to (6/π²)∫_0^1 −log w/(1+w)^2 dw=(6/π²)log2. Near the top,
```
B(1−ε)=(6/π²)ε² log(1/ε)+(9/π²)ε²+O(ε³ log(1/ε)).
```
Indeed v=1+w, upper end ε/(1−ε), integrand (ε−w+O(w²))(-log w), and ∫_0^ε(ε−w)(−log w)dw=(ε²/2)log(1/ε)+3ε²/4. The limiting small-area law is quadratically thin with a logarithmic factor.

## 3. Microscopic arithmetic law and the random denominator scale

The preceding uniform *absolute* bound cannot be treated as a relative asymptotic at a one-tooth boundary. Set n=N+1. In the highest shell 1/(n+1)<μ<1/n, only pairs b+d=n survive, and
```
P(f_N≥μ)=2(1/n−μ) H_n^*,
H_n^*=Σ_(1≤b<n,(b,n)=1) 1/b.
```
This is the old collapse slope written in harmonic form. The full conditional law of the surviving named b is
```
P(b|safe at μ) = [1/b + 1/(n−b)]/(2 H_n^*).
```
The normalized distance of the actual clearance below its peak is independently uniform on [0,1], because every surviving truncated tent has a constant height density over the same interval. Conditional left/right branch probabilities are proportional to 1/b and 1/(n−b).

For every n→∞, not just primes, the random variable log(min(b,n−b))/log n under this safe-time law tends in distribution to uniform [0,1]. For fixed 0<t<1, put X=n^t. The total weight with min(b,n−b)≤X is
```
[Σ_(b≤X,(b,n)=1) 1/b + Σ_(b≤X,(b,n)=1) 1/(n−b)]/H_n^*.
```
The second sum is O(X/n). By Möbius inversion and harmonic-number asymptotics,
```
Σ_(b≤X,(b,n)=1) 1/b
= φ(n)/n [log X+γ+Σ_(p|n) log p/(p−1)] + O(τ(n)log(2n)/X).
```
This follows by summing μ(d)H_floor(X/d)/d over d|n,d≤X and extending the logarithmic main term to all divisors; the omitted terms are bounded by τ(n)log(2n)/X. Elementary prime-divisor splitting at (log n)^2 bounds the correction Σ log p/(p−1)=O((log log n)²)=o(log n); large primes contribute ≤log n/(log n)². The standard elementary divisor bound τ(n)=n^o(1) and φ(n)/n≥1/τ(n) make the error o(φ(n)/n). The same calculation at X=n−1 (or n, n itself nonunit) gives H_n^*~(φ(n)/n)log n. The ratio tends to t. Thus the top safe time disproportionately selects *highly unequal* Farey denominator pairs, with all logarithmic scales present, even though the top witnesses have a single physical grid denominator.

In particular for fixed 0<c<1/2 and μ=1/n−c/n²,
```
P(f_N≥μ) ~ 2c φ(n) log n / n³.
```
Along primes the rescaled area n²/log n tends to 2c; along primorials it tends to 0 (Euler product), while the limiting continuum law has no such arithmetic index. This establishes a concrete discrete-to-continuous boundary layer rather than a universal epsilon or Hardy discrepancy proof.

## 4. Exact checks

The elementary tent formula was checked at ten rational positions in every Farey chamber for N=2..44 (9,238 chambers, 92,380 exact integer checks). The rational test:
```js
let gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};let checks=0;for(let N=2;N<=44;N++){
let F=[];for(let b=1;b<=N;b++)for(let a=0;a<=b;a++)if(gcd(a,b)===1)F.push([a,b]);F.sort((u,v)=>u[0]*v[1]-v[0]*u[1]);
for(let j=0;j<F.length-1;j++){let [a,b]=F[j],[c,d]=F[j+1];if(b*c-a*d!==1||b+d<=N)throw Error("Farey");
for(let h=0;h<=9;h++){let k=a*d*(9-h)+c*b*h,q=9*b*d;let actual=q;
for(let m=1;m<=N;m++){let r=(m*k)%q;actual=Math.min(actual,r,q-r)}if(actual!==Math.min(b*k-a*q,c*q-d*k))throw Error("tent");checks++}}}console.log(checks)
```
Floating sums at N=1000 give mean .421225 and survival at u=.3,.7,.9 approximately .635107,.167242,.024104. Limit mean ≈.421383. These are diagnostics only.

Three source lenses: [S38 unit witnesses](https://github.com/eliottcassidy2000/math/commit/ff20a35c17e54271a5faa76ed4a3c01d08b39969), [S96 collapse slope](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/03-artifacts/drafts/hp0cap-hpartA-new-strategies-macmini-S96.md), [THM-622 Farey-cell void](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-622-farey-cell-void-reduction.md). Peer [Shannon's chamber entropy](https://github.com/eliottcassidy2000/each-problem/commit/30fcd971b63be595c242440374e6c2986475ffde) also needs literal Haar chamber weights; this adds the conditional clearance and the logarithmic scale of the surviving endpoint. [Hardy's weighted phase law](https://github.com/eliottcassidy2000/each-problem/commit/38bcd71eb67a50e5d1560a85e0a6fe9820e21738) illustrates the distinct sampling operators. No upper bound for the Hardy circle/divisor discrepancies or broader Lonely Runner conjecture follows.
