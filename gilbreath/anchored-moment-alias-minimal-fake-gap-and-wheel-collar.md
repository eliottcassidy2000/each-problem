# An anchored moment alias can depart the prime sequence by a gap of just two

The [arbitrary-prefix cooling construction](https://github.com/eliottcassidy2000/each-problem/blob/e7d1b38f8c8e197b9b2ebab1b7318bbc47e22d08/gilbreath/moment-alias-preserves-arbitrary-consecutive-prime-prefix.md) preserves a genuine prime prefix, then inserts a synthetic gap two to obtain an exact apex 1 before a late moment edit. The first departure from the true primes can itself be a gap of **exactly two**, to a certified composite. An arbitrarily long bounded-gap wheel collar can follow before either tape uses a large ramp gap. This does not make the full suffix prime or give bounded maximum gaps on the whole tape.

## Prime prefix and small-gap collar

Fix a prescribed true prime prefix, a finite wheel of odd primes with product P, a gap congruence modulus M, and a moment order m≥1. Choose an odd prime b not dividing P. By CRT and Dirichlet's theorem choose a prime q beyond the prescribed prefix, b, and every wheel prime, subject to
```
q ≡ −1 mod P,    q ≡ −2 mod b.
```
These are unit conditions for q, and q+2 is a composite unit at every wheel prime. Use **all consecutive primes through q**, then q+2 as the very first synthetic label. The gap two is the smallest possible positive even gap.

For any J≥0, continue from q through q+2JP+2 using every odd integer prime to P in that interval. The last two are q+2JP and q+2JP+2, with gap two. Every synthetic label here is a wheel unit, and the gaps on this collar are bounded by the largest cyclic gap between successive units modulo 2P. This bound is independent of J, M and m. For J=0 the collar consists just of the departure gap two.

## Cooling and the edit

Let k be the number of frozen gaps through the last collar label. Append gaps C,2C,3C,… for a large even multiple C of PM. After two folds the frozen strip occupies columns 0,…,k−1, the entry at k−1 is 2, and all columns ≥k are zero. Thus the last entry stays 2 and the whole strip eventually lies in [0,2]. For a direct proof, proceed from right to left. Once the downstream strip is bounded by 2, a cell above 2 decreases by every nonzero downstream entry; such entries occur infinitely often, since eventual downstream zero would force eventual zero at each column to its right. Once a cell is within [0,2] it cannot leave. The leading value is odd throughout and is therefore exactly 1 after cooling.

At dyadic depth n, alter the gaps by C times the coefficient vector of x^(n−m)(x−1)^m, so moments 0 through m−1 and pointwise congruence modulo M remain equal. The modified labels on the ramp stay in the same unit class at each wheel prime. For sufficiently large n the gaps are positive. At row T=n−m−k the edit has not reached the frozen columns. Compare to the integer proxy with zero initial frozen gaps and the unscaled ramp and edit. At row T its unedited part vanishes in columns ≥k. Subtract its unedited row from the edited proxy row at this splice (use signed integers for that subtraction, then resume absolute differences). The resulting proxy is zero on frozen columns and equals the actual modified row divided by C at every other column. Since absolute differences are Lipschitz under the sum of the two input errors, at the final apex the discrepancy between the actual modified row and C times the proxy is at most
```
E = 2 Σ_{j=0}^{k−1} binom(m+k,j).
```
The parity of the corrected proxy at the apex is the Rule-90 response to the edit alone. At dyadic n this reads the two endpoints of the gap tape, so it equals one. Choose C>E+1 before choosing n, so the true second apex is strictly above 1. It is odd. The fixture below uses a smaller C verified directly.

## Fixture

Through q=167 there are 39 true consecutive prime labels. The first false label is 169=13². For P=105, the unit condition still holds. With C=6720, moments 0–3 and all pointwise gap residues modulo 64 agree. At depth 8192, the exact apices are 1 and 6679 with J=0, or 1 and 6535 with J=3. The latter postpones the large ramp by 145 bounded gaps, all at most ten.

```js
const P=105,q=167,C=6720,n=8192;
const gcd=(x,y)=>y?gcd(y,x%y):x;
function prime(x){for(let d=2;d*d<=x;d++)if(x%d===0)return false;return x>=2;}
function apex(a){for(let l=a.length;l>1;l--)for(let i=0;i<l-1;i++)a[i]=Math.abs(a[i+1]-a[i]);return a[0];}
for(const [J,want,worst] of [[0,6679,2],[3,6535,10]]){
 const L=Array.from({length:q-1},(_,i)=>i+2).filter(prime);
 for(let j=2;j<=2+2*J*P;j+=2)if(gcd(q+j,P)===1)L.push(q+j);
 const g=L.slice(1).map((v,i)=>v-L[i]);
 if(L[38]!==167||L[39]!==169||prime(L[39])||Math.max(...g.slice(38))!==worst||L.at(-1)-L.at(-2)!==2)throw Error("collar");
 const a=Array.from({length:n+1},(_,i)=>i<g.length?g[i]:C*(i-g.length+1)),b=a.slice();
 [1,-4,6,-4,1].forEach((v,i)=>b[n-4+i]+=v*C);
 if(apex(a)!==1||apex(b)!==want)throw Error("apex");
}
```
