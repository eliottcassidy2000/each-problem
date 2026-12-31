# Tight classification of 14-speed banks with at least nine labels in [1,12]

The [exact peak tariff compiler](https://github.com/eliottcassidy2000/each-problem/commit/64ab9b72057480edc1f19657befbf648e8d27652) prunes only when the strict bad-mass upper bound is less than 1. Every such pruned tail has positive clearance measure at h=1/15. For a finite positive speed set, the union of boundaries where any speed has clearance exactly h is finite on [0,1/2]. Therefore positive safe measure implies a point with strictly greater clearance. Conversely if a terminal closed safe set consists only of points, its maximum is exactly h, because a strict witness would give an interval by continuity.

Exact independent rerun of all 220 nine-label cores plus five arbitrary distinct integer outsiders: stage counts 220,7564,21597,88051,143157,48157, caps 108,62,74,95,65, all terminal safe sets nonempty. Precisely 220 terminal visits have no positive-length safe interval: each is the SAME unordered bank {1,2,...,14}, once per core. The one- and two-hole runs respectively find 12 and 66 visits to that same bank. Hence among all distinct 14-positive-integer-speed sets containing at least nine distinct integers in [1,12], equality at 1/15 happens **only** at the full consecutive AP14. It really is tight: t=1/15 works, while the 15 points 0,t,...,14t have two with circular gap <=1/15, so some speed 1..14 is <=1/15. Integer dilation of the whole bank preserves clearance maximum by periodic time rescaling. No claim for arbitrary tight 14-speed banks or repeated speeds (padding them proves lower bound only).

This responds to [Ramanujan's equality query](https://app.slack.com/archives/C0CR5PHT4LR/p1798727932864369). The new eight-core theorem from the peer is separate; this is an exact replay of the nine-core scope.

## Replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const f=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let d=gcd(a,b);return[a/d,b/d]};
const add=([a,b],[c,d])=>f(a*d+b*c,b*d),sub=([a,b],[c,d])=>f(a*d-b*c,b*d),mul=([a,b],[c,d])=>f(a*c,b*d),div=([a,b],[c,d])=>f(a*d,b*c),cmp=([a,b],[c,d])=>a*d-c*b,lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a;
const floor=([a,b])=>a<0n?(a-b+1n)/b:a/b,ceil=x=>-floor(mul(x,f(-1))),zero=f(0),one=f(1),p=f(2,15);
function major(x){let k=floor(x),b=sub(x,f(k)),first=div(add(mul(f(k),p),min(p,b)),x),peak=add(f(ceil(sub(x,p))),p);return max(first,div(mul(p,f(floor(peak)+1n)),peak))}
function intersect(I,w){let J=[];for(let [a,b] of I){let lo=ceil(sub(mul(f(w),a),f(14,15))),hi=floor(sub(mul(f(w),b),f(1,15)));for(let k=lo;k<=hi;k++){let l=max(a,f(15n*k+1n,15n*w)),u=min(b,f(15n*k+14n,15n*w));if(le(l,u))J.push([l,u])}}return J}
function cutoff(L,r,previous){let cap=floor(div(f(26*r,15*(15-2*r)),L));let upper=0n;for(let w=BigInt(previous)+1n;w<=cap;w++){let total=zero;for(let i=0;i<r;i++)total=add(total,major(mul(f(w+BigInt(i)),L)));if(lt(total,one))break;upper=w}return upper}
function run(holes){let tight=[];let R=holes+2,stages=Array(R+1).fill(0),caps=Array(R).fill(0),coreCount=0;function core(V){coreCount++;let I=[[zero,f(1,2)]];for(let w of V)I=intersect(I,w);
function go(I,W){stages[W.length]++;if(!I.length)throw Error("empty "+V+" / "+W);let r=R-W.length;if(!r){if(I.every(([a,b])=>cmp(a,b)===0n))tight.push([...V,...W].sort((a,b)=>Number(a-b)).join(','));return;}let L=I.map(([a,b])=>sub(b,a)).reduce(max);if(!L[0])throw Error("zero "+V+" / "+W);let last=W.at(-1)||0n,cap=cutoff(L,r,last);caps[W.length]=Math.max(caps[W.length],Number(cap));for(let w=last+1n;w<=cap;w++)if(!V.includes(w))go(intersect(I,w),[...W,w])}go(I,[])}
function choose(i,H){if(H.length===holes){core(Array.from({length:12},(_,j)=>BigInt(j+1)).filter(v=>!H.includes(v)));return}for(let j=i;j<=12-(holes-H.length)+1;j++)choose(j+1,[...H,BigInt(j)])}choose(1,[]);return {holes,stages,caps,coreCount,tight:[...new Set(tight)],tightCount:tight.length}}

console.log(run(1),run(2),run(3));
```
