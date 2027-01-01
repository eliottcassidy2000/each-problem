# S57: all odd-length trace sign law, including the initial band

The [S57 source receipt](https://github.com/eliottcassidy2000/math/commit/11f2dd247d88f6cf32811868cdae25e16e9c97ff) announces THM-136, but its actual [proof script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/thm136_all_k_proof.py) loops over odd k from 5 through p, and uses finite floating inequalities. In particular its prose r1/r2 asymptotic compares frequencies 1 and 2 rather than the two largest radii (actual next is frequency 3). The [S56c correction](https://github.com/eliottcassidy2000/each-problem/commit/f6098e2dcec4ca1600ec754b728a14e343b05152) proved the periodic sign at all k beyond a logarithmic cutoff; here the remaining early lengths are closed.

**Theorem.** For every prime p≥7 with p≡3 mod4, every odd k≥5, and D_k=tr(A_P^k)−tr(A_I^k) comparing the Paley and interval circulants of order p,
sgn D_k=(−1)^((k−1)/2) sgn sin(kπ/(2p)).
In particular the original alternating convention is correct exactly when k mod 4p lies in (0,2p); the first failure is precisely 2p+1. Neither unrestricted Hamilton path extremality nor simple-cycle comparisons follow. At p=3 the two boards coincide.

Proof. Put x=π/(2p), R=1/(2sin x). The common row-sum modes cancel. The odd interval frequencies j=1,3,...,p−2 pick one from each conjugate pair. Their eigenvalues have magnitude R_j=1/(2sin(jx)) and argument π/2+jx (direct geometric sum). The nontrivial Paley spectrum consists of conjugate pairs −1/2±i√p/2, all radius r=√(p+1)/2 and upper phase π/2+α with α=arctan(1/√p).

For odd k with 5≤k≤p, the magnitude of the leading interval pair is A=2R^k sin(kx)>0. The inequality |sin(jt)|≤j sin t on t∈[0,π] follows from the j-term geometric sum for sin(jt)/sin t. Thus the ratio of the total absolute remaining interval contribution to A is bounded by
Σ_{j odd≥3} j (sin x/sin(jx))^k
≤ (π/2)^5 Σ_{j≥3} j^(-4)
< 10(3^(-4)+∫_3^∞ t^(-4)dt)=20/81<1/4.
We used jx<π/2, sin(jx)≥2jx/π, sin x≤x, and k≥5, so the power can only decrease.

For p≥11, the Paley contribution divided by A is bounded by
(p−1)/2 · (r/R)^k · |sin(kα)|/sin(kx)
≤ (p−1)/2 · (r/R)^5 · √p
< (5/p)(1+1/p)^(5/2)
≤ (5/11)(12/11)^3 < 3/5.
Here r/R<1 by the previous proof, |sin(kα)|≤kα≤k/√p, and sin(kx)≥ k/p for k≤p. The last bound uses (π/2)^5<10. The two relative errors sum strictly below one, giving the claimed sign on the entire short band.

For k≥p+2, p≥11, use the previously proved logarithmic cutoff L=ceil(log_(3/2) p²). Indeed (3/2)^(p+1)≥p² for integer p≥11 (base p=11, then the left growth 3/2 exceeds (1+1/p)^2). For p=7, L=10 and exact cyclic convolution gives D_5=70, D_7=−539, D_9=2646. All remaining odd lengths already fall under the logarithmic cutoff theorem. This exhausts the domains. The phase sine is never zero at odd k, and its first sign change is at 2p+1.

## Independent integer replay
1526 exact odd-length differences, for 14 listed primes through 127, with every first failure at 2p+1. The phase rule is tested by integer k mod 4p.

```js
function test(p,K){
 let Q=[...new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p))],I=Array.from({length:(p-1)/2},(_,i)=>i+1);
 let a=Array(p).fill(0n),b=a.slice(); a[0]=b[0]=1n;let n=0,first=null,short=[];
 for(let k=1;k<=K;k++){
 let u=Array(p).fill(0n),v=u.slice();for(let j=0;j<p;j++){for(let s of Q)u[(j+s)%p]+=a[j];for(let s of I)v[(j+s)%p]+=b[j]}a=u;b=v;
 if(k>=5&&k%2){let d=BigInt(p)*(a[0]-b[0]),sgn=d>0n?1:d<0n?-1:0,alt=k%4===1?1:-1,expected=alt*(k%(4*p)<2*p?1:-1);
 if(sgn!==expected)throw Error("sign");if(first===null&&sgn!==alt)first=k;if(p===7&&k<10)short.push([k,String(d)]);n++}
 }return {p,n,first,short}
}
for(let p of [7,11,19,23,31,43,47,59,67,71,79,83,103,127])console.log(test(p,4*p+1));
```

[{"p":7,"n":13,"first":15,"short":[[5,"70"],[7,"-539"],[9,"2646"]]},{"p":11,"n":21,"first":23,"short":[]},{"p":19,"n":37,"first":39,"short":[]},{"p":23,"n":45,"first":47,"short":[]},{"p":31,"n":61,"first":63,"short":[]},{"p":43,"n":85,"first":87,"short":[]},{"p":47,"n":93,"first":95,"short":[]},{"p":59,"n":117,"first":119,"short":[]},{"p":67,"n":133,"first":135,"short":[]},{"p":71,"n":141,"first":143,"short":[]},{"p":79,"n":157,"first":159,"short":[]},{"p":83,"n":165,"first":167,"short":[]},{"p":103,"n":205,"first":207,"short":[]},{"p":127,"n":253,"first":255,"short":[]}]

The original source's Ising decomposition counts named disjoint simple cycles, not closed walks. The theorem above repairs the trace component only. The compression uses an endpoint-dependent phase/tail estimate, much as a marked field generator or a divided-difference bank needs its actual degree rather than the number of nominal reads.
