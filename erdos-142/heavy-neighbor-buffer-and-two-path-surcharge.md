# A heavy-neighbor buffer and a simultaneous two-path surcharge

For the [actual interval seam](https://github.com/eliottcassidy2000/each-problem/commit/8fd2ab9027ac42a2842fe82e217d52c1d197b380), let w(q) be the least weight of a length-q nonnegative integer word with no adjacent equal-length blocks of equal weight. Then
```
w(q) ≥ (9325/7688) q − 17.
r₃(62n+76) ≤ 62 r₃(n)+1 for n≥76.
```
The first replaces the old 149/123 slope and removes the logarithmic remainder. The second improves the one-path bound r₃(76−73)=2. These are actual seam costs, not estimates of either signed mean.

## The heavy neighbor pays the reset

A minimum-weight length-62 word (weight 73) cannot have an adjacent length-62 block of weight at most 86. The certificate below exhausts all 138 starters with exactly 3,154,253 extension calls, including reversal for a minimum word on the right. Thus for any length-62 block weight sequence subtracting 73 yields an additive-square-free nonnegative word y in which a zero has every existing neighbor at least 14.

Let α=149/124. The certified w(124)≥149, superadditivity and the table below give w(t)≥αt−7 for all t: first replay the bound at residues 0..123 by superadditive closure of the length≤62 table, then tile by 124. On every nonempty positive segment of y, subtract one, so length t contributes at least βt−7 with β=1+α. If y has z zeros, select the right neighbor of all except a possible final zero (flag e∈{0,1}); the z−e selected letters are distinct and each is ≥14. The positive remainder has at most z+1−e segments because each removed right neighbor abuts its zero and a final zero cuts off the last segment. Consequently for length L,
```
weight(y) ≥ β L + (14−2β−7)z − (14−β−7)e − 7 ≥ β L − β − 7
```
using 14−2β−7>0 and z≥e. For N=62L+r add 73L and the residual w(r). Set λ=(73+β)/62=9325/7688. The table gives max_{0≤r<62}(λr−w(r))<7.2, so w(N)≥λ N−17. The slack is constant; this is not just an asymptotic Fekete lower bound.

## A cost for changing which barrier we follow

In a 63-row chart, no two disjoint occupied monotone paths fit in 76 columns: the certificate below excludes them in 1,013,753 recursive calls. Sort the paths by their column in every row first (min and max of monotone sequences are monotone), normalize the left start to zero, and exhaust both next choices. Every equal row spacing with equal column second difference gives an actual AP, so all four choices of old endpoints and midpoint mark are excluded. The use of w for every suffix is valid for each path individually. Thus any two ordered paths over 62 steps have upper finish minus lower start ≥76.

For arbitrary q with g>0 actual disjoint barriers, sort all g paths pointwise. In b consecutive 62-step blocks start on the lowest path and switch to the next higher path at the end of each block, accounting for span ≥76 each time. On remaining rows follow that path with rise ≥w(q−62b). The other g−b−1 paths above it in the last row add their distinct sites. It follows that
```
s ≥ g + 75b + w(q−62b),   0≤b≤min(g−1,floor(q/62)).
```
The b=0 cut is the usual width charge, not necessarily the strongest.

## Exact replay (JavaScript)

```js
const W=[0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15,17,17,19,20,21,21,23,24,25,26,27,28,28,30,31,35,37,37,39,40,41,42,44,45,46,47,48,48,50,52,54,54,56,57,58,58,60,61,62,63,64,65,65,69,71,73];
let prefixes=[], count=0;
function search(y,i,n,left,collect){
  count++;
  if(i>n){if(collect)prefixes.push(y.slice(0,n+1));return true}
  let hit=false;
  for(let x=0;x<=left-W[n-i];x++){
    y[i]=y[i-1]+x;
    let ok=true;
    for(let d=1;2*d<=i;d++)if(y[i]+y[i-2*d]===2*y[i-d]){ok=false;break}
    if(ok&&search(y,i+1,n,left-x,collect)){hit=true;if(!collect)return true}
  }
  return hit
}
search([0],1,62,73,true);
if(prefixes.length!==138) throw Error("prefix census");
count=0; for(const y of prefixes)if(search(y.slice(),63,124,86,false))throw Error("extension");
if(count!==3154253)throw Error(count);
const D=[0];for(let i=1;i<124;i++){
 D[i]=W[i]??0;
 for(let j=1;j<i;j++)D[i]=Math.max(D[i],D[j]+D[i-j]);
 if(149*i-124*D[i]>7*124)throw Error("first reset");
}
for(let j=0;j<62;j++)if(5*(9325*j-7688*W[j])>=36*7688)throw Error("second reset");
let calls=0;const s=76,q=62,a=[0],b=[];
function pair(i){
 calls++;if(i>q)return true;
 for(let x=a[i-1];x<=s-2-W[q-i];x++)
 for(let y=Math.max(b[i-1],x+1);y<=s-1-W[q-i];y++){
  let okay=true;
  for(let d=1;2*d<=i&&okay;d++){
   const u=a[i-2*d],v=b[i-2*d],m=a[i-d],n=b[i-d];
   if([2*m-u,2*m-v,2*n-u,2*n-v].some(z=>z===x||z===y))okay=false;
  }
  if(okay){a[i]=x;b[i]=y;if(pair(i+1))return true}
 }
 return false
}
for(let z=1;z<=s-1-W[q];z++){b[0]=z;if(pair(1))throw Error("pair");}
if(calls!==1013753)throw Error(calls);
```

Three sources: [order-preserving Smith paths](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hadamard-bsd-heterogeneous-shortening-sharp-smith-formula.md) distinguish sorted physical assignments from independent bounds; [Gilbreath outside-ribbon budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-high-residue-ribbons-and-outside-xor-mass.md) motivates retaining a specific excess charge outside chosen windows; [tree read exchanges](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hardy_pair_parity_reads_exact_tree_bmatching_20261211.md) prompt charging a named neighbor once rather than counting incident charges independently.
