# All integer translations of seven-sector consecutive blocks

Chronological transfer 2495, [KPS S31m](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1297-from-kind-pasteur-2026-06-22-kps-s31m-honest----jensen-rou.md). The archival retraction distinguishes translation-dependent coverage from the translation-invariant winding tournament and suggests consecutive positive speeds maximize the six-target mass. The source's ≈0.42 vs ≈0.33 at size eight uses six nonzero sectors: the anchored 0 speed hits sector zero automatically. The following result closes all integer translations of the consecutive block, not arbitrary sets of speeds. The seven-target convention has a different optimum.

## Exact theorem

Let k=7,...,13 and E_c={c,c+1,...,c+k-1}, integer c>=0. Let P_6(c) be the time mass hitting sectors 1,...,6 of the seven equal half-open intervals, and P_7(c) mass hitting all seven. Then P_6 has its unique maximum at c=1 for every k in this range. P_7 has unique maximum at c=1 for k=7,...,10 but c=0 for k=11,12,13. Among positive translates, P_7's unique maximum is c=1 through k=12 and c=2 for k=13.

| k | max P6 at c=1 | max P7 | best c for P7 | limit P6 | limit P7 | tail cutoff (6,7) |
|---:|---:|---:|---:|---:|---:|---:|
| 7 | 481/1470 | 194/735 | 1 | 283/1470 | 11/70 | 32, 34 |
| 8 | 2447/5880 | 169/490 | 1 | 629/2058 | 397/1470 | 54, 68 |
| 9 | 8899/17640 | 773/1764 | 1 | 16969/41160 | 747/1960 | 72, 97 |
| 10 | 3419/5880 | 4483/8820 | 1 | 30551/61740 | 589/1260 | 86, 134 |
| 11 | 121103/194040 | 3419/5880 | 0 | 71111/123480 | 9803/17640 | 128, 211 |
| 12 | 14573/21560 | 121103/194040 | 0 | 11703/18865 | 14582/24255 | 131, 259 |
| 13 | 14109/20020 | 14573/21560 | 0 | 905911/1358280 | 126491/194040 | 168, 326 |

For k=13 the best positive full coverage is 14006/21021 at c=2. In contrast P6(1)=14109/20020. These are distinct targets.

## Proof: exact endpoint compiler and quadratic tail

Introduce independent slow time t and phase u; the marked points are frac(u+i*t), i=0,...,k-1. The original translation reads u=ct mod1. All sector walls in u have form j/7-i*t mod1, and their order changes only at t=a/(7d) for 1<=d<k (including crossings of the seam u=0). On each open t-cell the good u-set is the same set of intervals with affine endpoints l(t),r(t). Zero endpoint measure is irrelevant. Its length is affine in t, so its product-measure integral P_inf equals the exact midpoint quadrature of those cells.

For c>=1, the indicator of l(t)<=frac(ct)<r(t) is floor(ct-l(t))-floor(ct-r(t)) outside boundaries. For an affine endpoint j/7-it+integer, the integral of the floor differs from the integral of its linear argument minus 1/2 by the endpoint evaluation of -B2(frac((c+i)t-j/7))/(2(c+i)), where B2(x)=x^2-x+1/6. This is a direct antiderivative, not an oscillatory approximation.

Define integer weights e(t,u,i) by recording the signed endpoints: + for l at the right t-cell endpoint and r at the left, minus for l at the left and r at the right. Reduce u modulo 1, and identify t=0 with t=1 because c is integer. Then

P(c)=P_inf - (1/2) sum_{(t,u)} B2(frac(ct-u)) * sum_i e(t,u,i)/(c+i).

At every boundary site (t,u), the sum over i of e is zero. Geometrically the signed interval endpoints telescope; zero-length intervals born or dying at the wall contribute opposite signs at the same site. The exact finite replay below also verifies the equality directly for every site, avoiding any general-position assumption. Thus the constant-order 1/c correction cancels. Put M=sum_{t,u,i} max(e(t,u,i),0). Since |B2|<=1/6 and the range of 1/(c+i) equals (k-1)/(c(c+k-1)),

**|P(c)-P_inf| <= M(k-1)/(12 c(c+k-1)).**

The cancellation is a physical marked wall identity: no pair-decoupling or equidistribution rate is assumed. The table's rational cutoffs C are chosen by exact comparison of the bound at C to P(1)-P_inf, strictly positive in all fourteen banks. For all c>=C the bound is smaller than that margin, so no maximizer occurs there. The finite comparison c=0,...,C-1 is exact via the displayed Bernoulli sum; c=0 is read directly. 1,800 finite translation cases and 280 independent literal time-grid comparisons were checked, including uniqueness.

## Executable BigInt replay

