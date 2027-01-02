# Exact interval Hunter bound, and the circular cut-rank tariff

Transfer 2526 (actual index 2262/raw 2265), [KPS June 22 S31c](https://github.com/eliottcassidy2000/math/commit/aa36d6091828f68aaafdf6819578064628d9ad70). Actual diff read: HYP-2840 changes the resonance treatment from a divergent Fourier envelope to geometric Vitali covering, but explicitly leaves the tight quasi-independence step open. The marginal-uniformity atom alone does not control joint overlap. Here is an exact graph-theoretic statement on physical one-dimensional interval components.

## Theorem

For a finite bank of proper circular arcs A_i, write L=sum |A_i|, U=|union A_i|, w_ij=|A_i intersect A_j|. Let T=max sum w_ij over spanning trees (zero weights permitted); H=L-T is Hunter's upper bound for U. Define r=essential minimum of the number of arcs containing a point, and M=max w_ij (zero for a singleton).

Then

**0 <= H-U <= r M.**

In particular, if there is any positive-length uncovered interval, H=U. On a line, H=U for every interval bank.

### Proof on the line

Sort intervals by increasing left endpoint. Each new interval intersects the preceding union in exactly the initial segment ending at the minimum of its own right endpoint and the greatest preceding right endpoint (or the empty set). Choose an earlier interval attaining the greatest right endpoint and connect to it if the intersection has positive length. This produces an acyclic graph, oriented backward in the insertion order; the sum of chosen edge weights is EXACTLY the sum of all lengths minus the union length. Connect its components using zero or nonnegative edges. Hunter's elementary inequality (each rooted tree adds at most interval mass minus intersection with its parent) ensures no tree can achieve a greater sum. Thus the maximum spanning tree attains equality.

### Proof on the circle

Choose a cut point away from all endpoints realizing the essential minimum r. Exactly r arcs split into two components; the rest remain single intervals. The splitting preserves total length and union measure. Apply the line construction, obtaining a forest of positive-weight component intersections whose total weight is L-U.

Now identify the two split copies of each original arc. No edge becomes a loop, since the two pieces of a split proper arc have disjoint interiors. The resulting multigraph may have parallel edges, but has cycle rank at most r: each of the r vertex identifications increases the cycle rank by at most one. Delete at most r cycle edges to obtain a forest. Every deleted edge has weight at most M, because the original overlap includes its component overlap. Retain the same forest on the original labels, with each edge weight increased, if necessary, to w_ij. Extend to a spanning tree. Its weight is at least L-U-rM. Hunter's upper bound supplies the opposite inequality. QED.

The same argument gives the slightly sharper computable bound by the minimum weight feedback-edge set of the quotient multigraph. If the chosen cut sees r=1, there is at most one cycle, so the loss is at most its smallest edge weight, not the largest global overlap.

### Sharpness for r=1

Take three arcs of length 2/5, with starting points 0, 1/3, 2/3 on the unit circle. They cover the circle, with no positive-measure triple overlap. Each adjacent pair has overlap 1/15. Thus L=6/5, U=1, T=2/15, H-U=1/15=rM. No interval-graph perfection argument can erase this circular cycle cost.

## Exact replay

Enumerate every bank of 2..4 distinct proper arcs on circular grids of size 3..7. Integer units measure each arc and overlap, and ordinary Kruskal gives the exact maximum spanning tree. Verify both bounds, and exactness at r=0. Result: 163177 banks, 132807 exact, 669 nonzero sharp banks, largest integer gap 3.

```js
let checks=0,exact=0,sharp=0,largest=0,example=null;
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
for(let n=3;n<=7;n++){
 let A=[];for(let a=0;a<n;a++)for(let l=1;l<n;l++){let mask=0;for(let j=0;j<l;j++)mask|=1<<((a+j)%n);A.push(mask)}
 for(let k=2;k<=4;k++){function rec(start,B){if(B.length<k){for(let i=start;i<=A.length-k+B.length;i++)rec(i+1,[...B,A[i]]);return}
 let dep=Array.from({length:n},(_,j)=>B.reduce((s,b)=>s+((b>>j)&1),0)),r=Math.min(...dep),u=dep.filter(x=>x>0).length;
 let edges=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)edges.push([pop(B[i]&B[j]),i,j]);edges.sort((a,b)=>b[0]-a[0]);let parent=B.map((_,i)=>i),find=i=>parent[i]===i?i:parent[i]=find(parent[i]),w=0;for(let [v,i,j] of edges){let a=find(i),b=find(j);if(a!==b){parent[a]=b;w+=v}}
 let g=B.reduce((s,b)=>s+pop(b),0)-w-u,max=edges[0][0];if(g<0||g>r*max)throw Error(JSON.stringify({n,B,g,r,max}));if(!r&&g!==0)throw Error("gap without full cover");if(!g)exact++;if(g>0&&g===r*max){sharp++;example={n,B,g,r,max}} largest=Math.max(largest,g);checks++;
 } rec(0,[])}
}
return{checks,exact,sharp,largest,example}
```

## Interpretation and guardrails

This improves the source's crude union/Vitali accounting when the underlying pieces really are arcs: an optimal pairwise bank is exact on a line, and the circle charges only a cut-rank of literal physical components. It does NOT say that a single runner's union of many intervals is itself an arc, nor that a tree over runner labels can realize the component-tree optimum. Those are different compression questions. No control on general multi-far L_y extremality, no claim that marginal uniformity implies joint decorrelation, and no unrestricted lonely-runner proof.

Links: [sharp two-clock comb and Hunter bank](https://github.com/eliottcassidy2000/each-problem/commit/e676899d4b4ae3154377907fa1de8af0de1b0a4c), [anchored reflection collars](https://github.com/eliottcassidy2000/each-problem/commit/b5bbcb4100ec38f92bff8de42d265af033ae73d8), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3).
