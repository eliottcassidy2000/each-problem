# Transfer 409 — seven clustered killers beyond the zero-slack union bound

Read actual frozen final-index4120, [Kind-pasteur S128c53](https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d), renumber [THM-1011](https://github.com/eliottcassidy2000/math/commit/cb060075d231463f20821d4653013b19f8655223). The sharp BG-K overlap criterion works for many blocks but the tightly clustered residual is hard. [Previous transfer408](https://github.com/eliottcassidy2000/each-problem/commit/83c4db41cadd486f8f8ab90f64c7e88ca52c29cd) closes clusters j<=6 at specified cutoffs by exact remainder; for j=7 union density sum already equals one. Here is a different, strictly positive max-gap argument for seven tightly clustered speeds.

**Theorem.** Six core speeds bounded by B have a witness t0 of clearance >=1/7. Append seven distinct speeds v+d_i with d_0=0, max d_i=D>0. Allow arbitrary independent phases phi_i on the seven added speeds. If
```
 v > 91 B   and   0 < D/v < 1/84
```
then there is a common time with all thirteen clearances strictly greater than 1/14. No restriction on the internal relative gap pattern, and the slow witness may be any phase. This is a restricted near-equal clustered block, not general LRC or an exhaustive covering-min result.

**Proof.** The core is strictly safe on open I centered at t0 of length L=1/(7B). Reserve half a fast period at each endpoint, leaving closed interval I' of length L'=L-1/v>0. At a time t in I' the seven bad-arc centers in the fast phase coordinate vt are c_i=-(d_i t+phi_i) mod1. Let G be the largest circular gap, epsilon=G-1/7>=0. Place c_0 at origin. If the center c_D is the jth point cyclically, its position differs from j/7 by at most 6 epsilon, since all gaps<=1/7+epsilon and their sum is one (this also allows coincident centers). Thus ||7(Dt+phi_D-phi_0)||<=42 epsilon.

As t runs over I', the argument 7(Dt+phi_D-phi_0) covers a real interval of length 7DL'. Its maximum distance to integers is at least min(1/2,7DL'/2). Choose t attaining such a maximum. Then
```
 G-1/7 >= min(1/84, D L'/12).
```
The assumptions imply both terms strictly exceed D/v, since vL'>12 is equivalent to v>91B. Therefore G>1/7+D/v. Choose the midpoint of the largest gap as target fast phase. A shift |delta|<=1/(2v) attains it exactly in vt, keeping the time in the closure of I. Each relative center moves by at most D/(2v). Every fast clearance is thus >=G/2-D/(2v)>1/14. If the final point lands on the core interval boundary, move a sufficiently small amount inward by continuity to keep the strict fast margin. QED.

This is a stability theorem at the *seven-point equal spacing* obstruction: bad arcs of width 1/7 can cover only if the seven centers are equally spaced. The proof makes that necessity quantitative and uses the actual phase motion of a named extreme center to leave the obstruction. The constants 91,84 are sufficient, not claimed optimal; for very close large clusters it bypasses the source's large primitive-oscillation issue. General independent phase shifts are permitted. The core clearance is from the lower-order runner statement used in the archive, not a new proof of it.

## Exact rational control

```js
function g(a,b){a=a<0n?-a:a;return b===0n?a:g(b,a%b)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let d=g(a,b);return [a/d,b/d]}
let add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,Q(-b[0],b[1])),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],fl=a=>a[0]>=0n?a[0]/a[1]:(a[0]-a[1]+1n)/a[1],fr=a=>sub(a,Q(fl(a))),norm=a=>{a=fr(a);return cmp(a,Q(1,2))<=0n?a:sub(Q(1),a)};
let seed=17,rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};let n=0,min=null;
for(let B=1;B<=40;B++)for(let rep=0;rep<30;rep++){
 let v=92*B+700+(rng()%2000),D=6+rng()%(Math.floor((v-1)/84)-5);
 let ds=new Set([0,D]);while(ds.size<7)ds.add(rng()%(D+1));ds=[...ds].sort((a,b)=>a-b);
 let phi=ds.map(()=>Q(rng()%997,997)),t0=Q(rng()%997,997),rad=Q(1,14*B),inner=sub(rad,Q(1,2*v)),lo=sub(t0,inner),hi=add(t0,inner);
 let f=t=>mul(Q(7),add(mul(Q(D),t),sub(phi[6],phi[0])));let cand=[lo,hi];
 let u=f(lo),j=fl(sub(u,Q(1,2)))+1n;
 let mid=div(sub(div(add(Q(j),Q(1,2)),Q(7)),sub(phi[6],phi[0])),Q(D));if(cmp(mid,hi)<=0n)cand.push(mid);
 let t=cand.sort((a,b)=>cmp(norm(f(a)),norm(f(b)))>0n?-1:1)[0];
 let cs=ds.map((d,i)=>fr(sub(sub(Q(0),mul(Q(d),t)),phi[i]))).sort((a,b)=>cmp(a,b)>0n?1:-1);
 let G=Q(0),center;for(let i=0;i<7;i++){let z=i<6?cs[i+1]:add(cs[0],Q(1)),gap=sub(z,cs[i]);if(cmp(gap,G)>0n){G=gap;center=fr(add(cs[i],div(gap,Q(2))))}}
 let delta=fr(sub(center,mul(Q(v),t)));if(cmp(delta,Q(1,2))>0n)delta=sub(delta,Q(1));let tt=add(t,div(delta,Q(v)));
 if(cmp(tt,sub(t0,rad))<0n||cmp(tt,add(t0,rad))>0n)throw Error("window");
 for(let i=0;i<7;i++){let dis=norm(add(mul(Q(v+ds[i]),tt),phi[i]));if(cmp(dis,Q(1,14))<=0n)throw Error("clearance");let slack=sub(dis,Q(1,14));if(!min||cmp(slack,min)<0n)min=slack;}n++;
}
console.log(n,min.map(String)); // 1200, 20143889/1190984296
```

Further bridges: [named first-kick](https://github.com/eliottcassidy2000/each-problem/commit/0ecc43ac9f6fcf8aa1f271f75ec07c826876cd78), [peer two-block overlap](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305), [peer cyclotomic zero-loss inventory](https://github.com/eliottcassidy2000/each-problem/commit/bb7aa40873196c7610663d12afa3cdc1289292e5). Next widen D/v using a marked gap trajectory rather than a uniform loss across all centers. No global result follows.
