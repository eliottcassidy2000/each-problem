# S69 transfer 392 — all-height three-edit isolation and exact next clearance

Source [S69, HYP-3777](https://github.com/eliottcassidy2000/math/commit/6b5382880053d43590f8c902296d5e07f6b66fa3). The archive's random/seeded anneals at height 220 do not establish a global minimum. Here is a deterministic finite reduction with no height cap for the entire three-replacement neighborhood of its proposed founder.

Define F={1,...,12,182}, M(S)=max_t min_{v∈S}||vt||. A covering set contains a multiple of every integer 2,...,14. **Theorem:** among 13-element covering sets differing from F in at most three elements, F uniquely attains M=14/183, and the *next* value is exactly 28/365, uniquely attained by {1,...,12,364}. Thus the strict gap is 14/66795. This is an all-height local theorem (not global LRC). It does not assume primitivity; both extremizers are primitive.

## 1. Finite reduction

For rational threshold h∈(0,1/2), retain core C. Compute the open safe intervals G where every retained speed has distance >h, in [0,1/2]. Symmetry gives the other half, and each tested core retains an even speed so no exceptional endpoint. For a remaining speed v its bad bands are closed intervals [(j−h)/v,(j+h)/v]. Clip the current gaps exactly against these bands.

Suppose some gap has length L and r further positive distinct speeds are to cover it. If r=1, its closure must lie in one connected bad band, so v≤2h/L. For r≥2, a v-periodic bad band family covers at most 2h L+2h/v of that interval: break the scaled interval of length vL into full periods and one residual of length <1, which contributes at most 2h. If s is the smallest remaining speed, covering the interval necessitates
\[
L\le 2hr L+2hr/s,\quad s\le\frac{2hr}{(1-2hr)L}
\]
when 2hr<1. Use the longest remaining gap for this bound, choose the next replacement in strictly increasing order and recompute the literal gap list. If the gaps disappear before all slots are filled, the rest are arbitrary subject to covering and distinctness: record this unbounded branch, rather than reporting a spurious finite cap. The last remaining speed must be a multiple of the lcm of as-yet-uncovered q∈[2,14]. The resulting recursion is exhaustive and sound: no omitted large speed could cover the marked interval, while no gap means M≤h.

## 2. Results of exact replay

At h=14/183, omitting the covering filter for an even stronger diagnostic:
| exact edits | cores | examined replacement nodes by depth | max caps by depth | low boards |
|---|---:|---|---|---:|
|1|13|563|336|13|
|2|78|5733,13337|94,84|5|
|3|286|39446,749073,256941|182,151,238|5|

There are no early empty-gap branches. Every one of the 23 retained low boards lacks a multiple of 14 (all remove 182). Thus none is a covering set. F has M=14/183 by exact evaluation.

To certify the *next* value, first run at h=2/25 with the final-speed covering filter. At edits 1,2,3 the visited nodes are (168), (6348,6479), (43960,892672,105327), respectively. There are exactly six finite outputs:
| removed | added | exact M |
|---|---|---|
|12|24|2/25|
|4,6|17,19|2/25|
|12,182|13,84|7/89|
|8,12,182|13,16,84|2/25|
|10,12,182|13,20,84|7/89|
|10,12,182|13,30,84|7/89|

There are also exactly three early empty-gap branches, each with ONE remaining slot and missing divisors 13 and 14:
1. remove 182, no replacements yet;
2. remove 12,182, add 24;
3. remove 4,6,182, add 17,19.

Their last speed must be w=182b, b≥2 (182 itself is forbidden in an exact replacement). These really are unbounded families at h=2/25. Thus stochastic confinement at height 220 misses actual arbitrarily high near-best configurations, even within three edits.

All six finite outputs exceed h'=28/365. At h' the three early branches have longest-gap one-speed caps respectively 672,44,253. Only the first admits any legal w, and the only passing multiple within its cap is 364 (546 is also within 672 but fails exact clipping). At w=364 exact M=28/365; for w=546 exact M=42/547>28/365. Therefore the theorem follows. All boards outside the 2/25 sublevel automatically exceed h'. No inference from a stochastic failure rate is needed.

## 3. Reproducible integer-fraction replay

The following standalone JavaScript (Node or a browser console) runs both full recursion thresholds and the final three caps. Fractions are unnormalized integer pairs; all comparison products are checked as safe integers. The candidate bounds use exact BigInt division. The small padding on the band index floor/ceil ensures harmless excess bands even at an exact floating integer boundary. M is evaluated separately from all pair sum/difference breakpoints, including 2v peaks.

~~~js
const F=[...Array.from({length:12},(_,i)=>i+1),182], original=new Set(F);
const gcd=(a,b)=>b?gcd(b,a%b):a;
function cmp(x,y){const a=x[0]*y[1],b=y[0]*x[1]; if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))throw Error("unsafe");return a-b}
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
function clip(G,v,H,D){
 let out=[];
 for(const [a,b] of G){
  let x=a,lo=Math.max(0,Math.floor(v*a[0]/a[1])-1),hi=Math.ceil(v*b[0]/b[1])+1;
  for(let j=lo;j<=hi;j++){
   let l=[D*j-H,D*v],u=[D*j+H,D*v];
   if(cmp(u,x)<=0)continue;if(cmp(l,b)>=0)break;
   if(cmp(x,l)<0)out.push([x,min(l,b)]);
   x=max(x,u);if(cmp(x,b)>=0)break;
  }
  if(cmp(x,b)<0)out.push([x,b]);
 }
 return out;
}
function gap(S,H,D){let G=[[[0,1],[1,2]]];for(const v of S)G=clip(G,v,H,D);return G}
function cap(G,r,H,D){
 let A=null;
 for(const [a,b] of G){
  let n=BigInt(b[0])*BigInt(a[1])-BigInt(a[0])*BigInt(b[1]),d=BigInt(a[1])*BigInt(b[1]);
  if(n>0n&&(!A||n*A[1]>A[0]*d))A=[n,d];
 }
 if(!A)return Infinity;
 return Number(BigInt(2*H*r)*A[1]/(BigInt(r===1?D:D-2*H*r)*A[0]));
}
function miss(S){return Array.from({length:13},(_,i)=>i+2).filter(q=>!S.some(v=>v%q===0))}
function run(H,D,filter){
 let counts=[],outputs=[];
 for(let r=1;r<=3;r++){
  let C={r,cores:0,nodes:Array(r).fill(0),caps:Array(r).fill(0),early:0,solutions:0};
  function go(G,left,prev,sel,removed,missing){
   let depth=r-left;
   if(!G.length){C.early++;outputs.push({removed,added:sel,remaining:left,missing});return}
   let c=cap(G,left,H,D);C.caps[depth]=Math.max(C.caps[depth],c);
   let step=filter&&left===1?missing.reduce((a,q)=>a*q/gcd(a,q),1):1;
   for(let v=Math.ceil((prev+1)/step)*step;v<=c;v+=step)if(!original.has(v)){
    C.nodes[depth]++;let g=clip(G,v,H,D);
    if(left===1){if(!g.length){C.solutions++;outputs.push({removed,added:[...sel,v]})}}
    else go(g,left-1,v,[...sel,v],removed,missing.filter(q=>v%q));
   }
  }
  function comb(start,a){
   if(a.length===r){C.cores++;let core=F.filter(x=>!a.includes(x));go(gap(core,H,D),r,0,[],a,miss(core));return}
   for(let i=start;i<F.length;i++)comb(i+1,[...a,F[i]]);
  }
  comb(0,[]);counts.push(C);
 }
 return {counts,outputs};
}
function exact(T){
 let ds=new Set();for(const u of T)for(const v of T){ds.add(u+v);if(u>v)ds.add(u-v)}
 let best=[0,1];
 for(const d of ds)for(let k=1;k<=Math.floor(d/2);k++){
  let m=d;for(const v of T){let r=k*v%d;m=Math.min(m,r,d-r)}
  if(m*best[1]>best[0]*d)best=[m,d];
 }
 let g=gcd(...best);return best.map(x=>x/g);
}
const low=run(14,183,false),wide=run(2,25,true);
console.log(low.counts,low.outputs.map(o=>({...o,missing:miss(F.filter(x=>!o.removed.includes(x)).concat(o.added))})));
console.log(wide.counts,wide.outputs);
for(const o of wide.outputs){
 let C=F.filter(x=>!o.removed.includes(x)).concat(o.added);
 if(!o.remaining)console.log(o,exact(C));
 else {let c=cap(gap(C,28,365),1,28,365),yes=[];
  for(let w=364;w<=c;w+=182)if(!gap(C.concat(w),28,365).length)yes.push(w);
  console.log(o,c,yes,yes.map(w=>exact(C.concat(w))));
 }
}
console.log(exact(F));
~~~

Archive lenses HYP-3738 (Ostrowski binding), HYP-3747 (lowness structure), HYP-3750 (cross-type near-AP alias). The last is not a general unbounded speed cutoff as S69 suggested. The peer's exact phase-window min-cost flow b370868e17f68d6bb00d7f2b545a09a866f8f694 provides the analogous joint interval pricing lesson: the marked interval must survive every individual speed, not merely a summed tariff. Next: compress the four-edit recursion via divisible-port and shared-window cuts without imposing an artificial height bound.
