# Four sharper actual interval seams from joint barrier exclusions

Using the [exact occupied-barrier dual](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909), we obtain for n≥s:
```
q   s   upper bound on r₃(qn+s)−q r₃(n)
22  35  5
27  41  5
59  79  5
62  82  3
```
The first three cut one more point off the [diagonal-capacity bounds](https://github.com/eliottcassidy2000/each-problem/commit/9a5d786a85e1aa0a486610389364673d070c51ba). The last uses four tracks rather than the three in [the width-80 exclusion](https://github.com/eliottcassidy2000/each-problem/commit/fba90a5c4dca343ad2734323ed64bbd5b09c4133); it does not decide whether gain three is attainable at widths 81 or 82.

To replay: a gain g yields g disjoint tracks. Sort them in every row and place the smallest first-row column at zero by common translation. Every next row is sorted and coordinatewise at least its predecessor. Each track must have enough width for a suffix of rise at least W[q−i]. Reject any new same-row AP (both earlier entries can be any pair, not just neighbors), and every 2v−u from predecessor rows at equal spacings. A coordinatewise AP is an actual integer AP under (i,x)↦in+x. Exhaustion rules out the listed respective values g=6,6,6,4. This also gives a 62-step three-rank skip price of at least 82 in the switched-barrier inequality. It is a local exact bound and proves neither signed mean.

```js
const W=[0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15,17,17,19,20,21,21,23,24,25,26,27,28,28,30,31,35,37,37,39,40,41,42,44,45,46,47,48,48,50,52,54,54,56,57,58,58,60,61,62,63,64,65,65,69,71,73];
function scan(q,s,g){
 const A=Array.from({length:q+1},()=>new Int16Array(g));
 const F=Array.from({length:q+1},()=>new Uint8Array(s));
 let calls=0;
 function row(i){
  calls++;if(i>q)return true;
  const a=A[i],p=A[i-1],f=F[i];f.fill(0);const end=s-1-W[q-i];
  for(let d=1;d*2<=i;d++)for(const u of A[i-2*d])for(const v of A[i-d]){
   const b=2*v-u;if(b>=0&&b<s)f[b]=1;
  }
  function col(t){
   if(t===g)return row(i+1);
   const hi=i===0&&t===0?Math.min(0,end-g+t+1):end-g+t+1;
   for(let x=Math.max(p?.[t]??0,t?a[t-1]+1:0);x<=hi;x++){
    if(f[x])continue;
    let ok=true;
    for(let l=0;l<t&&ok;l++)for(let j=l+1;j<t;j++)
      if(2*a[j]-a[l]===x){ok=false;break;}
    if(ok){a[t]=x;if(col(t+1))return true;}
   }
   return false;
  }
  return col(0);
 }
 const hit=row(0);return {hit,calls};
}
for(const [q,s,g,c] of [[22,35,6,6738],[27,41,6,18311],[59,79,6,6738],[62,82,4,178040]]){
 const z=scan(q,s,g);if(z.hit||z.calls!==c)throw Error(JSON.stringify([q,s,g,z]));
}
```

The decimal call counts are supplementary reproducibility checks. The certified W suffix bank is from the pinned width-80 proof. Compare the [scalar no-go model](https://github.com/eliottcassidy2000/each-problem/commit/7c1cdfe0e64c5af654380d74b0f28edba4e857ab), which isolates why a widening of interval seam bounds alone does not give the asymptotic.
