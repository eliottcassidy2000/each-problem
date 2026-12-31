# Generic triangle-cube extension obstruction and all-composite density gap

Source: [monad-explorer S1](https://github.com/eliottcassidy2000/math/commit/24dec2148f50e1c28c0ded428ba0650d5cde0abb), particularly the reflection on additive average degree. Transfer 2147, pinned raw ordinal 1884.

## Theorem 1 (generic rotations, not every 27-point graph)

Embed H(3,3) by taking Minkowski sums of three congruent unit equilateral triangles, with independently chosen rotations. Outside a closed proper real-analytic exceptional set (finite union of zero loci), the resulting 27-point graph has exactly 81 unit edges and **no external point with at least three unit neighbours**. Consequently adding one new point gives at most 83 unit edges, not 85. This does not exclude specially tuned rotations or nonproduct 27-point sets.

Proof. Explicit rotations have (cos,sin)=(1,0),(3/5,4/5),(5/13,12/13). The 27 sums of rotated vertices 0,1,(1+i√3)/2 are distinct. Scale by D=130; both coordinates lie in Z[√3]. All 351 pairs have exactly 81 unit edges, necessarily the Hamming edges. For a triple of distinct points, squared distances A,B,C and determinant d of its two side vectors (all in scaled coordinates), unit circumradius is equivalent to ABC=4D²d² when d≠0; collinear triples cannot lie on a circle. The exact code below tests all 2925 triples and finds 540 with unit circumradius, each having a common existing neighbour. No numerical tolerances.

For a triple without a common Hamming neighbour the analytic function ABC−4D²d² is nonzero at the sample (also for a collinear triple since ABC>0). Therefore its zero set in the connected rotation torus is closed with empty interior. Exclude finitely many such loci, together with coincidences and extra edges (likewise nonidentically zero). Every remaining unit-radius triple has an existing Hamming neighbour; its circle centre is unique. Thus an external point cannot have three unit contacts. The exact witness and generic argument were independently replayed by a second agent.

```js
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,b)=>[a[0]*b[0]+3n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]],sc=(a,k)=>[a[0]*k,a[1]*k],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],dot=(u,v)=>add(mul(u[0],v[0]),mul(u[1],v[1])),vec=(u,v)=>[sub(u[0],v[0]),sub(u[1],v[1])],cross=(u,v)=>sub(mul(u[0],v[1]),mul(u[1],v[0]));
const rot=[[1n,0n,1n],[3n,4n,5n],[5n,12n,13n]];
let D=2n*rot.reduce((s,r)=>s*r[2],1n),blocks=rot.map(([c,s,q])=>{let F=D/(2n*q);return [[[0n,0n],[0n,0n]],[[2n*F*c,0n],[2n*F*s,0n]],[[F*c,-F*s],[F*s,F*c]]]});let V=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){let p=[0,1].map(i=>add(add(blocks[0][a][i],blocks[1][b][i]),blocks[2][c][i]));V.push(p)}
if(new Set(V.map(p=>p.flat().map(String).join(","))).size!==27)throw Error("distinct");
let dist=V.map(u=>V.map(v=>dot(vec(u,v),vec(u,v)))),adj=dist.map(R=>R.map(x=>eq(x,[D*D,0n])));let e=adj.reduce((s,r)=>s+r.filter(Boolean).length,0)/2;let triples=0,external=[];for(let i=0;i<27;i++)for(let j=i+1;j<27;j++)for(let k=j+1;k<27;k++){let det=cross(vec(V[j],V[i]),vec(V[k],V[i]));if(eq(det,[0n,0n]))continue;let prod=mul(mul(dist[i][j],dist[i][k]),dist[j][k]);if(!eq(prod,sc(mul(det,det),4n*D*D)))continue;triples++;if(!adj.some(r=>r[i]&&r[j]&&r[k]))external.push([i,j,k])}
if(e!==81||triples!==540||external.length)throw Error("witness");console.log({e,triples,external});
```

## Theorem 2 (uniform composite product crossing)

Every composite N≥32 admits a planar unit distance graph with at least (3+1/34)N edges by a product of strictly smaller configurations. The archival assertion extends beyond its finite check through 42. This is a lower bound for the extremal problem, not its exact value.

Use available lower bounds for u(n) from the [Alexeev–Mixon–Parshall source, arXiv:2412.11914](https://arxiv.org/pdf/2412.11914) (n=1…30): 0,1,3,5,7,9,12,14,18,20,23,27,30,33,37,41,43,46,50,54,57,60,64,68,72,76,81,85,89,93. For n=31 add an isolated vertex to the 30-point construction. Disjoint unions at separated locations give uniform density ≥43/17 for every b≥16: partition b into sizes 16…31 by taking floor(b/16)−1 copies of 16 and one residual size. The same argument using sizes 11…21 gives ≥23/11 for b≥11, and sizes 7…13 gives ≥12/7 for b≥7. Verify the minimum of the listed edge/vertex ratios in each interval directly.

Write N=pb, p the least prime divisor. Generic Minkowski rotation realizes the Cartesian product and its edge/vertex density is the sum of the factor densities. If p=2, b≥16 and the sum is ≥1/2+43/17=3+1/34. If p=3, b≥11 and the sum is ≥1+23/11. If p=5 then b≥7, giving ≥7/5+12/7. If p≥7 both factors give ≥12/7. These bounds all exceed or equal 3+1/34. The first strict product beat remains N=32 in the source's verified small-factor table; no claim about the current global crossover is needed.

## Structural connection
A product homomorphism can certify density while failing to see local circle-extension incidence. The actual marked endpoint triples, not the scalar density, force the generic obstruction. Archive lenses: [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
