# Cubic surface Petersen atlas: exact 216 charts and the Picard binary code

Transfer 617/5413, index 353, [Opus March 14 S82](https://github.com/eliottcassidy2000/math/commit/ce6b03f3b80e1e2b7eb156059ca17f6231fd2e8f). S82 observes 27 lines, ten contacts per line, 36 double-sixes and Petersen numerical echoes. A structural bridge exists. The [standard blowup chart](https://www.math.uni-bonn.de/people/huybrech/Notes.pdf#page=190), [Clebsch subconstituent](https://sarti.pages.math.cnrs.fr/home/SPC2025.pdf#page=11), and [Basak's 2026 monodromy paper](https://arxiv.org/abs/2607.01878) are relevant sources; the latter computes monodromy through Petersen labels, not the integral atlas computation below.

## Named Clebsch and Petersen charts

Use six blowup labels; line classes in Picard basis H,E_1,...,E_6 are exceptional E_i, L_ij=H−E_i−E_j, and Q_i=2H−sum_{j≠i}E_j. Intersection form diag(1,−1,...,−1). Distinct classes intersect when product equals one. Denote that graph by A (the complement of the usual Schläfli graph).

Mark E_6. Its ten neighbors are L_6i,Q_i (i=1,...,5), paired into five adjacent pairs. Each of the 16 other sites meets exactly one member of each pair. Read bit i=1 when it meets L_6i. The bit vectors are: E_j singleton {j}; L_ab triple {1,...,5} minus {a,b}; Q6 full 5-set. They are exactly the odd binary 5-words. Two of these sites intersect iff their Hamming distance is four. This makes the Clebsch graph explicit. Choose second marked line Q6: its ten non-neighbors within this Clebsch graph are exactly L_ab. Their intersection is disjointness of the pairs a,b, hence Petersen KG(5,2). Thus the geometric root pair, not a numerical equality, determines the 10-site Petersen core.

**Complete census:** for every unordered pair of skew lines take their common non-neighbors, omitting the pair itself. There are 216 such pairs and 216 distinct resulting ten-sets, each an induced Petersen. Conversely every induced Petersen in the 27-site line graph is one of these. Exhaustive backtracking below accepts 216 ten-subsets with each vertex degree 3, no triangles, and one common neighbor for each nonadjacent pair, which is the unique (10,3,0,1) graph. These tests are exact and the prefix filters preserve every candidate. All 216 canonical sets pass and there are no others. Equivalently the marked pair is uniquely recovered, as the two outside sites with zero contacts to the Petersen set. The code below also shows every chart's overlap histogram with all charts (including itself):
| shared sites |1|3|4|6|10|
|---|---:|---:|---:|---:|---:|
|count|10|110|60|35|1|
In particular no disjoint chart pair exists. This is different from the archive's 15 rational lines labeled by Petersen *edges* on the diagonal cubic.

## Integral incidence lattice

Let B be the 27×216 0/1 incidence matrix of sites versus these charts. Direct named sums give
BB^T=50I−6A+30J (diagonal 80, intersecting pair 24, skew pair 30).
The adjacency eigenvalues are 10 (1), 1 (20), −5 (6), so Gram eigenvalues are 800,44,80 with those multiplicities. One can derive A's two nonconstant eigenvalues from A²=5I−4A+5J (the 27-line graph is (27,10,1,5)). In particular B has full row rank; primes dividing its cokernel are among 2,5,11 by the Gram determinant.

Integer modular elimination gives B Smith multiplicities: 2: twenty units, seven valuation-one; 5: 26 units, one valuation-one; 11: all 27 units. Thus its integral image has index 640 and cokernel (Z/2)^7⊕Z/5, i.e. Smith factors 1^20,2^6,10. The actual quotient is explicit:
`im B = { z∈Z^27 : Σ z_i ≡0 mod5 and Σ z_i [line_i] ≡0 mod2 in Picard }`.
Each chart has ten sites and even Picard sum (checked all 216 columns; in the representative chart it is 10H−4Σ_(i≤5)E_i). The seven Picard coordinates are surjective mod2 since E_i and L_12 span. Together with the mod5 sum the indicated kernel has index 2^7·5; equality follows from the calculated Smith index. This retains the actual geometric congruence constraints rather than treating a Gram eigenvalue as a Smith factor.

**Dual binary code:** the mod2 row space of Picard coordinates is exactly the seven-dimensional dual to the chart span, and its weight enumerator is
1 + 27 z^11 + 36 z^12 + 36 z^15 + 27 z^16 + z^27.
For a functional with H bit a and r selected E_i bits, contribution from exceptionals is r; from L pairs is r(6−r) if a=0, else 15−r(6−r); from conics is r for even r and 6−r for odd r. Sum over r with multiplicity C(6,r). The all-one vector corresponds to all seven bits one. The 27 weight-11 words are precisely closed neighborhoods of lines: the intersection functional with that line has odd value on itself and each of ten contacts. The 36 weight-12 words are double-six supports: the 36 root pairs ±(E_i−E_j), ±(H−E_i−E_j−E_k), ±(2H−ΣE_i) are distinct mod2, orthogonal to the canonical class. Their ±1 contacts are six skew lines on each side of a double-six (this is verified directly with the given class list, or the standard E6 double-six correspondence). The complements supply the weights 16,15. The 7-dimensional code is thus literally a Picard observer, not the entire E6 root lattice or Golay code.

## Finite replay

```js
let lines=[];
for(let i=0;i<6;i++)lines.push([0,...Array.from({length:6},(_,j)=>+(i===j))]);
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)
 lines.push([1,...Array.from({length:6},(_,k)=>k===i||k===j?-1:0)]);
for(let i=0;i<6;i++)lines.push([2,...Array.from({length:6},(_,j)=>i===j?0:-1)]);
let dot=(v,w)=>v.reduce((s,x,k)=>s+(k?-1:1)*x*w[k],0);
let A=lines.map((v,i)=>lines.reduce((s,w,j)=>i!==j&&dot(v,w)===1?s|1<<j:s,0));
let pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
let all=(1<<27)-1,sets=new Set;
for(let i=0;i<27;i++)for(let j=i+1;j<27;j++)
 if(!(A[i]>>j&1))sets.add(all&~(A[i]|A[j]|1<<i|1<<j));
if(sets.size!==216)throw Error('pair fibers');
let actual=0;
function dfs(start,m,k){
 if(k===10){
  for(let x=m;x;x&=x-1){
   let i=31-Math.clz32(x&-x),v=A[i]&m;if(pc(v)!==3)return;
   for(let y=v;y;y&=y-1)if(A[31-Math.clz32(y&-y)]&v)return;
   for(let y=x&(x-1);y;y&=y-1){
    let j=31-Math.clz32(y&-y);
    if(!(A[i]>>j&1)&&pc(A[i]&A[j]&m)!==1)return;
   }
  }
  actual++;if(!sets.has(m))throw Error('new chart');return
 }
 for(let i=start;i<=27-(10-k);i++){
  let v=A[i]&m;if(pc(v)>3)continue;
  let ok=true;for(let x=v;x;x&=x-1){let j=31-Math.clz32(x&-x);if(pc(A[j]&m)>=3||A[j]&v){ok=false;break}}
  if(ok)dfs(i+1,m|1<<i,k+1)
 }
}
dfs(0,0,0);if(actual!==216)throw Error('complete census');
let S=[...sets],B=lines.map((_,i)=>S.map(s=>s>>i&1));
for(let m of S){
 let h={};for(let v of S){let k=pc(m&v);h[k]=(h[k]||0)+1}
 if(JSON.stringify(h)!==JSON.stringify({1:10,3:110,4:60,6:35,10:1}))throw Error('overlap');
 for(let k=0;k<7;k++)if(lines.reduce((s,v,i)=>s+v[k]*(m>>i&1),0)%2)throw Error('Picard parity');
}
for(let i=0;i<27;i++)for(let j=0;j<27;j++){
 let g=B[i].reduce((s,b,k)=>s+b*B[j][k],0);
 if(g!==50*(i===j)-6*(A[i]>>j&1)+30)throw Error('Gram');
}
function smithLocal(p,K){
 let M=p**K,mod=x=>(x%M+M)%M,a=B.map(r=>r.slice()),h={};
 function vp(x){let v=0;while(v<K&&x%p===0){v++;x/=p}return v}
 for(let k=0;k<27;k++){
  let v=K,ii=k,jj=k;
  for(let i=k;i<27;i++)for(let j=k;j<216;j++){let w=vp(a[i][j]);if(w<v)v=w,ii=i,jj=j}
  if(v===K){h[K]=(h[K]||0)+27-k;break}
  [a[k],a[ii]]=[a[ii],a[k]];
  for(let i=0;i<27;i++)[a[i][k],a[i][jj]]=[a[i][jj],a[i][k]];
  let z=p**v,base=a[k][k]/z,Nv=M/z,inv=1;
  while(base*inv%Nv!==1)inv++;
  for(let i=k+1;i<27;i++){
   let t=mod(a[i][k]/z*inv)%Nv;
   for(let j=k;j<216;j++)a[i][j]=mod(a[i][j]-t*a[k][j]);
  }
  h[v]=(h[v]||0)+1;
 }
 return h;
}
console.log(actual,[2,5,11].map(p=>[p,smithLocal(p,4)]));
```

## Archive crosswalk

- [Pentagonal contacts and golden Hodge defect](https://github.com/eliottcassidy2000/math/blob/a34dfa581f3d49b3fd3761facfa8d1d350bd97e8/05-knowledge/results/riemann_clebsch_petersen_pentagonal_contact_and_hodge_golden_defect_20261211.md) keeps all fifteen rational Petersen edge labels and twelve Fourier lines; our atlas instead consists of all Petersen vertex subgraphs of the full intersection graph.
- [Wedge curvature Pollock Clebsch](https://github.com/eliottcassidy2000/math/blob/a34dfa581f3d49b3fd3761facfa8d1d350bd97e8/05-knowledge/results/wedge_curvature_pollock_clebsch_20261208/README.md) gives actual rational cancellation charts, a different selection of geometric lines.
- [Bad-five nodal axes](https://github.com/eliottcassidy2000/math/blob/a34dfa581f3d49b3fd3761facfa8d1d350bd97e8/05-knowledge/results/riemann_clebsch_bad_five_nodal_axes_and_primitive_norm_counts_20261211.md) distinguishes characteristic-five degeneration from a finite integral congruence. Our index-5 sum constraint is on combinatorial incidence, not the nodal degeneration theorem.
- Peer [Moore common discriminant part](https://github.com/eliottcassidy2000/each-problem/commit/52e2bc6306826764431488945b21143b8ab24d4f) continues the square-shift law with named saturated intersections. The Picard atlas gives another exact integral comparison, with a small explicit congruence code. Peer [six-state mod4 mixed operad](https://app.slack.com/archives/C0CR5PHT4LR/p1798231278053289) answers the previous radix parity request, not the present geometric incidence problem.

S82 audit: K6's archived f-vector (42,84,56,14) has 56 two-faces, not 120. Khovanov total ranks require specifying coefficient field and knot/link convention. The known cannonball solution and small numerical matches do not by themselves connect the geometric carriers. No Moore/Pollock, Fermat, BSD or other global proof claimed.
