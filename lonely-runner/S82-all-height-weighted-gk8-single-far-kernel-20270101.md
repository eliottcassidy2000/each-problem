# S82 transfer: all-height weighted gK8 single-far kernel across the full width14 bank

Actual [S82 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1260-from-monad-explorer-2026-06-21-codex-s82-corrected-lrc14-lea.md) deprecates the old via-Vmax 2/7 rhoStar uniform floor and retains the corrected witness route. The literal [LRCGk8SingleFar Lean file](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGk8SingleFar.lean) certifies nine cross products for consecutive k8–10 bases; its commentary explicitly does not formalize the supremum scan. We extend that kernel's mathematical scope to ALL anchored width14 bases of the corresponding sizes, every height of one extra far speed, both primitive and unrestricted, plus the full bounded bank. No gK8 arbitrary far-count or Lonely Runner proof is asserted. The later pinned [Mreach concrete file](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCMreachConcrete.lean) records that the historical six topology sorries were subsequently closed in S83; this work is not a new Lean kernel replay. The concrete witness-floor domain correction remains as in [S81](https://github.com/eliottcassidy2000/each-problem/commit/eba5355dbfbdc1e41f5efefd564aac44c0d6186d).

## General linear weight one-port seam

For B containing 0 and contained in [0,14], q_t(B) is the measure of x with exactly t missing inner sectors, t=0,...,6. Let h be any fixed real-valued function on those integers. On each open wall cell the missing mask T is fixed, t=|T|. Adding f decreases t by one exactly if floor(7fx) mod7 is in T. Its contribution is therefore h(t)+d_T·1[sector in T] with d_T=h(t−1)−h(t), or 0 if t=0. Its Haar plateau is h(t)+d_T t/7. In particular weighted Ly=10q0+q3+10q6 uses h=(10,0,0,1,0,0,10); nonzero gains are +10 at t1, −1 at t3, +1 at t4, −10 at t6.

Put z_i=Σ_{s<i} d_T(7·1[s∈T]−t) for i=0,..,7. The periodic centered primitive of the gain has knots z_i/49, so oscillation R_T/49 with R_T=max z_i−min z_i. Merge adjacent equal-mask cells. With global Haar plateau Φ_B and R_B the sum of these exact run oscillations, the weighted mass satisfies
  |L_h(B∪{f})−Φ_B|≤R_B/(49f).
For rational target M>Φ_B, f>floor(R_B/[49(M−Φ_B)]) is strictly below M. This is a signed primitive bound, not an independence assumption: signs at t3 and t6 really matter.

For D=7lcm(1,...,14)=2522520 and endpoint x/D, F_f(x,s)=D floor(fx/D)+clamp(7fx−7D floor(fx/D)−sD,0,D). Exact weighted numerator over 7fD consists of 7f times bounded base weighted ticks plus d_T times sum_s∈T(F_f(end,s)−F_f(start,s)). All computations use exact integer ticks. In addition f→f+D preserves the centered remainder and gives exactly L_h=Φ_B+α(f modD)/f. This provides a finite all-height compiler for any h, with a smaller adaptive cutoff whenever a true positive plateau gap is available.

## Full bounded bank
| k | max Ly | all maximizing E (anchor included) |
|---:|---:|---|
| 8 | 2633/735 | {0,1,2,3,4,5,6,7}; {0,2,4,6,8,10,12,14} |
| 9 | 3259/735 | {0,1,2,3,4,5,6,7,8} |
| 10 | 37/7 | {0,1,2,3,4,5,6,7,8,9} |
| 11 | 26603/4410 | {0,1,2,3,4,5,6,7,8,9,10} |
| 12 | 29287/4410 | {0,1,2,3,4,5,6,7,8,9,10,12} |
| 13 | 61529/8820 | {0,1,2,3,4,5,6,7,8,9,10,12,14} |
All primitive maximizers are unique; at k8 the doubled AP is the only extra unrestricted tie. At k12 and k13 the bounded optima are NOT consecutive. The Lean theorem records k8–10 only, where its consecutive bounded value is correct.

## Full single-far bank
B⊆[0,14], 0∈B, |B|=k−1, f≥15. Primitive full iff gcd(B,f)=1. Initial heights 15..45 give incumbents; use the smaller primitive target for both modes, check every core's plateau strictly below it and then all remaining heights through its exact cutoff. All 12,441 cores have positive plateau gap, and every initial maximum remains the all-height maximum.

| k | cores | unrestricted max Ly | primitive max Ly | largest plateau | max cutoff | exact reads |
|---:|---:|---:|---:|---:|---:|---:|
| 8 | 3003 | 297/98 | 799307/315315 | 1567/735 | 158 | 93728 |
| 9 | 3432 | 3259/735 | 23113/5880 | 3866/1029 | 438 | 107516 |
| 10 | 3003 | 4129/840 | 4129/840 | 1126/245 | 162 | 94686 |
| 11 | 2002 | 13247/2352 | 13247/2352 | 9557/1764 | 183 | 66052 |
| 12 | 1001 | 106387/16660 | 106387/16660 | 125873/20580 | 140 | 35073 |

