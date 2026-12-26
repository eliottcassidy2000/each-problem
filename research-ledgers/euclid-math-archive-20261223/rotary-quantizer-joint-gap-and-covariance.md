# Adjacent quantizer joint cell distribution and correlated rounding errors

Follow-up to [two-resolution staircase](https://github.com/eliottcassidy2000/each-problem/commit/467eb79f280493dc62a5591dee6cd6886287275a), and an exact numerical bridge to the [two-comb gap multiset](https://github.com/eliottcassidy2000/each-problem/commit/32f83fc8d3f253b8fa2fcc5b7b6c730026a28c98). Scalar common-range quantization only; no model-performance assertion.

Let a<b be odd, g=gcd(a,b), u=a/g,v=b/g,D=2ab/g. Joint nearest-rounding threshold cells on [0,1] have the entire length multiset, in units 1/D:
- 2k with multiplicity 2g for 1<=k<u;
- 2u with multiplicity g(v-u+1)-1;
- u with multiplicity 2.
For a=7,b=15 this is two each of 2,4,6,8,10,12, eight of 14, and two of 7. Their sum is 210 and there are 22 cells. This is a marked partition, not random independence.

Proof: translate the two threshold grids by 1/2 on the circle; their denominators are odd, so they become ordinary lattice grids. The two mixed endpoint orientations at distance k/(ab/g) strictly smaller than a full b-cell occur g times each by Bézout; no other point of either grid can lie in such a mixed interval. Of the remaining fine gaps, g(v-u+1) have full length 1/b (subtract the 2g(u-1) mixed gaps from the total a+b-g). Cutting at original x=0 splits exactly one full fine interval into two halves. The formula also holds when u=1.

Define e_a(x)=round(ax)/a-x. For uniform X, E e_a=0, Var(e_a)=1/(12a²), exactly. Direct orthogonality of Fourier harmonics of the centered sawtooth gives
Cov(e_a,e_b)=g²/(12a²b²), correlation=g²/(ab).
Indeed e_m has sine coefficients (-1)^j/(π j m); only ja=kb contributes, so j=vh,k=uh; u and v odd make the signs multiply to +1. Parseval and the sum 1/h²=π²/6 give the covariance. This identifies one common harmonic clock, not independence of two quantizer calls. For 7 and 15, correlation is 1/105 and E[(e_7-e_15)²]=68/33075 (the covariance term is twice 1/(12·105²)). For adjacent Mersenne grids b=2a+1, correlation is 1/[a(2a+1)] and tends to zero quadratically. Covariance cancellation is also a conceptual cousin of the [nested threshold covariance](https://github.com/eliottcassidy2000/each-problem/commit/f869d6b98946e430be7076ef35fe4b105770d6ca) but this is deterministic scalar rounding under a uniform phase, not the largest-rise experiment.

Exact polynomial integration on every joint cell verifies covariance and multiplicities on 528 pairs of odd denominators 1<=a<b<=65.
```js
function gcd(a,b){return b?gcd(b,a%b):a}let checks=0;for(let a=1n;a<=63n;a+=2n)for(let b=a+2n;b<=65n;b+=2n){let g=gcd(a,b),D=2n*a*b/g,T=[0n,D];for(let m of [a,b])for(let i=0n;i<m;i++)T.push((2n*i+1n)*(D/(2n*m)));T=[...new Set(T)].sort((a,b)=>a<b?-1:1);let sum=0n,lens=[];for(let i=1;i<T.length;i++){let l=T[i-1],r=T[i],x=l+r,A=((a*x+D)/(2n*D))*(D/a),B=((b*x+D)/(2n*D))*(D/b);sum+=6n*A*B*(r-l)-3n*(A+B)*(r*r-l*l)+2n*(r**3n-l**3n);lens.push(r-l)}if(sum*12n*a*a*b*b!==6n*D**3n*g*g)throw Error("covariance");let U=a/g,V=b/g,p=[];for(let k=1n;k<U;k++)for(let i=0n;i<2n*g;i++)p.push(2n*k);for(let i=0n;i<g*(V-U+1n)-1n;i++)p.push(2n*U);p.push(U,U);let sorted=x=>x.sort((a,b)=>a<b?-1:a>b?1:0).map(String).join();if(sorted(lens)!==sorted(p))throw Error("histogram");checks++}console.log(checks)
```
