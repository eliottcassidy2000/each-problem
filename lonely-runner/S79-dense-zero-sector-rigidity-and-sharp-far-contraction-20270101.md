# S79 transfer: dense zero-sector rigidity, exact all-height contraction, and sparse boundary census

Actual [S79 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1250-from-monad-explorer-2026-06-21-codex-s79-q6-boundary-envelop.md) and [literal source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_q6_boundary_contraction_codex_s79.py). The source scans f=15..60, k10–12 single far, and selected doublet frontiers. It correctly finds near-boundary max14/15 rather than the asymptotic1/7. Its proposed envelope b/f at every f cannot hold: the uniform far limit is 1/7 while b/f→0. We prove a general density rigidity theorem, exact floor/remainder law, and complete the whole width14 sparse bank and two-far maximum. No new gK8 margin theorem or Lonely Runner assertion follows from contraction alone.

## Dense zero-sector theorem (all widths, all δ≤1/4)
For B⊆{1,...,b}, max B=b, |B|>b/2, put Zδ(B)={x∈[0,1): {e x}<δ for every e∈B}. For 0<δ≤1/4,
  Zδ(B)=[0,δ/b) up to a null set.
The proof works by counting all hits e=1,...,b, not by a probabilistic approximation.

If δ≤x≤1−δ, no adjacent integers can both hit the sector (their phase difference would be inside (-δ,δ) mod1), and e=1 is absent. A subset of [1,b] with no adjacent labels and absent1 has ≤floor(b/2) elements.

If 0<x<δ, write L=δ/x>1. The hit clusters along the e-axis are [k/x,(k+δ)/x), k≥0. The initial cluster contains at most ceil(L)−1 positive integers, and every later cluster at most ceil(L). If the marked endpoint b hits a wrapped cluster, the complete first gap has length (1−δ)/x≥3L and contains at least floor(3L) integers. This pays all initial and first wrapped hits because floor(3L)≥2ceil(L)−1 for L≥1. Each later preceding gap pays its cluster. Thus there are at least as many misses as hits through b, contradiction. If b lies in the initial hit cluster then x<δ/b, exactly as wanted.

If 1−δ<x<1, reflect y=1−x. Hit clusters are ((k−δ)/y,k/y], k≥1, each preceded by a complete gap of length at least 3δ/y, and those gaps pay every cluster (including the first). Again at most half the labels hit. Boundary equalities can be omitted for measure; they form finitely many points for fixed b.

Sharpness: at density exactly1/2 the evens in even width b hit on two initial-translated intervals. The sector restriction is also meaningful: for δ=1/3 take b=4m+1 and B={1,...,m}∪{3m+1,...,4m+1}; it has 2m+1>b/2 and all hit for x in a nonempty interval immediately to the right of 1/(3m+1), far outside δ/b. So the p=3 analogue fails at every m≥1.

## Exact far formula for pure initial core
At sector size1/p with integer p≥4, let Z(B)=[0,1/(pb)), either from the theorem or a direct check. For f=pb m+r, 0≤r<pb,
  R_B(f)=|Z(B∪{f})|/|Z(B)|=(bm+min(r,b))/f.
This is the completed initial m impact cells plus the clipped next cell. In the boundary range b<f<pb it gives b/f. Beyond pb, the largest ratio in any m≥1 block is (m+1)/(pm+1) at r=b, decreasing in m; consequently R_B≤2/(p+1) there, and R_B→1/p. For p7 the global tail envelope is 1/4, and for b14, f112 gives exactly1/4 versus proposed b/f=1/8. This is a precise counterexample to extending b/f to all heights.

For any distinct new ports in (b,pb), the joint ratio is b/max(f_i), since each hits on an initial subinterval of Z(B). If some port reaches pb, the joint ratio is at most2/(p+1).

For width14, p7 and exactly seven positive labels, the only noninitial core is B={2,4,...,14}: in the middle range equality forces all evens, as the unique independent set of size7 on [2,14]. In the two outer ranges the above gap charges give a strict deficit outside the initial interval (at δ=1/7 gaps have length6L). The even B has Z=[0,1/98)∪[1/2,1/2+1/98), by the dense theorem on normalized {1,...,7}. With f odd, the sum over both sheets collapses to 1[{2ft}<2/7] on the first sheet; after dividing by total mass its ratio is (bm+min(r/2,b))/(2f) for b=14, 2f=7bm+r. This is ≤b/(2f) before 2f≥7b and ≤2/9 thereafter. An even core with primitive full row requires at least one odd port, so it never attains the single or double dense boundary maximum.

This proves source's sharp single14/15 and any distinct double7/8 for the original dense k10–12 banks, not just f≤60. In the full sparse bank these bounds continue much farther, as follows.

## Complete width14 all-height sparse certificate
Let A be the merged live zero-sector intervals of any nonempty B⊆[1,14], n=|B|; put D=2522520, S integer sum of its interval ticks, L number of merged intervals. If F_f(x)=D floor(fx/D)+clamp(7fx−7D floor(fx/D),0,D), then exact ratio is Σ(F_f(end)−F_f(start))/(7fS). The centered unit-period primitive has range6/49, so
  R_B(f)≤1/7+6LD/(49fS).
For any incumbent p/q>1/7, all f outside floor(6LDq/[7S(7p−q)]) are strictly below it. Start with f from 15 (or 16) to40, with primitive and unrestricted incumbents, and use the primitive incumbent to bound both banks. Primitive full row means gcd(B,f)=1; no B excluded in unrestricted case.

All 16383 nonempty B examined. 427008 exact reads for f≥15; 411048 for f≥16. Both banks independently reproduced. No maxima/ties are added by f>40.

