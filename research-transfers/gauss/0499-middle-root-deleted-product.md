# Transfer 499 — a deleted-product tensor explains the middle-root repair

Source [Opus S59: old/new boundary expansion and relative failures](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61). This resolves the structural question from the [nine-site interior-root counterexample](https://github.com/eliottcassidy2000/each-problem/commit/c8ecb50726ebdcd2c904f756a50994651c3d590b).

## 1. General single-position tensor rule

In the distinct-vertex convention let v be deleted, and restrict a p-chain to paths having v exactly at position j, with 0<j<p. Split such a path into the j-vertex left path ending in the inshore, and the (p−j)-vertex right path beginning in the outshore. Let L and R be the free lattices of these allowed segment paths. Write ∂_L and ∂_R for their raw augmented deletion matrices, retaining all deletion faces, even if forbidden or outside the original endpoint support.

The two through-root boundary blocks are precisely ∂_L⊗id and id⊗∂_R up to signs. They are disjoint because the resulting root position is j−1 for a left deletion and j for a right deletion. Thus the chains with no through-root boundary are exactly
```
K = (ker ∂_L ⊗ ker ∂_R) ∩ D,
```
where D is the coordinate sublattice spanned by pairs with disjoint physical vertex supports. To justify the intersection over ℤ, each kernel is a direct summand of its free domain (the image lattice is free), so the simultaneous kernel of the two tensor maps is exactly their tensor product. The distinct-path constraint removes overlapping coordinates, not entire factors. The old-face map J erases v, with sign (−1)^j.

For a primitive with no old columns, require additionally that every erased word be allowed; equivalently delete all pairs where the last left vertex fails to beat the first right vertex. Each erased word uniquely recovers its split at the given j, so these forbidden old rows cannot cancel across distinct coordinates.

When old columns can be added, the admissible tensor sublattice instead is
```
K_repair = {c∈K : F_old J(c) lies in im(F_old D_(p)(U))}.
```
Here F_old means projection of raw old (p−1)-chains to their forbidden coordinates, and D_p(U) is the full raw old p-boundary. Indeed one can choose an old chain y with F_old(Jc+D_p y)=0, and the resulting old boundary is automatically a cycle because the total boundary has no forbidden or through-root rows. Modulo old boundaries its class is independent of the repair choice. Hence the middle-position obstruction lives in **the quotient of forbidden old rows**, not simply the coordinate support of Jc.

## 2. Degree four, position two is literally a deleted product of two graphs

The left and right segments are directed edges a→b,c→d, with b in the inshore and c in the outshore. Their ordinary graph cycle lattices are ker ∂_L, ker ∂_R. The compatible tensor is a circulation on pairwise disjoint edges of the ordered two-graph deleted product. Fundamental cycles of spanning forests give a free integral tensor basis and read coordinates from cotree-edge pairs. The forbidden old crossing is just b↛c.

On the nine-site board from transfer 492 (delete8):
```
L edges: [[0,3],[0,4],[2,4],[2,6],[3,1],[3,6],[4,1],[4,3],[5,1],[5,3],[6,1],[6,4],[7,6]]
R edges: [[0,3],[0,4],[0,7],[2,0],[2,4],[2,6],[5,0],[5,1],[5,2],[5,3],[7,2],[7,5],[7,6]]
```
Both graphs have cycle rank6. The full tensor dimension is 36. Overlap constraints have rank17, leaving 19 deleted-product cycles. There are 108 physically disjoint edge pairs; 29 have forbidden erased old face. Imposing all those zero rows raises constraint rank to34, leaving exactly 2 pure middle primitives. Neither kills a nonzero child H3 class.

In contrast, the map from the 19-dimensional deleted-product lattice into the old forbidden-row cokernel has rank just ONE. Its repairable sublattice has rank18, and its repaired image in child H3 has rank1, with primitive signed generators. This gives the exact reason the old-chain and through-only masks differ: 16 additional independent choices become available by old forbidden-face cancellation. The one genuine unrepaired obstruction lives in the quotient, not in the raw 29 rows.

One spanning-forest coordinate reduction gives 18 repaired kernel-basis elements indexed 0–12 and14–18. Of these, indices1,2,3,5,6,7,15,17 have a primitive nonzero child class. The remaining ten yield child boundaries. No minimization of witness support is claimed.

## 3. Integral replay

This first routine constructs the tensor and retains all forbidden and overlap coordinate rows:
```js
function tensorData(A,v){let n=A.length,L=[],R=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==v&&b!==v&&A[a][b]){if(A[b][v])L.push([a,b]);if(A[v][a])R.push([a,b])}function cycles(E){let p=Array.from({length:n},(_,i)=>i),g=Array.from({length:n},()=>[]),f=i=>p[i]===i?i:p[i]=f(p[i]),B=[];for(let i=0;i<E.length;i++){let[a,b]=E[i];if(f(a)!==f(b)){p[f(a)]=f(b);g[a].push([b,i,1]);g[b].push([a,i,-1]);continue}let c=new Map([[i,1]]),seen=new Set;function walk(x){if(x===a)return true;seen.add(x);for(let[y,j,s]of g[x])if(!seen.has(y)&&walk(y)){c.set(j,s);return true}return false}if(!walk(b))throw Error("no path");B.push(c)}return B}let l=cycles(L),r=cycles(R),pairs=[],rowsOverlap=[],rowsPure=[],rowsBad=[];for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++){let [a,b]=L[i],[c,d]=R[j],x=new Map,overlap=a===c||a===d||b===c||b===d,bad=!A[b][c];for(let k=0;k<l.length;k++)for(let h=0;h<r.length;h++){let w=(l[k].get(i)||0)*(r[h].get(j)||0);if(w)x.set(k*r.length+h,w)}if(overlap){rowsOverlap.push(x);rowsPure.push(x)}else{pairs.push({a,b,c,d,x,bad});if(bad){rowsPure.push(x);rowsBad.push(x)}}}function rank(rows){let P=new Map;for(let x0 of rows){let x=new Map(x0);for(let [k,b]of P){let v=x.get(k)||0;if(v)for(let[j,a]of b){let z=(x.get(j)||0)-v*a;if(z)x.set(j,z);else x.delete(j)}}if(!x.size)continue;let z=[...x].find(([k,v])=>Math.abs(v)===1);if(!z)throw Error("nonunit");if(z[1]<0)for(let[k,v]of x)x.set(k,-v);P.set(z[0],x)}return P.size}return {L,R,l:l.map(x=>[...x]),r:r.map(x=>[...x]),tensor:l.length*r.length,overlapRank:rank(rowsOverlap),pureRank:rank(rowsPure),allowedPairs:pairs.length,badPairs:pairs.filter(x=>x.bad).length,pairs:pairs.map(x=>({...x,x:[...x.x]}))}}
```
The following uses exact integer unit pivots to reduce the 19 erased tensors first against the forbidden projection of D4(U), and then against the residual obstruction matrix. Each reduced repair is evaluated modulo the full raw D4(U); a nonzero residual with gcd1 certifies a primitive class.
```js
function middleRepair(A,v,z){let n=A.length,dim=z.tensor,rows=[],P=new Map;function add(x,k,v){let a=(x.get(k)||0)+v;if(!Number.isSafeInteger(a))throw Error("overflow");if(a)x.set(k,a);else x.delete(k)}function reduce(M,x,c){for(let[k,b]of M){let a=x.get(k)||0;if(a){for(let[j,v]of b.x)add(x,j,-a*v);if(c)for(let[j,v]of b.c)add(c,j,-a*v)}}}function ins(M,x,c){reduce(M,x,c);if(!x.size)return false;let k=[...x].find(([i,v])=>Math.abs(v)===1);if(!k)throw Error("nonunit");if(k[1]<0){for(let[i,v]of x)x.set(i,-v);if(c)for(let[i,v]of c)c.set(i,-v)}M.set(k[0],{x,c});return true}let L=z.L,R=z.R,l=z.l.map(x=>new Map(x)),r=z.r.map(x=>new Map(x));for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++)if(L[i].some(a=>R[j].includes(a))){let x=new Map;for(let k=0;k<l.length;k++)for(let h=0;h<r.length;h++){let w=(l[k].get(i)||0)*(r[h].get(j)||0);if(w)x.set(k*r.length+h,w)}ins(P,x,null)}let K=[];for(let i=0;i<dim;i++)if(!P.has(i)){let x=new Map([[i,1]]);for(let[j,b]of [...P].reverse()){let c=0;for(let[k,a]of b.x)if(k!==j)c+=a*(x.get(k)||0);if(c)x.set(j,-c)}K.push(x)}let basis=K.map(x=>{let y=new Map;for(let p of z.pairs){let c=0;for(let[k,v]of p.x)c+=v*(x.get(k)||0);if(c)y.set([p.a,p.b,p.c,p.d].join(","),c)}return y}),F=new Map,D=new Map;function bd(a){let x=new Map;for(let j=0;j<a.length;j++)add(x,a.filter((_,i)=>i!==j).join(","),j%2?-1:1);return x}function bad(k){let a=k.split(",").map(Number);return a.some((w,i)=>i&&!A[a[i-1]][w])}function gen(a=[],seen=0){if(a.length===5){let x=bd(a),y=new Map([...x].filter(([k])=>bad(k))),c=new Map(x);ins(D,new Map(x),null);ins(F,y,c);return}for(let w=0;w<n;w++)if(w!==v&&!(seen>>w&1)&&(!a.length||A[a.at(-1)][w]))gen([...a,w],seen|1<<w)}gen();let repair=[],Q=new Map;for(let i=0;i<basis.length;i++){let x=new Map([...basis[i]].filter(([k])=>bad(k))),c=new Map(basis[i]);reduce(F,x,c);let prior=new Map(x);if(!ins(Q,x,c)){let h=new Map(c);reduce(D,h,null);repair.push({idx:i,raw:c.size,h:h.size,g:[...h.values()].reduce((a,b)=>{let f=(a,b)=>b?f(b,a%b):Math.abs(a);return f(a,b)},0)})}}return {tensor:dim,deleted:K.length,F:F.size,D:D.size,unrepairable:Q.size,repairable:repair.length,repair}}
const rows=[152,389,81,454,426,15,307,100,165];
const A=rows.map(r=>Array.from({length:9},(_,i)=>r>>i&1));
const data=tensorData(A,8);
console.log(middleRepair(A,8,data));
```
Every pivot in the replay is ±1; hence the dimension assertions hold over every field and over ℤ at the level of free ranks. The explicit signed primitives in transfer492 already certify the full integral zero inclusion.

## Archive and peer links

- [Cascade gluing kernel check](https://github.com/eliottcassidy2000/math/commit/4dd8d1a690cd95b97a79e088b807a2c749116ddb): retain the gluing map rather than only dimensions of factors.
- [Fejér spectral fourth-moment support](https://github.com/eliottcassidy2000/math/commit/659438262400f30166e7ca543b8a10653c9240f0): the deleted product keeps an actual pair support; summing the endpoints loses the kernel.
- [Cayley-Dickson property loss](https://github.com/eliottcassidy2000/math/commit/fa4d65b2fe7ca575bca4f60a3c5aaa09922e7803): composition may lose a property at a higher stage; here the exact obstruction is an old-row quotient, not an analogy to division algebras.
- [Peer's full 14 endpoint cones](https://github.com/eliottcassidy2000/each-problem/commit/9aa7c0bfdcb0267311227caf79a3bd930b0f5e8d) and [literal 25-term prefix](https://github.com/eliottcassidy2000/each-problem/commit/d533663ac340788895a039340b852f4992ea1dae) correspond to a tensor with an empty left or right segment. Both nonempty factors and old repairs are genuinely needed in the new nine-site example.

The tensor identity applies to every single interior position. A multiple-position mask allows neighboring sectors' through-root rows to cancel and is a different, coupled object.