Every maximizer is unique in its mode:
- k=8: unrestricted B={0,4,6,8,10,12,14}, f=16; primitive B={0,3,5,7,9,11,13}, f=15.
- k=9: unrestricted B={0,2,4,6,8,10,12,14}, f=16; primitive B={0,2,4,6,8,10,12,14}, f=15.
- k=10: unrestricted B={0,2,4,6,7,8,10,12,14}, f=18; primitive B={0,2,4,6,7,8,10,12,14}, f=18.
- k=11: unrestricted B={0,1,2,3,4,5,6,7,8,9}, f=16; primitive B={0,1,2,3,4,5,6,7,8,9}, f=16.
- k=12: unrestricted B={0,2,3,4,5,6,7,8,10,12,14}, f=17; primitive B={0,2,3,4,5,6,7,8,10,12,14}, f=17.

All 397055 exact reads plus bounded bank; a separate independent complete all-height scan agrees on every maximum and witness, and independently verifies all plateau gaps. All maxima strictly clear the source skeleton's capRat values 10cap=(2243/588,9895/2002,550/91,660/91,60/7). The Lean arithmetic file uses the stricter 40/7 at k10 instead of 550/91; it too is satisfied. In primitive mode each single-far maximum is below its corresponding bounded maximum. In unrestricted k9 it equals the bounded maximum, precisely because the maximizing full E is the doubled consecutive row and normalizes away the apparent far coordinate. Thus blanket strict monotonicity across an unnormalized far-count partition is false even at this first boundary.

## Standalone exact replay
```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(a){let n=0;while(a){a&=a-1;n++}return n}function* comb(n,k,p=[0],a=1){if(k===0){yield p;return}for(let i=a;i<=n-k+1;i++)yield*comb(n,k-1,[...p,i],i+1)}const D=2522520,W=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)W.add(D*j/(7*e));let X=[...W].sort((a,b)=>a-b),C=[];for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],m=Array.from({length:15},(_,e)=>1<<(Math.floor(7*e*(a+b)/(2*D))%7));C.push([a,b,m])}const h=[10,0,0,1,0,0,10];let M=Array.from({length:128},(_,T)=>{let t=pop(T),d=t?h[t-1]-h[t]:0,S=[],p=[0];for(let s=0;s<7;s++){let z=Number(!!(T&(1<<s)));if(z)S.push(s);p.push(p.at(-1)+d*(7*z-t))}return{t,d,S,R:Math.max(...p)-Math.min(...p)}});function mk(B){let V=0,N=0,R=0,L=[];for(let[a,b,m]of C){let T=127;for(let e of B)T&=~m[e];let x=M[T];V+=(b-a)*h[x.t];N+=(b-a)*(7*h[x.t]+x.d*x.t);if(x.d){if(L.length&&L.at(-1).b===a&&L.at(-1).T===T)L.at(-1).b=b;else{L.push({a,b,T});R+=x.R}}}return{V,N,R,L}}function val(A,f){let n=7*f*A.V;function F(x,s){let z=f*x,q=Math.floor(z/D);return D*q+Math.max(0,Math.min(D,7*z-7*D*q-s*D))}for(let{a,b,T}of A.L)for(let s of M[T].S)n+=M[T].d*(F(b,s)-F(a,s));return[n,7*f*D]}function cmp(a,b){let d=BigInt(a[0])*BigInt(b[1])-BigInt(b[0])*BigInt(a[1]);return d<0n?-1:d>0n?1:0}function scan(){let R=[];for(let n=7;n<=11;n++){let Bk=[],best=[0,1],prim=[0,1],w=[],wp=[],reads=0,cut=0,plat=0;for(let B of comb(14,n-1)){let A=mk(B);Bk.push({B,A});plat=Math.max(plat,A.N);for(let f=15;f<=45;f++){let v=val(A,f),c=cmp(v,best),d=cmp(v,prim),g=B.reduce(gcd,f);if(c>0){best=v;w=[]}if(c>=0)w.push({B,f});if(g===1){if(d>0){prim=v;wp=[]}if(d>=0)wp.push({B,f})}reads++}}let plateauFailures=[];for(let{B,A}of Bk){let [p,q]=prim,gn=BigInt(p)*7n*BigInt(D)-BigInt(q)*BigInt(A.N);if(gn<=0n){plateauFailures.push({B,N:A.N});continue}let F=Number(BigInt(A.R)*BigInt(q)*BigInt(D)/(7n*gn));cut=Math.max(cut,F);for(let f=46;f<=F;f++){let v=val(A,f),c=cmp(v,best),d=cmp(v,prim),g=B.reduce(gcd,f);if(c>0){best=v;w=[]}if(c>=0)w.push({B,f});if(g===1){if(d>0){prim=v;wp=[]}if(d>=0)wp.push({B,f})}reads++}}R.push({n,bases:Bk.length,best,prim,w,wp,reads,cut,plat,plateauFailures})}return R}
console.log(JSON.stringify(scan()))
for(let k=8;k<=13;k++){
 let best=-1,w=[]
 for(let E of comb(14,k-1)){
  let v=mk(E).V;if(v>best){best=v;w=[]}
  if(v===best)w.push(E)
 }
 console.log({k,numerator:best,denominator:D,w})
}
```