| positive base count | unrestricted f≥15 max | primitive f≥15 max | unrestricted f≥16 max | primitive f≥16 max |
|---:|---:|---:|---:|---:|
| 1 | 1/2 | 1/5 | 1/2 | 3/16 |
| 2 | 7/8 | 7/10 | 7/8 | 2/3 |
| 3..14 | 14/15 | 14/15 | 7/8 | 7/8 |

The singleton unrestricted maxima f≥15 occur on B={b}, 8≤b≤14, f=2b; primitive max on B={1}, f=15. The two-label unrestricted maxima are B={2j,14}, 1≤j≤6, f=16; primitive max B={1,14}, f=15. The f≥15 equality counts at n=3..14 are 60,266,700,1281,1715,1716,1287,715,286,78,13,1, the same for unrestricted and primitive. In every case equality is precisely f=15 with b14 and pure initial Z(B)=[0,1/98).

At f≥16, all n≥3 unrestricted equality rows have f=16; counts 75,286,715,1287,1716,1716,1287,715,286,78,13,1. The extra rows beyond the pure-initial f15 equality bank are precisely all-even B with b14 (nonzero counts 15,20,15,6,1 for n3..7). Their full f16 row is nonprimitive, hence the primitive f16 equality counts are the same as f15. Every distinct pair f<g from ≥15 has g≥16, so the joint ratio is ≤7/8 for any base of at least three positive labels, whether primitive or not. Equality requires g=16 and f=15; directly checking the finite f16 equality bank against both ports gives exactly the same pure-initial b14 bases and counts as at f15. This also gives the all-height multiple-far upper bound7/8 when ≥2 far sites, on every width14 core of at least three positive labels; it does not assert sharpness for ≥3 new sites.

## Standalone exact replay
The parameter fstart selects the two finite certificates. All wall calculations are safe-sized integer arithmetic, all ratio comparisons and cutoffs use BigInt. The root and independent audits agree on both complete tables, the primitive restriction, and equality counts. For the simultaneous double check one only needs to test ties of the f16 bank in the common wall grid with both ports.

```javascript
function run(fstart){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(a){let n=0;while(a){a&=a-1;n++}return n}const D=2522520,W=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)W.add(D*j/(7*e));let X=[...W].sort((a,b)=>a-b),C=[];for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],m=0;for(let e=1;e<=14;e++)if(Math.floor(7*e*(a+b)/(2*D))%7===0)m|=1<<(e-1);C.push([a,b,m])}function mk(m){let L=[],S=0;for(let[a,b,z]of C)if((z&m)===m){S+=b-a;if(L.length&&L.at(-1)[1]===a)L.at(-1)[1]=b;else L.push([a,b])}return{L,S}}function val(A,f){let n=0;function F(x){let z=f*x,q=Math.floor(z/D);return D*q+Math.max(0,Math.min(D,7*z-7*D*q))}for(let[a,b]of A.L)n+=F(b)-F(a);return[n,7*f*A.S]}function cmp(a,b){let d=BigInt(a[0])*BigInt(b[1])-BigInt(b[0])*BigInt(a[1]);return d<0n?-1:d>0n?1:0}function scan(){let R=Array.from({length:15},()=>({best:[0,1],prim:[0,1],w:[],wp:[],cut:0,reads:0,bs:0})),B=[];for(let m=1;m<1<<14;m++){let k=pop(m),g=0;for(let e=1;e<=14;e++)if(m&(1<<(e-1)))g=gcd(g,e);let A=mk(m);B.push({m,k,g,A});let b=R[k];b.bs++;for(let f=fstart;f<=40;f++){let v=val(A,f),c=cmp(v,b.best),d=cmp(v,b.prim);if(c>0){b.best=v;b.w=[]}if(c>=0)b.w.push([m,f]);if(gcd(g,f)===1){if(d>0){b.prim=v;b.wp=[]}if(d>=0)b.wp.push([m,f])}b.reads++}}for(let {m,k,g,A}of B){let b=R[k],[p,q]=b.prim,delta=7n*BigInt(p)-BigInt(q);if(delta<=0n)throw Error("plateau");let cap=Number((6n*BigInt(A.L.length)*BigInt(D)*BigInt(q))/(7n*BigInt(A.S)*delta));b.cut=Math.max(b.cut,cap);for(let f=41;f<=cap;f++){let v=val(A,f),c=cmp(v,b.best),d=cmp(v,b.prim);if(c>0){b.best=v;b.w=[]}if(c>=0)b.w.push([m,f]);if(gcd(g,f)===1){if(d>0){b.prim=v;b.wp=[]}if(d>=0)b.wp.push([m,f])}b.reads++}}return R}
return {R:scan(),mk,D}
}
const a=run(15),b=run(16)
console.log(JSON.stringify({single:a.R,late:b.R}))
let D=b.D*16/((function gcd(x,y){while(y)[x,y]=[y,x%y];return x})(b.D,16)),mul=D/b.D
for(let k=3;k<=14;k++){
 let hits=[]
 for(let [m,f] of b.R[k].w){
  let A=b.mk(m),n=0
  for(let [lo,hi]of A.L){
   lo*=mul;hi*=mul;let W=new Set([lo,hi])
   for(let f of [15,16])for(let j=0;j<7*f;j++){let z=D*j/(7*f);if(lo<z&&z<hi)W.add(z)}
   let X=[...W].sort((a,b)=>a-b)
   for(let i=1;i<X.length;i++){let u=X[i-1],v=X[i];if([15,16].every(f=>Math.floor(7*f*(u+v)/(2*D))%7===0))n+=v-u}
  }
  if(8*n===7*A.S*mul)hits.push(m)
 }
 console.log({k,doubleTies:hits.length,allPure:hits.every(m=>a.R[k].w.some(([e,f])=>e===m&&f===15))})
}
```
