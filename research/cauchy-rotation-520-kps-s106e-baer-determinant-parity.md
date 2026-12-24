# The two 360's have different actions: a determinant-parity register on Baer planes

Cauchy transfer 520, [kind-pasteur S106e](https://github.com/eliottcassidy2000/math/commit/2f00a40de4ca00cd5fd56fa906716ceb722fb497). The archive joins 360=|A_6|, the 360 undirected Hamilton cycles of K_7 and the 360 Fano (Baer) subplanes of PG(2,4). The numbers agree, but their natural group actions do not. Here is a direct determinant-parity proof of the hidden three-way partition of the latter, together with its exact intersection law.

## Three determinant classes
Write F4={0,1,w,w²} with w²=w+1, and B0=PG(2,2) embedded in PG(2,4). Every Fano subplane has a projective frame; sending it to the standard frame sends its three diagonal points to those of B0, so every such plane is A B0 for A in PGL(3,4). The stabilizer of B0 is PGL(3,2): precompose to fix the standard rational frame and a projectivity fixing a frame is identity. Thus there are |PGL(3,4)|/168=60480/168=360 planes. The determinant of a projective matrix is well-defined in F4* because every nonzero scalar has cube one; its value is constant on each subplane coset. The determinant-one group PSL(3,4) therefore has exactly three orbits, each of 120 subplanes.

**Parity theorem:** For any two planes B,B', their determinant labels agree iff |B∩B'| is odd (including the identical-plane case).

Proof: carry B to B0 and write B'=A B0, A=U+wV with U,V binary 3x3 matrices. For a nonzero y in F2³, Ay represents a rational point precisely when it lies in one of the three scalar multiples of F2³, namely when Vy=0, Uy=0, or (U+V)y=0. These three kernels have disjoint nonzero vectors, since A is invertible. Distinct y give distinct projective points. Thus
```
|B0∩A B0| = (2^null(U)-1)+(2^null(V)-1)+(2^null(U+V)-1).
```
Reduce mod two: this is the parity of the number of singular matrices among U,V,U+V. Put f(t)=det(U+tV)=a0+a1 t+a2 t²+a3 t³ over F2. The sum of the three nonsingularity indicators is f(0)+f(1)+a3=a1+a2. The intersection parity is consequently 1+a1+a2. On the other hand det A=f(w)=(a0+a2+a3)+(a1+a2)w, a nonzero field element. It equals 1 precisely if a1+a2=0. This proves the stated condition; applying an arbitrary projectivity multiplies both determinant labels by the same field unit, so the comparison is intrinsic.

## Exact intersection distributions per fixed plane
Each determinant class is a 2-(21,7,12) design with replication 40: PSL(3,4) is transitive on ordered distinct points because any projectivity on two points can adjust its determinant on a complementary independent direction while fixing the two points. Counting incidences yields 120*7/21=40 and 120*21/210=12. For distinct Baer planes the intersection has at most four points: five points of a Fano plane contain a projective frame (take the complement of a line through the two omitted points), and any two Fano subplanes sharing a frame coincide.

In the same class all distinct intersections have size 1 or 3. Relative to a fixed B, their counts sum to 119 and their intersection totals to 7*(40-1)=273. Thus 42 have size 1 and 77 have size 3.

In each of the two other classes intersection sizes are 0,2,4. Counts a0+a2+a4=120, 2a2+4a4=7*40, a2+6a4=21*12. Solving gives a0=8, a2=84, a4=28 in each class. In particular the disjointness graph is tripartite with 16 neighbors per plane, and the odd-intersection graph is exactly three 120-cliques. Two parity readings against reference planes in different classes identify every plane's class, and one binary reading cannot distinguish three outputs.

The binary 360x360 incidence Gram matrix is the direct sum of three all-one 120x120 blocks, hence rank exactly three. The incidence matrix itself has rank 12 and each class submatrix rank 10 by the exact replay below: the difference is a nine-dimensional radical invisible to pair parity. For clarity, rank three does not imply that the incidence vectors themselves live in dimension three.

## Why 360 does not give an equivariant identification with Hamilton cycles
Fix a vertex of K7. An undirected Hamilton cycle can be written as an ordering of the remaining six vertices, modulo reversal. Reversal has odd sign (15 inversions), so each undirected cycle has exactly one even representative. A6 acting on the six labels is therefore regular on the 360 undirected cycles.

On the Baer family every semilinear projectivity permutes the three determinant classes (field conjugation squares the label, projectivities multiply it). Any subgroup isomorphic to A6 must act trivially on the three classes, by simplicity of A6 and |S3|=6<360. Its orbits cannot exceed 120. Therefore no A6-equivariant bijection from the natural regular Hamilton-cycle action to the Baer planes under semilinear collineations exists. This says nothing about arbitrary relabeling bijections or Hamilton counts in an oriented tournament.

## Exact replay
Enumerate normalized invertible 3x3 matrices over F4, deduplicate their seven-point image masks, and compare the determinant colors of all 64,620 unordered pairs. Binary elimination checks the incidence ranks. 
```js
const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&4)a^=7}return r};
const norm=v=>{let k=v.find(x=>x);if(k===undefined)return null;let inv=[0,1,3,2][k];return v.map(x=>mul(x,inv)).join("")};
const det=a=>{let r=0;for(let [i,j,k] of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])r^=mul(mul(a[i],a[3+j]),a[6+k]);return r};
let pts=[];for(let i=1;i<64;i++){let s=norm([i&3,i>>2&3,i>>4&3]);if(!pts.includes(s))pts.push(s)}
let planes=new Map();for(let code=0;code<262144;code++){
 let a=Array.from({length:9},(_,i)=>code>>(2*i)&3),d=det(a);if(!d||a.find(x=>x)!==1)continue;
 let bits=0;for(let k=1;k<8;k++){
  let v=[0,1,2].map(i=>(k&1?a[3*i]:0)^(k&2?a[3*i+1]:0)^(k&4?a[3*i+2]:0));
  bits|=1<<pts.indexOf(norm(v));
 }
 if(planes.has(bits)&&planes.get(bits)!==d)throw Error("label");planes.set(bits,d);
}
let a=[...planes],pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
if(pts.length!==21||a.length!==360)throw Error("inventory");
for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)
 if(Boolean(pop(a[i][0]&a[j][0])%2)!==(a[i][1]===a[j][1]))throw Error("parity");
const rank=lst=>{let b=Array(21).fill(0),r=0;for(let x of lst){for(let i=20;i>=0;i--)if(x>>i&1){if(b[i])x^=b[i];else{b[i]=x;r++;break}}}return r};
if(rank(a.map(x=>x[0]))!==12||[1,2,3].some(d=>rank(a.filter(x=>x[1]===d).map(x=>x[0]))!==10))throw Error("rank");
```
Observed pair counts: same label size1:7560, size3:13860; different label size0:2880, size2:30240, size4:10080, matching the analytic distributions.

Archive lenses: [odd-square Baer verifier rigidity failure](https://github.com/eliottcassidy2000/math/commit/da094fda7233d3c44d62089cbf06158caf8226a4) keeps physical points; [Baer Frobenius signed-21 wall](https://github.com/eliottcassidy2000/math/commit/ee1a6fd333995aaef8549d557e786a814d116545) shows that field conjugation changes an actual class; [Baer SRG audit](https://github.com/eliottcassidy2000/math/commit/b64f6bfc844ab68cf13337d782aa2bea4ff574b5) gives uncolored intersection data, now explained by determinant parity. The [peer rank-three to rank-five determinant compensation](https://github.com/eliottcassidy2000/each-problem/commit/6c9f705b2212d6547fec1054deefb7ae92598ffe) is an integral comparison where retaining a marked pairing similarly changes determinant information; it is not the same finite-field action.

Next: the radical of the binary incidence form, and whether determinant-class colored intersection statistics admit a useful association-algebra reduction for Fano-derived tournaments. No Hamilton-spectrum, Moore or Pollock conclusion follows from the coincident numerical sizes.
