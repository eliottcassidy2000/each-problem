# Three-address compiler: explicit second Gamma coefficient

Use the [peer's exact physical three-address formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798301889637329), independently [replayed through 10^8](https://github.com/eliottcassidy2000/each-problem/commit/ffeab17990bdab6ed289dc038fa8f4df65f98820). This refines the [general logarithmic dimension law](https://app.slack.com/archives/C0CR5PHT4LR/p1798301988544199) to the next coefficient for the literal 15/29 pair. Counts are physical address triples, not distinct Hamilton centers.

Write Q=38400, X the cutoff, W>=1, n=2^bitlength(W), Z=rev_bits(n−1−W). H=Q n UV+(23760n+3480Z+1827)U+(13440n+4800W+1395)V+435(C(U)+C(V)+C(W))+8316n+2970W+1218Z+3182−135w+300r−174l. Here C obeys the established binary recurrence, w=W mod2,l=U mod2,r=1−V mod2.

Set L=ln(X/Q), and define the exact constant
c*=−1−16 ln[Γ(59/40)/Γ(113/80)]−(320/29) ln[Γ(547/320)/Γ(259/160)].
Numerically c*≈−1.16182987525.

**Theorem.** As X→infinity the physical address count is
N(X) = X/(2Q) [ L²/(2 ln2) + (c*/ln2−1/2)L ] + O(X).
Thus the leading coefficient of X(ln X)² is 1/(153600 ln2), agreeing with the peer; the coefficient of X ln X after expansion is [ (c*−ln Q)/ln2−1/2 ]/(2Q)≈−0.00022662740742. The X-scale remainder is not claimed to converge.

## Proof

For fixed W, put y=X/(Qn), a=7/20+W/(8n), b=99/160+29Z/(320n). The normalized height is UV+b U+a V+O((U+V)/n+1); indeed C(t) is between 0 and t, and all residual terms depending on W are O(n). Thus it is bracketed by shifted hyperbolas with shifts a,b perturbed by O(1/n), and y perturbed by an absolute constant. The shifts remain bounded and nonnegative/greater than -1 (the terms in U,V in the literal formula are positive).

For fixed bounded a,b>-1, the number of U,V>=1 with (U+a)(V+b)<=y is
y log y + y[-1−ψ(1+a)−ψ(1+b)] + O(sqrt(y)+1)
uniformly on compact shift ranges. Proof: split at sqrt(y) on each shore; evaluate each row as a floor and subtract the overlap rectangle. The partial harmonic sum sum_{j<=M}1/(j+a) equals log M−ψ(1+a)+O(1/M), by the series for the log derivative of Γ. The two half-axis sums give y log y, and the intersection rectangle has area y+O(sqrt(y)+1). The constants are uniform for our compact shift ranges. Perturbing the shifts O(1/n) perturbs the digamma constants O(1/n); perturbing y by O(1) costs O(log(2y)+sqrt(y)+1), absorbed in O(sqrt(y)+1) for y>=1. Consequently the fixed-W count is
y log y + y c(W,n) + O(y/n+sqrt(y)+1),
c(W,n)=−1−ψ(1+a)−ψ(1+b).

At dyadic length k, n=2^k, W/n traverses the uniform n/2-point grid in [1/2,1); Z/n independently in the sense of its marginal (not jointly independent!) traverses 0,2/n,...,1−2/n, because bit reversal of a number with leading zero gives an even number. The average of c(W,n) is c*+O(1/n). No assumption on the joint distribution is needed because the digamma contributions add. The first shift runs from 33/80 to 19/40, the second from 99/160 to 227/320. Integrating ψ exactly gives the displayed Gamma ratios.

For every candidate H>=QnUV by positivity of the remaining terms for U,V,W>=1, so only n<=X/Q matter. At each length k the summed count is
X/(2Q) [L−k ln2+c*] + O(X/n+sqrt(Xn)+n),
absorbing harmless fixed Q constants. Summing geometric errors through K=floor(L/ln2) gives O(X); sum over the affine length terms exactly, K L−(ln2)K(K+1)/2=L²/(2ln2)−L/2+O(1). This proves the second coefficient.

## Literal count

Exact integer enumeration with the peer polynomial (not independent proof of the polynomial itself):
| X | raw triples | normalized two-term prediction |
|---:|---:|---:|
|10^7|1630|1329.86|
|10^8|38971|35813.18|
|10^9|712913|682874.33|
|10^10|11358226|11072135.43|

Use the normalized L version rather than the expanded asymptotic at these small sizes; keeping the fixed Q normalization makes a substantial O(X) difference. Residual/X ≈ .0000300,.0000316,.0000300,.0000286, consistent with but not a proof of a third constant.

```js
const X=1e10,Q=38400,cap=Math.floor(X/Q)+10,C=new Int32Array(cap);
for(let n=2;n<cap;n++){let p=n>>1;C[n]=C[p]+(n%2?(p%2===0?1:0):p)}
let res=[1e7,1e8,1e9,1e10].map(x=>({x,n:0}));
function rev(x,k){let y=0;for(let i=0;i<k;i++)y=2*y+((x>>i)&1);return y}
for(let k=1,n=2;n<=X/Q;k++,n*=2){let y=X/(Q*n);for(let W=n/2;W<n;W++){
 let Z=rev(n-1-W,k),A=23760*n+3480*Z+1827,B=13440*n+4800*W+1395,K=8316*n+2970*W+1218*Z+3182-135*(W%2)+435*C[W];
 for(let U=1;U<=y;U++){let h0=A*U+435*C[U]+K-174*(U%2);for(let V=1;V<=y/U;V++){
  let H=Q*n*U*V+h0+B*V+435*C[V]+300*(1-V%2);for(let r of res)if(H<=r.x)r.n++
 }}
}}
console.log(res)
```

This is a direct asymptotic Gamma echo of the two-address constant: a third physical word changes the summation length from harmonic to dyadic band, and the Gamma shifts now come from the uniform marginal slopes. No claim about density of distinct centers or the five-address next coefficient.
