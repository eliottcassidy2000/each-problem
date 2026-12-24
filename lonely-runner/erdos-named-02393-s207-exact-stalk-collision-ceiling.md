# S207 — All-height collision ceiling for the one-swap topology + largest-stalk observer

[Source S207](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46303) finds two leftover same-topology strict-open buckets. We analyze one larger observer across EVERY AP13 one-swap row, without any tail-height cutoff assumption. Let V(r,w)={1,…,13}\\{r}∪{w}, w≥14, and G its strict 1/14 safe body folded to [0,1/2]. Observe (K,L): number of its strict open components and longest exact component length, not just a quantized stalk.

**Result.** For every w>45,306, a nonempty (K,L) determines the exact row among ALL such one-swap rows, even lower heights. Largest collision is at w=45,306 between drops4 and10, both K=549 and L=6/(7·45306), yet r4 has no direct primitive q<14 gate while r10 has q0=10. Entire all-height observer has 10,759 multiple-row fibers (22,536 rows), of which 9,002 (18,468 rows) mix direct and nondirect routes. This is a finite exact census under an analytic height ceiling, not arbitrary LRC14.

## Exact floor calculus

For a folded core bar (a,b), the tail's good intervals are ((j+1/14)/w,(j+13/14)/w). The nonempty intersections correspond to integers
wa−13/14 < j < wb−1/14.
Thus their count is ceil(wb−1/14)−floor(wa+1/14). Sum over original core bars; even if two core bars touch at an excluded point their intersections remain separate. Full tail bars exist iff ceil(wa−1/14)≤floor(wb−13/14). If they exist L=6/(7w); otherwise the largest intersection on a core bar lies at one of its first/last overlapping tail cells. If at least three consecutive cells overlap, the middle one is entirely contained. These formulae use exact endpoints and allow all arithmetic rational.

Core bar lists and total folded measures μ are:
```json
[{"r":1,"bars":[[[1,28],[1,14]]],"total":[1,28]},{"r":2,"bars":[[[85,182],[27,56]]],"total":[11,728]},{"r":3,"bars":[[[57,182],[9,28]],[[29,84],[5,14]]],"total":[11,546]},{"r":4,"bars":[[[43,182],[27,112]],[[29,112],[41,154]]],"total":[97,8008]},{"r":5,"bars":[[[29,154],[27,140]],[[29,140],[3,14]],[[71,182],[11,28]],[[57,140],[23,56]]],"total":[103,5720]},{"r":6,"bars":[[[29,182],[9,56]],[[29,168],[27,154]]],"total":[7,1716]},{"r":7,"bars":[[[15,112],[27,182]],[[43,154],[41,140]],[[71,168],[55,126]]],"total":[4319,102960]},{"r":8,"bars":[[[5,42],[13,98]],[[57,154],[69,182]]],"total":[475,21021]},{"r":9,"bars":[[[3,28],[13,112]],[[3,14],[41,182]],[[43,98],[69,154]]],"total":[3273,112112]},{"r":10,"bars":[[[15,154],[13,126]],[[29,98],[55,182]]],"total":[760,63063]},{"r":11,"bars":[[[5,56],[13,140]],[[5,28],[13,70]],[[15,56],[27,98]],[[5,14],[41,112]],[[19,42],[83,182]]],"total":[4733,152880]},{"r":12,"bars":[[[15,182],[13,154]],[[29,70],[41,98]]],"total":[213,35035]},{"r":13,"bars":[[[1,14],[13,168]],[[15,98],[13,84]],[[29,126],[13,56]],[[43,140],[13,42]],[[43,112],[27,70]],[[71,154],[13,28]]],"total":[6617,388080]}]
```

## All-height reduction

If the largest core bar has length l, full tail bar existence is automatic for w l≥13/7: the eligible closed interval for j has length≥1. Finite exact floor test below this sufficient cutoff gives each last tail height WITHOUT a full bar (r=1,…,13):
40, 118, 148, 240, 242, 661, 98, 120, 137, 251, 191, 442, 296.
Thus w≥662 has full longest width, hence equality of L for two such rows forces equal w. Among short rows w≤661 with G nonempty, the largest integral candidate other height 6/(7L) is 2277, attained by (r,w)=(6,69), L=2/5313. Any equal-L collision involving a short row is bounded by 2277.

For two full-tail rows of the same height w, write K_r=w μ_r+e_r. If core has c_r bars then −c_r/7≤e_r<13c_r/7 by floor/ceil residual. All thirteen μ are different. For μ_r>μ_s, equal K gives w(μ_r−μ_s)<(c_r+13c_s)/7. Maximum of this bound over r,s is the r4 vs r10 comparison, with μ4−μ10=31/504504, c4=c10=2. So w<2018016/31=65097.29…: no equal-height collision above 65097. This rigorous envelope precedes the finite census.

