# S73: all-scale separated-core ratio table, without bounded-offset assumptions
Source: https://github.com/eliottcassidy2000/math/commit/1d03cc21d8051ad3ca27e39403a8fcc9ae425ef1 (THM-1133 and THM-1134). The previously proved seven-core/six-killer all-scale phase-resolved load (transfer 392) extends simultaneously to every core size 7..12, and yields strictly smaller separation ratios than 13. This closes global witness existence in these stated regimes, not the stronger sharp component-length property of THM-1133.

Let P⊂[1,12] have n elements, 7≤n≤12, M=max P, and let 13−n distinct integer killers all exceed R_n M. The following exact table certifies positive measure of common safe times at radius 1/14. R_n is a sufficient ratio; no claim of sharpness for the actual existence problem.
n | R_n | core count | finite k checks | maximum rounded total charge (millionths)
7 | 130/11 | 792 | 685938 | 996788
8 | 23/4 | 495 | 462164 | 988433
9 | 11/3 | 220 | 210583 | 981051
10 | 13/4 | 66 | 63473 | 985931
11 | 13/4 | 12 | 11536 | 947342
12 | 13/12 | 1 | 987 | 838877

The proof is the signed actual-load identity and analytic tail of [transfer 392](https://github.com/eliottcassidy2000/each-problem/commit/d0ea735569697e66e5bb253660e5b4ffaaadbe99). Replace six by 13−n and use lo=floor(R_n M)+1 while leaving cutoff 1000. For any core, the union charge of distinct killers is bounded by the top 13−n rounded loads in the finite bank plus enough tail copies. All maxima in the table are <10^6. Therefore at least 1−max_charge/10^6 of the core-safe measure survives. All 1586 cores across the six sizes are covered. In particular for n=8 the earlier offset-span≤30 hypothesis is unnecessary for this weaker global existence claim, and all five legal separated killers are permitted at k>5.75M. The exact sharp longest-component question is logically different.

Reproducible exact replay (integer arithmetic with BigInt ceil), independent core interval union vs the former midpoint classification:
```js
const D=388080,T=1000,S=1000000;
const ceil=(a,b)=>Number((BigInt(a)*BigInt(S)+BigInt(b)-1n)/BigInt(b));
function F(x){let r=x%D;return (x-r)/7+Math.min(r,D/14)+Math.max(0,r-13*D/14)}
const ratios=[[130,11],[23,4],[11,3],[13,4],[13,4],[13,12]];
const expected=[996788,988433,981051,985931,947342,838877];
for(let n=7;n<=12;n++){
 let Cn=0,checks=0,maximum=0,R=ratios[n-7];
 for(let mask=0;mask<4096;mask++){
  let P=Array.from({length:12},(_,i)=>i+1).filter((x,i)=>mask&(1<<i));
  if(P.length!==n)continue;Cn++;
  let Z=[];
  for(let p of P)for(let j=0;j<=p;j++){
   let c=j*D/p,h=D/(14*p);
   Z.push([Math.max(0,c-h),Math.min(D,c+h)])
  }
  Z.sort((a,b)=>a[0]-b[0]);let end=0,E=[];
  for(let [l,r] of Z){if(l>end)E.push([end,l]);end=Math.max(end,r)}
  if(end<D)E.push([end,D]);
  let mu=E.reduce((s,[l,r])=>s+r-l,0),C=E.length;
  if(!mu)throw Error("empty core");
  let tail=ceil(7*(T+1)*mu+6*C*D,49*(T+1)*mu);
  let best=Array(13-n).fill(tail),lo=Math.floor(R[0]*P.at(-1)/R[1])+1;
  for(let k=lo;k<=T;k++){
   let a=E.reduce((s,[l,r])=>s+F(k*r)-F(k*l),0),y=ceil(a,k*mu);
   let i=best.findIndex(z=>y>z);if(i>=0){best.splice(i,0,y);best.pop()}checks++
  }
  let sum=best.reduce((a,b)=>a+b,0);if(sum>=S)throw Error("fail");
  maximum=Math.max(maximum,sum)
 }
 if(maximum!==expected[n-7])throw Error("census");
 console.log(n,Cn,checks,maximum)
}
```
Independent descending-order threshold discovery tested every legal k>M until the top-charge bound failed, obtaining worst uncaptured ratios exactly as listed. The direct verifier above certifies the sufficient ratios with no numerical threshold optimization. No Lean build, no proof of unrestricted LRC14, and no need to assume LRC of a smaller prefix.
