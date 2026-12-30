# S127: exact last-peak one-runner compiler, independent of added speed

30 December 2026. Archive transfer [Klein S127](https://github.com/eliottcassidy2000/math/commit/9f1182303ad8f071e42314dfa6dd95ea36513c6f), which scanned X<=260 and used denominator caps for proposed one-swap ladders. A cap is not an all-height proof. Here is an exact compiler for EVERY added speed and every fixed integer core, without a loop of length X or a premise that all maxima have the archived ladder shape.

Let U be a fixed nonempty finite set of positive integers, g(t)=min_{u in U}||ut|| on [0,1]. For X a positive integer compute M(U union {X}) as follows. Precompute the rational breakpoints of g: include all j/(2u) and j/(u+v), j/|u-v| for u!=v, since every linear tent intersection has a denominator among these. Sort distinct points. On each subinterval g is affine with nonzero slope; retain its increasing segments only, since g and the new tent are symmetric under reflection 1-t. On an increasing segment [l,r] with g(t)=s t+b (s>0), set
    k=floor(Xr-1/2);
    l'=max(l,(k+1/2)/X).
The entire discarded portion before l' cannot improve the value at l': if a previous half-grid maximum was in the segment, its height is smaller than g(l') and the new tent at l' is 1/2. If the half-grid point is outside the segment, l'=l and no portion is discarded. Between l' and r there is at most the one zero (k+1)/X; the new tent first decreases with slope -X, then increases. On the increasing piece both functions increase. On the decreasing piece the minimum is maximized only at an endpoint or their crossing. Thus evaluate just l',r and 
    t*=(k+1-b)/(X+s)
if l'<=t*<=min(r,(k+1)/X). Their maximum over all segments is EXACT. No dependence of arithmetic-operation count on X after preparing the core (bit sizes grow logarithmically in X). Endpoint and singleton optima retained.

## S127 all-height per-hole minimum, independent replay
For U_j={1,...,13}\{j}, a covering completion must add a multiple of lcm of all absent divisor labels d=2,...,14 (label d absent iff no core element divisible by d). The resulting L_j is 14 for j<=7, then 56,126,70,154,84,182. Execute last-peak compiler for all multiples X<=5000. Results j=1,...,13:
    (min, unique X) =
    (1/8,14), (9/83,70), (2/19,14), (5/53,42),
    (2/21,14), (9/109,98), (1/11,14), (1/9,56),
    (14/131,126), (1/11,70), (14/157,154),
    (7/89,84), (14/183,182).
2,816 compiler runs, 273 independently compared to all candidate rational denominators u+v, including unreduced numerators. In particular a rational t may have reduced denominator dividing u+v, not necessarily equal to it; omitting unreduced numerators without adding divisors would miss maxima.

Close the entire infinite tail: M(U_j) is respectively 2/15,2/17,2/17,2/19,2/19,2/23,1/7,1/8,1/9,1/10,1/11,1/12,1/13 by the same core breakpoints. At any core maximizer, a half-grid of X is within 1/(2X). Lipschitz of g gives M(U_j union X)>=M(U_j)-13/(2X). For X>5000 and j<=12 each bound EXCEEDS the corresponding table minimum. For j=13 use t=X/[13(X+1)] when X is a multiple of 182: for every u<=12, ut>=t and 1-ut>=t, while Xt=X/13-t gives ||Xt||=t. This witness increases with X and exceeds 14/183 for X>182. Thus all thirteen minima and uniqueness are certified at every height. S127's displayed j=13 X=910 value 69/898 from its Qcap=900 is not the maximum: t=70/911 gives 70/911, just outside that cap.

This agrees with the later all-height one-hole work but gives a reusable exact arbitrary-core fast solver and the entire per-hole minimum table. Not an arbitrary multi-hole or unrestricted LRC theorem.

## Replay (exact rational integer operations; all numbers here within JS safe integer range)
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mk=(a,b)=>{if(b<0){a=-a;b=-b}let g=gcd(Math.abs(a),b);return [a/g,b/g]};
const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1],add=(x,y)=>mk(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>add(x,[-y[0],y[1]]),mul=(x,y)=>mk(x[0]*y[0],x[1]*y[1]),div=(x,y)=>mk(x[0]*y[1],x[1]*y[0]);
const val=(U,[a,b])=>{let m=b;for(let u of U){let r=((a*u)%b+b)%b;m=Math.min(m,r,b-r)}return mk(m,b)};
function prepare(U){let dens=new Set(U.map(u=>2*u));
for(let a of U)for(let b of U){dens.add(a+b);if(a!==b)dens.add(Math.abs(a-b))}
let pts=new Map;for(let d of dens)for(let a=0;a<=d;a++){let q=mk(a,d);pts.set(q.join("/"),q)}
let xs=[...pts.values()].sort(cmp),ys=xs.map(x=>val(U,x)),segs=[];
for(let i=0;i+1<xs.length;i++){let l=xs[i],r=xs[i+1],s=div(sub(ys[i+1],ys[i]),sub(r,l));if(s[0]<=0)continue;let b=sub(ys[i],mul(s,l));segs.push({l,r,s,b})}return {segs, M:ys.reduce((a,b)=>cmp(a,b)>0?a:b)}}
function fast(U,S,X){let best=[0,1];for(let {l,r,s,b} of S){let q=Math.floor((2*X*r[0]-r[1])/(2*r[1])),t=[2*q+1,2*X],ll=cmp(t,l)>0?t:l,rr=[q+1,X];let cand=[ll,r];
let k=div(sub([q+1,1],b),add([X,1],s));if(cmp(k,ll)>=0&&cmp(k,r)<=0&&cmp(k,rr)<=0)cand.push(k);
for(let x of cand){let y=val([...U,X],x);if(cmp(y,best)>0)best=y}}return best}
function brute(U){let dens=new Set;for(let a of U)for(let b of U)dens.add(a+b);let ans=[0,1];for(let d of dens)for(let x=1;x<=d/2;x++){let y=val(U,[x,d]);if(cmp(y,ans)>0)ans=y}return ans}
let rows=[],checks=0,brut=0;
for(let j=1;j<=13;j++){let U=Array.from({length:13},(_,i)=>i+1).filter(x=>x!==j),{segs:S,M}=prepare(U),L=14;
for(let d=2;d<=14;d++)if(!U.some(u=>u%d===0))L=L/gcd(L,d)*d;
let minimum=null,at=[];
for(let X=L;X<=5000;X+=L){let y=fast(U,S,X);if(X<=500){let z=brute([...U,X]);if(cmp(y,z))throw Error([j,X,y,z]);brut++}if(!minimum||cmp(y,minimum)<0){minimum=y;at=[]}if(!cmp(y,minimum))at.push(X);checks++}
if(j<=12&&cmp(sub(M,[13,10000]),minimum)<=0)throw Error("tail");
rows.push({j,L,M,minimum,at,segments:S.length})}console.log({rows,checks,brut})
```

## Archive ties
- [Klein S127 one-swap ladder](https://github.com/eliottcassidy2000/math/commit/9f1182303ad8f071e42314dfa6dd95ea36513c6f): replace a denominator-bounded probe by last-peak exact transfer.
- [boxeph S81 Farey-circle deep law](https://github.com/eliottcassidy2000/math/commit/f116caaffe7364071e3731e6f91c558e9fb592f8): retains the actual binding runner and nonempty resonance cells.
- [THM-3043 measure-zero versus tightness audit](https://github.com/eliottcassidy2000/math/commit/4f6df43d821c9f36083cb8a339181e9622454e0a): endpoint-only maxima must not be discarded; they are included in the compiler.
Peer [fixed-deficit Ferrers live-window decoder](https://github.com/eliottcassidy2000/each-problem/commit/a6b303ee488907f07f5c674e3105b4f5873d7fde) uses a different but related finite core compression. Here one extra tent is handled in constant arithmetic work per core segment at arbitrarily large speed.