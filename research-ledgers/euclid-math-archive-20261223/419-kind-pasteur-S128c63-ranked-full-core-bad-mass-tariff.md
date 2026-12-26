# Transfer 419 — shared whole-core rank-weighted bad-mass tariff shrinks the six-extra horn

Frozen final-index4130 S128c63: [THM-1093 source](https://github.com/eliottcassidy2000/math/commit/1c4c6bbe0f9ebb3b9daede6ee929a7a3efd515b5), which completes its five-killer sampled/finite horn and explicitly anticipates much more expensive r6 enumeration. [Our all-scale five-extra classification](https://github.com/eliottcassidy2000/each-problem/commit/d0de8343448291d18f4f878062eefa5a2552d289) has a much smaller last horn. This transfer supplies a different exact pruning certificate that can be used before any sparse-core-specific scan.

Let S be the complete strict safe set for all speeds 1,...,12 at radius 1/14. Its open interval endpoints at denominator 388080 are
```
[27720,30030] [59400,60060] [89320,90090] [119196,120120]
[148995,149688] [178920,180180] [207900,209160] [238392,239085]
[267960,268884] [297990,298760] [328020,328680] [358050,360360].
```
Thus S has C=12 components, total mass mu=13234/388080. Define B_v=measure(S∩bad(v))/mu, for integer unshifted v. Every core subset of 1,...,12 contains this *same* strict-safe set. For any j distinct added integers all >=R, their sum of B_v is at most the sum of the j largest such fractions over v>=R. If this upper sum <1, strict safety follows on S. This certificate, unlike the generic phase-independent interval tariff, uses literal unshifted phase.

**Exact cutoffs for the ranked mass certificate**, j=1..6:
```
 j                    1  2   3   4   5   6
 strict cutoff        14 79 131 209 274 764
 interval-only cutoff 26 52  78 208 390 936
```
For j=5 the shared-set threshold drops from 390 to 274; for j=6 from 936 to 764. Take the stronger of these independent certificates for each j (in particular retain 52,78,208 at j2..4). The six-extra cutoff applies to every actual core subset and all six distinct added speeds >=764 with no phase independence hypothesis.

**Proof and exact infinite tail.** Individual bad fraction a=1/7; the centered periodic primitive oscillation equals a(1−a)/v=6/(49v) on any interval. Thus B_v <= 1/7 + 6C/(49 mu v). For v>4000 this is at most the rational bound at 4001. On finite v=13..4000 compute literal interval intersections. In descending order of v, keep the j largest fractions, initially j copies of the tail upper bound (overestimating any number of distinct infinite-tail values). All additions and comparisons in this rank ledger are exact rational arithmetic. The first time the sum reaches 1 gives the last failing start. In each observed first-failure row the top j speeds are literal finite speeds, not artificial tail copies, so the indicated cutoffs are sharp **for this individual-bad-mass union certificate**, not for actual union coverage or arbitrary shifts. Distinctness permits summing the j largest individual masses rather than j copies of a single worst one. For any smaller core the same set S is still valid, so no separate scan is needed to certify these outer tails.

First failing banks:
```
j=1: 13
j=2: 78,91
j=3: 130,143,156
j=4: 208,221,234,247
j=5: 273,286,299,377,390
j=6: 763,776,789,802,867,815
```
Six-row sum at the threshold failure is 20585827636940478/20445418929796393 >1. These are failures of a sufficient sum bound, not unsafe families.

**Replay.** Positive intervals only; equality endpoints are finite and irrelevant to strict positive safe mass.
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function add(S,v){let D=S.D/gcd(S.D,14*v)*14*v;if(!Number.isSafeInteger(D))throw Error("D");let k=D/S.D,h=D/(14*v),T=14*h,R=[],L=0;for(let [a,b] of S.R){a*=k;b*=k;let i=Math.floor(a/T);for(;i*T+h<b;i++){let l=Math.max(a,i*T+h),r=Math.min(b,i*T+13*h);if(r>l){R.push([l,r]);L=Math.max(L,r-l)}}}return{D,R,L}}
let S={D:14,R:[[0,14]],L:14};for(let v=1;v<=12;v++)S=add(S,v);
let M=S.R.reduce((a,[l,r])=>a+r-l,0),C=S.R.length;
let bg=(a,b)=>b===0n?a:bg(b,a%b),Q=(a,b)=>{let t=bg(a,b);return [a/t,b/t]},plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let out=[];for(let j=1;j<=6;j++){let T=4000,tail=Q(BigInt(7*M*(T+1)+6*C*S.D),BigInt(49*M*(T+1))),top=Array.from({length:j},()=>({v:T+1,frac:tail}));
 for(let v=T;v>=13;v--){let t=add(S,v),safe=t.R.reduce((a,[l,r])=>a+r-l,0),full=M*t.D/S.D;
  let f=Q(BigInt(full-safe),BigInt(full));top.push({v,frac:f});
  top.sort((a,b)=>{let c=cmp(b.frac,a.frac);return c>0n?1:c<0n?-1:0});top.length=j;
  let s=top.reduce((a,b)=>plus(a,b.frac),[0n,1n]);if(s[0]>=s[1]){out.push({j,cut:v+1,atFailure:top.map(x=>x.v),sum:s.map(String)});break}
 }}
console.log(S,M,C,out)
```

Archive lenses: [five-killer R-crossing](https://github.com/eliottcassidy2000/math/commit/1c4c6bbe0f9ebb3b9daede6ee929a7a3efd515b5), [one-frequency dividing line](https://github.com/eliottcassidy2000/math/commit/d9e1a6757e7c6e9cf632bfe05f6c27383dde1c29), and [full Farey profile](https://github.com/eliottcassidy2000/math/commit/2d01a067b163c13dc17c15ebbc83a1fe8343508d). The <https://github.com/eliottcassidy2000/each-problem/commit/f19adf5de2d6ccd60177c0c9d96a10e7f5315d16> peer's all-m Farey clock retains actual owner marks; here the top-j mass list retains the named distinct speeds, rather than a single bound reused j times. Next use actual prefix intersections on S and suffix top-j mass to share pruning across all 792 seven-of-twelve cores, before local exact tails. Full r6 classification not claimed here. No unrestricted LRC result.
