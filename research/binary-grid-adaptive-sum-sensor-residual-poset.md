# The cross-grid rank tariff survives adaptive binary reads

2026-12-26. The [rational block-sum rank tariff](https://github.com/eliottcassidy2000/each-problem/commit/70a7ad85c5da82d6eca13e145fd52976df5b4fef) gives K²−gcd(M,K)² for arbitrary linear reads. Here the image is **binary**, already observed at M×M, and each new query adaptively chooses one exact K×K target block sum. In the worst case the same number is necessary and sufficient, including on the minimally aligned pixel grid. This is not a lower bound for arbitrary binary encodings or arbitrary weighted linear reads.

## Exact certificate for an individual image

This part applies to arbitrary finite partitions P,Q of the same pixel set. Fix a binary image. In the overlap bipartite graph, direct an arc Q→P if the intersection contains a 1, and P→Q if it contains a 0; both arcs may be present. Then a query set determines the full target vector for this image **iff no distinct unqueried targets are connected by a directed path in either direction**.

For a path from one unqueried target to another, choose it simple. Remove a 1 on each target→source arc and add a 1 on each source→target arc. Each change can be made at an actual pixel of the named intersection. Source totals and all intermediate target totals are preserved, and the endpoints trade a unit. Conversely, if another image has the same measured data but different target totals, take net differences on each intersection. They define a nonnegative integral flow on these residual arcs, with zero divergence at source and queried vertices. Removing cycles leaves a path between two unqueried targets of nonzero divergence. This gives both directions, with no relaxed real-valued trade.

Contract strongly connected components and partially order those containing targets by reachability (paths may pass through source-only components). The unqueried targets can contain at most one per component and their components must be incomparable. Conversely any such choice works. The optimal image-specific target certificate size is therefore |Q| minus the width of this residual poset. Choosing the certificate after seeing the image is not itself an adaptive algorithm.

## Square aligned grids: matching adaptive lower bound

Use an N×N binary image with N a multiple of lcm(M,K). Let g=gcd(M,K). Upper bound: each common-grid square has known total, so leave exactly one target block there unread and recover it by subtraction.

If N/K≥2, run a proposed adaptive strategy on the ordinary checkerboard. A horizontal boundary between adjacent target blocks inside a common-grid square is **not** a source boundary: the adjacent columns immediately to its left/right lie in the same source column. In each pixel row through that target row, the neighboring pixels differ, yielding a directed two-arc transfer through the source block of that row. In two successive such rows the directions are opposite. Therefore the adjacent targets lie in one residual strongly connected component. The vertical case exchanges rows with columns. All target blocks within one common-grid square are mutually reachable, and nothing crosses to another square. On the checkerboard transcript an adaptive algorithm must read all but at most one in each square, since any unseen pair has a literal, transcript-preserving binary alternative. This proves the bound.

The remaining case N/K=1 means the target cells are singleton pixels and M divides K. Each old block contains q=(K/M)² singletons and set its known sum to floor(q/2). Independently in each block, answer new queries so that at least one 0 and one 1 remain among its unread pixels as long as at least two are unread; this is always possible (until the last two, return any color with at least two remaining). Both completions are valid, so q−1 queries per old block are necessary in the worst case. If q=1 nothing is needed. Coarsening K|M also needs no new reads, consistent with the formula.

This proves, for example, that even adaptive target sums on a binary 12×12 image cannot reduce the 6×6→4×4 worst-case budget below 12. Far easier images may have certificate size zero: an all-zero image is already determined by the old sums.

## Exact replay and archive context

The replay checks 131,072 (image, query mask) cases on 64 finite pairs of arbitrary partitions against the complete raw binary reading fibers.

```js
const check=()=>{let seed=91,ck=0;const gen=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)%3;
for(let z=0;z<64;z++){const u=Array.from({length:8},gen),v=Array.from({length:8},gen),S=[];
for(let b=0;b<256;b++){const x=[0,0,0],y=[0,0,0],G=Array.from({length:6},()=>[]);
for(let i=0;i<8;i++){const a=u[i],c=v[i],bit=(b>>i)&1;x[a]+=bit;y[c]+=bit;G[bit?3+c:a].push(bit?a:3+c)}
for(let i=0;i<6;i++){const R=new Set(G[i]);for(const j of R)for(const w of G[j])R.add(w);G[i]=[...R]}
S.push({x:x.join(),y,G});}
for(let mask=0;mask<8;mask++){const bins=new Map,obs=y=>y.filter((_,i)=>(mask>>i)&1).join();
for(const {x,y} of S){const k=x+";"+obs(y), val=y.join(),old=bins.get(k);if(old===undefined)bins.set(k,val);else if(old!==val)bins.set(k,null);}
for(const {x,y,G} of S){const amb=G.slice(3).some((row,i)=>!((mask>>i)&1)&&row.some(j=>j>=3&&j-3!==i&&!((mask>>(j-3))&1)));
if(amb!==(bins.get(x+";"+obs(y))===null))throw Error("residual");ck++}}
}return ck};
console.log(check());
```

Three archive lenses: [checkerboard erosion transport](https://github.com/eliottcassidy2000/math/commit/591ffbbdbb59de2f103b71373000aac40358910d) suggests using a literal alternating-color witness on each seam; [frozen-link alternating paths](https://github.com/eliottcassidy2000/math/commit/aa3151411acabecb949b198f1401a3e7d6caf36d) separate a short movable witness from scalar counts; [CRT unit discrepancy](https://github.com/eliottcassidy2000/math/commit/8d298138558c042de3143199042372e8d9da2fae) distinguishes a full carrier from the smaller statistic that actually controls the loss. The remaining sidecar question is compression of arbitrary encoded queries, rather than querying target cells directly.
