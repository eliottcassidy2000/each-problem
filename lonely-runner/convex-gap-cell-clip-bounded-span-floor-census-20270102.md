# One convex sublevel clip per order cell and the exact bounded-span floor census

Transfer 2536, actual 2272/raw 2275, [KPS S36b correction](https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0). Actual source diff read: the original sorted-gap interpolation was invalid because gap ranks can change within an order cell. The source corrected stale numeric outputs and the consecutive-core relative floor. Its claim for all admissible shapes is not established by those outputs. We independently use a simpler exact convex clip, and verify a substantially larger, explicitly bounded, admissible bank. We additionally verify the ABSOLUTE witness floor, which is not the same quantity as the normalized covariance ratio.

## One clip per order cell

Let E contain 0 and distinct nonnegative integer offsets. Cut the circle at every collision/equality of phases, t=k/|e-f|. Since offset zero is present, this also includes every phase wrap. In any open cell (a,b), order the phases once at its midpoint. Each phase is e t-k_e with k_e constant throughout that cell. Each gap, including the wrap gap, is therefore one physically labeled affine form s_i t+c_i.

The sublevel event maxgap<=1/q inside this cell is exactly the intersection of linear inequalities s_i t+c_i<=1/q. For s_i>0 it imposes an upper endpoint; for s_i<0 a lower endpoint; a constant gap above threshold excludes the whole cell. Thus the sublevel event is a SINGLE interval, possibly empty or a point. Its complement in the cell consists of at most two intervals. The exact algorithm needs just one pass over the labeled gap forms, no sorting or interpolation of gap ranks, and no splitting at every candidate level crossing. Rational endpoint arithmetic is sufficient; singleton threshold points do not affect mass.

## Exhaustive admissible bounded-span bank

Use q=7, the strict true wide-gap event G(E)={maxgap>1/7}, and H(P)={||p x||>1/14 for all p in P}. Take:

- E={0} union any subset of {1,...,12}, |E|=k in 8,...,13;
- gcd(E)=1;
- P any subset of {1,...,13} with size EXACTLY 13-k.

There are 1586 distinct primitive cores and 1,441,454 exact pairs. The grid D=14*lcm(1,...,13)=5045040 contains every needed breakpoint. The clip above yields merged intervals of G; the safe mask H is computed independently by literal walls; a two-pointer merge computes all intersection masses.

On this entire finite bank the following are the exact minima. Every row's minima occur at the consecutive core E={0,...,k-1}. Ratio and absolute mass minimizers may differ (at k=10 they do).

| k | min relative R'=mu(G intersect H)/(mu G mu H) | minimizing P | min absolute mu(G intersect H) | minimizing P |
|--:|--:|---|--:|---|
|8|30570/33859|1,4,5,9,11|8152/24255|1,4,5,9,11|
|9|726/893|1,10,11,12|143/420|1,10,11,12|
|10|203/247|1,5,12|19/49|1,11,12|
|11|67053/84241|1,12|3193/8820|1,12|
|12|36253/41469|1|10358/24255|1|
|13|1|empty|477/1078|empty|

Thus the reported corrected consecutive ratio floor 67053/84241 really is the minimum in this explicitly bounded primitive general bank. The absolute floor is 8152/24255, which exceeds the historical m_P=14249/252252 by about 5.95 times. Merely comparing the ratio to m_P would not demonstrate this. The k=13 empty P row is R'=1 by definition, correcting the printed placeholder 10 in the old output.

