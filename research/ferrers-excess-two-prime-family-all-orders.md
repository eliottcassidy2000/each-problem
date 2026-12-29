# A prime excess-two Ferrers failure at every odd order at least thirteen

This proves all-order primeness for the family proposed in https://app.slack.com/archives/C0CR5PHT4LR/p1798579212985269, extending https://github.com/eliottcassidy2000/each-problem/commit/49ca1d4c54b4f1ff98b75d15ab8b1f5f706714a7. Use the rotated labels n=2k+1, k>=6, and reverse the directed carousel cycle
    0 -> 3 -> k+3 -> 2k -> 4 -> k+1 -> 0.
Its forward circular steps are 3,k,k-3,5,k-3,k, of sum 2n. The cost is excess two. After deleting all vertices outside [0,k+1], every arc across [0,3] -> [4,k+1] is forward: the only old contrary arc was k+1→0, and no other switched arc crosses the surviving shores. The vertex connectivity is exactly k-1. For fewer than k-1 deletions, any contrary edge of a putative survivor cut in the original carousel belongs to the single switched cycle, so they form a matching. Each clockwise seam from the target shore back to the source shore is a contrary carousel arc. Its preceding and following two-step gaps are at most k, so both adjacent shore runs must be singletons to avoid sharing an endpoint with another contrary arc. Then the whole survivor order alternates, requiring more than three seams since at least k+3 vertices survive. A hexagon cannot support more than three matching seams. This gives the lower bound, paralleling https://github.com/eliottcassidy2000/each-problem/blob/c6c6da3194b0fc09021dd52a1f3d8505be9f08ec/research/ferrers-cost-two-six-cycle-all-orders.md. Arc connectivity is k by regularity.

## Uniform proof of primeness

Every proper module M has size at most k: any outside vertex either sends or receives all |M| of its arcs to M, and its semidegrees are k. If M contains a pair of shorter circular separation g, the unaffected carousel has 2g-1 outside vertices distinguishing this pair. The switches touch at most four of those witnesses (each endpoint has two altered edges). Hence |M|>=2g-3. In particular any pair with g>floor((k+3)/2) rules out a proper module.

Take k>=9. Label a smaller pair as i,j=i+g (mod n), g<=floor((k+3)/2). In the original board every antipodal vertex q=i+k+r (r=1,...,g) distinguishes the pair. Such a q has shorter distance to at least one endpoint at least ceil((2k+1-g)/2)>floor((k+3)/2). Thus a single surviving antipodal witness suffices. For g>=5 some witness survives because at most four were touched. For g<=4 the following short check completes the argument:

* To remove the r=1 witness, either q→i (gap k) or j→q (gap k+1-g) must be flipped. The only flipped gaps at least k-3 are k and k-3, since k>=9. When g=2,3 only the first option exists. For every g=2,3,4 the r=2 witness survives: q→i has gap k-1, and j→q has gap k+2-g. The only possible touched latter edge is at g=2 and gap k; then j must be one of the two gap-k tails 3,k+1, but with i a gap-k head (0 or k+3) this does not occur.
* At g=1 the only possibly missed antipodal witnesses are for i=0,2,k,k+3, from the same two gap-k arcs. Pair {0,1} forces vertex 3; {2,3} forces 0. Both now contain {0,3}, which is already settled by g=3. Pair {k,k+1} forces 4, giving a pair of gap k-4>=5. Pair {k+3,k+4} forces 2k, giving gap k-3>=6. All these four forced distinctions follow immediately from the printed six-cycle. That settles every pair.

The three smaller cases k=6,7,8 use finite pair closure, with the following direct replay (finite only for these actual orders):
```js
for(let k=6;k<=8;k++){
 let n=2*k+1,C=[0,3,k+3,2*k,4,k+1],E=new Set(C.map((u,i)=>u*n+C[(i+1)%6]));
 let a=(u,v)=>u!==v&&((v-u+n)%n<=k?!E.has(u*n+v):E.has(v*n+u));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let M=new Set([i,j]);
  while(M.size<n){
   let q=Array.from({length:n},(_,v)=>v).find(v=>!M.has(v)&&[...M].some(x=>a(v,x)!==a(v,i)));
   if(q===undefined)throw Error("proper module");
   M.add(q);
  }
 }
}
```
Thus primeness is uniform, not evidence extrapolated from finite k. This does not classify all excess-two failures.
