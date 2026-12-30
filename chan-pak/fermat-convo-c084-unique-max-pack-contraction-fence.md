# C084: a sharp obstruction to literal odd-cycle-pack contraction

**Status:** proved all-order restricted theorem with a finite exact local lemma. Neither Chan–Pak nor Collatz is resolved. Source: authenticated convo.md, C084, UTF-16 range [835522,847443), FNV1a d581282c. Read in full; this section connects Moore spectral restrictions, Petersen shear, Fibonacci exchange and signed odd-cycle packing.

Let Z_T(z)=sum c_j z^j count unordered packs of pairwise vertex-disjoint simple directed odd cycles (length at least 3), c_0=1. The Hamilton-path identity H(T)=Z_T(2) is the tournament specialization of the Grinberg–Stanley formula (arXiv:2307.05569). The proposed contraction is R(Z)=1+(floor(c_1/2)+c_2)z+c_3 z^2+... .

**Theorem.** If max packing size r>=2 and c_r=1, either Z=(1+z)^r or c_(r-1)>=r+4. The gap is sharp.

Proof. Write the unique maximum pack P as r cycles. Each is a triangle: any longer directed cycle induces a subtournament containing a directed triangle, and replacement contradicts uniqueness. If two triangles have nonuniform cross arcs, their induced six-vertex board has exactly one disjoint triangle pair, since any alternative would extend by the other r-2 triangles. The following exhaustive local lemma shows it contains at least six odd cycles. Four distinct additional cycles, each crossing the two triangles, each give a distinct (r-1)-pack with the remaining r-2 triangles. In addition there are r original single deletions of P.

Otherwise all pairs of triangles have uniform cross arcs. Every vertex outside P sees each triangle uniformly: a mixed orientation to a directed triangle creates a directed triangle with the outside vertex and two of the original triangle, contradicting uniqueness. Contract the triangles, leaving singleton vertices. In the quotient any directed triangle with zero module vertices adds a disjoint triangle; with one module vertex it replaces that triangle; with three modules it replaces all three by three disjoint transverse triangles. These are impossible. A directed triangle with two modules and a singleton gives nine distinct near-maximum packs, by choosing one vertex from either module and the singleton and retaining the remaining r-2. If c_(r-1)<r+4 there can therefore be no directed quotient triangle. The quotient is transitive, so all odd cycles are internal to the r triangles and Z=(1+z)^r.

Sharpness: join r-2 directed triangles in transitive order to a six-site board made of two directed triangles with all cross arcs pointing one way except one. The latter has six odd cycles and unique disjoint pair, giving (1+6z+z²)(1+z)^(r-2). Thus c_(r-1)=r+4.

## Exact local lemma

The 512 cross matrices between two fixed oriented triangles include 270 nonuniform matrices having exactly one disjoint triangle pair. Distribution by total odd cycles:
6:18, 9:36, 11:12, 12:54, 13:36, 14:36, 16:36, 19:36, 20:6.
The 18 minimizers are precisely the one-exception cross matrices, in either direction. Reproducible JavaScript:
```js
const n=6,cycles=[];
for(const l of [3,5]){
  function rec(a){if(a.length===l){cycles.push(a);return}
    for(let v=a[0]+1;v<n;v++)if(!a.includes(v))rec([...a,v])}
  for(let i=0;i<n;i++)rec([i])
}
let hist={},cts=0,sharp=[];
for(let mask=0;mask<512;mask++){
  let A=[2,4,1,16,32,8];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)
    if(mask>>(3*i+j)&1)A[i]|=1<<(j+3);else A[j+3]|=1<<i;
  let cs=cycles.filter(w=>w.every((v,i)=>A[v]>>w[(i+1)%w.length]&1));
  let ts=cs.filter(w=>w.length===3).map(w=>w.reduce((m,i)=>m|(1<<i),0)),z2=0;
  for(let i=0;i<ts.length;i++)for(let j=i+1;j<ts.length;j++)if(!(ts[i]&ts[j]))z2++;
  if(mask!==0&&mask!==511&&z2===1){hist[cs.length]=(hist[cs.length]??0)+1;cts++;if(cs.length===6)sharp.push(mask)}
}
if(cts!==270||sharp.length!==18||Math.min(...Object.keys(hist).map(Number))!==6)throw Error("local lemma");
console.log(hist,cts,sharp)
```
Independent census of all 32768 labeled order-six tournaments agrees after orbit weighting.

## Contraction obstruction
For k=3, R((1+z)^3)=1+4z+z², with r=2 and c_1=r+2. For k>=4, r=k-1 and c_(r-1)=k=r+1. Neither is the binomial nor reaches the sharp gap. Consequently **no tournament of any order** realizes the contracted polynomial for any k>=3. This is not a scalar obstruction: e.g. 13=R((1+z)^3)(2) is realized by the five-vertex tournament with row bitmasks [18,8,3,5,14] (Hamilton path count by exact permutation enumeration). For k=2 the polynomial is realizable by a four-vertex two-triangle tournament. The physical packing lift is more restrictive than the scalar image.

## Provenance and bridges
- [7/21 marked odd Moore ring](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_matrix_odd_moore_ring_7_21_20261208.md): support constraints in a fixed marked ring.
- [Berggren second-order carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_berggren_second_order_carry_20261209.md): equality at modulus 49 fails to control the next physical packet at 7³.
- [Littlewood 27 nilpotent matrix](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/littlewood_collatz27_nilpotent_matrix_and_marked_moore_cycle_20261212.md): averaged rank ladder 27→9→3→1. Formal compression does not imply realizability.
- [Euclid's nonrectangular seam](https://github.com/eliottcassidy2000/each-problem/commit/ad6ab1d42d673d5f4526e836fc2c5811bbcb8a36): the two triangle cross-orientations are a local joint register, not two independently admissible shores.

No claim about uniqueness of all sharp-gap boards or unrestricted scalar contraction. The next question is whether all sharp boards arise from one exceptional cross-edge pair.
