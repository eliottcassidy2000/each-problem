# Pass 274 — Exact consumer packet and an all-large-replacement B5 margin

Source [Kind-pasteur S128c37](https://github.com/eliottcassidy2000/math/commit/5692516ba968a9a57c2964dae3a0f228a87f01c4) formalizes the leverage identity and an exact finite cell consumer. [Original certified packet](https://github.com/eliottcassidy2000/math/commit/e97b816ebe10b824add7bf305b8f54f5264220f0) is V={307,425,541,671,800,944,1087,1413,1943,2147,2570,3056,3310}. We independently reproduce its exact histogram in a single integer denominator, and certify every sufficiently large one-speed replacement, including arbitrary initial phase of the replacement.

## Exact compact consumer data
Use D=14*lcm(V)=130331127318349733368850585893118400. The event sweep on integer endpoints (14j±1)*D/(14v), grouping coincident endpoints, has 38,400 distinct endpoints including 0,D. The depth-bin numerators H_0,...,H_13, summing to D, are:
```
17650814236599703819958357010098550
37962192981791416374458530831525146
37727972203383686201827078129753772
23842527706532127032100616713781828
9584552665721070457232629316869316
2839613991409280489724655287541308
572316830930438164600145763430218
118690164271232119894369418912162
22864071177556906733135074327700
910490532266999382160196908800
1427333014943144608232742193440
1152125815183791213582541943460
467522465676821222882654961180
5624994705151045894210210871520
```
Take weights H_i/D and depth i in the source cell-level identity: this is a 14-row *histogram* consumer, not a 38,399-cell list. Exact B5 reproduces 11882280671749727299498652729985/144812363687055259298722873214576. The actual smallest q>=2 with B5>0 is already q=6 (two), so the continuous certificate does not imply that this particular packet needed a large grid. This data is suitable for the source Lean consumer; we do not claim a new Lean compilation.

## Uniform replacement margin via a periodic variation certificate
If C is the old twelve-speed depth and D_v(x)=1[||vx+theta||<1/14], define w(C)=1 at C=0 and binom(C-1,4) at C>=1. The pointwise alternating-binomial identity gives
`B5(C+D_v)=B5(C)-D_v B4(C)=B5(C)-D_v w(C).`
Here w is a nonnegative periodic integer step function. Let p=1/7. The periodic primitive J of 1[||x||<1/14]-p has oscillation p(1-p)=6/49. Center J so |J|<=3/49. The difference between actual and independently averaged cost is
`∫ w(x)(D_v(x)-p)dx = -1/v Σ_j Δw_j J(v t_j+theta)`
by Stieltjes integration by parts, including the circular seam (which has zero jump in these symmetric depth sweeps). Hence
`B5(C+D_v) >= B5(C)-B4(C)/7 - 3 Var(w)/(49v).`
No equidistribution assumption on v and C, no phase restriction. Var(w) is an exact integer sum of jumps, often much smaller than a crude maximum-leverage times number of breakpoints. Define positive margin M=B5(C)-B4(C)/7. All v>3Var(w)/(49M) certify B5>0. For each deletion from the original packet the exact integer sweep yields M>0 and the following sufficient integer onsets:
| removed | Var(w) | all v at least |
|---:|---:|---:|
|307|11858|7491|
|425|11822|7401|
|541|11706|7420|
|671|11706|7376|
|800|11604|7354|
|944|11560|7253|
|1087|11654|7400|
|1413|11102|7022|
|1943|10854|6896|
|2147|10778|6760|
|2570|10528|6738|
|3056|10384|6779|
|3310|10076|6541|

Thus replacing *any one* founder speed by any integer v>=7491 still gives positive B5, even under an adversarial phase in the new runner. This proves an unbounded concrete family of certified packets independent of small-ratio conditions. For arbitrary starting phases on all other speeds the old histogram changes, so no such assertion is made.

## Exact replay core
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function C(n,k){if(n<k)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x}
function sw(V){
 let D=14n*V.reduce((a,b)=>a*BigInt(b)/gcd(a,BigInt(b)),1n),M=new Map;
 function inc(x,z){M.set(x,(M.get(x)||0)+z)}
 for(let v of V){let s=D/(14n*BigInt(v));for(let j=0;j<v;j++){let l=s*BigInt(14*j-1),u=s*BigInt(14*j+1);
  if(l<0n){inc(0n,1);inc(u,-1);inc(l+D,1);inc(D,-1)}else{inc(l,1);inc(u,-1)}}}
 let d=0,L=0n,mu=Array(V.length+1).fill(0n),variation=0n;
 let w=c=>c===0?1n:C(c-1,4);
 for(let [x,k] of [...M].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0)){
  mu[d]+=x-L;
  if(x>0n&&x<D)variation+=w(d+k)>w(d)?w(d+k)-w(d):w(d)-w(d+k);
  d+=k;L=x;
 }
 let B=k=>mu.reduce((s,m,c)=>s+m*(c===0?1n:BigInt((-1)**k)*C(c-1,k)),0n);
 return {D,mu,B4:B(4),B5:B(5),variation}
}
let V=[307,425,541,671,800,944,1087,1413,1943,2147,2570,3056,3310];
for(let j=0;j<V.length;j++){let r=sw(V.filter((_,i)=>i!==j)),mar=7n*r.B5-r.B4;
 if(mar<=0n)throw Error(j);
 let onset=(3n*r.variation*r.D)/(7n*mar)+1n;
 console.log(V[j],String(onset))
}
```
This closes a new concrete unbounded replacement family, not the universal LRC(14) or the open absolute Fourier-tail ladder.
