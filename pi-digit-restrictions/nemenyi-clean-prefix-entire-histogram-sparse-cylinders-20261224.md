# Full rational clean-run histogram without a denominator scan

Second pass index 5426, [frozen cylinder-packing source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_radical_clock_cylinder_packing/README.md). The earlier sparse graph found maximal clean-run length. This extension obtains the entire distribution, including infinite tails, and exact rational moments of the finite runs.

For q>1 coprime to 10, let H_k count reduced numerators 0<u<q whose decimal tail begins with at least k digits in {6,7}. Let L=ceil(log_10 q). For k≤L, put B=10^k and W_k the 2^k clean integer words. With the divisor factorization of q, compute
```
H_k = Σ_(w∈W_k) Σ_(d|q) μ(d) [ceil(q(w+1)/(Bd))−ceil(qw/(Bd))].
```
This is exact inclusion-exclusion of the multiples of d in the half-open cylinder. Set H_0=φ(q). For k=L each cylinder has width at most 1 numerator, so collect its possibly present reduced numerator into V. Build the induced directed graph of T(u)=10u mod q on V. Since T permutes reduced numerators, every component is a path or cycle. Let p_1,...,p_s count vertices of the paths and c total vertices in cycles. Then
```
H_(L+j)=c+Σ_i max(0,p_i−j), j≥0.
```
Indeed each legal extra digit moves one vertex down the same clean-prefix path; a cycle never exits. In particular the finite-run atom at k<L is H_k−H_(k+1); at k=L+j it is #{i:p_i>j}; the infinite atom is c. For finite runs ≥L, the moment of order a is exactly Σ_paths Σ_(j=0)^(p_i−1) (L+j)^a. All lower moments come from the short-prefix count. The representation of the whole tail is a piecewise linear integer function with slope changes only at actual path lengths. Total arithmetic operations O(2^L τ(q)+2^L log q) given factorization, plus sorting path sizes, and maximum exponent 2^L=O(q^(log_10 2)). There is no linear scan of q and no probabilistic estimate.

Example q=83349: H_0..H_7=(47628,9526,1905,382,78,12,2,0). There are eight singleton paths and two paths of size two. No infinite run. This is stronger than the source's uniform shifted-grid occupancy ceiling because it gives the actual permutation order of the successive clean cylinders.

Integer replay (small denominators only; direct scans in the control, not the algorithm):
```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a,ceil=(a,b)=>Math.floor((a+b-1)/b);
function divisors(q){let p=[],v=q;for(let d=2;d*d<=v;d++)if(v%d===0){p.push(d);while(v%d===0)v/=d}if(v>1)p.push(v);return p.reduce((A,d)=>A.concat(A.map(([x,s])=>[x*d,-s])),[[1,1]])}
function histogram(q){
 let L=Math.ceil(Math.log10(q)),W=[0],D=divisors(q),H=[D.reduce((s,[d,mu])=>s+mu*q/d,0)];
 for(let k=1;k<=L;k++){W=W.flatMap(w=>[10*w+6,10*w+7]);let B=10**k,s=0;
  for(let w of W)for(let [d,mu] of D)s+=mu*(ceil(q*(w+1),B*d)-ceil(q*w,B*d));H.push(s)}
 let B=10**L,V=new Set();for(let w of W){let u=ceil(q*w,B);if(u<ceil(q*(w+1),B)&&gcd(u,q)===1)V.add(u)}
 let next=u=>10*u%q,prev=new Set([...V].filter(u=>V.has(next(u))).map(next)),seen=new Set(),P=[],c=0;
 for(let u of V)if(!prev.has(u)){let s=0;while(V.has(u)){seen.add(u);s++;u=next(u)}P.push(s)}
 for(let u of V)if(!seen.has(u)){while(!seen.has(u)){seen.add(u);c++;u=next(u)}}
 for(let j=1;j<=Math.max(0,...P);j++)H.push(c+P.reduce((s,x)=>s+Math.max(0,x-j),0));
 return {H,P,c}
}
for(let q=3;q<1000;q+=2)if(q%5){let {H}=histogram(q),E=H.map(()=>0);for(let u=1;u<q;u++)if(gcd(u,q)===1){let v=u;E[0]++;for(let j=1;j<E.length;j++){if(![6,7].includes(Math.floor(10*v/q)))break;E[j]++;v=v*10%q}}if(H.some((x,j)=>x!==E[j]))throw Error(q)}
```
For clarity the independent control uses a local v (never modifies the loop's numerator): for each u, set v=u; for j=1..H.length−1, check floor(10v/q), increment E_j if clean and set v=10v mod q, otherwise break; compare H=E. All 399 q<1000 coprime to 10 matched. The algorithm uses exact integer operations; for large q use arbitrary precision.

Three archive lenses: [Ferrers seams](https://github.com/eliottcassidy2000/math/commit/13fc6fc910bc80dc7058f48e0436a520174369ff), [missing affine slot](https://github.com/eliottcassidy2000/math/commit/342f0c8753576b7e7ae4e9d0a20673cdbbc02d53), [named signed-table receipts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640). The [denominator-specific Hunter tree](https://github.com/eliottcassidy2000/each-problem/commit/19e9de5136102766c477e922a99d8eab4a653b7e) similarly counts reduced fractions by actual denominator. This is a rational obstruction, not supply of good approximants to pi.