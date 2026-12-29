# S88 transfer: the Baer disjointness graph has a seven-cell geometric quotient and rank 255

Pinned [S88 source](https://github.com/eliottcassidy2000/math/commit/5c274c44e8db140570cc42a80e88bd012b0482f7) computed the 360 Baer subplanes of PG(2,4) and the 960 three-plane partitions, with disjointness graph valency 16, each edge in exactly one triangle. This extends that census to the exact diameter, the full integral spectrum, and the geometric distinction missed by the raw intersection count.

Identify F4 with {0,1,2,3}, using XOR for addition and multiplication modulo x²+x+1. A point is a nonzero vector in F4³, divided by its first nonzero coordinate. Every Baer subplane is the image of the standard F2-subplane by an invertible F4 linear map (a projective quadrangle determines a projectivity). Enumerate columns a,b,c in F4³, and form the seven nonzero F2 sums. Keep just those giving seven distinct normalized projective points; these coincide with the invertible-column choices, since an F4 rank≤2 span has at most five projective points. Exactly 360 distinct seven-point masks result. This description is complete by the projective quadrangle characterization and gives transitivity of PGL(3,4) on those masks; no reliance on the sampled archive nonedge counts.

For a fixed root Baer plane, the following seven cells are determined by (graph distance, intersection size):
 (0,7), (1,0), (2,3), (2,4), (3,1), (3,2), (4,3).

Sizes 1,16,56,56,42,168,21. The two size-three intersection cells have a *literal geometric distinction*: all 56 distance-two intersections consist of three noncollinear points; all 21 distance-four intersections consist of three collinear points. Thus distance four exactly means the intersection is a Fano line. In particular, raw intersection size 3 does not identify the distance. Distance layers are 1,16,112,210,21, and the graph is connected of diameter four.

The number of neighbors in the seven cells is constant on each cell, with exact quotient (rows and columns in the above order):
```
0 16  0  0  0  0 0
1  1  7  7  0  0 0
0  2  0  2  0 12 0
0  2  2  0  6  6 0
0  0  0  8  0  8 0
0  0  4  2  2  6 2
0  0  0  0  0 16 0
```
These rows were checked on every one of the 360 nodes, with PGL transitivity guaranteeing the same for every root. Neighbor counts in the distance-three layer differ, so the graph is not distance regular either. The first row and second row confirm the unique disjoint-pair completion: every edge belongs to exactly one triangle, and 360*16/6=960. Pairwise adjacency has lambda=1; nonadjacent pairs have two common neighbors at distance two and zero at distance three or four.

The characteristic polynomial of the quotient Q is x(x−16)(x−6)(x−4)(x+3)(x+8)^2. It is symmetrizable by the diagonal matrix of square roots of cell sizes (since size_i Q_ij=size_j Q_ji). Consequently the squarefree product annihilates Q. This also annihilates the full adjacency A: the root unit vector belongs to the seven-dimensional cell-constant subspace and its orbit under A stays in that subspace; conjugate to every vertex by PGL and apply the same annihilator to all coordinate vectors. No omitted eigenspaces can contribute a seventh distinct eigenvalue.

The trace powers for k=0..5 are 360,0,5760,5760,259200,835200, from the root entry of Q^k times 360. Lagrange interpolation at the six candidate distinct eigenvalues gives the following exact full multiplicities:
 
| Eigenvalue | Multiplicity |
|---:|---:|
|16|1|
|6|64|
|4|40|
|0|105|
|−3|128|
|−8|22|

The multiplicities sum to 360 and the trace moments through k=11 were independently obtained by sparse graph multiplication. In particular the rank over Q is exactly **255 = 2^8−1**, the nullity 105. This is an actual rank quantity, not merely the numerical echo of Ramanujan and Lagrange's byte-aligned two-run cutoff 255. The ordinary distance relation needs seven geometric cells even though the adjacency algebra has only six distinct spectral modes.

## Self-contained exact enumeration

```javascript
const mul=(a,b)=>{let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&4)a^=7}return z};
const norm=v=>{let a=v.find(x=>x);if(!a)return -1;
  let i=a===1?1:a===2?3:2;return v.reduce((s,x)=>4*s+mul(x,i),0)};
const V=x=>[x>>4,x>>2&3,x&3],pc=x=>x.toString(2).replace(/0/g,"").length;
let pts=[];for(let p=1;p<64;p++)if(norm(V(p))===p)pts.push(p);
let id=new Map(pts.map((p,i)=>[p,i])),P=new Set;
for(let a=1;a<64;a++)for(let b=1;b<64;b++){
 if(norm(V(a))===norm(V(b)))continue;
 for(let c=1;c<64;c++){let mask=0,ok=true;
  for(let s=1;s<8;s++){let d=norm(V((s&1?a:0)^(s&2?b:0)^(s&4?c:0)));
   if(d<0){ok=false;break}mask|=1<<id.get(d)}
  if(ok&&pc(mask)===7)P.add(mask);
 }}
let masks=[...P],N=masks.length,A=masks.map(v=>masks.flatMap((w,j)=>(v&w)===0?[j]:[]));
let d=Array(N).fill(-1),queue=[0];d[0]=0;
for(let i=0;i<queue.length;i++)for(let j of A[queue[i]])if(d[j]<0){d[j]=d[queue[i]]+1;queue.push(j)}
let keys=["0:7","1:0","2:3","2:4","3:1","3:2","4:3"],
 k=masks.map((v,i)=>d[i]+":"+pc(v&masks[0]));
let Q=keys.map(x=>{let rows=k.flatMap((y,i)=>x===y?[keys.map(z=>A[i].filter(j=>k[j]===z).length)]:[]);
 if(rows.some(r=>r.join()!==rows[0].join()))throw Error("not equitable");return rows[0]});
console.log(N,keys.map(x=>k.filter(y=>x===y).length),Q);
let p=Array(N).fill(0n);p[0]=1n;for(let t=0;t<12;t++){console.log(t,String(BigInt(N)*p[0]));p=A.map(row=>row.reduce((s,j)=>s+p[j],0n))}
```
The distance-four line check uses the F4 determinant of the three shared representatives; 21 collinear, 56 independent among distance-two size-three intersections. The projective point labels and graph masks are all exact integers; the characteristic polynomial and multiplicities use integral moment arithmetic.

Three archive lenses: [Fano matching design](https://github.com/eliottcassidy2000/each-problem/commit/df60a761bf6a800622d71505faa8cc2c79db4e75), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). In relation to Weil's distinct two-root maps and Cauchy's edge-orbit law, one more marked question arises: can the rank-255 span be realized by a family of actual geometric line indicators rather than a spectral basis? The equality of 255 to the byte cutoff alone has no structural implication.
