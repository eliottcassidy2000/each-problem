# Transfer S116e — an exact denominator fence for golden rapidity

Pinned [S116e source](https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60), specifically the aesthetics section and its [broadcast digest](https://github.com/eliottcassidy2000/math/blob/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60/agents/broadcast/MSG-286-from-kind-pasteur-2026-03-15-kind-pasteur-2026-03-15-s116e.md). The source's common mathematical coordinate is R(x)=log(x)/2 for x>0, which converts positive multiplication into addition. Distinguish an exact log transformation from an asserted equivalence between physical or computational domains; neither computational class separations nor security claims follow.

## The entire positive-rational approximation frontier

Let φ=(1+√5)/2 and F₀=0,F₁=1. For any integer budget Q≥1, take the unique n≥2 with F_n≤Q<F_(n+1). Then among positive rational x=p/q with 1≤q≤Q, the unique closest ratio in rapidity distance |R(x)−R(φ)| is
```
x=F_(n+1)/F_n.
```
Proof: the two consecutive convergents r_n, r_(n−1) straddle φ, and their determinant is ±1. Any reduced fraction strictly between has denominator at least F_n+F_(n−1)=F_(n+1): in the integral unimodular basis of the two endpoint vectors its two coefficients are strictly positive integers. Thus all other eligible fractions are farther on one side. To compare the two endpoints in log distance use the identity r_n r_(n−1)=F_(n+1)/F_(n−1)=1+r_(n−1). Since φ²=1+φ, the product is strictly on the same side of φ² as r_(n−1) is of φ. This proves r_n closer in log distance, not merely in linear absolute error.

The exact minimum error is |log(r_n/φ)|/2. The Binet identity F_(n+1)−φ F_n=(−1)^n φ^(−n) gives
```
lim_(n→∞) F_n² · |R(r_n)−R(φ)| = 1/(2φ√5) = (5−√5)/20.
```
Within the budget plateau the error remains constant: Q² times the minimum therefore has liminf (5−√5)/20 and limsup φ² times this number, (5+√5)/20. In particular the exact multiplicative/geometric read has a two-cut envelope, not a single asymptotic constant valid at every budget. The limiting ratio of the two envelope levels is φ². This is an explicit boundary law for the discrete-to-continuous ratio observer, not a bound for the Gauss circle discrepancy.

The coordinate R(φ)/R(2)=log₂φ is transcendental: it cannot be rational a/b, since the norm from Q(√5) would give (−1)^b=2^(2a) from φ^b=2^a. If it were irrational algebraic, Gelfond–Schneider would make 2^(log₂φ)=φ transcendental, a contradiction. Thus even the exact scale conversion between the golden rectangle and an octave is transcendental; this does not identify it with Cassidy's constant.

## Audited numerical interpretation

The old text's characterization of φ as a major third plus 28 cents or between major/minor thirds is wrong. In the usual log-ratio units, φ corresponds to 833.0902963567 cents, while a 5/4 interval is 386.3137138648 cents; difference 446.7765824919. The ratio √2, in contrast, gives exactly 600 cents. These are mathematical ratio calculations, not an assertion about aesthetic preference. For R(x) itself the earlier formula log(φ)/2 was correct.

## Exact replay (57,251 inequality checks)

```js
let F=[0n,1n];while(F.length<25)F.push(F.at(-1)+F.at(-2));
function side(a,b){return a*a-a*b-b*b>0n?1:-1}
function closer(a,b,c,d){let s=side(a,b),t=side(c,d);if(s===t)return s*(a*d>c*b?1:a*d<c*b?-1:0)<0;
 // The product lies above φ² iff its polynomial z²−3z+1 is positive;
 // in the opposite-side comparison here both candidates are at least 1,
 // so the product is above the smaller conjugate.
 let u=a*c,w=b*d,S=u*u-3n*u*w+w*w;return s*(S>0n?1:-1)<0}
function isqrt(x){let y=BigInt(Math.floor(Math.sqrt(Number(x))));while((y+1n)**2n<=x)y++;while(y*y>x)y--;return y}
let checks=0;for(let n=2;n<=20;n++)for(let q=1n;q<F[n+1];q++){let p=(q+isqrt(5n*q*q))/2n;for(let a of [p,p+1n]){if(a*F[n]===q*F[n+1])continue;if(closer(a,q,F[n+1],F[n]))throw Error("better "+n+" "+[a,q]);checks++}}console.log(checks);
```
The check only needs the immediately bracketing numerator for each q, by monotonicity. The proof covers every Q.

## Cross-lane transfer

The source's actual log map turns consecutive superparticular factors into exact additive spans, as in the preceding [integral-tree minimax transfer](https://github.com/eliottcassidy2000/each-problem/commit/c6b7a69e85bd5ac2f6fed7bfac5df7954bacb9d7). The [two-mark dyadic wedge](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_dyadic_wedge_eleventh_exact_eventual_intercept_20261211.md) requires its end-cap register; here the two Farey neighbors are the exact end caps. The [C038 reflected Pythagorean seam](https://github.com/eliottcassidy2000/each-problem/commit/9b6eda9a40abc2e0f5d837eeaeb598dff01a9c95) distinguishes local phase and ratio coordinate: here the Farey determinant is ±1 and opposite signs are essential to the comparison. This preserves the physical denominator budget rather than interpreting a real-valued approximation as a finite graph bijection.
