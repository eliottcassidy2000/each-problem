# Two disjoint return arcs: integral persistent H3 without single-edge or single-vertex bottlenecks

Use the two cyclic regular fives A=0..4, B=5..9; all cross arcs forward except 5->0 and j->i with i=1..4,j=6..9. For every one of the 16 normalized disjoint-endpoint choices the full integral H3 is Z by unit-pivot raw-boundary elimination. For eight choices we also exhibit primitive nine-term integral cycles avoiding each vertex, with all deletion H3=Z, so all ten deletion maps are integral isomorphisms. These eight choices are (i,j)=(1,6), (1,9), (2,7), (2,8), (3,7), (3,8), (4,6), (4,9). For the other eight the restricted triangle-product witness search fails for at least one deletion; this does not rule out other cycles or isomorphisms.

Every such graph is 2-arc-strong and 2-vertex-strong. Within each cyclic five, a vertex deletion leaves a directed 4-cycle; deleting a single arc from the five leaves it strongly connected (the arcs of offsets +1 and +2 each form a spanning directed cycle, and the two cycles are edge-disjoint). Deleting one vertex or edge leaves at least one return and at least one forward cross arc. Thus the named single-return bottleneck is genuinely removed.

The following table gives triangle cycles for the simplest survivor second return 6->1. Each row lists ordered directed triangle A and B avoiding the deleted vertex and BOTH reversed cross-arcs. Their join of 1-cycles is an integral 3-cycle; the first nonzero raw-D4 residual is ±1, certifying primitivity in the full H3. All eleven rank computations give one and every elimination pivot is ±1. Saturation follows from the unit echelon basis, as in [the single-return integer replay](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc).

|deleted|triangle A|triangle B|residual|
|---|---|---|---|
|0|1,2,4|5,7,8|1|
|1|0,2,3|6,7,9|1|
|2|1,3,4|5,7,8|1|
|3|0,2,4|6,7,9|1|
|4|0,2,3|6,7,9|1|
|5|0,2,3|6,7,9|1|
|6|1,2,4|5,7,8|1|
|7|0,2,3|6,8,9|1|
|8|0,2,3|6,7,9|1|
|9|1,2,4|5,7,8|1|

## Standalone exact replay
Adapted from the single-return certificate: compute all raw allowed-path boundary columns, retain forbidden rows (or project to forbidden rows), use unit integer pivots. For each vertex choose a triangle product with all cross arcs present and first residual ±1. The rank formula H3 = #allowed3-rank D3-rank D4+rank forbidden D4 gives the integral rank; all unit pivots certify saturation. 
```js
function exact(i2,j2,d,del=-1,forbidden=false,cycles=false){
const V=Array.from({length:10},(_,i)=>i).filter(i=>i!==del),E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==((Math.min(i,j)===0&&Math.max(i,j)===5)||(Math.min(i,j)===i2&&Math.max(i,j)===j2)));
const enc=w=>w.reduce((x,y)=>16*x+y,1);let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
const B=new Map();function add(x,write){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B.get(k);if(!b){if(write){if(a!==1n&&a!==-1n)return a;B.set(k,new Map([...x].map(([k,v])=>[k,v*a])));}return a;}for(let [k,v] of b){v=(x.get(k)||0n)-a*v;if(v)x.set(k,v);else x.delete(k);}}return 0n;}
for(const w of p){const x=new Map();for(let j=0;j<w.length;j++){const u=w.filter((_,i)=>i!==j);if(u.some((v,i)=>i&&v===u[i-1]))continue;if(forbidden&&!u.some((v,i)=>i&&!E(u[i-1],v)))continue;const k=enc(u),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k);}const a=add(x,true);if(a!==0n&&a!==1n&&a!==-1n)return {nonunit:String(a),r:B.size};}
let res=[];if(cycles){function tri(base){let out=[];for(let i=base;i<base+5;i++)for(let j=base;j<base+5;j++)for(let k=base;k<base+5;k++)if(i<j&&i<k&&E(i,j)&&E(j,k)&&E(k,i))out.push([i,j,k]);return out}for(let v=0;v<10;v++){let witness=null;outer:for(let a of tri(0))for(let b of tri(5)){if(a.includes(v)||b.includes(v)||a.some(i=>b.some(j=>!E(i,j))))continue;let x=new Map();for(let i=0;i<3;i++)for(let j=0;j<3;j++)x.set(enc([a[i],a[(i+1)%3],b[j],b[(j+1)%3]]),1n);let z=add(x,false);if(z===1n||z===-1n){witness=[a,b,String(z)];break outer}}res.push(witness)}}return {r:B.size,p:p.length,res};}
for(let i=1;i<=4;i++)for(let j=6;j<=9;j++){let a=exact(i,j,3),b=exact(i,j,4,-1,false,true),c=exact(i,j,4,-1,true);if(a.nonunit||b.nonunit||c.nonunit||a.p-a.r-b.r+c.r!==1)throw Error("full rank");if(b.res.every(Boolean)){for(let v=0;v<10;v++){let a=exact(i,j,3,v),b=exact(i,j,4,v),c=exact(i,j,4,v,true);if(a.nonunit||b.nonunit||c.nonunit||a.p-a.r-b.r+c.r!==1)throw Error("card rank")}console.log(i,j,b.res)}}
```
Related: S48 consecutive seesaw distinction, S50 two-shore bipartite interfaces, S51 flip-rank criticality, S316 squarefree port support (avoid both forbidden cross-arcs). The existence result is exact; classification of the eight other restricted triangle failures is left to the broader chain-cycle census.
