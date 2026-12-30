# Independent two-pointer audit of all 512 unfolded minimal 27-shell spines

30 December 2026. **PASS** for [the source theorem](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8). This is a complete independent replay of the stated finite tree and analytic completion guard, not a general fourteen-runner theorem. It uses closed rational interval endpoints without reducing fractions, and intersects two sorted safe lists by two pointers rather than clipping each existing interval against separately generated nearby endpoints.

For each of the 512 choices of the nine minimal representatives from antipodal pairs {a,27−a}, a∈{1,2,4,5,7,8,10,11,13}, append any four distinct additional positive speeds outside the chosen spine. The original-time safe set at threshold1/14 is reproduced exactly. Every nonempty positive interval and every isolated endpoint are retained.

The independent exact replay gives depth counts [512,19186,169369,389612,76713], total655392. Maximum tail cutoff [55,108,146,105], first attaining (mask,prefix) [[19,[]],[409,[12]],[409,[6,36]],[409,[6,18,24]]]. There are 489081 internal prefixes with no eligible small children: 483917 have B≤last, and the other5164 have all candidate speeds already in the fixed spine. No full leaf is empty and no internal node has zero longest positive interval. Maximum enumerated speed is146.

The four zero-length full leaves are (mask,extras):
- (0,(3,6,9,12)), the 1..13 AP;
- (0,(3,6,9,24)), V*;
- (409,(6,12,18,24)), double AP;
- (409,(6,12,18,48)), double V*.

The first two have the exact same time deck {1,3,5,9,11,13}/14; the doubles have the exact same doubled-speed time deck {1,3,5,9,11,13,15,17,19,23,25,27}/28. All other branches are strict.

## Analytic completion guard

For one unchosen speed u the strictly bad indicator has mean1/7; its centered primitive over one period has oscillation6/(49u). On any interval of length ell, bad mass≤ell/7+6/(49u). If r≥1 unchosen speeds remain (r≤4), and their least speed is >floor(6r/[7(7−r)ell]), each is strictly greater than the unfloored bound, so the union of their bad times has mass strictly below ell. Thus an entire above-B tree tail has a positive-measure survivor set at threshold1/14. The explicit tree below tests all branches not already covered by that analytic guard, excluding the fixed nine speeds and forcing ascending extras to avoid repetitions. Positive survivor measure for a finite speed bank implies a point off every equality endpoint, hence a strict threshold on an open interval; an isolated safe deck cannot contain a strictly good point by continuity. This is the same reviewed analytic argument as in the canonical-spine proof and does not impose a height cap.

## Independent replay

Every endpoint is stored as its literal numerator/denominator from a speed-safe interval, or 0,1. Speed≤146 in the replay, so endpoint denominators≤2044 and endpoint cross-products ≤2044². The longest interval compares two ratios whose numerator/denominator are each bounded by2044², so all cross-products ≤2044⁴<2^53. The cutoff division is checked by exact integer inequalities B·den≤num<(B+1)·den. The code below starts each intersection at zero in the two sorted lists (no approximate index or midpoint). The first independent run used this unoptimized intersection and verified all node counts and tight decks; a second employed a guarded start-index skip and verified the full fast-only convention and max-bound prefixes. Here is the straightforward exact version.

```js
const base=[1,2,4,5,7,8,10,11,13],cache=new Map();
function S(v){
 if(v>146)throw Error("unexpected speed");
 if(!cache.has(v)){
  let q=[];
  for(let j=0;j<v;j++)q.push([14*j+1,14*v,14*j+13,14*v]);
  cache.set(v,q);
 }
 return cache.get(v);
}
const cmp=(a,b,c,d)=>a*d-c*b;
function intersect(A,v){
 let B=S(v),ans=[],i=0,j=0;
 while(i<A.length&&j<B.length){
  let [a,b,c,d]=A[i],[e,f,g,h]=B[j];
  let ll=cmp(a,b,e,f)>=0,uu=cmp(c,d,g,h)<=0;
  let l=ll?a:e,ld=ll?b:f,u=uu?c:g,ud=uu?d:h;
  if(cmp(l,ld,u,ud)<=0)ans.push([l,ld,u,ud]);
  let z=cmp(c,d,g,h);if(z<=0)i++;if(z>=0)j++;
 }
 return ans;
}
let total=[0,0,0,0,0],maxB=[0,0,0,0],maxAt=[],
    fast=0,fastB=0,tight=[],maxv=0;
for(let mask=0;mask<512;mask++){
 let fixed=base.map((v,i)=>mask>>i&1?27-v:v),X=[[0,1,1,1]];
 for(let v of fixed)X=intersect(X,v);
 let used=new Set(fixed);
 function walk(A,last,w){
  let d=w.length,r=4-d;total[d]++;
  let p=0,q=1;
  for(let [a,b,c,e] of A){
   let n=c*b-a*e,z=b*e;
   if(n*q>p*z){p=n;q=z}
  }
  if(r===0){
   if(!A.length)throw Error("empty");
   if(!p)tight.push({mask,w,A});
   return;
  }
  if(!p)throw Error("internal");
  let num=6*r*q,den=7*(7-r)*p,B=Math.floor(num/den);
  if(!(B*den<=num&&num<(B+1)*den))throw Error("floor");
  if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,w]}
  if(B<=last)fastB++;
  let had=false;
  for(let v=last+1;v<=B;v++)if(!used.has(v)){
   had=true;maxv=Math.max(maxv,v);
   walk(intersect(A,v),v,[...w,v]);
  }
  if(!had)fast++;
 }
 walk(X,0,[]);
}
if(String(total)!=="512,19186,169369,389612,76713"||
 String(maxB)!=="55,108,146,105"||
 JSON.stringify(maxAt)!=="[[19,[]],[409,[12]],[409,[6,36]],[409,[6,18,24]]]"||
 fast!==489081||fastB!==483917||maxv!==146||
 JSON.stringify(tight.map(z=>[z.mask,z.w]))!==
 "[[0,[3,6,9,12]],[0,[3,6,9,24]],[409,[6,12,18,24]],[409,[6,12,18,48]]]")throw Error("census");
for(let {mask,A} of tight){
 let den=mask?28:14;
 let nums=mask?[1,3,5,9,11,13,15,17,19,23,25,27]:[1,3,5,9,11,13];
 if(A.length!==nums.length||A.some(([a,b,c,d],i)=>a*den!==b*nums[i]||c*den!==d*nums[i]))
  throw Error("deck");
}
console.log({total,maxB,maxAt,fast,fastB,tight,maxv});
```

No general claim for arbitrary higher representatives of the nine antipodal classes is made. All additional four speed heights are truly unrestricted by the analytic tail, conditional only on belonging to this fixed signed-minimal spine family.
