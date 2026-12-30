# S32 transfer: linear-rate difference-core transport and a compact uniform tail

2026-12-30. [S32/HYP-3834/3835](https://github.com/eliottcassidy2000/math/commit/03bf98b9394e728ac73f07132e1b0b99375956c8) explicitly asks for an effective O(1/N) rate and exact Fraenkel tiling times. The later [S33](https://github.com/eliottcassidy2000/math/commit/f07aae8d882158a36398a09149317d5cb4bb0008) already proves tiling rigidity, local slope and an exact rearrangement floor over bounded range; credits below. This note supplies the sharper finite-height rate and a distinct exact compact marked core/difference-pattern census. It does not claim the gap-free unbounded ratio case is covered.

## Linear freeze lemma (any fixed offsets, no arithmetic independence)

For integer offsets d_i, N positive such that N+d_i>0, r in (0,1/2), define
 D(t)=meas{x in R/Z: ||x+d_i t||>=r all i}.
Let E be a union of c disjoint intervals in [0,1]. Then
 |meas{t in E: ||(N+d_i)t||>=r all i} - integral_E D(t) dt|
 <= (3 sum_i |d_i| + 2c)/N.
The constant is explicit. Offsets may be shifted by any common integer h if the fast scale simultaneously changes N->N+h and d_i->d_i-h: D is unchanged by a common translation in x. Thus median-centering pays the true total absolute offset budget, not the absolute heights of the fast runners.

Proof. Split the time circle into N cells [k/N,(k+1)/N]. On a full cell contained in E write t=t0+u/N, t0=k/N, 0<=u<1. The phase Nt is u modulo 1. Compare its safe indicator to the indicator using d_i t0 rather than d_i t. For each i the difference in the slow phase has fixed sign and absolute value <= |d_i|/N. A disagreement requires u+d_i t0 to lie in one of the two one-sided boundary neighborhoods of length <=|d_i|/N. The conditional error measure is at most 2 sum |d_i|/N, so after multiplying by 1/N the full-cell error is at most 2 sum |d_i|/N². Independently, the symmetric difference of a rotated interval at two fixed times is at most 2|d_i| |t-t0|, hence the integral of |D(t)-D(t0)| on that cell is at most sum |d_i|/N². The frozen conditional safe measure was exactly D(t0). Sum over at most N full cells. At the at most 2c partially intersecting cells, both integrands lie in [0,1] so absolute discrepancy is at most 1/N per cell. This proves the stated error bound.

S33's F3 supplied a square-root freeze rate with a window sandwich. This exact cellwise one-sided comparison upgrades it to linear error. It also gives a direct transfer for any finite rational low-window, not just one named core.

## Tiling times and compact tail

For seven offset sites, r=1/14, let the seven centers on the circle be sorted and g_i(t) be their successive cyclic gaps, with multiplicities. Then D(t)=sum_i (g_i(t)-1/7)_+. As in S33 F1-F2, D=0 exactly when the centers are a regular heptagon. Translate one offset to 0, let g=gcd of all differences, and divide offsets by g. The precise zero set is {k/(7g): 0<=k<7g, 7 does not divide k} iff the normalized offsets are a complete residue system mod7, else empty. Indeed regularity forces 7 d_i t integral for all differences, hence 7g t integral by Bezout; conversely the seven residues must be distinct. At such t0 the cyclic order is fixed for |t-t0|<1/(7 span), and the exact D slope is half the cyclic total variation of the actual ordered offsets (difference between successive centers). This recovers the correctly scoped continuous-Fraenkel claim without invoking the discrete covering-systems conjectures.

For the 21 drop-patterns P={0,...,8} minus two distinct interior sites, the only one tiling at any time is {0,2,3,4,5,6,8}: 0,8 are retained, so duplicated residue pairs 0,7 and 1,8 require the two missing sites to be 7,1. Also include the consecutive seven-pattern {0,...,6}. For all 22 patterns, and **every** measurable E with measure >=3/7, the lower certificate
 integral_E D >= (22/105)(3/7) - integral_0^1 (22/105-D)_+ >= 559/11025
holds, with equality attainable by an E formed from the lowest D values in the consecutive pattern. This independently reproduces S33's broader range<=14 rearrangement floor on our smaller bank. Notice no choice of E by a noisy moment was assumed. The exact certificate needs only the fixed threshold 22/105 and a rational piecewise-linear integration with all same- and opposite-endpoint kinks.

For an actual low core of four positive integers, its safe set E has measure >=3/7 by union bound; hence this result works even without a bound on those integers, provided the fast cluster is sufficiently far compared with its interval complexity. Median-center the 22 patterns; sum|d_i|<=18. Consequently a sufficient condition for the full 11-core measure>=1/36 is
 N_center >= ceil((54+2c)/(559/11025 - 1/36)).
This is a true finite-height all-tail result, not just a limit.

For all 715 distinct four-element subsets of [1,13], the original safe-window geometry strengthens the worst possible position bound. I computed all **15,730** actual pattern/core integrals, including both complementary pattern directions, exactly. The minimum is 87671/948640 (about .0924175662) attained for the consecutive pattern and low core {1,3,4,11}. The largest number of positive-length safe components is 32, attained for {10,11,12,13}. Thus for every one of these 15,730 families, the physical core plus cluster N+P satisfies the desired measure bound once N>=1826, since 54+64=118 and 118/1826 <= 87671/948640-1/36. This replaces the square-root high-height cost with a finite linear fence. It does not certify every intermediate N<1826 or arbitrary unbounded offset patterns.

## Exact replay (JavaScript)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const F=(a,b)=>{a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g]};
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]),lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const P=[];for(let i=1;i<=7;i++)for(let j=i+1;j<=7;j++)P.push(Array.from({length:9},(_,k)=>k).filter(k=>k!==i&&k!==j));
P.push([0,1,2,3,4,5,6]);
function D(p,t,L){
 const a=p.map(d=>d*t%L).sort((x,y)=>x-y);let o=0;
 for(let i=0;i<a.length;i++){let gap=i+1<a.length?a[i+1]-a[i]:L+a[0]-a[i];o+=Math.max(0,gap-L/7)}return o
}
function grid(L,cores){
 let cut=new Set([0,L]);
 if(cores)for(let v=1;v<=13;v++)for(let k=0;k<v;k++){
  cut.add((14*k+1)*L/(14*v));cut.add((14*k+13)*L/(14*v))
 }
 for(let d=1;d<=8;d++)for(let k=0;k<=7*d;k++)cut.add(k*L/(7*d));
 let g=[...cut].sort((a,b)=>a-b);if(g.some(x=>!Number.isInteger(x)))throw Error("grid");return g;
}
{
 const L=5880,g=grid(L,false),h=22*L/105;let mn=[1n,1n],arg;
 for(const p of P){let loss=[0n,1n];
  for(let i=0;i+1<g.length;i++){
   let u=h-D(p,g[i],L),v=h-D(p,g[i+1],L),w=g[i+1]-g[i];
   if(u<=0&&v<=0)continue;
   if(u>=0&&v>=0)loss=add(loss,F(w*(u+v),2*L*L));
   else{let a=Math.max(u,v);loss=add(loss,F(w*a*a,2*L*L*Math.abs(u-v)))}
  }
  const b=sub(F(66,735),loss);if(lt(b,mn)){mn=b;arg=p}
 }
 console.log("dual floor",mn.map(String),arg,g.length);
}
{
 const L=5045040,g=grid(L,true),B=[];
 for(let a=1;a<=10;a++)for(let b=a+1;b<=11;b++)for(let c=b+1;c<=12;c++)for(let d=c+1;d<=13;d++)B.push([a,b,c,d]);
 const mask=g.slice(1).map((b,i)=>{let m=g[i]+b,bits=0;for(let v=1;v<=13;v++){let r=m*v%(2*L);if(Math.min(r,2*L-r)*14>=2*L)bits|=1<<(v-1)}return bits});
 let min=Infinity,arg,maxC=0,maxD=0;
 for(const low of B){let M=low.reduce((x,v)=>x|(1<<(v-1)),0),c=0,prev=false;for(const x of mask){let z=(x&M)===M;if(z&&!prev)c++;prev=z}maxC=Math.max(maxC,c)}
 for(const p of P){
  maxD=Math.max(maxD,p.reduce((s,x)=>s+Math.abs(x-p[3]),0));
  const w=g.slice(1).map((b,i)=>(b-g[i])*(D(p,b,L)+D(p,g[i],L)));
  for(const low of B){let M=low.reduce((x,v)=>x|(1<<(v-1)),0),z=0;for(let i=0;i<w.length;i++)if((mask[i]&M)===M)z+=w[i];if(z<min){min=z;arg=[p,low]}}
 }
 console.log("actual floor",F(min,2*L*L).map(String),arg,maxC,maxD,P.length*B.length,g.length)
}
```
Exact outputs 559/11025 (consecutive), 155 breakpoints; 87671/948640 (consecutive and {1,3,4,11}), 32 components, 18 centered offset sum, 15730 tests, 289 breakpoints. All intermediate integer arithmetic in latter loop <2 L² <2^53. The grid includes same-endpoint collisions as required by MISTAKE-092; no omitted concave kinks.

## Three fresh archive lenses and peer connection

- [Predecessor-selected runner window lower quantiles](https://github.com/eliottcassidy2000/math/commit/3d2aba0e686e21f6432383a55c7b82fe30151773): exact quantile exchange, no assumed typicality.
- [Coprime layer-cake cumulative versus per-pattern dominance](https://github.com/eliottcassidy2000/math/commit/eccd4d8585ed9f42123d3b2426af1a4fbc0f14d4): need actual full pattern bank; a pointwise AP extremizer cannot be asserted from the first few examples.
- [Collatz selected-bank stopped mismatch area](https://github.com/eliottcassidy2000/math/commit/a3b889ad242578e51870dc6ba757477d54ee5ce6): finite capacity transfer after keeping actual marked sample measure.
- Hardy's [integral interval-count decoder](https://github.com/eliottcassidy2000/each-problem/commit/108a217fcf50cd627a62fb2451b31743f5b02342) keeps literal breakpoints and named reads; here the full cell split is exactly why we avoid the square-root window loss. No density-to-fixed-orbit Collatz implication or universal LRC proof.
