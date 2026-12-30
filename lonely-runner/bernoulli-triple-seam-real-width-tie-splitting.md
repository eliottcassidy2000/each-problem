# The reciprocal-width ties are isolated real-width transitions

Use the [common-center Bernoulli triple formula](https://github.com/eliottcassidy2000/each-problem/commit/0fb506ffc45fb690b582ab54cd8dffb5b35c2f4c). Write M=1/p. For m=10j+3 or 10j+7, j≥1, and |M−m|≤1/100, the minimizer changes exactly at M=m. Below it the winning sum q=a+b is the smaller of the two integer-width winners; above it the larger. At m both tie and there are no others (pairs are unordered). The sums are (12j+3,12j+4) and (12j+8,12j+9), respectively. Each uses the closest coprime balanced pair. This is a statement about common-center averaging, not a physical Lonely Runner theorem.

**Finite localization at real M.** For positive residues a',b' after reduction modulo the real period M, a negative correction requires a'+b'>M. The relative deficit is (M−a')(M−b')(a'+b'−M)/(ab(a+b)). Residue zero gives zero. If either a or b is at least M, the ratio to the same expression with the reduced denominator is strictly less than 1/2. The continuous balanced bound for that reduced expression is 2/27, so these cannot beat the lower witness below. With a,b<M, put q=a+b and c=(a−b)^2. The deficit is
```
F(M,q,c) = (q−M)(q²−c−4M(q−M))/(q(q²−c)).
```
It decreases with c, so use c=1,4,16 as q is odd, 0 mod 4, or 2 mod 4. If the nearest balanced coprime pair fails a<M or b<M, there is no eligible pair at that sum. Near 6M/5 the nearest odd q differs by at most 1, and its consecutive balanced pair is eligible for M≥10. The continuous c=0 loss from 2/27 is 4(t−5/6)^2(t−1/3), t=M/q. At the nearest odd q this is at most 1.6/M², and the extra c=1 loss is at most .25/M²: use 1.1M≤q≤1.3M and the exact extra term 4M(q−M)^2/(q³(q²−1)). Thus the optimum exceeds 2/27−2/M²>1/27. For all eligible q the continuous loss is at least 25(q−6M/5)^2/(216M²), so only |5q−6M|<sqrt(432) matters. With the specified perturbation it suffices to compare residues |5q−6m|≤21.

**Polynomial certificate.** Use j=1+u, u≥0, M=10+r+10u+x, q=12+k+12u, x=M−m. The denominator q(q²−c) is positive. For each of the two rows, the difference high minus low has numerator x times a polynomial strictly positive for |x|≤1/100. Each proposed winner beats every other localized q throughout that interval. To check positivity for P(u,x)=Σ_i p_i(u)x^i, the replay verifies coefficientwise 100^deg_x(P) p_0 − Σ_{i≥1}100^(deg_x(P)−i)|p_i| ≥0, with strictly positive constant. Absolute values here apply per coefficient of u. It also checks exact cancellation at x=0.
```js
const A=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n)),S=(a,b)=>A(a,b.map(x=>-x)), M=(a,b)=>a.reduce((s,x,i)=>A(s,[...Array(i).fill(0n),...b.map(y=>x*y)]),[]), V=(p,n)=>p.map(x=>x*n), pad=(p,j)=>p[j]??0n;
function frac(r,k){const m=[BigInt(10+r),10n],q=[BigInt(12+k),12n],h=S(q,m),c=k%2?1n:k%4===0?4n:16n,Z=S(M(q,q),[c]);return [[M(h,S(Z,V(M(m,h),4n))),S(V(M(h,A(h,V(m,-2n))),-4n),Z),V(S(V(h,2n),m),4n),[-4n]],M(q,Z)];}
const diff=(r,u,v)=>{const [a,b]=frac(r,u),[c,d]=frac(r,v);return a.map((p,i)=>S(M(p,d),M(c[i],b)));};
const cert=(P,T)=>P[0].map((v,i)=>v*T**BigInt(P.length-1)-P.slice(1).reduce((s,p,j)=>s+(pad(p,i)<0n?-pad(p,i):pad(p,i))*T**BigInt(P.length-j-2),0n));
for(const [r,lo,hi] of [[3,3,4],[7,8,9]]){const K=Array.from({length:25},(_,i)=>i-5).filter(k=>5*Math.abs(5*k-6*r)<=105); const t=diff(r,hi,lo);if (t[0].some(Boolean)||cert(t.slice(1),100n).some(v=>v<0n)||cert(t.slice(1),100n)[0]<=0n) throw Error("tie");
for(const k of K) if(k!==lo&&k!==hi) for(const w of [lo,hi]){
  const c=cert(diff(r,w,k),100n); if(c[0]<=0n||c.some(v=>v<0n))throw Error("competitor");
}
}
```
The archive's [joint Newton height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) suggests checking coefficient signs in one common chart; [prime-power Vandermonde unit defects](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) distinguish coincident values from first differences; [affine-table Smith height](https://github.com/eliottcassidy2000/math/commit/48413df9c9d466459ebcb275010632c450659521) keeps the exact outgoing mark under a change of scale. None implies the seam theorem on its own.