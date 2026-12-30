# Erdős #142: barrier buffering and a stronger certified zero-gain slope

Write r=r_3, and w(L) for the minimum weight of a length-L nonnegative additive-square-free word as in the [block-sum iteration](https://github.com/eliottcassidy2000/each-problem/commit/aa97d5a5e6722c4c14c692d931d242bdbd041b32). Set r(0)=0. Two refinements:
```
 r(qn+s)−q r(n) ≤ r(max(0,s−w(q)))    (1≤s≤n),
 w(4030)≥4851, hence liminf w(q)/q ≥4851/4029 = 1.2040208...
```

## Every barrier pays the width before earning a point

The [packing dual](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909) supplies at least g vertex-disjoint occupied monotone barriers for any positive integer gain g above q r(n). The rise of each barrier is at least w(q), because no adjacent equal-length equal-sum blocks are allowed in its successive differences. Thus all g disjoint start marks are in the first s−w(q) columns of row zero, which are an actual contiguous interval and AP-free. This proves the inequality; it remains true with any certified lower bound for w(q). By the same argument row i's g marks lie between columns w(i) and s−1−w(q−i). In particular within D columns beyond the minimal single-barrier budget the gain is at most r(D), not r(s). This is different from replacing chart occupancy by density averaged across all rows.

## A second invariant of the 62-block sums

The [known table](https://github.com/eliottcassidy2000/each-problem/commit/e99687c2aed7ac7db5e41eea6a7ee6c2752b160a) gives w(62)=73. We independently retain all 138 length-62 words of weight 73, and test extensions by another 62 letters of weight at most 75. None survives. To check the threshold precisely, any total ≤148 either has unequal block weights 73 and ≤75, or has equal 74 and 74, which is itself forbidden. This excludes every total ≤148, hence **w(124)≥149**. For the argument below we only need the weaker w(124)≥148.

Subtract 73 from the consecutive 62-block sums. They are still additive-square-free and adjacent entries sum to at least 2 (in fact at least 3 by the just-noted stronger certificate). Let v(L) be the minimum weight under additive-square avoidance and the adjacent-sum guard ≥2. The replay below certifies v(65)=106. Therefore w(62·65)≥73·65+106=4851. Iteration with b=4030 gives w(q)≥(4851/4029)(q−s_4030(q)), the asserted slope with logarithmic loss. **The stronger adjacent-sum guard ≥3 could improve it further; it is not used in this number.**

## Runnable certificate for both finite claims

```js
const W=[0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15,17,17,19,20,21,21,23,24,25,26,27,28,28,30,31,35,37,37,39,40,41,42,44,45,46,47,48,48,50,52,54,54,56,57,58,58,60,61,62,63,64,65,65,69,71,73,73];
function ok(y,i){
 for(let d=1;2*d<=i;d++)if(y[i]+y[i-2*d]===2*y[i-d])return false;
 return true;
}
const prefixes=[];
function extend(y,i,n,left,V,guard,retain){
 if(i>n){if(retain)prefixes.push(y.slice(0,n+1));return true;}
 if(i>1&&left<V[n-i+1])return false;
 let got=false;
 const lo=guard&&i>1?Math.max(0,2-(y[i-1]-y[i-2])):0;
 for(let x=lo;x<=left-V[n-i];x++){
  y[i]=y[i-1]+x; if(!ok(y,i))continue;
  if(extend(y,i+1,n,left-x,V,guard,retain)){got=true;if(!retain)return true;}
 }
 return got;
}
extend([0],1,62,73,W,false,true);
if(prefixes.length!==138)throw Error("minimum words");
for(const y of prefixes) if(extend(y.slice(),63,124,75,W,false,false))throw Error("extension");
const V=[0];
for(let n=1;n<=65;n++){
 let lo=0;for(let i=1;i<n;i++)lo=Math.max(lo,V[i]+V[n-i]);
 for(let s=lo;;s++)if(extend([0],1,n,s,V,true,false)){V.push(s);break;}
}
if(V[64]!==104||V[65]!==106)throw Error("guarded minima");
```
The known W suffix bounds are justified by the pinned minimum table; V suffix bounds are compiled in strictly increasing length. The 62-prefix search uses a budget, not any unverified list of words; equality with 73 is automatic by w(62)=73. Reversing a word with the light block last puts it first. The guarded minimum cumulative call count through length 65 in an independent replay was 5,313,874.

Archive lenses: [reciprocal Moore strips](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/moore57_marked_strip_trade_barrier_20261129/README.md) distinguish disjoint marks from the full cycle catalogue; [ragged Pascal completion](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-gilbreath-ragged-pascal-weighted-decoder.md) charges actual site weights; [two-sided transport blocks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/injective_native_blocks_20261023/dyadic/TRANSPORT_LIFTS.md) keep the two port budgets separate. These are analogies; neither signed mean nor the fixed-length asymptotic is proved.
