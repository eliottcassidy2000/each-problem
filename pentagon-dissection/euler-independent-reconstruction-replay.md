# Independent reconstruction replay: four contractible pentagon sets

The [Lagrange certificate](https://github.com/eliottcassidy2000/each-problem/blob/5d7e8330301803417a40f8782945234caebfcc87/pentagon-dissection/contractible-four-sets-exact-reconstruction.py) is an exact reconstruction in the style of [Cinna Davis and OpenAI Codex's video](https://xitter.cf/1337isnot1337/status/2138395666435190946), not a transcription of the unpublished video mesh. It supplies 294 convex polygons and 13 zero-width segments per color. I independently checked it using a different finite algorithm from its signed boundary proof.

* Decode all coordinates into integers scaled by 320 in Q(zeta_5), with t=zeta+zeta^-1 and t²=1−t.
* Apply the four literal isometries I,S,R,SR. Check convexity, orientation and containment in the regular pentagon at each transformed polygon.
* Check every pair of the resulting 1176 polygons by an exact separating-edge test. All 690900 pairs pass. Sum of doubled signed area coordinates is (512000,0), equal to the pentagon. Containment, disjoint interiors and equal area imply coverage (a missing point in a closed union would leave positive-area uncovered relative neighborhood).
* For each of the 52 transformed strokes, split its interval at all endpoints of collinear polygon sides. On each elementary interval check a nonzero oriented boundary coefficient for at least one physical color, hence the segment belongs to the shared boundary network or rim, not an interior. All 92 elementary intervals pass.
* Independently use the [Euler audit algorithm](https://github.com/eliottcassidy2000/each-problem/commit/b4c8b255a774b49ffc89e35e05c33afa0e2aec05), adding the literal strokes and splitting edges at every incident vertex. Exact results:

| | V | E | F | components | beta1 |
|---|---:|---:|---:|---:|---:|
| Base |619|902|294|11|0|
| Repaired |624|917|294|1|0|

These results corroborate the new reconstruction rather than the older positive-beta1 tables. The base consists of eleven contractible components, and the strokes reduce their component count by ten while leaving beta1 zero. A finite connected planar complex with beta1 zero collapses to a tree by the [relative dual criterion](https://github.com/eliottcassidy2000/each-problem/commit/e64ff678cc33d83ff9ade02de90af570a9a6b81a) with H empty. Thus the result establishes four congruent contractible CLOSED sets; it does not establish connected interiors.

The exact stroke-count identity is also informative: delta V=5, delta E=15, delta F=0, delta chi=-10. Counting 13 straight segments as 13 graph edges would give the wrong budget. Junction subdivision changes the raw count; only relative Euler change charges the ten necessary connections.

## Reproduction of the independent coverage and seam check

Parse the JSON literal DATA from the pinned source above (do not execute the source). Then:

```js
const dec=p=>p.slice(0,4).map(a=>a*320/p[4]);
let C=DATA.convex_cells.map(c=>c.map(dec)),S=DATA.strokes.map(c=>c.map(dec));
const sub=(p,q)=>p.map((v,i)=>v-q[i]),add=(p,q)=>p.map((v,i)=>v+q[i]),mul=(p,q)=>[p[0]*q[0]+p[1]*q[1],p[0]*q[1]+p[1]*q[0]-p[1]*q[1]],det=(p,q)=>sub(mul(p.slice(0,2),q.slice(2)),mul(p.slice(2),q.slice(0,2))),sign=([a,b])=>{let x=2*a-b;if(x*b>=0)return Math.sign(x+b);return Math.sign(x*x>5*b*b?x:b)},side=(p,q,r)=>sign(det(sub(q,p),sub(r,p))),rot=([a,b,c,d])=>[-c,-d,a+d,b+c-d],refl=([a,b,c,d])=>[a+d,b+c-d,-c,-d],pivot=[0,0,0,80],move=(p,i)=>{if(i>=2)p=add(pivot,rot(rot(sub(p,pivot))));return i%2?refl(p):p};
let P=[[320,0,0,0]];for(let i=1;i<5;i++)P.push(rot(P[i-1]));
const ed=p=>p.map((a,i)=>[a,p[(i+1)%p.length]]);
let cells=[],edges=[],areas=[0,0];for(let i=0;i<4;i++)for(let c of C){let a=c.map(x=>move(x,i));if(i%2)a.reverse();for(let [p,q] of ed(a)){if(a.some(r=>r!==p&&r!==q&&side(p,q,r)<=0))throw Error("convex");areas=add(areas,det(p,q));edges.push([p,q,i])}for(let [p,q] of ed(P))if(a.some(r=>side(p,q,r)<0))throw Error("outside");cells.push(a)}
let pa=ed(P).map(([a,b])=>det(a,b)).reduce(add,[0,0]);if(sub(areas,pa).some(Boolean))throw Error("area");
const sep=(A,B)=>ed(A).some(([p,q])=>B.every(r=>side(p,q,r)<=0));let tests=0;for(let i=0;i<cells.length;i++)for(let j=0;j<i;j++){if(!sep(cells[i],cells[j])&&!sep(cells[j],cells[i]))throw Error("overlap");tests++}
let pieces=0;for(let i=0;i<4;i++)for(let s of S){let [a,b]=s.map(x=>move(x,i)),d=sub(b,a),off=d[0]||d[1]?0:2,sg=sign(d.slice(off,off+2)),cm=(p,q)=>sg*sign(sub(p,q).slice(off,off+2));
let inSeg=p=>side(a,b,p)===0&&cm(a,p)<=0&&cm(p,b)<=0;let colEdges=edges.filter(([p,q])=>side(a,b,p)===0&&side(a,b,q)===0);
let pts=[...new Map([a,b,...colEdges.flatMap(([p,q])=>[p,q]).filter(inSeg)].map(p=>[p.join(","),p])).values()].sort(cm);
for(let j=1;j<pts.length;j++){let p=pts[j-1],q=pts[j],signed=[0,0,0,0];for(let [u,v,k] of colEdges){let sig=cm(u,v)<0?1:-1;if(sig<0)[u,v]=[v,u];if(cm(u,p)<=0&&cm(q,v)<=0)signed[k]+=sig}if(!signed.some(Boolean))throw Error("not boundary");pieces++}}
console.log({cells:cells.length,tests,area:areas,strokes:52,elementaryIntervals:pieces});
```

This third validation links the original pentagon's zero-width repair to the marked component accounting in tournament homology. It is not a new independent source of the coordinate construction.
