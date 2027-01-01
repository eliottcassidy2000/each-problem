# Two-register killed Pascal recursion: nonbasin reciprocal mass <0.4751
2027-01-01. Extends [Lagrange's eight-cut recursion](https://github.com/eliottcassidy2000/each-problem/commit/b5509ceb6fe6577a239d36317dc0d4fef1106e31), Ramanujan's killed Pascal triangle, Shannon's residue-bank idea, and the independently replayed [phase compression](https://github.com/eliottcassidy2000/each-problem/commit/4f817adfe2d70bdb13e47ba77fbb15571f80f01a).

**Theorem.** For any positive synchronized-collision-free set whose entire forward orbits avoid [1,2^71], the reciprocal mass is <0.4751. This needs no convergence premise for sets satisfying the avoidance hypothesis itself. Applying it to non-1-basin starts imports [Barina's published 2^71 computational verification](https://link.springer.com/article/10.1007/s11227-025-07337-0), not a new replay at that height. Any separated bank then has total mass <1.9751 because the entire convergent basin contributes at most 1+1/2 (there are two synchronous phases). This does not show there are no divergent starts.

## Distinct unit register
Let A(X) be a uniform upper cap through X of a separated set avoiding [1,V] forever, and U(X) the same cap for sets initially consisting only of 3-adic units. Take V=2^71. Both caps zero through V. For X=m2^d, 8<=m<=15 (the initial grid includes 1..15), every parity word has m lifts; among these at most m-floor(m/3) are 3-units, because the lifts form an arithmetic progression of step 2^d coprime to 3.

From source affine identity, each time t with q odd steps gives max image Y_t(q)=m2^(d-t)3^q+floor((3/2)^q)-1. A parity prefix may be killed when Y_t(q)<=V. Starting D_0(0)=1, take D_t(q)=D_(t-1)(q)+D_(t-1)(q-1) except killed states are zero. Every original survivor must use a surviving word; no independence assumption. Write H_k=sum_{q>k} D_d(q). Use an ordinary binomial row instead when d>240; it remains an upper bound.

All final images of avoiding starts are **units**: if at least one odd step occurred its last odd step has residue 2 mod3 and subsequent halvings preserve nonzero residue. If there were no odd steps, the final image would be <=m<V, impossible. Furthermore every set of common-clock images is separated and avoids [1,V]. Consequently the two cap recursions are

 A(X) <= m H_k + U(Y_d(k)),
 U(X) <= (m-floor(m/3)) H_k + U(Y_d(k)).

Only use tests with Y_d(k)<X. Both use the SAME low unit bank but different high multiplicities. This is stronger than merely using the unit-count bound for the final interval. Interpolate U(y) from the previous grid point L using U(L)+g(y)-g(L), where g(x)=x-floor(x/3); also use the next previously computed upper endpoint if available. Direct total caps m*sum D and (m-floor(m/3))*sum D are valid. Initial/trivial caps are X−V and g(X)−g(V), clipped at zero.

At the end tighten A caps backwards by monotonicity. For grid 0=X_0<X_1<...<X_r, upper mass through X_r is sum (A_i−A_(i−1))/(X_(i−1)+1), by summation by parts with decreasing step weights; differences of upper bounds need not bound literal increments. Exact upward rounded arithmetic through 15*2^600 yields 474661946837353/10^15. The tail is bounded by the ordinary direct-shell estimate for j>=603 (include some overlap), 51(50/51)^603+100(97/100)^603<0.00034; here the low cap is bounded by 3*3^floor(3j/5), high by Hoeffding. Total <0.4751.

## Replay (JavaScript BigInt)
```js
const J=600,Q=10n**15n,p=[1n];
for(let i=1;i<=J;i++)p.push(p.at(-1)*3n);
const ceil=(a,b)=>(a+b-1n)/b,units=x=>x-x/3n;
const V=1n<<71n,grid=8;
let X=[0n],U=[0n],A=[0n],h=0n,bin=[1n];
function lookup(y){
 let lo=1,hi=X.length;
 while(lo<hi){let mid=(lo+hi)>>1;if(X[mid]<y)lo=mid+1;else hi=mid}
 let i=lo,v=U[i-1]+units(y)-units(X[i-1]);
 return i<X.length&&U[i]<v?U[i]:v;
}
for(let d=0;d<=J;d++){
 if(d){let next=Array(d+1).fill(0n);bin.forEach((v,k)=>{next[k]+=v;next[k+1]+=v});bin=next}
 for(let m=d?grid:1;m<2*grid;m++){
  let M=BigInt(m),x=M<<BigInt(d),f=A.at(-1)+x-X.at(-1),u=U.at(-1)+units(x)-units(X.at(-1));
  let triv=x>V?x-V:0n,unittriv=x>V?units(x)-units(V):0n;
  if(f>triv)f=triv;if(u>unittriv)u=unittriv;
  if(f>0n){
   let row=bin;
   if(d<=240){
    row=[1n];let qmin=0;
    for(let t=1;t<=d;t++){
     let r=Array(t+1).fill(0n);
     while(qmin<=t&&((M*p[qmin]<<BigInt(d-t))+(p[qmin]>>BigInt(qmin))-1n)<=V)qmin++;
     for(let q=qmin;q<=t;q++)r[q]=(row[q]??0n)+(row[q-1]??0n);
     row=r;
    }
   }
   let tail=row.reduce((a,b)=>a+b,0n),mult=M-M/3n;
   if(M*tail<f)f=M*tail;if(mult*tail<u)u=mult*tail;
   for(let q=0;q<=d;q++){
    tail-=row[q];let y=M*p[q]+(p[q]>>BigInt(q))-1n;if(y>=x)break;
    let v=lookup(y),f2=M*tail+v,u2=mult*tail+v;
    if(f2<f)f=f2;if(u2<u)u=u2;
   }
  }
  if(u>f)u=f;X.push(x);U.push(u);A.push(f);
 }
}
for(let i=A.length-2;i>=0;i--)if(A[i]>A[i+1])A[i]=A[i+1];
for(let i=1;i<X.length;i++){let delta=A[i]-A[i-1];h+=ceil(Q*delta,X[i-1]+1n)}
if(h!==474661946837353n)throw Error("finite");
let a=50n**603n,b=51n**602n,c=97n**603n,e=100n**602n;
if(100000n*(a*e+c*b)>=34n*b*e)throw Error("tail");
if(100000n*h*b*e+100000n*Q*(a*e+c*b)>=47510n*Q*b*e)throw Error("total");
console.log(h.toString());
```
Archive lenses: [octahedral dyadic shell](https://github.com/eliottcassidy2000/math/commit/600f80035b28bf88afe72adc32c5eb6aa161b9e5), [Poisson-binomial wheel thinning](https://github.com/eliottcassidy2000/math/commit/592417764730d9f68a13ad95f8375a0f3c44922b), [marked tournament endpoint ports](https://github.com/eliottcassidy2000/math/commit/91af23149a5013ce83e12a02ebdfd53924e7a289). The next actual register is U indexed by initial residue modulo 9 rather than just unit/nonunit; this requires retaining the physical lift marks, not multiplying independent proportions.