This does not prove that consecutive cores minimize either functional outside the span-12 bank. It also does not show that a slow sample can reach a physical witness at finite V without the [correct tooth-drift buffer](https://github.com/eliottcassidy2000/each-problem/commit/dd8f52c9512ebb4966c9f8ce1d199cd2cf1b93fa). The finite certificate and convex order-cell structure are separate useful components.

## Reproduction

All grid endpoints, slopes and lengths are exact safe-integer arithmetic; ratio minima use BigInt cross multiplication. The code returns the complete table numerators on the common grid and the exact attaining E,P. It evaluates each core only once, and shares the outsider interval banks.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function comb(n,k){let a=[];function rec(i,B){if(B.length===k){a.push(B);return}for(let j=i;j<=n-(k-B.length)+1;j++)rec(j+1,[...B,j])}rec(1,[]);return a}
const q=7;let base=1;for(let i=1;i<=13;i++)base=base*i/gcd(base,i);const D=14*base;
function merge(A){A.sort((a,b)=>a[0]-b[0]);let B=[];for(let [l,r] of A)if(l<r){if(B.length&&l<=B.at(-1)[1])B.at(-1)[1]=Math.max(r,B.at(-1)[1]);else B.push([l,r])}return B}
function mass(A){return A.reduce((s,[l,r])=>s+r-l,0)}
function clip(E){let W=new Set([0,D]);for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let d=E[i]-E[j];for(let k=1;k<d;k++)W.add(k*D/d)}
let A=[...W].sort((a,b)=>a-b),out=[];for(let i=1;i<A.length;i++){let [l,r]=[A[i-1],A[i]],x=l+r,den=2*D,rep=E.map(e=>[e,Math.floor(e*x/den)]).sort((a,b)=>(a[0]*x-a[1]*den)-(b[0]*x-b[1]*den)),lo=l,hi=r;
for(let j=0;j<rep.length;j++){let [e,k]=rep[j],[f,h]=rep[(j+1)%rep.length],s=f-e,c=k-h+(j===rep.length-1?1:0);if(s>0)hi=Math.min(hi,(D/q-c*D)/s);else if(s<0)lo=Math.max(lo,(D/q-c*D)/s);else if(c>1/q){lo=r;hi=l}}
if(lo>=hi)out.push([l,r]);else{if(lo>l)out.push([l,lo]);if(hi<r)out.push([hi,r])}}
return merge(out)}
function safe(P){let W=new Set([0,D]);for(let p of P)for(let j=0;j<p;j++)for(let s of [1,13])W.add((14*j+s)*D/(14*p));let A=[...W].sort((a,b)=>a-b),out=[];for(let i=1;i<A.length;i++){let x=A[i]+A[i-1],den=2*D;if(P.every(p=>{let r=p*x%den;return 14*Math.min(r,den-r)>den}))out.push([A[i-1],A[i]])}return merge(out)}
function intersect(A,B){let s=0,i=0,j=0;while(i<A.length&&j<B.length){let [a,b]=A[i],[c,d]=B[j];s+=Math.max(0,Math.min(b,d)-Math.max(a,c));if(b<d)i++;else j++}return s}

function lt(x,y){return BigInt(x.i)*BigInt(y.g)*BigInt(y.h)<BigInt(y.i)*BigInt(x.g)*BigInt(x.h)}
let bestR=null,bestMass=null,rows=[],checks=0,cores=0;
for(let k=8;k<=13;k++){let Ps=comb(13,13-k).map(P=>{let B=safe(P);return {P,B,h:mass(B)}}),mr=null,mm=null;for(let E0 of comb(12,k-1)){if(E0.reduce(gcd,0)!==1)continue;let E=[0,...E0],A=clip(E),g=mass(A);cores++;for(let {P,B,h} of Ps){let i=intersect(A,B);if(!h||!g)continue;let row={k,E,P,g,h,i,D,R:i*D/(g*h)};if(!mr||lt(row,mr))mr=row;if(!mm||i<mm.i)mm=row;if(!bestR||lt(row,bestR))bestR=row;if(!bestMass||i<bestMass.i)bestMass=row;checks++}}rows.push({k,minR:mr,minMass:mm})}
return{checks,cores,bestR,bestMass,rows}
```

Archive connections: [signed-endpoint covariance certificate](https://github.com/eliottcassidy2000/each-problem/commit/eaf13961e3aa80c99a1cd316142997cd25710f63), [threshold-only wall conductor](https://github.com/eliottcassidy2000/each-problem/commit/4fa68804b0ec1c76dd8a71180ae3e02c449c394e), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The exact source lesson is to retain physical gap endpoints rather than sort their instantaneous lengths.
