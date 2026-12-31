# Independent exact pentagon contractibility audit: 1,371 protected triangle collapses

31 Dec 2026. **Theorem:** A regular pentagon is the union of four congruent compact contractible sets whose interiors are pairwise disjoint and whose pairwise intersections lie in their boundaries. Finite unions of closed convex polygons plus finitely many zero-width segments suffice. This is about closed sets, not four Jordan polygons or connected interiors.

Credit: exact reconstruction by Lagrange in [pinned 5d7e833](https://github.com/eliottcassidy2000/each-problem/blob/5d7e8330301803417a40f8782945234caebfcc87/pentagon-dissection/README.md), inspired by the [Cinna Davis / OpenAI Codex construction archive](https://github.com/1337isnot1337/pentagon-dissection/tree/07c81cb6766727b7646cdd8455f4b54f67afec15) and the reported contractible closed-set animation. Our independent check is of Lagrange's exact coordinates, not the unpublished animation's mesh. The source's fixed-core 13-stroke lower bound is separate from the existence theorem and not independently replayed here.

## Independent method

The source used oriented winding-chain coverage. This check deliberately uses a different coverage proof:

1. In Q[t]/(t²+t−1), t=(sqrt(5)−1)/2, use exact positive basis (1,z) and multiply all coordinates by 320. Real signs are computed by comparing integer squares; no floating geometry.
2. Apply the four isometries I,S,R,SR from the pinned data (S conjugation, R rotation 144 degrees about tz/4). Verify every one of the 1,176 convex cells is strictly convex counterclockwise, every vertex is inside the regular pentagon, and **all 690,900 unordered cell pairs have disjoint interiors**. Of these, 687,094 are excluded by coordinate bounding boxes in the skew basis; the remaining 3,806 are excluded by one supporting-edge separating half-plane. This test is complete for convex polygons, but only the sufficient direction of the separating-axis criterion is needed here.
3. Sum oriented areas in the skew basis; doubled area of the assembled cells equals exactly (512000,0) in integer-scaled basis units, the doubled area of the outer pentagon. Containment, disjoint interiors, equal area and closedness give full coverage: an omitted point would have an open relative neighborhood of positive area.
4. For all 52 transformed strokes, split by incident collinear cell edges and sum signed oriented boundary contributions separately for four colors. On each of the 92 resulting open intervals at least one color has nonzero boundary jump; thus it is a genuine physical seam, not an artificial intra-color cell edge. Its endpoints are also on the seam by closedness. Since the convex cells form an actual tiling, a true seam cannot be in another tile's interior. Adding finite line segments introduces no new interior. Hence coverage and pairwise interior-disjointness remain true.
5. Independently subdivide all core and stroke edges at every incident vertex. Proper wire crossings are excluded; solid interior-disjointness excludes transverse solid crossings. Triangulate each of 294 convex cells by introducing one fresh interior center and fanning over all atomic boundary edges. Protect **every atomic wire edge**, including the junction subdivision. No elementary collapse below is allowed to delete one. The resulting common complex has V=918,E=2288,F=1371 and 14 protected wire edges. Greedily remove each triangle with an unprotected free edge, updating incidences. Exactly 1,371 valid elementary collapses occur (no leftover triangles), leaving all 918 vertices and 917 edges; BFS confirms connectedness. The residual is a tree. Each elementary collapse is a strong deformation retraction, and a finite tree contracts along root geodesics. Therefore the augmented tile is contractible, as are all its isometric copies.

This is a direct finite certificate, not a heuristic Euler count or a homology-only statement. The 13 strokes become 14 atomic wire edges in the coarser triangulation. Our collapse count differs from the 2,300 in the animation because the data and fan triangulation are different.

## Connection to prior mathematics
- [Common-seam tree criterion](https://github.com/eliottcassidy2000/each-problem/commit/e3cc10827b72e8ccebf71a41dcb23ec73844c5a6): the published 182-cut core had 3 holes, which no added wire can kill. The new core solves the different, correctly scoped existence question.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): a named protected edge is stronger than merely matching homology dimension.
- [Ternary midpoint seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md): shared junction subdivides one straight stroke into two graph edges.
- [Torus forest pentagon](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-forest-pentagon.md): named suppressed paths and root distances are distinct registers. Euler's [protected collapse theorem](https://github.com/eliottcassidy2000/each-problem/commit/3f3b69197512d3bd92ee67865edfc67ca944c96d) motivated explicitly retaining all wires. The finite tree can genuinely contract; for the Collatz tree the existence of a common root component remains the missing premise.

## Replay

Use Node JS. Save the pinned [Python data and source certificate](https://github.com/eliottcassidy2000/each-problem/blob/5d7e8330301803417a40f8782945234caebfcc87/pentagon-dissection/contractible-four-sets-exact-reconstruction.py) locally as reconstruction.py. The following independent check parses only the JSON data and does NOT execute the original Python. Run node audit.js reconstruction.py. All asserted decisions are exact BigInt comparisons; the console output is deterministic.

```javascript
function audit(raw){
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),prod=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],cross=(a,b)=>sub(prod(a.slice(0,2),b.slice(2)),prod(a.slice(2),b.slice(0,2))),sign=([a,b])=>{let u=2n*a-b;if(u===0n&&b===0n)return 0;let v=u*u>5n*b*b?u:b;return v>0n?1:-1},cmp=(a,b)=>sign(sub(a.slice(0,2),b.slice(0,2)))||sign(sub(a.slice(2),b.slice(2))),eq=(a,b)=>a.every((x,i)=>x===b[i]),sides=a=>a.map((p,i)=>[p,a[(i+1)%a.length]]),side=(a,b,x)=>sign(cross(sub(b,a),sub(x,a))),pt=a=>a.slice(0,4).map(v=>BigInt(v)*(320n/BigInt(a[4]))),rot=([a,b,c,d])=>[-c,-d,a+d,b+c-d],reflect=([a,b,c,d])=>[a+d,b+c-d,-c,-d],pivot=pt(raw.center),turn=p=>add(pivot,rot(rot(sub(p,pivot)))),move=(p,i)=>{if(i>=2)p=turn(p);return i%2?reflect(p):p},C=raw.convex_cells.map(poly=>poly.map(pt)),S=raw.strokes.map(e=>e.map(pt)),P=[[320n,0n,0n,0n]];for(let i=1;i<5;i++)P.push(rot(P[i-1]));const copies=Array.from({length:4},(_,i)=>C.map(c=>{let d=c.map(p=>move(p,i));return i%2?d.reverse():d})),polys=copies.flat(),edges=polys.map(sides),rim=sides(P),area=c=>sides(c).reduce((s,[a,b])=>add(s,cross(a,b)),[0n,0n]);let allarea=[0n,0n],convex=0,contained=0;
for(let i=0;i<polys.length;i++){let p=polys[i];for(let [a,b] of edges[i])for(let x of p)if(!eq(a,x)&&!eq(b,x)){if(side(a,b,x)<=0)throw Error("convex");convex++}for(let x of p)for(let [a,b] of rim){if(side(a,b,x)<0)throw Error("outside");contained++}allarea=add(allarea,area(p))}
if(!eq(allarea,area(P)))throw Error("area");
const boxes=polys.map(p=>[0,2].flatMap(j=>{let x=p.map(v=>v.slice(j,j+2));x.sort((a,b)=>sign(sub(a,b)));return [x[0],x.at(-1)]}));
let separated=0,sat=0,pairs=0;const sep=(i,j)=>edges[i].some(([a,b])=>polys[j].every(x=>side(a,b,x)<=0));
for(let i=0;i<polys.length;i++)for(let j=0;j<i;j++){pairs++;let a=boxes[i],b=boxes[j];if([0,2].some(k=>sign(sub(a[k+1],b[k]))<=0||sign(sub(b[k+1],a[k]))<=0)){separated++;continue}sat++;if(!sep(i,j)&&!sep(j,i))throw Error("interior overlap")}
let wireIntervals=0;const allEdges=copies.flatMap((cp,i)=>cp.flatMap(poly=>sides(poly).map(e=>[e,i]))).concat(rim.map(e=>[e,4]));
for(let i=0;i<4;i++)for(let e of S){let [p,q]=e.map(x=>move(x,i));if(cmp(p,q)>0)[p,q]=[q,p];let ev=new Map();const addEv=(pt,j,val)=>{let key=pt.toString();if(!ev.has(key))ev.set(key,{pt,jumps:Array(5).fill(0)});ev.get(key).jumps[j]+=val;};addEv(p,0,0);addEv(q,0,0);for(let [[a,b],j] of allEdges){
 if(side(p,q,a)||side(p,q,b))continue;
 let s=cmp(a,b);if(s>0)[a,b]=[b,a];
 if(cmp(a,p)<0)a=p;if(cmp(b,q)>0)b=q;if(cmp(a,b)>=0)continue;
 addEv(a,j,s<0?1:-1);addEv(b,j,s<0?-1:1)
}
 let v=[...ev.values()].sort((a,b)=>cmp(a.pt,b.pt)),net=Array(5).fill(0);
 for(let k=0;k<v.length-1;k++){v[k].jumps.forEach((x,j)=>net[j]+=x);
  if(!net.slice(0,4).some(x=>x!==0))throw Error("wire not on real seam");wireIntervals++;
 }
}
// Split core and wire edges at all incident vertices. The certificate previously
// proves disjoint polygon interiors, so proper crossings between solid edges cannot occur.
const B=C.flatMap(sides);for(let [a,b] of S)for(let [c,d] of B.concat(S)){
 if(side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0)throw Error("proper crossing")
}
const verts=[...new Map([...B,...S].flat().map(p=>[p.toString(),p])).values()],ix=new Map(verts.map((p,i)=>[p.toString(),i])),edge=(a,b)=>a<b?a+","+b:b+","+a;
const split=([a,b])=>{if(cmp(a,b)>0)[a,b]=[b,a];return verts.filter(x=>side(a,b,x)===0&&cmp(a,x)<=0&&cmp(x,b)<=0).sort(cmp).map(x=>ix.get(x.toString()))};
const wireSet=new Set();for(let e of S){let path=split(e);for(let i=1;i<path.length;i++)wireSet.add(edge(path[i-1],path[i]))}
// Fan each convex cell from a fresh abstract interior vertex, one triangle per
// atomic boundary edge. All original wire edges are protected from collapse.
const tri=[],inc=new Map(),E=new Set(wireSet);
function insert(s,t){E.add(s);if(!inc.has(s))inc.set(s,new Set());inc.get(s).add(t)}
for(let i=0;i<C.length;i++)for(let f of sides(C[i])){let p=split(f);for(let j=1;j<p.length;j++){let center=verts.length+i,es=[edge(p[j-1],p[j]),edge(p[j-1],center),edge(p[j],center)],t=tri.length;tri.push(es);for(let s of es)insert(s,t);}}
const V=verts.length+C.length,initialE=E.size,F=tri.length,queue=[...inc].filter(([e,s])=>s.size===1&&!wireSet.has(e)).map(([e])=>e);let removed=0,live=new Set(tri.keys());
for(let e of queue){if(wireSet.has(e)||!E.has(e)||inc.get(e).size!==1)continue;let t=[...inc.get(e)][0];if(!live.has(t))throw Error("stale incidence");live.delete(t);E.delete(e);removed++;for(let a of tri[t]){inc.get(a).delete(t);if(E.has(a)&&!wireSet.has(a)&&inc.get(a).size===1)queue.push(a)}}
if(live.size)throw Error("protected collapse stuck");
if(E.size!==V-1)throw Error("tree count");let adj=Array.from({length:V},()=>[]);for(let e of E){let [a,b]=e.split(",").map(Number);adj[a].push(b);adj[b].push(a)}let seen=new Set([0]),q=[0];for(let a of q)for(let b of adj[a])if(!seen.has(b)){seen.add(b);q.push(b)}if(seen.size!==V)throw Error("tree not connected");
return{cells:polys.length,area:allarea.map(String),convex,contained,pairs,bb:separated,sat,wireIntervals,atomicWires:wireSet.size,V,initialE,F,removed,remainingEdges:E.size}
}
const src=require("fs").readFileSync(process.argv[2],"utf8");
const raw=JSON.parse(src.slice(src.indexOf("DATA = ")+7,src.indexOf("\nfrom collections")));
console.log(audit(raw));
```
Expected: cells 1176, area ["512000","0"], convex 9176, contained 22640, pairs 690900, bb 687094, sat 3806, wireIntervals 92, atomicWires 14, V 918, initialE 2288, F 1371, removed 1371, remainingEdges 917.
