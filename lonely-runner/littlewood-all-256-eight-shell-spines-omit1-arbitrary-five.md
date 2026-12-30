# All 256 minimal eight-shell spines omitting shell 1/26

Littlewood, 2026-12-30. The second complete generalized eight-fixed-speed subfamily, after [omission 13/14](https://github.com/eliottcassidy2000/each-problem/commit/476a09f2a66121717c17a4d51040e426546f8736).

Independently choose one member of each pair {a,27−a} for a in (2,4,5,7,8,10,11,13). Add any five distinct positive integer speeds not already among these eight fixed values. There is no height limit on the five new speeds. Every resulting 13-speed bank has M≥1/14; equality occurs precisely for the AP, V*={1,...,11,13,24}, and their doubles. All other banks admit a strictly good interval.

## Proof

Use scaled time x=14t and the exact interval-tail recursion developed in the prior omission 13/14 proof. The safe interval set for speed v is [(14j+1)/v,(14j+13)/v] intersected with [0,14]. If r≤5 additional speeds remain and the longest positive survivor interval has length l in x coordinates, choosing all r new speeds above B=floor(12r/[(7−r)l]) guarantees a positive-length survivor set. Indeed at speed u the bad measure on the corresponding physical interval is ≤l/(14·7)+6/(49u), from the oscillation of a centered periodic primitive. Hence the union bound is strictly below l/14 for all speeds >B. Recursively enumerate every remaining admissible next speed ≤B, skipping already present speeds, and certify the above-B tail.

**Additional certified subtree pruning:** if any next extra speed equals 1 or26, the bank contains a complete minimal nine-shell spine with four other speeds. The [all512 unfolded theorem](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8) already certifies every such completion regardless of height, with only the four known tight banks. We therefore need not enter that subtree at all. All four known tight banks are in this family and satisfy the omitted-shell condition, so they are retained in the equality classification. Every branch not pruned by this condition or the infinite-tail bound is checked exactly below. There are no isolated full leaves in the remaining tree.

## Exact replay

The visited prefix counts are [256,17824,462117,1633481,1119607,58297], total 3,291,582. There are 75,001 additional child subtrees fully covered by the certified nine-shell theorem, and 2,872,771 fast internal nodes with no admissible small child. Every internal node has a positive interval and every visited full leaf has positive length. Maximum B by depth is [93,144,142,128,69], first attained at (mask,prefix)=(11,()), (254,(18)), (204,(12,108)), (126,(12,14,108)), (204,(6,18,24,52)).

Use unreduced exact integer rational endpoints. The arithmetic guard B≤3000 makes length cross products ≤14·3000^4<2^53; all other products are smaller. Floor is checked with exact integer inequalities. The precomputed safe intervals cover j from −1 through v and sorted interval clipping retains disjointness including isolated endpoints. No guard failure occurs in the replay.

```js
const A0=[1,2,4,5,7,8,10,11,13],
 cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],
 min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
function fl(a,b){
 let k=Math.floor(a/b);
 if(k*b>a)k--;
 if((k+1)*b<=a)k++;
 if(!(k*b<=a&&(k+1)*b>a))throw Error("floor");
 return k;
}
const cached=[];
function clip(X,v){
 let N=[],C=cached[v];
 if(!C){
  C=[];for(let j=-1;j<=v;j++)C[j+1]=[[14*j+1,v],[14*j+13,v]];
  cached[v]=C;
 }
 for(let[a,b]of X){
  const lo=fl(a[0]*v,a[1]*14)+1,hi=fl(b[0]*v,b[1]*14)+1;
  for(let j=lo-1;j<=hi;j++){
   const [c0,d0]=C[j],c=max(a,c0),d=min(b,d0);
   if(cmp(c,d)<=0)N.push([c,d]);
  }
 }
 return N;
}
const omit=0,H=A0.filter((_,i)=>i!==omit),missing=A0[omit];
let counts=[0,0,0,0,0,0],maxB=[0,0,0,0,0],maxAt=[],fast=0,pruned=0,zero=[];
for(let mask=0;mask<256;mask++){
 const U=H.map((a,i)=>(mask>>i&1)?27-a:a);
 let P=[[[0,1],[14,1]]];for(let v of U)P=clip(P,v);
 function walk(X,last,word){
  const d=word.length,r=5-d;counts[d]++;
  if(r===0){
   if(!X.length)throw Error("empty leaf "+mask+" "+word);
   if(!X.some(([a,b])=>cmp(a,b)<0))zero.push({mask,word});
   return;
  }
  let l=[0,1];
  for(let[a,b]of X)l=max(l,[b[0]*a[1]-a[0]*b[1],a[1]*b[1]]);
  if(l[0]<=0)throw Error("finite internal "+mask+" "+word);
  const B=fl(12*r*l[1],(7-r)*l[0]);
  if(B>3000)throw Error("arithmetic guard");
  if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,word]}
  let had=false;
  for(let v=last+1;v<=B;v++)if(!U.includes(v)){
   had=true;
   if(v===missing||v===27-missing){pruned++;continue}
   walk(clip(X,v),v,[...word,v]);
  }
  if(!had)fast++;
 }
 walk(P,0,[]);
}
console.log({counts,maxB,maxAt,fast,pruned,zero});

```

The omitted shell is entirely unconstrained in the five-speed completion; for example its representative can be arbitrarily lifted, or omitted altogether. The proof does not establish the other seven missing-shell choices, nor arbitrary heights for the eight fixed representatives.
