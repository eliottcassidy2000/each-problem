# Transfer 629 — S33: precisely four pair ratios restore the seven-outlier mass cap

[Actual S33](https://github.com/eliottcassidy2000/math/commit/251c81e4da639c9b14495647964d46e413394618), actual aligned-band-blocker script in that commit, and frozen LRCFarPeelGood.lean read. The source's piece-count fee and floor cover genuinely far single outliers. Seven outliers at h=2/27 have nominal danger mass 28/27>1. The recently completed [seven-unit all-multiplier branch](https://github.com/eliottcassidy2000/proven-conjectures/commit/29e55f15323afd0f9a332f5c11848aac54873383) motivates the next six-unit problem. Here an exact pair resonance can make seven large outsiders peelable, even though the naive union fee fails. This does not exhaust unconstrained seven outsiders.

## Pair classification
Let D_a={t:||at||<=h}, p=2h=4/27, a<=b coprime positive (allow a=b=1). For circle measure lambda, the exact joint mass is
I(a,b)=p^2+[B2({(a-b)h})-B2({(a+b)h})]/(ab),
B2(x)=x^2-x+1/6.
Proof: Fourier coefficients of 1_{D_1} are sin(2pi kh)/(pi k) for k!=0, and p for k=0. Pairing modes ka+lb=0 gives the absolutely summable nonzero terms, with sine-product identity and Fourier series of B2; alternatively this is the same formula independently derived in [S27 transfer](https://github.com/eliottcassidy2000/each-problem/commit/35187c8d7b8f72f68b58f00f4e7fbe1e6cd8f132). Since the B2 oscillation is 1/4, I>=1/27 requires ab<=729/44<17: it suffices to test coprime pairs with ab<=16. Using residues R=2(a-b) mod27, S=2(a+b) mod27, numerator I*729ab=16ab+R^2-27R-S^2+27S. Exactly:
* I>1/27 for (1,1),(1,2),(1,3),(2,3);
* I=1/27 for (1,4),(3,4);
* I<1/27 for all others.
Those and ONLY those first four pair ratios make the pair union plus five independent single-runner union fees strictly subunit. The equal cases cannot be treated as positive-margin peels; other overlaps can still save them.

## Exact coherent oscillation and cap
For a period-one indicator of mass mu, the integral of indicator-mu from 0 to t defines a periodic primitive. Its range width C bounds the error in mass on any interval after scaling by g by C/g. The width is exact: choose endpoints at the minimum/maximum phases (possibly separated by a whole period). For the union of each pair above, all walls are on grid Q=lcm(27a,27b) and piecewise-linear primitive extrema occur at walls. Count covered cells and compute signed cumulative sum of Q*indicator - (covered-cell count). Division by Q^2 gives the exact oscillation C:
| reduced pair | union mass mu | margin 1-5p-mu | C | sL cap |
|---|---:|---:|---:|---:|
|1,1|4/27|1/9|92/729|184/27|
|1,2|2/9|1/27|28/243|544/27|
|1,3|20/81|1/81|244/2187|1624/27|
|2,3|20/81|1/81|514/6561|5168/81|

Let seven remaining speeds all >=s, with a marked pair ag,bg and five other distinct or repeated speeds w_i. On a nonempty base safe interval length L, their combined mass is at most
(5p+mu)L+C/g+sum_i (92/729)/w_i.
As g>=s/a, this is strictly below L whenever sL>(aC+5*(92/729))/(1-5p-mu), giving precisely the cap in the table. Thus a cover forces the minimum outsider into a finite height window even though 7p>1.

The primitive also gives an exact physical-phase refinement: on each base component with endpoints A/T,B/T, let Q be the pair's grid above, P[k] its covered-cell prefix count, c[k] its indicator, m=P[Q]. For z in [0,T), set k=floor(Qz/T), R=Qz mod T; the scaled primitive is K(z)=T P[k]+R c[k]-m z. For ordinary singles use the analogous grid Q. E(v)=K(vB mod T)-K(vA mod T) is T-periodic. For g>=ceil(s/a), maximize E_pair(g)/g over one residue period and 0, and analogously E_single(v)/v over v>=s. A cover necessarily satisfies five times the latter maximum plus the former >=(Q-5m_single-m_pair)(B-A). No arbitrary phase replacement. S31's suffix envelopes implement these maxima.

## Exact six-canonical-unit root bank
U={1,2,4,5,7,8,10,11,13}, retain any six, clip [0,1/2] by those speeds at 2/27. All 84 banks have positive length; minimum longest cell exactly 56/1287. The four ratio caps above yield the following all-height root bounds (before any recursive clip):
| pair | max simple cap | max phase-refined cap | sum simple | sum phase-refined |
|---|---:|---:|---:|---:|
|1:1|156|121|11196|7736|
|1:2|463|373|33194|25372|
|1:3|1382|1177|99135|84629|
|2:3|1466|1292|105159|89063|
2,391,001 exact phase-cap comparisons. This does not prove the seven-slot branch: the remaining small-minimum prefixes and banks without favorable ratios remain to be attacked; but the high-minimum pair-resonance subcases are closed unconditionally, without a bound on maximal height.

```js
const U=[1,2,4,5,7,8,10,11,13],H=2,D=27,gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b),red=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},lt=(a,b)=>a[0]*b[1]<b[0]*a[1],mn=(a,b)=>lt(a,b)?a:b,mx=(a,b)=>lt(a,b)?b:a;
function clip(c,v){let out=[];for(let [l,b]of c)for(let k=Math.floor(l[0]*v/l[1]);k<=Math.floor(b[0]*v/b[1]);k++){let L=mx(l,[D*k+H,D*v]),R=mn(b,[D*(k+1)-H,D*v]);if(lt(L,R))out.push([red(...L),red(...R)])}return out}
let result=[],checks=0;
for(let [a,b,cn,cd] of [[1,1,184,27],[1,2,544,27],[1,3,1624,27],[2,3,5168,81]]){
 let Q=lcm(D*a,D*b),occ=(x,v)=>{let R=v*(2*x+1)%(2*Q);return D*Math.min(R,2*Q-R)<=2*H*Q};
 let make=f=>{let P=[0],A=[];for(let k=0;k<Q;k++){let z=f(k)?1:0;A.push(z);P.push(P.at(-1)+z)}return[P,A,P.at(-1)]},P=make(k=>occ(k,a)||occ(k,b)),S=make(k=>occ(k,1)),gap=Q-5*S[2]-P[2];
 let max0=0,max1=0,sum0=0,sum1=0;
 for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++){
  let c=[[[0,1],[1,2]]];for(let v of U.filter((_,t)=>t!==i&&t!==j&&t!==k))c=clip(c,v);
  let L=[0,1];for(let [l,b]of c)L=mx(L,red(b[0]*l[1]-l[0]*b[1],l[1]*b[1]));
  let B0=Math.floor(cn*L[1]/(cd*L[0])),cap=B0;
  for(let [l,h] of c){let T=lcm(l[1],h[1]),A=l[0]*(T/l[1]),B=h[0]*(T/h[1]),W=B-A;
   function prim(z,bank){let [pr,oc,m]=bank,k=Math.floor(Q*z/T),e=(Q*z)%T;return pr[k]*T+(oc[k]||0)*e-m*z}
   let E=(v,bank)=>prim(v*B%T,bank)-prim(v*A%T,bank);
   let ord=[0,1],pair=[0,1],ords=[],ps=[];
   for(let v=B0+T;v>=1;v--){let x=E(v,S),y=E(v,P);if(x*ord[1]>ord[0]*v)ord=[x,v];if(y*pair[1]>pair[0]*v)pair=[y,v];if(v<=B0+1){ords[v]=ord;ps[v]=pair}}
   for(let s=1;s<=B0+1;s++){let [x,u]=ords[s],[y,v]=ps[Math.ceil(s/a)];let lhs=5*x*v+y*u,rhs=gap*W*u*v;if(!Number.isSafeInteger(lhs)||!Number.isSafeInteger(rhs))throw Error("overflow");if(lhs<rhs)cap=Math.min(cap,s-1);checks++}
  }
  max0=Math.max(max0,B0);max1=Math.max(max1,cap);sum0+=B0;sum1+=cap;
 }
 result.push({a,b,Q,gap,max0,max1,sum0,sum1})
}
console.log({checks,result})
```
The table is for the fixed small core. General exact arithmetic can use arbitrary integers. 
Archive lenses: [AP11 loose-branch CRT free-rider](https://github.com/eliottcassidy2000/math/commit/ff37ce6f3355d60a839fe7d5fccfb1ed8986c1c9), [two-sheet voltage lift](https://github.com/eliottcassidy2000/math/commit/46f5149fa829be01217757fcb4c4e83414681e58), [GMC(2) genuine joint cancellation](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713). Here a literal pair period provides real overlap, not an averaged hypothetical independence. The result is a seven-outlier peel for a precisely specified subclass, not unrestricted LRC.
