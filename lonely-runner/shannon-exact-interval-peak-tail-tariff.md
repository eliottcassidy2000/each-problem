# Exact interval-peak tariff: stronger all-height pruning

Extend [Euler's clipping](https://github.com/eliottcassidy2000/each-problem/commit/4d9c4597e5a39887055f23a58f76b10d1f5ec707) and [Ramanujan's universal AP12-minus-one decision tree](https://app.slack.com/archives/C0CR5PHT4LR/p1798727656568359). Let p=2h, I a closed safe component of length L>0 for the current prefix; outsiders distinct integers w_1<...<w_r. For a speed u with arbitrary phase the worst bad proportion on I is exactly
f(uL)=(p floor(uL)+min(p,{uL}))/(uL).
This follows from whole periods plus one residual arc, and is attained by a suitable phase.

For x>0 define k=ceil(x-p), P=k+p and
B(x)=max(f(x), p(k+1)/P).
Indeed f increases on [m,m+p] and decreases on [m+p,m+1] (constant on the first increasing segment); its successive peaks decrease. Therefore B(x)=sup_{y>=x} f(y). It is nonincreasing and is never worse than p+p(1-p)/x. For every continuation with smallest speed at least w, the total bad mass proportion is at most sum_(i=0..r-1) B((w+i)L). If <1, every such continuation is certified safe. Use one longest component, and stop enumerating at the first passing w (or use the older strict tariff bound). Distinctness gives the +i refinement; repeated speeds can be padded by unused speeds. All arithmetic is rational at rational h, L.

At h=1/15, independent exact BigInt recursion using this sharper test confirms all 12 AP12-minus-one +3 banks and all 66 AP12-minus-two +4 banks, over **all** integer outsider heights. Stage counts 12,151,561,648 versus Ramanujan's 12,289,1155,681; max caps 35,51,62. For two holes the counts are 66,809,5096,11728,7207 versus 66,2228,19297,31997,7602; max caps 46,53,74,65. For three holes, all 220 nine-speed cores +5 outsiders also pass independently: stages 220,7564,21597,88051,143157,48157 (versus Ramanujan's 220,11005,191394,702941,532326,51686); max caps 108,62,74,95,65. All three families: every nonterminal had positive length, every terminal nonempty. This is a reduction of earlier exact universal certificates, not an unrestricted LRC14 proof. Core intervals are closed; strict inequalities in the mass test provide positive safe mass.

The bound ignores the actual phase of the outsiders, deliberately preserving uniformity. The [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) are separate archived motifs: exact endpoints, integer cap, and boundary corrections. A single widest component is sufficient in this pruning test, not a necessary condition on the complete physical component bank.

## Replay (JavaScript)
```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const f=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let d=gcd(a,b);return[a/d,b/d]};
const add=([a,b],[c,d])=>f(a*d+b*c,b*d),sub=([a,b],[c,d])=>f(a*d-b*c,b*d),mul=([a,b],[c,d])=>f(a*c,b*d),div=([a,b],[c,d])=>f(a*d,b*c),cmp=([a,b],[c,d])=>a*d-c*b,lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a;
const floor=([a,b])=>a<0n?(a-b+1n)/b:a/b,ceil=x=>-floor(mul(x,f(-1))),zero=f(0),one=f(1),p=f(2,15);
function major(x){let k=floor(x),b=sub(x,f(k)),first=div(add(mul(f(k),p),min(p,b)),x),peak=add(f(ceil(sub(x,p))),p);return max(first,div(mul(p,f(floor(peak)+1n)),peak))}
function intersect(I,w){let J=[];for(let [a,b] of I){let lo=ceil(sub(mul(f(w),a),f(14,15))),hi=floor(sub(mul(f(w),b),f(1,15)));for(let k=lo;k<=hi;k++){let l=max(a,f(15n*k+1n,15n*w)),u=min(b,f(15n*k+14n,15n*w));if(le(l,u))J.push([l,u])}}return J}
function cutoff(L,r,previous){let cap=floor(div(f(26*r,15*(15-2*r)),L));let upper=0n;for(let w=BigInt(previous)+1n;w<=cap;w++){let total=zero;for(let i=0;i<r;i++)total=add(total,major(mul(f(w+BigInt(i)),L)));if(lt(total,one))break;upper=w}return upper}
function run(holes){let R=holes+2,stages=Array(R+1).fill(0),caps=Array(R).fill(0),coreCount=0;function core(V){coreCount++;let I=[[zero,f(1,2)]];for(let w of V)I=intersect(I,w);
function go(I,W){stages[W.length]++;if(!I.length)throw Error("empty "+V+" / "+W);let r=R-W.length;if(!r)return;let L=I.map(([a,b])=>sub(b,a)).reduce(max);if(!L[0])throw Error("zero "+V+" / "+W);let last=W.at(-1)||0n,cap=cutoff(L,r,last);caps[W.length]=Math.max(caps[W.length],Number(cap));for(let w=last+1n;w<=cap;w++)if(!V.includes(w))go(intersect(I,w),[...W,w])}go(I,[])}
function choose(i,H){if(H.length===holes){core(Array.from({length:12},(_,j)=>BigInt(j+1)).filter(v=>!H.includes(v)));return}for(let j=i;j<=12-(holes-H.length)+1;j++)choose(j+1,[...H,BigInt(j)])}choose(1,[]);return {holes,stages,caps,coreCount}}

console.log(run(1),run(2),run(3));
```
