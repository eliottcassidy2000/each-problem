# Cost-optimal X2 atom witnesses and two positive tournament-port destructors

Source: [SFBasis.lean](https://github.com/sigilante/lean-ski/blob/master/Ski/SFBasis.lean), full file read, and [SFReify.lean](https://github.com/sigilante/lean-ski/blob/master/Ski/SFReify.lean), actual syntax and SFStep constructors. This is an independent executable finite replay, not a Lean kernel check. The other user link [Mghirbi–Douglas, strong Atiyah conjecture for graphs of groups, §1.2](https://arxiv.org/html/2612.50377v1#S1.SS2) is a different article; its projection rank minimum motivates the finite seam construction below, not an SF theorem.

## I. Minimum expanded atom witnesses

Write X=S F, A=X X, B=A X, with application left-associated. The source's eF2=A B B uses eight X copies and its seven-step derivation is reproduced by literal reductions. Its eS2 uses 33 copies and four separate F extractions plus two factors, for 30 steps. A much smaller certificate is A (B B) A (ten X copies). Its ten single reductions are

1. A (B B) A
2. F (B B) (X (B B)) A
3. F ((F X A) B) (X (B B)) A
4. F (B S F) (X (B B)) A
5. F (F X A S F) (X (B B)) A
6. F (S S F F) (X (B B)) A
7. F (X (F F)) (X (B B)) A
8. B (F F)
9. F X A (F F)
10. F F S F
11. S

Every F_comp redex matches exactly a head-arity one or two factorable application, including ones whose arguments need not be normal. The ten-step path is also a shortest path for this particular ten-copy witness (76 visited states through the first S). It is not asserted step-optimal over all expressions.

The exact lower bound on copy count follows from finite closure enumeration: enumerate all full binary trees with n occurrences of X, then breadth-first enumerate every reachable one-step reduct, not just normal-order reductions. The closure is finite for n=1..9, with distinct reachable term counts respectively 1,1,3,12,52,238,1248,8159,83603. F absent below 8, present at 8 with first distance 7; S absent through 9. Hence the minimal expanded witness for F has 16 primitive leaves, for S 20. By confluence and atom normality, the same bounds hold for convertibility to these atoms. Replacing each target leaf by the associated witness, then using contextual reductions, gives ≤20s+16f leaves, ≤10s+7f steps for a target with s S and f F leaves. Minimal generator is still only two leaves. This improves the source's explicit compiler; no global minimum-step claim.

## II. A genuinely two-valued strong Hamilton parity read

Fix input arcs 01 and 12 on five sites, with bit 1 meaning forward. Fix all other arcs by out-neighbor masks [24,17,3,6,12] with the two input edges omitted. For four input choices 00,10,01,11, respectively the complete masks are
[24,17,3,6,12], [26,16,3,6,12], [24,21,1,6,12], [26,20,1,6,12].
They are all strong, with H=(15,13,13,15). Thus the numerical output is itself exactly the parity of the two physical input arcs, without a third value or averaging. There are exactly four such fixed completions on five sites, all strong, and none on three or four sites (exhaust other arcs). A line-graph spanning tree on the M=binom(n,2) edge labels then gives M-1 marked parity reads determining all orientations up to simultaneous reversal. This is a deterministic destructor on an actual pair of copied arcs, not an operation on a single H(T). Other gadgets may encode more than one input bit if the two-value requirement is dropped. No claim concerning general Chan–Pak realization.

## III. A positive finite edge-rank lift

Let X,Y be matrices across n named intermediate ports, with entries in a field containing two distinct nonzero elements (positive 1,2 over Q). Matroid intersection and Cauchy–Binet identify k=min_I(rank X_I + rank Y_(I^c)) with maximum size of a common independent column/row set and with generic rank of X diag(t_i) Y over the rational function field in independent t_i. With weights 1 on a common k-set I and 0 outside, the product X_I Y_I has rank k; choose a nonzero k-minor. Insert each excluded port separately, changing its weight from 0 to either 1 or 2. The selected minor is affine in that weight (rank-one update) and nonzero at 0; at least one of 1,2 keeps it nonzero. Two ordinary determinant reads per missing port suffice. The final product has rank k by the generic upper bound. For k=0 no test needed. In a directed two-step tournament seam with X,Y incidence matrices between three shores, duplicate port i precisely if its weight is 2, giving both copies identical external arcs and any internal orientation. The unweighted physical transfer then equals the restored product. This uses ≤n-k extra vertices and needs no formal indeterminates, signed cancellation, or nonpositive multiplicities in the resulting graph. It only protects the corresponding transfer, not all Hamilton data. This is not an application of the infinite-group Atiyah result.

## Replay of exact copy minima and five-site Hamilton gadget

```js
const nodes=[null,null],idx=new Map;
const app=(l,r)=>{let k=l+","+r;if(idx.has(k))return idx.get(k);let i=nodes.length;idx.set(k,i);nodes.push([l,r]);return i;};
const S=0,F=1,X=app(S,F),A=app(X,X),B=app(A,X),memo=new Map();
function arity(x){let k=0;while(x>1){x=nodes[x][0];k++}return k}
function reductions(x){if(memo.has(x))return memo.get(x);if(x<2)return [];const [l,r]=nodes[x];let R=[];if(l>1){let [ll,y]=nodes[l];if(ll>1){let [h,a]=nodes[ll];if(h===S)R.push(app(app(a,r),app(y,r)));else if(h===F){if(a<2)R.push(y);else if(arity(a)<=2)R.push(app(app(r,nodes[a][0]),nodes[a][1]));}}}for(let a of reductions(l))R.push(app(a,r));for(let b of reductions(r))R.push(app(l,b));R=[...new Set(R)];memo.set(x,R);return R}
function bfs(initial,closure=true){let layer=new Set(initial),visited=new Set(initial),answer=[null,null],d=0;while(layer.size){for(let g of [S,F])if(layer.has(g)&&answer[g]===null)answer[g]=d;if(!closure&&answer[0]!==null)break;let next=new Set;for(let t of layer)for(let u of reductions(t))if(!visited.has(u)){visited.add(u);next.add(u)}layer=next;d++}return {total:visited.size,answer};}
const trees=[[],[X]];
for(let n=1;n<=9;n++){if(n>1){let list=[];for(let i=1;i<n;i++)for(let l of trees[i])for(let r of trees[n-i])list.push(app(l,r));trees.push(list);}console.log(n,bfs(trees[n]));}
console.log(bfs([app(app(A,app(B,B)),A)],false)); // S at 10
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(x=>[v,...x]))}
for(let n of [3,4,5]) {let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let vars=[E.findIndex(([u,v])=>u===0&&v===1),E.findIndex(([u,v])=>u===1&&v===2)],fix=E.map((_,i)=>i).filter(i=>!vars.includes(i)),P=perms(Array.from({length:n},(_,i)=>i)),hits=0,good=0;for(let mask=0;mask<1<<fix.length;mask++){let base=0;fix.forEach((k,j)=>{if(mask>>j&1)base|=1<<k});let hs=[],strong=true;for(let s=0;s<4;s++){let M=base;vars.forEach((k,j)=>{if(s>>j&1)M|=1<<k});let rows=Array(n).fill(0);E.forEach(([u,v],i)=>M>>i&1?rows[u]|=1<<v:rows[v]|=1<<u);let R=rows.map((x,i)=>x|1<<i);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(R[i]>>k&1)R[i]|=R[k];strong&&=R.every(x=>x===(1<<n)-1);hs.push(P.filter(p=>p.slice(1).every((v,i)=>rows[p[i]]>>v&1)).length);}if(hs[0]===hs[3]&&hs[1]===hs[2]&&hs[0]!==hs[1]){hits++;if(strong)good++;}}console.log(n,hits,good);}
// 3:0,0; 4:0,0; 5:4,4.
```

Three different levels: an optimal expanded SF extractor; a named two-bit Hamilton parity gadget; and a positive rank-preserving port expansion. None supplies an unmarked arithmetic inverse to H(T) or proves the actual infinite prognostic conjecture.
