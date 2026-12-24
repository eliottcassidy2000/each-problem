# Transfer 5377–5379: Blocked Hamilton seams and exact switch response

Archive records: [pinned manifest, entries 5377–5379](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5379-L5381).

- S314, metagraph constraint algebra: [cyclic seam carriers and two-arc changes](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/CYCLE_CARRIERS.md). Retain the actual named cut, not the score quotient.
- S315, dyadic pairing: [the exact half-cut fold](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session315_dyadic_pairing_20261113/HALF_CUTS.md). Even a fixed cut needs its full endpoint quadratic form; nonfixed cuts cannot be silently dropped.
- S316, marked hinges and signed repairs: [squarefree port elimination](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SQUAREFREE_PORTS.md). Individual reachability is not simultaneous disjointness. The all-seams factorial is an exact benchmark, not a formula for restricted seam families.

The [abstract-structures atlas](https://github.com/eliottcassidy2000/abstract-structures#readme) asks what data survive gluing. Here the intermediate object is a directed multigraph of named path contacts. A parallel methodological check is [the S23 half-harmonic barcode](https://github.com/eliottcassidy2000/each-problem/commit/7931206d0fa3eca8d51d50c73a1560d72fe53c4b): a connected interval has to fit into *one component*, not into the sum of component lengths. Likewise a one-cycle seam has to connect the actual block graph, not just exhaust its local matching budgets. No arithmetic implication is asserted.

## Exact restricted-seam theorem

Let a fixed family of k>0 vertex-disjoint directed paths cover the board. Give each path start and each path end a block label. For every block i suppose there are d_i>0 starts and d_i ends. Allow every end-to-start seam inside the same block and no others. All ports and paths are named. Make a directed multigraph D: each path gives a distinct arc from its start block to its end block. It has indegree and outdegree d_i at i, including loops. Let a_r be the number of spanning trees directed toward block r, counting distinct parallel arcs separately and taking the empty tree to have count 1.

The number of one-cycle seam closures is

    N(D) = a_r ∏_i (d_i−1)!.

This is zero on disconnected support. A local bijection between ends and starts is exactly a successor bijection between incoming and outgoing named arcs at each block. A single orbit of the induced permutation is exactly a cyclic Euler tour of D. Fix its first arc, with tail r. At each nonroot block, the last departure is an in-tree arc: if its head is not r, that head must still depart later, eliminating any cycle. Conversely, put an in-tree arc last at each nonroot and the named first arc first at r; order all other local exits arbitrarily. The walk taking the next unused exit can only stop at r by balance. At a premature stop, each vertex balances unused in- and out-arcs, r has no unused exits, and every vertex with an unused exit has its tree arc unused. Following such arcs would lead to r, a contradiction. This yields the formula, including the factorial at r because its first arc was fixed. This is the last-exit argument of the [BEST theorem](https://research.tue.nl/en/publications/circuits-and-trees-in-oriented-linear-graphs-3/) applied to the port quotient. One block recovers (k−1)!.

## Sharp extent of the loss from blocking

For connected D the probability of one cycle among uniform local bijections is a_r/∏d_i. Thus it lies between 1/∏d_i and 1/max d_i, both attained for every positive block-size vector. The lower construction is one directed cycle on the blocks with d_i−1 extra loops at i (for one block use d_1 loops). For the upper bound, choose r of maximum degree D_0. A tree is a choice of one arc at each nonroot, so a_r≤∏_(i≠r)d_i. Equality holds iff deleting r leaves no directed cycle, with loops counted as cycles: a cycle there allows a forbidden tuple of last exits, and without one every tuple reaches r. For attainment, use D_0 lanes from r back to r, each visiting other blocks in a common order. Put block i on the first d_i lanes. Empty lanes are root loops. The graph is balanced, connected, and acyclic off r. In particular for b blocks of size two, the same local seams can give *either* 1 or 2^(b−1) full closures on connected support. For b≥2 the upper extremizer in this equal-size case is only the doubled directed b-cycle, up to relabeling: the same equality is required at every possible root, so every directed cycle visits all b vertices. A Hamilton cycle then forces each additional arc to be parallel to its successor arc, since any other arc would shortcut to a proper cycle.

Literal realizability does not require an arbitrary abstract board: use 2k ports, each internal path a distinct start-to-end arc, and require end-to-start arcs for allowed seams. Conflicts arise only if a path starts and ends in the same block, because the reverse arc of a direct path would then be required. To realize *every* quotient in a tournament, including loops, insert a private interior vertex on each internal path; prescribed arcs are now on distinct pairs of vertices. Complete the remaining pairs arbitrarily. The formula counts closures of the specified cover, not all Hamilton cycles or paths in that tournament.

## Exact two-contact switch

Let L=diag(d)-A, where A is the arc-count matrix including loops, and K is L with row and column r removed. By the directed matrix-tree theorem a_r=det K. Exchange the destination block of two named paths, u→v and x→y, retaining the source blocks and all block budgets. The new K is K+ab^T with a=(e_u−e_x) and b=(e_v−e_y), both with the root coordinate removed. Therefore

    N(new)−N(old) = ∏_i(d_i−1)! · b^T adj(K) a.

The rank-one determinant identity holds even if K is singular, so the test detects a switch that reconnects a previously disconnected board. With two size-two blocks, two loops at each block give zero closures. Swapping one loop from each block produces one loop at each and one pair of cross arcs, giving one closure. Swapping the remaining loops produces two cross arcs each way, giving two closures. All three stages have the same number of available seam matchings, namely four. This is a blocked, spanning, one-cycle transfer. For arbitrary forbidden contacts within a block, arbitrary sums over covers, or exact Chan–Pak targets, the theorem supplies no analogous scalar shortcut.

## Exact finite replay

For the size vectors [2], [2,2], [2,2,2], [2,2,2,2], [2,2,2,2,2], [1,2,3], [3,3,3], exhaust all destination vectors for the labeled arcs and all permitted seam bijections. Separately enumerate the chosen outgoing tree arcs. The following JavaScript checks the formula on every board, including disconnected ones.

```js
console.log((function(){
let out=[];
for(const ds of [[2],[2,2],[2,2,2],[2,2,2,2],[2,2,2,2,2],[1,2,3],[3,3,3]]){
 const B=ds.length,K=ds.reduce((a,b)=>a+b), tail=ds.flatMap((d,b)=>Array(d).fill(b));
 const left=ds.slice(),head=Array(K),fact=d=>d<2?1:d*fact(d-1);
 let boards=0,seams=0,min=Infinity,max=0;
 function visit(i){
  if(i<K){for(let b=0;b<B;b++)if(left[b]){head[i]=b;left[b]--;visit(i+1);left[b]++}return}
  boards++;
  let used=Array(K).fill(false),p=Array(K);let count=0;
  function seam(i){if(i<K){for(let j=0;j<K;j++)if(!used[j]&&tail[j]===head[i]){used[j]=true;p[i]=j;seam(i+1);used[j]=false}return}
   seams++;
   let x=p[0],l=1;while(x!==0){x=p[x];l++}if(l===K)count++;
  }seam(0);
  let tau=0, tree=Array(B);
  function arb(b){if(b<B){for(let j=0;j<K;j++)if(tail[j]===b){tree[b]=head[j];arb(b+1)}return}
   for(let j=1;j<B;j++){let x=j,i=0;while(x&&i<B){x=tree[x];i++}if(x)return}tau++;
  }arb(1);
  if(count!==tau*ds.reduce((a,d)=>a*fact(d-1),1))throw Error(ds+" "+head);
  if(count){min=Math.min(min,count);max=Math.max(max,count)}
 }
 visit(0);out.push({ds,boards,seams,min,max});
}return out;
})());
```

Replay totals: 117,757 boards and 4,033,466 seam bijections. On the five size-two blocks the positive extrema are 1 and 16, as in the proof.
