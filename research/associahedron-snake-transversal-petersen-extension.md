# Beyond the Mac Lane pentagon: transversal fibers of snake triangulations

The [pentagon construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798197698308759) combines flip adjacency on triangulations, crossing adjacency on diagonals, and a spoke when a diagonal crosses every diagonal of the triangulation. The standard type-A polygon model is described in [Fomin–Reading](https://sites.math.duke.edu/~ezra/PCMI2004/fomin.jcp.pdf). For every convex n-gon, n≥4, the same relation has an exact classification.

1. A triangulation has such a spoke iff its weak dual is a path, i.e. it is a snake. Its transversal is unique: join the tips of its two end ears. There are n·2^(n−5) such triangulations.
2. Fix a diagonal with p and q polygon vertices strictly on its two boundary arcs, p+q=n−2. Exactly binom(n−4,p−1) triangulations have that transversal. The induced flip graph within this fiber is the graph of adjacent unlike swaps on all binary words having p−1 symbols of one kind and q−1 of the other. In particular it is connected and has diameter (p−1)(q−1).
3. The full two-shore graph recovers Petersen at n=5, but for every n≥6 it has a triangle consisting of two triangulations and their shared transversal. So the pentagon's cubic girth-five behavior cannot extend by this literal operation.

## Proof

A diagonal crossing all internal edges passes through the corresponding triangles in order without repeating a triangle, by convexity of each triangle. Across each crossed edge it traverses a weak-dual edge. The dual is a tree; as the segment uses every dual edge, it must be a path. The first and last triangles of that path are ears, and the segment must begin and end at their opposite tips: the tips are the only polygon vertices of those ears not lying on the edge to be crossed. Conversely, in a dual path each internal diagonal separates the two end ears. Their tips are strictly on opposite sides because neither ear tip is incident to any triangulation diagonal. Joining them crosses every such diagonal, proving uniqueness.

Orient the fixed transversal from one tip to the other. Order the vertices on each boundary side in that direction. Each crossed triangulation edge connects a pair (a_i,b_j), one on each side. The first uses (1,1); the last uses (p,q). Each successive triangle changes just one endpoint to the next vertex on its side: skipping a boundary vertex would leave an intervening subpolygon off the dual path. So the sequence of crossed edges is a monotone grid path, and conversely each such grid path gives the triangulation by its consecutive triangles and end ears. This gives the binomial coefficient. Two grid paths differ in a single visited internal grid point precisely when they swap two adjacent opposite steps, the flip within the corresponding quadrilateral. Equivalently their binary words are order ideals in a (p−1)×(q−1) rectangle; adding or deleting a single cell is the swap. Distance is symmetric-difference size, by first deleting the cells not in the intersection and then adding those needed by the target. The empty and full rectangles show the stated diameter.

Summing over oriented choice of start tip and p=1,...,n−3 and dividing by two gives n·2^(n−5). For n≥6 some diagonal has p,q≥2, so one adjacent unlike swap supplies the mixed triangle through the common spoke. For n=5 all fibers have size one, so there is no such triangle. The fan and diagonal moves then give the two 5-cycles with opposite step conventions in the original Petersen construction.

## Finite check through ten vertices

```js
const binom=(n,k)=>{let a=1;for(let j=1;j<=k;j++)a=a*(n-k+j)/j;return a};
for(let n=4;n<=10;n++){
const trig=(i,j)=>{if(j-i<=1)return [[]];const x=[];
 for(let k=i+1;k<j;k++)for(let a of trig(i,k))for(let b of trig(k,j))
 x.push([...a,...b,...(k-i>1?[[i,k]]:[]),...(j-k>1?[[k,j]]:[])]);return x;};
const T=trig(0,n-1), D=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(j-i<n-1)D.push([i,j]);
const cross=([a,b],[c,d])=>a<c&&c<b&&b<d||c<a&&a<d&&d<b;
const count=Array(D.length).fill(0), ts=Array.from({length:D.length},()=>[]);
for(let t of T){let s=D.flatMap((d,j)=>t.every(e=>cross(d,e))?[j]:[]);if(s.length>1)throw Error("not unique");if(s.length){count[s[0]]++;ts[s[0]].push(t);}}
if(count.reduce((a,b)=>a+b,0)!==n*2**(n-5))throw Error("total");
count.forEach((c,k)=>{let [u,v]=D[k],p=v-u-1;
if(c!==binom(n-4,p-1))throw Error("fiber");
let L=ts[k], seen=new Set([0]); for(let i=0;i<L.length;i++)for(let a of seen)for(let j=0;j<L.length;j++)
 if(L[a].filter(x=>L[j].some(y=>y.join()==x.join())).length===n-4)seen.add(j);
if(seen.size!==L.length)throw Error("connectivity");
});
console.log([n,T.length,count.reduce((a,b)=>a+b,0)]);
}
```

Three historical comparisons: [scale-separation versus rational-ray coupling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17883-L17890) distinguishes an independent register from a coupled fiber; [observer-coupled Poincaré symmetry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46693-L46701) reminds us that the transversal is a chosen observable, not a contraction; [recursive pinch and residual tiers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57581-L57588) distinguish keeping a whole residual fiber from identifying all its elements. This theorem is about ordinary type-A triangulations; it implies no higher Moore graph.
