# Merged bucket parity is supported only on self-converse classes

Transfer 1526 — the primary chronological pointer [S5](https://github.com/eliottcassidy2000/math/commit/33bde01e2c7ac542899957e4ded83701687a19bb) only resets session state. The substantive same-session record is recovered from [THM-345, pinned by session name](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-345-merged-bucket-parity.md), [the broadcast](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/archive/MSG-783-from-kind-pasteur-2026-05-29-kind-pasteur-2026-05-29-s5-fo.md) and [the reflection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/merged-tiling-bucket-constraints.md). We sharpen row-outflow parity to entrywise support and derive the exact all-waggly rank.

## 1. Reflection support, all orders
Fix the same descending Hamilton path and tiling cube X=F₂^m, m=binom(n−1,2). Reverse vertex labels along the path and take tournament converse. This preserves the base path and its default direction on every tile, inducing the coordinate reflection ρ:(i,j)↦(n−1−j,n−1−i) on nonconsecutive pairs. Under the merged tournament quotient T, T(ρx)=T(x); under the even-graph quotient E, the action is just vertex reversal, so E(ρx)=E(x). The paired quotient J=(T,E) also has this invariance.

For any reflection-invariant quotient Q, the ordered layer transport
```
W_d(a,b) = #{(x,y):Q(x)=a,Q(y)=b,dist(x,y)=d}
```
has an involution (x,y)↦(ρx,ρy) preserving both entries. Modulo two, all nonfixed orbits cancel. Thus **the entire parity matrix equals the matrix computed on reflection-fixed tilings only**, using their original physical Hamming distances. A reflected tiling is fixed precisely when its tournament is reversed by the label reflection; it therefore lies in a self-converse merged class. Conversely every self-converse merged class has odd fiber size by THM-345, and the involution on that fiber has an odd number of fixed tilings. Hence the reflected labels in T are exactly the self-converse classes.

This proves the stronger entrywise claim:
```
W_d(a,b)=0 mod2 whenever either merged class is not self-converse, for EVERY d.
```
The archive's row-outflow condition for non-self-converse buckets only promised an even total; this proves every individual transport entry is even. Here self-converse does not mean strongly connected.

Let f=floor((n−1)/2) be the number of reflection-fixed tile coordinates (symmetric nonconsecutive endpoint pairs). The induced involution on m coordinates has q=(m+f)/2 orbits, so the fixed subcube has 2^q states. Each nonfixed coordinate pair contributes two to physical distance, each fixed coordinate contributes one. In particular the parity-layer computation is now a weighted Hamming computation of dimension q roughly m/2. The result also applies to any mask family invariant under reflection: paired masks have exactly equal quotient matrices and cancel modulo two, and only invariant masks on fixed tilings remain.

## 2. Exact total waggly parity rank for any partition
For any finite quotient of an even-size cube, let s be the indicator of odd-sized fibers. The all-waggly ordered matrix (sum of all positive distance layers) is B_a B_b for a≠b and B_a(B_a−1) for a=b. Over F₂,
```
W_all = s sᵀ + diag(s).
```
The number k of odd fibers is even, because the total cube size is even. On their support this is J_k+I_k, invertible since J_k²=k J_k=0 over F₂. Hence rank(W_all)=k exactly, no equitability or independence assumption. In the merged tournament case k counts self-converse classes; in the even-graph case it is the [Sylow boundary cardinality formula](https://github.com/eliottcassidy2000/each-problem/commit/26ff4507296f53ee3f54a77484fd0b727423088e). This total-layer identity does not imply any individual layer has full rank on the supported classes.

## 3. Complete n=7 layers, exact restricted replay
At n7 m=15,f=3,q=9. Instead of 32,768 tilings, use exactly 512 reflected tilings. The earlier [joint-orbit table](https://github.com/eliottcassidy2000/each-problem/commit/31cace889c4b34c981efbf9c8e118dcbf295c676) supplies their actual T,E labels. Result:
```
{"numFixed":512,"fixedPositions":3,"T":{"fixedClasses":88,"odd":88,"ranks":[88,72,72,88,88,80,80,88,88,76,76,88,88,80,80],"all":88},"E":{"fixedClasses":48,"odd":16,"ranks":[24,16,24,24,16,24,16,16,24,16,24,24,16,24,16],"all":16},"J":{"fixedClasses":461,"odd":416,"ranks":[426,440,456,458,456,454,454,454,454,458,460,452,446,428,420],"all":416}}
```
Only 88 of all 272 merged classes can contribute to any parity layer; exactly 88 do appear in the fixed set. Even graphs: 48 of 54 occur in the fixed set, but only 16 have odd bucket size. Joint labels show significant additional rank: 461 support classes and 416 odd classes, with some individual layer ranks exceeding total-waggly rank. This is an exact signed-field distinction, not an implication of the bulk synchronization fractions. 

Replay of parity localization (T,E are exact class arrays in source tiling order, and tiles=[(lo,hi),...] as in transfer 1522):
```js
const id=new Map(tiles.map((p,i)=>[p.join(","),i]));
const r=tiles.map(([a,b])=>id.get([n-1-b,n-1-a].join(",")));
const fixed=[];
for(let x=0;x<1<<m;x++)if(r.every((j,i)=>(x>>i&1)===(x>>j&1)))fixed.push(x);
const pop=x=>x.toString(2).replace(/0/g,"").length;
function rank(rr){
  let B=new Map;
  for(let z of rr)while(z){
    let k=z.toString(2).length-1;
    if(B.has(k))z^=B.get(k);else{B.set(k,z);break}
  }return B.size
}
function compute(Q){
 const keys=[...new Set(fixed.map(Q))],idx=new Map(keys.map((k,i)=>[k,i]));
 const a=fixed.map(x=>idx.get(Q(x))),K=keys.length;
 const rows=Array.from({length:m+1},()=>Array(K).fill(0n));
 for(let i=0;i<fixed.length;i++)for(let j=i+1;j<fixed.length;j++){
   let p=a[i],q=a[j];if(p===q)continue;
   let d=pop(fixed[i]^fixed[j]);rows[d][p]^=1n<<BigInt(q);rows[d][q]^=1n<<BigInt(p);
 }
 let all=Array(K).fill(0n);
 for(let d=1;d<=m;d++)for(let i=0;i<K;i++)all[i]^=rows[d][i];
 return {ranks:rows.slice(1).map(rank),all:rank(all)}
}
```
Rows diagonal excluded because ordered within-bucket pairs occur twice. This is an exact computation of integer parity and GF₂ elimination on the orbit-localized carrier. Source THM-345 and THM-346 give the row/column constraints; the same-session broadcast identifies the mathematical work hidden by the reset commit; the [reflection-localized even-graph endpoint transfer](https://github.com/eliottcassidy2000/each-problem/commit/26ff4507296f53ee3f54a77484fd0b727423088e) gives a complementary leaf-removal version. No Lean formalization or general Chan-Pak claim.
