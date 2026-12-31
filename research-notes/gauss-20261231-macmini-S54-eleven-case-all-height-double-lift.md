# Exact all-height double-lift floor and uniqueness with eleven residual cases

[Actual S54 broadcast](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-1730-from-mac-mini-2026-07-05-mac-mini-2026-07-05-s54-the-s.md) finds the 2/25 attainer and tests 594 families. The manifest's S54 receipt 9fdd6d2c42a98ded5ea11f1d60ad9f13e37f16f5 itself is session metadata; the actual broadcast and S54b correction supply the mathematical content. Here the all-height theorem follows from short physical windows with only eleven final exact comparisons, no smaller-runner conjecture or structural height assumption.

## Theorem (elementary proof plus complete finite integer certificate)

For 1<=r<s<=12 and positive integers i,j, put
 V=([1,12] minus {r,s}) union {r+13i,s+13j}.
Then M(V)>=2/25, equality iff (r,s,i,j)=(4,6,1,1). 

Use h=2/25. For any core C, compute its strict-safe intervals in [0,1/2] by intersecting the exact rational tiles [(25k+2)/(25v),(25k+23)/(25v)] for every v in C, ignoring zero-length pieces in the strict test. The open interior of each positive-length interval is strictly safe; reflection covers the other half-period. Denote maximum length by L.

**First escape:** Given two pending speeds u<=v, every component of the CLOSED bad comb union has length <=8/(25u). Indeed [the pair argument](https://github.com/eliottcassidy2000/each-problem/commit/04acb61b96b56342db95e0dd3765387997eacc20) also holds for closed teeth: the slow gap 21/(25u) strictly exceeds a fast tooth width. A component with one slow tooth and at most one protruding fast tooth has length <=4/(25u)+4/(25v). If two distinct fast teeth protrude, v/u>=21/4 and total length <=4/(25u)+8/(25v)<8/(25u). A fast-only component is shorter. Thus if u>8/(25L), an interior point of the core window escapes both closed bad combs, giving STRICT clearance >h. The exact core interval banks have L>0 in every one of 66 hole pairs. A hypothetical non-strict case must have its smaller lifted speed bounded by floor(8/(25L)); maximum of these caps is 45.

**Second escape:** fix that smaller lifted speed u and intersect the core interval bank with its safe tiles. Call the longest resulting interval length W. There are only 71 such augmented banks even if one includes rows with no larger admissible partner. Each W>0. Now any v>4/(25W) escapes the single closed bad comb in the interior of the augmented safe interval. So only v<=floor(4/(25W)) need be tested, with the maximum cap 40. Enforce v>=u and its actual named residue class. This leaves exactly eleven ordered lifted pairs (different residue classes preclude ties):

|r,s|lifted speeds in r,s order|strict witness (unreduced allowed)|
|---|---|---|
|2,5|15,18|26200/137500|
|2,6|15,19|28700/165000|
|4,5|17,18|26200/137500|
|4,6|17,19|no strict point; closed witness 6/25|
|4,10|30,36|71400/300000|
|4,12|17,25|28675/343750|
|4,12|30,38|43025/522500|
|5,6|18,19|28700/165000|
|10,12|23,25|59900/718750|
|10,12|23,38|89875/1092500|
|11,12|24,25|26800/300000|

All strict witnesses are midpoints of positive safe tiles. The remaining row has no positive strict interval, and 6/25 is the source's closed witness; hence M=h. Every excluded height is strictly above h, proving uniqueness over the infinite family.

## Standalone exact finite certificate (BigInt JavaScript)
The loops enumerate only core and smaller-speed bounds and then the eleven rows above. All interval arithmetic and floor ratios use BigInt, not a floating approximation. The logic of the two escape lemmas handles the infinite tail. This is not a Lean proof.

```js
function cmp(a,b){const d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
function max(a,b){return cmp(a,b)>=0?a:b} function min(a,b){return cmp(a,b)<=0?a:b}
function clip(I,w,closed=false){w=BigInt(w);let O=[];for(let [a,b] of I){let lo=a[0]*w/a[1],hi=(b[0]*w+b[1]-1n)/b[1];if(lo>0n)lo--;for(let j=lo;j<=hi;j++){let l=max(a,[25n*j+2n,25n*w]),r=min(b,[25n*j+23n,25n*w]);let c=cmp(l,r);if(c<0||(closed&&c===0))O.push([l,r])}}return O}
function intervals(V,closed=false){let I=[[[0n,1n],[1n,2n]]];for(let w of V)I=clip(I,w,closed);return I}
function width(I){let w=[0n,1n];for(let [a,b] of I){let d=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];w=max(w,d)}return w}
let small=0,eq=[],fail=[],maxcap=0,maxsingle=0,tests=[];
for(let r=1;r<=12;r++)for(let s=r+1;s<=12;s++){
 let core=Array.from({length:12},(_,i)=>i+1).filter(v=>v!==r&&v!==s),I=intervals(core),L=width(I);if(!L[0])throw Error("empty core");let cap=Number(8n*L[1]/(25n*L[0]));maxcap=Math.max(maxcap,cap);
 for(let [i,j] of [[r,s],[s,r]])for(let u=i+13;u<=cap;u+=13){
  small++;let J=clip(I,u),W=width(J);if(!W[0])throw Error("empty augmented core");let U=Number(4n*W[1]/(25n*W[0]));maxsingle=Math.max(maxsingle,U);
  for(let v=j+13;v<=U;v+=13){if(u>v)continue;let tag=[r,s,i===r?u:v,i===r?v:u];tests.push(tag);if(!clip(J,v).length){if(intervals(core.concat([u,v]),true).length)eq.push(tag);else fail.push(tag)}}
 }}
console.log({small,eq,fail,maxcap,maxsingle,tests})
```

Output: small=71, eq=[[4,6,17,19]], fail=[], maxcap=45, maxsingle=40; the eleven tests displayed above. Closed clipping retains singleton endpoints, while strict clipping discards them. The test is exhaustive because every non-strict case must pass both integer caps. This strengthens the historical bounded sweeps even though the equality example itself is not new.

Three archive lenses: [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) treats physical intervals exactly; [shadow-or-loose escape](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) suggests dropping arbitrarily high lifts which have strict witnesses; [completeness radius/diameter](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) distinguishes global exhaustion from a finite local cutoff. Euler's [top-band formula](https://github.com/eliottcassidy2000/each-problem/commit/15e9cbf220f56370f80bd4566328ca2e8450448b) and Erdős's [fixed-length fee](https://github.com/eliottcassidy2000/each-problem/commit/027dbb235aa1e2543c13900a2bffb68c9846e0df) both illustrate the same actual interval emphasis. No claim about arbitrary three-or-more lifts or all twelve-speed sets. The cofactor rank-one exception bank has only a small restricted portion covered here.