```js
const result=(()=>{
function gcd(a,b){return b?gcd(b,a%b):a}
function cmp(a,b){return a<b?-1:a>b?1:0}
function reduce(n,d){let g=gcd(n,d);return [n/g,d/g]}
function compile(k,goal){
 let D=1n;for(let d=1;d<k;d++){let v=BigInt(7*d);D=D/gcd(D,v)*v}
 let S=new Set([0n,D]);for(let d=1;d<k;d++)for(let j=0n;j<=BigInt(7*d);j++)S.add(j*D/BigInt(7*d));
 let P=[...S].sort(cmp),A=0n,bank=new Map;
 function add(t,w,sgn){let u=(BigInt(w.j)*D/7n-BigInt(w.i)*t)%D;u=(u+D)%D;let key=(t%D)+","+u;let a=bank.get(key)||Array(k).fill(0);a[w.i]+=sgn;bank.set(key,a)}
 for(let j=1;j<P.length;j++){
  let a=P[j-1],b=P[j],U=[];
  for(let i=0;i<k;i++)for(let z=0;z<7;z++){
   let u=BigInt(z)*2n*D/7n-BigInt(i)*(a+b);U.push({u:(u%(2n*D)+2n*D)%(2n*D),i,j:z})
  }U.push({u:2n*D,i:0,j:0});U.sort((x,y)=>cmp(x.u,y.u));
  for(let h=1;h<U.length;h++){
   let w=U[h-1],v=U[h],u=w.u+v.u,mask=0;
   for(let i=0;i<k;i++)mask|=1<<Number(7n*((u+2n*BigInt(i)*(a+b))%(4n*D))/(4n*D));
   if((mask&goal)===goal){A+=(b-a)*(v.u-w.u);add(b,w,1);add(b,v,-1);add(a,w,-1);add(a,v,1)}
  }
 }
 let B=[],M=0;for(let [key,x] of bank){if(x.reduce((a,b)=>a+b,0)!==0)throw Error("uncancelled");if(x.some(v=>v)){let [t,u]=key.split(",").map(BigInt);B.push({t,u,x});M+=x.reduce((s,v)=>s+Math.max(v,0),0)}}
 function p(c){c=BigInt(c);let L=1n;for(let i=0;i<k;i++){let z=c+BigInt(i);L=L/gcd(L,z)*z}
  let weights=Array.from({length:k},(_,i)=>L/(c+BigInt(i))),N=6n*A*L;
  for(let {t,u,x} of B){let r=(c*t-u)%D;r=(r+D)%D;let w=0n;for(let i=0;i<k;i++)if(x[i])w+=BigInt(x[i])*weights[i];N+=(-6n*r*r+6n*r*D-D*D)*w}
  return reduce(N,12n*D*D*L)
 }
 return {k,goal,D,A,M,B,p}
}
function literal(k,c,goal){
 let E=Array.from({length:k},(_,i)=>c+i),D=1n;for(let v of E)if(v){v=BigInt(7*v);D=D/gcd(D,v)*v}
 let S=new Set([0n,D]);for(let v of E)if(v)for(let j=0n;j<=BigInt(7*v);j++)S.add(j*D/BigInt(7*v));
 let P=[...S].sort(cmp),N=0n;
 for(let i=1;i<P.length;i++){let a=P[i-1],b=P[i],mask=0;for(let v of E)mask|=1<<Number(7n*(BigInt(v)*(a+b)%(2n*D))/(2n*D));if((mask&goal)===goal)N+=b-a}return reduce(N,D);
}
let out=[],checks=0;for(let k=7;k<=13;k++)for(let goal of [126,127]){
 let z=compile(k,goal),[n,d]=z.p(1),DD=2n*z.D*z.D,margin=n*DD-z.A*d;
 let c=1n;while(BigInt(z.M*(k-1))*d*DD>=12n*c*(c+BigInt(k-1))*margin)c++;
 let ties=[];let [n0,d0]=literal(k,0,goal),best={c:0,n:n0,d:d0},positive={c:1,n,d};
 for(let a=1;a<Number(c);a++){let [v,w]=z.p(a);if(v*best.d>best.n*w)best={c:a,n:v,d:w};if(v*positive.d>positive.n*w)positive={c:a,n:v,d:w};if(a<=20){let [u,s]=literal(k,a,goal);if(v*s!==u*w)throw Error('direct disagreement');checks++}}
 for(let a=0;a<Number(c);a++){let [v,w]=a===0?[n0,d0]:z.p(a);if(v*best.d===best.n*w)ties.push(a)} let positiveTies=[];for(let a=1;a<Number(c);a++){let [v,w]=z.p(a);if(v*positive.d===positive.n*w)positiveTies.push(a)}if(ties.length!==1||positiveTies.length!==1)throw Error('nonunique');out.push({ties,positiveTies,k,goal,D:String(z.D),M:z.M,groups:z.B.length,limit:reduce(z.A,DD).map(String).join('/'),cutoff:String(c),best:{c:best.c,value:[best.n,best.d].map(String).join('/')},positive:{c:positive.c,value:[positive.n,positive.d].map(String).join('/')}})
}
return {out,checks};
})();
console.log(result);
```

The distinct 6/7 target distinction is also visible for each fixed geometry: phase-randomized six-target success is full coverage plus one seventh of the probability of exactly one missing sector (cyclic phase shifts permute the missing-sector names). This rotation average is not the actual integer translate, and its exact O(c^-2) correction retains the moving boundary register. It is a finer observable than the winding score histogram from [the prior signed kernel](https://github.com/eliottcassidy2000/each-problem/commit/92d7d6e79a904a477a427e84006f2e405fbeeb3d). Neither this all-translation theorem nor the combinatorial seven-sector phase portrait implies an unrestricted LRC14 proof or exact tiling rigidity.
