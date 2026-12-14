# Erdős #600: sharp one-page comparison on four fibers

The [four-fiber two-page mask](https://github.com/eliottcassidy2000/math/blob/422b14b35bff1732fb857782b1f8b9ba5a1c1f0d/research/erdos600_four_fiber_unique_two_page_mask_36_20261214.md) reaches 36 edges and compared it with an explicit one-page mask of 24. The actual **one-page optimum is 27**, unique up to relabeling, so the optimal local ratio is **4/3**, not 3/2. This is a template comparison at fixed fiber size and does not resolve the unrestricted extremal gap.

## Upper bound without enumeration

Require each retained edge in a 4+4+4 tripartite graph to lie in exactly one triangle. Every triangle supplies one edge per pair block, and the triangles partition the edges. Thus each block has the same number M of edges. For a vertex a on the first shore, its two neighbor sets in the other shores have the same cardinality k: the edges in their k-by-k rectangle must form a perfect matching, since each spoke has exactly one page. Therefore the rectangle contains k(k−1) nonedges.

If M≥11, each block has at most five nonedges, so k≤2 for every a, and M≤8, contradiction. If M=10, there are six nonedges and k≤3. The four k-values sum to ten, so at least two vertices have k=3. Each of those 3-by-3 rectangles contains all six missing entries in the opposite block. Every row and column of the rectangle contains a missing entry, so the six nonedges uniquely determine the rectangle. The two vertices therefore repeat its three retained edges as pages, again impossible. Thus M≤9.

## A direct uniqueness proof

At M=9 there are seven nonedges in each pair block. Every vertex has split degree at most three. On any shore there cannot be two split-degree-three vertices: their 3-by-3 rectangles must each contain six missing entries, so those two sets of omissions would have to share at least five entries. If the rectangles differ, they share at most four omissions: changing only the row set leaves at most two common rows, with two omissions per row, and likewise for changing only the column set; changing both leaves at most a 2-by-2 intersection. If the rectangles are equal, they repeat pages. So each shore has exactly one split-degree-three vertex and three of split degree two, since the split degrees sum to nine.

Use that unique vertex on A to label its 3-by-3 rectangle in B,C as a diagonal matching. Name the outside sites b*,c*. The other three B–C edges must include at least two at each of b* and c* (each site has degree two or three towards the other shore). Hence the three edges are exactly b*c*, b*c_i, b_jc*. The degree-two A rectangles each pair edges of this B–C graph. The central edge b*c* can pair with neither spoke, so it pairs with a diagonal edge k. That rectangle is induced only if k differs from i and j. The two spokes cannot be paired to one another: their rectangle would contain the extra central edge. So each spoke must pair with one of the two remaining diagonal edges. A spoke b*c_i cannot pair with diagonal i since they share a column, and similarly b_jc* cannot pair with diagonal j. If i=j, the diagonal at i could therefore not be paired at all. Thus i≠j, k is the third index, and the two remaining pairs are forced. Permuting the three matched indices takes every optimum to the same graph. This removes the need for the finite replay in the rigidity assertion.

## Explicit optimum and independent finite replay

Number positions on the B,C shores 0,1,2,3. The B–C rows are the sets {1,2,3}, {0,3}, {0,2}, {0,1}. For the four A vertices choose the following pairs of neighborhoods:

- ({0,1},{0,1})
- ({0,3},{0,2})
- ({0,2},{0,3})
- ({1,2,3},{1,2,3})

Their induced matching rectangles partition all nine B–C edges. This realizes 27 edges, compared with 36 for the two-page optimum.

The replay considers all masks with weight at least 8, generates their induced matching rectangles, and recursively partitions the edge mask into at most four of them, selecting the smallest remaining edge at every step. A zero-neighbor vertex contributes an empty rectangle, restored by padding before canonicalization. Independently permute the B,C labels and sort the A neighborhoods. The 192 optimal decompositions (counting labeled B,C, unlabelled A) have one canonical code. Every graph is counted because its four rows give exactly such a decomposition, and every decomposition builds a legal graph. The replay independently reconfirms the direct uniqueness and upper-bound proofs.

```js
function replay() {
const pop=Array.from({length:65536},(_,i)=>i.toString(2).replaceAll('0','').length);
let opt=0,ex,profiles={}, types={}, optima=[];const perm=(A)=>A.length?A.flatMap((x,i)=>perm(A.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]];const P=perm([0,1,2,3]);function canonical(M,R){let best=Infinity;for(const pb of P)for(const pc of P){let w=0;let image=(x,p)=>p.reduce((s,k,i)=>s|((x>>k&1)<<i),0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)w|=(M>>(4*pb[i]+pc[j])&1)<<(4*i+j);const a=R.map(([b,c])=>image(b,pb)*16+image(c,pc)).sort((x,y)=>x-y);for(let i=a.length;i<4;i++)a.unshift(0);let code=w;for(let x of a)code=256*code+x;best=Math.min(best,code);}return best;}for(let M=0;M<65536;M++){const wt=pop[M];if(wt<8)continue;let L=[];for(let a=1;a<16;a++)for(let b=1;b<16;b++){if(pop[a]!==pop[b])continue;let rows=0,cols=0,e=0,n=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((a>>i&b>>j&1)&&(M>>(4*i+j)&1)){rows|=1<<i;cols|=1<<j;e|=1<<(4*i+j);n++;}if(n===pop[a]&&rows===a&&cols===b)L.push([e,a,b]);}function pack(mask,k,sm,st,R){if(!mask){if(sm>wt||st>wt)return;let score=wt+sm+st;if(score===27){let code=canonical(M,R);types[code]=(types[code]||0)+1;optima.push([M,R]);}if(score>opt){opt=score;ex=[M,...R];}profiles[[wt,sm,st].sort().join()]??=0;profiles[[wt,sm,st].sort().join()]++;return;}if(k===0)return;let e=mask&-mask;for(const [w,a,b] of L)if((w&e)&&((w&mask)===w))pack(mask^w,k-1,sm+pop[a],st+pop[b],[...R,[a,b]]);}pack(M,4,0,0,[]);}return {opt,ex,profiles,types};
}
const a=replay();
if(a.opt!==27 || Object.keys(a.types).length!==1 || Object.values(a.types)[0]!==192)
 throw Error("four-fiber rigidity failed");
```

For an n-vertex cap-one base with m edges, assigning this one-page mask independently to every base triangle gives 4n vertices and 9m edges. Assigning the two-page mask gives 12m edges at that same order. In particular the 27-line base lifts to 1,215 and 1,620 edges on 108 vertices. Neither construction compares unrestricted F₁ and F₂ at that order.
