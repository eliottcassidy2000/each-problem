# Connected is not contractible: exact Euler audit of seven pentagon certificates

The [linked Dec 30 animation](https://xitter.cf/1337isnot1337/status/2138395666435190946) answers a question about simply connected congruent pieces. Its [parent question](https://xitter.cf/radokirov/status/2138026726706102578) specifically concerns the regular pentagon in four parts. Hadamard's [boundary-tree repair observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798679587439219) distinguishes contractible closed sets from Jordan disks. The [source's positive-width impossibility proof](https://github.com/1337isnot1337/pentagon-dissection/blob/main/Interiors.md) claims no regular pentagon tiling by four congruent finite unions of nondegenerate polygons can have connected tile interiors. The newly linked video is therefore a different topological carrier if its strokes have zero width.

I independently calculated the first Betti numbers of the seven available **previously connected** polygon tables in [Cinna Davis and OpenAI Codex's Connected.md](https://github.com/1337isnot1337/pentagon-dissection/blob/main/Connected.md). Every one has holes; none can be made contractible merely by adding strokes. These are NOT the new animation's geometry.

| Certificate | V | E | F | closed components | beta1 |
|---|---:|---:|---:|---:|---:|
| connected-327 | 366 | 565 | 183 | 1 | 17 |
| connected-363 | 378 | 579 | 186 | 1 | 16 |
| connected-396 | 428 | 670 | 213 | 1 | 30 |
| connected-399 | 425 | 663 | 212 | 1 | 27 |
| connected-588 | 435 | 717 | 221 | 1 | 62 |
| connected-603 | 417 | 675 | 207 | 1 | 52 |
| connected-619 | 420 | 672 | 207 | 1 | 46 |

Each input row is a convex positive-area polygon; the source verifies their interiors are disjoint. Split every edge at every vertex of another polygon lying on that edge, retaining only distinct unoriented edges. No transverse edge crossing can occur with disjoint polygon interiors. The resulting finite planar cell complex has V vertices, E edges, F cells, and C connected components. Since a bounded finite planar complex has no H2, beta1=C-V+E-F. For planar polyhedra this equals the number of bounded complement components. Adding finitely many zero-width segments cannot remove a bounded complement component (its open interior cannot be filled); equivalently the inclusion into a graph extension injects H1. Thus a successful zero-width repair must start with *hole-free components*, not just a connected table.

## Reproduction

Fetch each literal table from the source's `exact/Examples/connected-N.txt`. The coordinates represent ((a+b t)+(c+d t)z)/8, t²=1−t, z=exp(2πi/5). The exact arithmetic below avoids geometric tolerances. The integers in the supplied tables and intermediate products fit the safe integer range.

```js
function audit(table){
const sub=(p,q)=>p.map((v,i)=>v-q[i]),mul=(p,q)=>[p[0]*q[0]+p[1]*q[1],p[0]*q[1]+p[1]*q[0]-p[1]*q[1]],det=(p,q)=>sub(mul(p.slice(0,2),q.slice(2)),mul(p.slice(2),q.slice(0,2))),sign=([a,b])=>{let x=2*a-b;if(x*b>=0)return Math.sign(x+b);return Math.sign(x*x>5*b*b?x:b)};
let cells=table.trim().split("\n").map(l=>{let a=l.trim().split(/\s+/).map(Number);return Array.from({length:a.length/4},(_,i)=>a.slice(4*i,4*i+4))});
let pts=[...new Map(cells.flat().map(p=>[p.join(","),p])).values()],id=new Map(pts.map((p,i)=>[p.join(","),i])),edges=new Set(),parent=pts.map((_,i)=>i),find=i=>parent[i]===i?i:parent[i]=find(parent[i]);
for(let poly of cells)for(let j=0;j<poly.length;j++){let a=poly[j],b=poly[(j+1)%poly.length],d=sub(b,a),off=d[0]||d[1]?0:2,sg=sign(d.slice(off,off+2));
let col=pts.filter(p=>{let s=sub(p,a),t=sub(b,p),c=det(d,s);return c[0]===0&&c[1]===0&&sg*sign(s.slice(off,off+2))>=0&&sg*sign(t.slice(off,off+2))>=0}).sort((p,q)=>sg*sign(sub(p,q).slice(off,off+2)));
for(let i=1;i<col.length;i++){let x=id.get(col[i-1].join(",")),y=id.get(col[i].join(","));edges.add(`${Math.min(x,y)},${Math.max(x,y)}`);parent[find(x)]=find(y)}}
let V=pts.length,E=edges.size,F=cells.length,C=new Set(parent.map((_,i)=>find(i))).size;return {V,E,F,C,chi:V-E+F,beta1:C-V+E-F}
}
```

Three repository lenses: the [weak projection of a literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [named inclusion failure at equal Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), and [closed/open graph relation in four-filter Mondrian boards](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862). This is a literal topology invariant after contracting the two-dimensional regions, not a visual similarity to Collatz or proof of convergence.

Credit OpenAI Codex and Cinna Davis for the original coordinate tables, and dtq1997 for the initial dissection. Their exact coverage verifier is independent of this topological audit. The new animation still needs its own coordinate replay.
