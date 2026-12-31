# S648: arbitrary-plane radius-three local maximality of the 60-edge Moser slab

Status: completed exact finite theorem, independently verified in Q(√33). This is not a global 22-point upper bound or a classification of all embeddings.

## Actual archived carrier

Read [S648](https://github.com/eliottcassidy2000/math/commit/66ce8272bc8930f123b172f8eedf2651f62367cb), HYP-2224, reflection, computation and output, with the actual symbolic spine-ladder builder S628. Its P_2^+ has 22 points and exactly 60 unit pairs. [Gauss transfer 2082](https://github.com/eliottcassidy2000/each-problem/commit/e1d64f793c8c805b9640f1c8214312c88bebb7a5) already excludes one/two replacements inside the rank-four lattice; our theorem extends to all of R² and adds the third replacement.

**Theorem.** Any 22-point planar set obtained from the actual P_2^+ by replacing at most THREE distinct points by arbitrary distinct planar points has at most 60 unit-distance edges. In particular any 61-contact 22-point configuration shares at most 18 sites with any Euclidean-isometric copy of this particular 60-edge carrier. No assumption on the unknown global optimum is used.

## Exact coordinates and arbitrary-plane completeness

Use the coordinate model z=a+bτ+ω(c+dτ), τ=(1+i√3)/2, ω=(5+i√11)/6. With X=36 Re z, Y=36 Im z/√3, both coordinates lie in Q(√33), explicitly
    X=36a+18b+30c+15d−3d√33,
    Y=18b+15d+(2c+d)√33.
The exact unit criterion is ΔX²+3ΔY²=1296.

The 22 old sites are in the following order, indexed from zero:
```
[2,1,1,-1],[2,1,0,-1],[2,1,0,0],[2,1,1,0],
[2,0,1,0],[2,0,0,0],[2,0,0,-1],[2,0,1,-1],
[1,1,1,-1],[1,1,0,-1],[1,1,0,0],[1,1,1,0],
[1,0,1,0],[1,0,0,0],[1,0,0,-1],[1,0,1,-1],
[0,1,1,-1],[0,1,0,-1],[0,1,0,0],[0,1,1,0],
[0,0,1,0],[0,0,0,0]
```

Every arbitrary new real-plane point with at least three old unit contacts lies at the circumcenter of a triple of distinct old points. Three distinct points on a circle cannot be collinear; hence this circumcenter is unique. Subtract the exact circle equations, solve the two resulting linear equations in Q(√33), and check the radius. This is a finite, complete list of all possible high-contact inserts, also after any deletions. It does not assume the inserted point belongs to a lattice or even to a prescribed algebraic field.

All binom(22,3)=1540 triples (37 collinear) give 377 radius-one circumcenter hits including existing old centers. After excluding all original positions and deduplicating there are precisely SIX new centers with ≥3 old contacts, given by X=X0+X1√33, Y=Y0+Y1√33:
| label | X0,X1,Y0,Y1 | old neighbors (zero-based) |
|---:|---|---|
|0|57,3,21,−1|1,9,19|
|1|42,0,0,−2|5,6,16|
|2|63,3,3,3|5,16,19|
|3|48,0,−18,2|6,12,20|
|4|−15,3,−15,−1|14,17,21|
|5|15,3,−15,1|15,16,20,21|

The six new centers have just ONE mutual unit pair, labels 4 and 5. All computations below use exact integer/rational quadratic-field arithmetic, independently replayed.

## One, two and three replacement proof

For each old deletion subset D of size r≤3, let E0 be the number of old survivor edges. A true replacement is a point outside the entire original P; if an old deleted site is restored, reduce to a smaller replacement count. Among the r new distinct points, call a point high if it has at least three survivor neighbors; otherwise it is low and contributes at most two edges to the survivors. Every high point is in the six-center list. For each allowable high subset H (g(x)≥3), h=|H|, write g(x) for its old survivor contact count, e(H) for its exact mutual unit pairs. The final edge count is bounded by
    E0+Σ_{x∈H} g(x)+2(r−h)+binom(r,2)−binom(h,2)+e(H).
The remaining mutual inserted pairs are each generously allowed as unit; the actual geometric constraints may only decrease this bound.

For r=1,2,3 enumerate all deletion cards, and all high subsets of at most r from the six listed candidates with gain≥3. The maxima of this upper bound by h are:
| deletions r | # cards | max for h=0,1,...,r |
|---:|---:|---|
|1|22|59,60|
|2|231|59,60,60|
|3|1540|59,60,61,60|

At r=3 there is exactly ONE deletion/high-subset pair with bound exceeding60:
    D={0,2,3}, E0=49, H={4,5}, gains 3 and4, e(H)=1.
To reach61, the third, low point must have both unit contacts to high points 4 and5 and two survivor contacts. The two distinct centers 4 and5 are a unit apart. Their only two common unit neighbors are the two equilateral completions. Exact scaled coordinates are
    (X,Y)=(6√33,−30), and (0,0).
The first has ZERO old contacts. The second is old site21, which survives this deletion card and so cannot be an inserted distinct point. Neither supplies the needed low point. This excludes the sole overbound case; hence all final counts at most60. The original set (zero replacements) attains60. No restriction on off-lattice new sites was needed.

## Reproducible exact arithmetic replay

This standalone JavaScript uses a field pair [a,b] for a+b√33; rational circumcenter coordinates share denominator d. The key normalizes both coordinates by conjugating d and primitive integer content. Unit tests clear denominators.
```js
const raw=[[2,1,1,-1],[2,1,0,-1],[2,1,0,0],[2,1,1,0],[2,0,1,0],
[2,0,0,0],[2,0,0,-1],[2,0,1,-1],[1,1,1,-1],[1,1,0,-1],[1,1,0,0],
[1,1,1,0],[1,0,1,0],[1,0,0,0],[1,0,0,-1],[1,0,1,-1],
[0,1,1,-1],[0,1,0,-1],[0,1,0,0],[0,1,1,0],[0,0,1,0],[0,0,0,0]].map(v=>v.map(BigInt));
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],sub=(x,y)=>[x[0]-y[0],x[1]-y[1]],
mul=(x,y)=>[x[0]*y[0]+33n*x[1]*y[1],x[0]*y[1]+x[1]*y[0]],
sc=(x,k)=>x.map(v=>v*k),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1],
sq=x=>mul(x,x),con=x=>[x[0],-x[1]],zero=[0n,0n],
norm=(x,y)=>add(sq(x),sc(sq(y),3n));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function key(X,Y,D){
 const d=mul(D,con(D))[0],x=mul(X,con(D)),y=mul(Y,con(D));
 let v=[...x,...y,d],g=v.reduce(gcd,0n);if(d<0n)g=-g;
 return v.map(x=>String(x/g)).join(",");
}
const P=raw.map(([a,b,c,d])=>({x:[36n*a+18n*b+30n*c+15n*d,-3n*d],
 y:[18n*b+15n*d,2n*c+d],d:[1n,0n]}));
const keys=new Set(P.map(({x,y,d})=>key(x,y,d)));
const unit=(p,q)=>eq(norm(sub(mul(p.x,q.d),mul(q.x,p.d)),
 sub(mul(p.y,q.d),mul(q.y,p.d))),sc(sq(mul(p.d,q.d)),1296n));
const centers=new Map;let hits=0,collinear=0;
for(let i=0;i<22;i++)for(let j=i+1;j<22;j++)for(let k=j+1;k<22;k++){
 const p=P[i],q=P[j],r=P[k],A=sub(q.x,p.x),B=sc(sub(q.y,p.y),3n),
 C=sub(norm(q.x,q.y),norm(p.x,p.y)),E=sub(r.x,p.x),
 F=sc(sub(r.y,p.y),3n),G=sub(norm(r.x,r.y),norm(p.x,p.y));
 const d=sc(sub(mul(A,F),mul(B,E)),2n);
 if(eq(d,zero)){collinear++;continue;}
 const x=sub(mul(C,F),mul(B,G)),y=sub(mul(A,G),mul(C,E));
 const z={x,y,d};if(!unit(p,z))continue;hits++;
 const id=key(x,y,d);if(!keys.has(id))centers.set(id,z);
}
if(collinear!==37||hits!==377||centers.size!==6)throw Error("centers");
const H=[...centers.values()],N=H.map(z=>P.map((p,i)=>unit(p,z)?i:-1).filter(i=>i>=0));
const adj=P.map(p=>P.map((q,i)=>unit(p,q)?i:-1).filter(i=>i>=0));
if(adj.reduce((a,b)=>a+b.length,0)!==120)throw Error("old edges");
const R=H.map(p=>H.map(q=>unit(p,q)?1:0));
let tbl=[],exceptions=[];
function choose2(n){return n*(n-1)/2}
for(let r=1;r<=3;r++){
 let max=Array(r+1).fill(-Infinity),cards=0;
 function walk(D,start){
  if(D.length<r){for(let i=start;i<22;i++)walk([...D,i],i+1);return}
  cards++;
  let E=60-D.reduce((a,i)=>a+adj[i].length,0);
  for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)E+=adj[D[i]].includes(D[j])?1:0;
  let g=N.map(a=>a.filter(i=>!D.includes(i)).length);
  for(let mask=0;mask<64;mask++){
   let h=[];for(let j=0;j<6;j++)if(mask>>j&1)h.push(j);
   if(h.length>r||h.some(j=>g[j]<3))continue;
   let b=E+h.reduce((a,j)=>a+g[j],0)+2*(r-h.length)+choose2(r)-choose2(h.length);
   for(let i=0;i<h.length;i++)for(let j=i+1;j<h.length;j++)b+=R[h[i]][h[j]];
   max[h.length]=Math.max(max[h.length],b);
   if(b>60)exceptions.push([D,h,E,b]);
  }
 }walk([],0);tbl.push([cards,max]);
}
if(JSON.stringify(tbl)!==JSON.stringify([[22,[59,60]],[231,[59,60,60]],[1540,[59,60,61,60]]]))throw Error(JSON.stringify(tbl));
if(JSON.stringify(exceptions)!==JSON.stringify([[[0,2,3],[4,5],49,61]]))throw Error("risk");
const z={x:[0n,6n],y:[-30n,0n],d:[1n,0n]};
if(!unit(z,H[4])||!unit(z,H[5])||P.some(p=>unit(p,z))||
 !unit(P[21],H[4])||!unit(P[21],H[5]))throw Error("last two circles");
```
The independent second implementation uses the same field and confirms all contact ledgers, including the unique risk and both circle intersections. The proof is finite exact algebra, not floating-point acceptance.

## Three archive lenses and scope

- [HYP-2176 n22 coimage/deletion frontier](https://github.com/eliottcassidy2000/math/blob/66ce8272bc8930f123b172f8eedf2651f62367cb/05-knowledge/hypotheses/HYP-2176-unit-distance-n22-coimage-frontier.md): local cap repair must retain actual geometric intersection, not just the possible degree.
- [HYP-2188 frontier-gain ledger](https://github.com/eliottcassidy2000/math/blob/66ce8272bc8930f123b172f8eedf2651f62367cb/05-knowledge/hypotheses/HYP-2188-unit-distance-moser-beam-speedups.md): a finite list of arbitrary-plane high contacts replaces a lattice-only gain search.
- [HYP-2204 H-gap carrier reframing](https://github.com/eliottcassidy2000/math/blob/66ce8272bc8930f123b172f8eedf2651f62367cb/05-knowledge/hypotheses/HYP-2204-unit-distance-hgap-carrier-reframing.md): the 60-edge local maximum is a statement about actual point configurations, not a Hamilton count or a global edge bound.

Gauss's rank-four radius-two result is credited; the new radius-three theorem includes off-lattice inserts. The key repair card is exceptional at only TWO high centers, and its two possible low completions are both killed by exact geometric contacts. Independent arithmetic_bridges review checked arbitrary-plane completeness, all 1540 triple centers, all deletion cards and the last equilateral obstruction. No global u(22) result or unresolved upper-bound claim is made.
