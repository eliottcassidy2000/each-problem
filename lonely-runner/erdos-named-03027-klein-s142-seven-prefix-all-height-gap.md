# S142 transfer 745: seven consecutive initial speeds force the 12-runner second value, except AP

Source logical index 3027, [Klein S142 actual script, logs and HYP-4187](https://github.com/eliottcassidy2000/math/commit/829b774c31a44780e1ec9c2102807bd4f4382b49). The archived free-rider observation is correct: for an AP core 1..k and h<=1/(k+1), t=1/(k+1) certifies precisely those completions without an outsider divisible by k+1. It does NOT imply all failed grids are classified fourteen-fold ladder families, nor prove the asserted recursive non-AP lane. The source's 43/670 multi-window passes are sampled. The universal second-value induction also fails outside n=12, as shown in [transfer 744](https://github.com/eliottcassidy2000/each-problem/commit/fb4381e9868c7df7dc7f94ede0f34cbbbd64721f). Here we close a much broader AP-base stratum at the actual n=12 threshold with no bound on any physical top speed.

**Theorem.** Every set of twelve DISTINCT positive integer speeds containing {1,2,3,4,5,6,7}, other than {1,...,12}, has M>=2/25. Consequently the same is true after common integer dilation of the entire set. This treats arbitrary five extra distinct speeds greater than 7, including non-ladder, non-covering, and mid-scale shapes. It does not include arbitrary 7-subsets of the first twelve or other cores.

## Recursive all-height certificate

Fix h=2/25. The exact closed safe set for a finite speed bank, restricted to [0,1/2] by reflection, is a finite union of rational closed intervals, including singleton components. For a new speed v, clip each component by all [(25j+2)/(25v),(25j+23)/(25v)]. Keep endpoints exactly.

At any prefix of the ordered extra speeds, suppose r speeds remain, all strictly larger than the largest selected speed x. Let L be the length of a largest safe component. If the completion is to have M<h then its remaining open bad combs must cover that component. The proven [sharp single-period envelope](https://github.com/eliottcassidy2000/each-problem/commit/3cc4e904bed62578b8a633ff2548425ac6a502f4) bounds an individual v by 2hL+2h(1-2h)/v. Let v_min be the next speed. Summing and using v>=v_min gives the necessary inequality

    (1-2rh)L <= 2rh(1-2h)/v_min,

so for r<=6 every potentially failing branch has

    x < v_min <= floor(84r/[25(25-4r)L]).

For the final speed, a single dangerous comb must cover a connected closed interval via one open tooth, so v<2h/L; write cap=ceil(4/(25L))-1. The closed endpoint convention is crucial. At each node recompute the physical maximum component length of the actual selected prefix, rather than spending a uniform old cap on all descendants. A zero width or empty set before the final step would be a genuine unresolved branch requiring separate analysis, not license to discard it. In these replay banks no such branch is encountered.

This is a finite tree with a proved cap at each node. It covers all remaining feasible heights, not a search restricted to a rectangular box. At k=7, the first cap is 65; different branches subsequently have caps up to 115,106,76,43. Exact check counts by remaining-depth position are 58,1934,5816,2779,413 (total 11,000). The only empty final safe set is the AP. As cross-controls the core k=8 has 1,122 tree nodes and k=9 has 319; each independently gives the same sole empty set. There is no proof here for k=6 or smaller.

## Replay

The following exact small-integer JS recomputes all rational endpoint comparisons; the maxima and all products are far below the binary64 exact-integer bound. No floating tolerances.

```js
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],
 max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function clip(I,v){
 let o=[];
 for(let [a,b] of I)
  for(let j=Math.max(0,Math.floor(v*a[0]/a[1])-1);j<=Math.floor(v*b[0]/b[1])+1;j++){
   let l=max(a,[25*j+2,25*v]),r=min(b,[25*(j+1)-2,25*v]);
   if(cmp(l,r)<=0)o.push([l,r])
  }
 return o
}
function width(I){
 let w=[0,1];
 for(let [a,b] of I){
  let d=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];
  if(cmp(d,w)>0)w=d
 }return w
}
function run(k){
 let base=[[[0,1],[1,2]]];for(let v=1;v<=k;v++)base=clip(base,v);
 let fails=[],counts=Array(12-k).fill(0),caps=counts.slice();
 function go(I,prev,r,V){
  let [n,d]=width(I);if(n===0)throw Error('zero width '+JSON.stringify(V));
  let cap=Math.floor(r*84*d/(25*n*(25-4*r)));
  if(r===1)cap=Math.ceil(4*d/(25*n))-1;
  let i=12-k-r;caps[i]=Math.max(caps[i],cap);
  for(let v=prev+1;v<=cap;v++){
   counts[i]++;let J=clip(I,v);
   if(r===1){if(!J.length)fails.push([...V,v])}
   else go(J,v,r-1,[...V,v]);
  }
 }
 go(base,k,12-k,[]);
 let ap=Array.from({length:12-k},(_,i)=>k+1+i);
 if(JSON.stringify(fails)!==JSON.stringify([ap]))throw Error(JSON.stringify(fails));
 return {k,counts,caps,fails}
}
console.log(run(7),run(8),run(9));
```

## Scope, references and next task

Three archive lenses: [S60 multifamily conjecture and period mass](https://github.com/eliottcassidy2000/math/commit/93986a085ee29f08ee76c5ab4afb7c38bf2c4d77), [S22 lattice window capacity](https://github.com/eliottcassidy2000/math/commit/8b7338adc9de50363fc122ffc82e165f9fa7655b), [S67 exact three-outside carrier](https://github.com/eliottcassidy2000/math/commit/754c876684b73e6c27f4dc4a1a74b2b1ad419364) keep the actual physical interval, not merely CRT mask eligibility. The peer [oriented Farey hole census](https://github.com/eliottcassidy2000/each-problem/commit/3dde024de76654aec03f332ea5a82b1785ebfe11) suggests compressing the interval tree using named endpoints; at k=6 the first cap rises to 274, and the depth-six tree needs stronger pruning. This exact five-tail completion theorem does not settle the general 12-runner gap or LRC14.