For w≤2277 group all nonempty rows by exact pair (K,L); for 2278≤w≤65097 group at each w by K alone (common L). The largest collision is w45306, r4/r10. Both K549; since 2·4≤13 the missing divisor4 is witnessed by retained8, while 2·10>13 and 10∤45306, so the high hole10 gives strict 1/10. Thus even exact width and compact component count can mix routes at tails far beyond the original S207 sample. All collision counts above include only nonempty strict bodies; no height bound is asserted for empty bodies.

## Reproducible replay

Use the preceding core JSON as C; this obtains both the ceiling and the full exact collision census (integer arithmetic; denominators and products in this finite range fit safe integers).

```js
let gcd=(a,b)=>b?gcd(b,a%b):a,red=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]};
function obs(A,w){let K=0,L=[0,1];for(let [[a,b],[c,d]] of A.bars){let lo=Math.floor((14*w*a+b)/(14*b)),hi=Math.ceil((14*w*c-d)/(14*d))-1;K+=Math.max(0,hi-lo+1);if(hi<lo)continue;let js=[lo,hi];if(hi-lo>=2)js.push(lo+1);for(let j of js){let p=14*j+1,q=14*w,s=14*j+13,t=q;let [x,y]=a*q>p*b?[a,b]:[p,q],[z,u]=c*t<s*d?[c,d]:[s,t];let M=[z*y-x*u,u*y];if(M[0]*L[1]>L[0]*M[1])L=M}}return{K,L:red(...L)}}
let map=new Map,groups=0,mixed=0,rows=0,mixRows=0,maxHeight=0,maxMixed=0;
function collect(m){for(let x of m.values())if(x.length>1){groups++;rows+=x.length;maxHeight=Math.max(maxHeight,...x.map(y=>y[1]));let route=x.map(([r,w])=>r>=7&&w%r!==0);if(route.some(Boolean)&&route.some(y=>!y)){mixed++;mixRows+=x.length;maxMixed=Math.max(maxMixed,...x.map(y=>y[1]))}}}
function K(A,w){return A.bars.reduce((s,[[a,b],[c,d]])=>s+Math.ceil((14*w*c-d)/(14*d))-Math.floor((14*w*a+b)/(14*b)),0)}
for(let A of C)for(let w=14;w<=2277;w++){let o=w<=661?obs(A,w):{K:K(A,w),L:red(6,7*w)};if(!o.K)continue;let key=o.K+":"+o.L.join("/");if(!map.has(key))map.set(key,[]);map.get(key).push([A.r,w])}
collect(map);
for(let w=2278;w<=65097;w++){let m=new Map;for(let A of C){let k=K(A,w);if(!m.has(k))m.set(k,[]);m.get(k).push([A.r,w])}collect(m)}
console.log({groups,rows,mixed,mixRows,maxHeight,maxMixed});
```
Exact output: {"groups":10759,"rows":22536,"mixed":9002,"mixRows":18468,"maxHeight":45306,"maxMixed":45306,"examples":[[[1,63],[8,43],[8,51]],[[1,78],[9,34],[9,43],[9,44],[9,52],[9,75]],[[1,84],[8,84]],[[1,89],[9,89]],[[1,90],[3,75],[8,85],[8,90]],[[1,91],[8,91]],[[1,93],[8,93],[9,93]],[[1,96],[3,72],[9,32],[9,41],[9,50],[9,67],[9,76]]]}.

## Transfer and remaining debt

[S199 infinite coarse-stalk collisions](https://github.com/eliottcassidy2000/each-problem/commit/0a4cbbb78aa147ebbbbc62d4219cc8c4b29ee192) do not contradict finite exact-width collisions: their quantization was essential. [S200 divisor query](https://github.com/eliottcassidy2000/each-problem/commit/deb58dca8654919aa8aceaa5b40b2398db00895b) labels the direct route. [S205 full-body inverse](https://github.com/eliottcassidy2000/each-problem/commit/d3b7d1a2bbadaf1c022c20c5a8e449aed550579d) and S206 low-layer inverse explain why a finite max-stalk observer is eventually sufficient only in this fixed finite slow-core family. Euclid S34's sharp pair dodge gives the supporting philosophy of retaining physical intervals; Riemann S258's exact finite conductor similarly makes unbounded-looking profiles finite with a quantitative comparison. Next refine the ceiling for more than one tail and separate all finite mixed fibers using a physically named read bank.
