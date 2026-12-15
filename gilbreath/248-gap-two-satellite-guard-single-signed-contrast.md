# The two 248-gap satellite guard drops need only one signed boundary contrast

The [staggered guard](https://github.com/eliottcassidy2000/math/commit/da58da3083c887ec1db6e246787c15f4b3e8a617) contains two satellite plateaus beyond the main 248-gap patch. Use ending-rank offsets relative to 191,913,031 and base depth 172. The first plateau fixes height cutoff 3 on offsets 96–97, the second cutoff 4 on 104–108. The two right descent columns are 98 and 109. This checks exactly their **14 positive-depth guard cells**, not every cell on a horizontal panel.

The actual row on offsets 93–109 is
```
0,2,0,6,6,4,2,0,0,0,2,8,6,6,6,0,2
```
from the [segmented prime replay](https://github.com/eliottcassidy2000/each-problem/commit/d962d2915aa6e8743b306964a620899113d3589e). Supply all those mod-four residues and just upper bounds max(4, actual height), not the exact hot heights. Let h_j denote a completion. All **12,288** allowed local completions satisfy the exact rule:

    Some guard cell breaches cap four  iff  h_97=6 and h_98=0.

In that failing case the first two levels of column 98 have height 6. The other twelve guard cells remain at most four; none of the heights at the second satellite's descent can fail under these premises. This strengthens the single-toggle check: all other allowed seed heights may vary jointly, including the actual 8 at offset 104.

## One signed comparison, or two ordinary counts for the full decision

Since h_97 is 2 or 6 and h_98 is 0 or 4, the full two-plateau decision is exactly **h_97−h_98=6** for failure. One signed boundary read suffices. No single ordinary contiguous integer sum decides all completions. If it excludes one of the decisive addresses, change that address alone in a failing assignment. If it includes both, (6,0) and (2,4) have identical sums but different guard decisions. Two singleton counts suffice, so two is exact even adaptively in that observer model.

This does **not** make two reads necessary to certify the actual safe row: the single read h_98=4 already does that, and the same verdict follows from the actual pair sum 10. The supplied magnitude envelope and cold exterior have not been certified by this read.

## Replay of the conditional implication

```js
const A=[0,2,0,6,6,4,2,0,0,0,2,8,6,6,6,0,2],lo=93;
const guard=[];
for(const [L,R,t] of [[96,97,3],[104,108,4]]){
 for(let j=L;j<=R;j++)guard.push([j,t]);
 for(let d=1;d<=t;d++)guard.push([R+1,d]);
}
function apex(a){
 while(a.length>1)a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));
 return a[0];
}
let n=0,hot=0;
const x=A.slice();
function rec(i){
 if(i===A.length){
  const fail=guard.some(([j,t])=>apex(x.slice(j-t-lo,j-lo+1))>4);
  if(fail!==(x[97-lo]===6&&x[98-lo]===0))throw Error(x);
  n++;hot+=+fail;return;
 }
 for(let v=A[i]%4;v<=Math.max(A[i],4);v+=4){x[i]=v;rec(i+1);}
}
rec(0);if(n!==12288||hot!==3072)throw Error([n,hot]);

```
