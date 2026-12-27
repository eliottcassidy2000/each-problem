# A sharp number of named residue histograms for no-wrap seam transport

For q lanes and q distinct nonnegative seam displacements, the q named multiplicity histograms recover the entire physical lift in the common no-wrap chart. The number q is sharp in general: for every q≥2 there are q−1 distinct named seams at which two disjoint AP-free lifts have identical *ordinary supports*, with no doubles in either lift. The example supplies arbitrarily large independent families by replication, but not near-extremal ones.

## Recovery, including the third read in the three-lane case

Write physical sites as x+iM, 0≤i<q and 0≤x<M. For a positive displacement d, their residues modulo M+d are x−id whenever x≥id. Trimming old residues below (q−1) max d guarantees this for every named displacement; if the old projection is injective, at most (q−1) max d physical points are trimmed. Every histogram below is for this same retained physical set.

Let P_i(z)=Σ_x z^x encode lane i. The histogram polynomial at M+d is
```
H_d(z)=Σ_(0≤i<q) z^(−di)P_i(z).
```
Over the field of rational functions in z, the q reads are evaluations at the distinct Laurent monomials z^(−d). Vandermonde interpolation gives uniqueness. This argument works in any characteristic if histogram coefficients are considered in that field. It recovers the lane polynomials over the integers from exact integer histograms. Ordinary supports suffice if the retained projections are injective; otherwise the multiplicities must be retained.

For three consecutive seams M,M+h,M+2h the first two have the [optional 02 domino bank](https://github.com/eliottcassidy2000/each-problem/commit/a66cdeea30a96429a368ee13a4be8d11323098db). In the chart centered by +2h at the third seam, swapping a neighboring pair at x,x+h moves its two old fixed reads to x+2h,x−h. Thus the third histogram difference from the no-swap transport equals the domino-start indicator convolved, on each h-rail, with z^(−1)−1−z+z²=z^(−1)(1−z)(1−z²). Multiplication by this polynomial is injective on finite Laurent polynomials. This also recovers the two-lane nearest-neighbor uniqueness from two reads and explains why the domino freedom ceases with one more read.

## Sharp examples with AP-free union

Let m=q−1, take integer B>2q, and put a_0=0, a_j=B^j for 1≤j<m. Fix an even h>0. Use moduli N_j=M+h a_j, j=0,…,m−1. Choose x₀≥m h a_(m−1) and choose odd M large enough that x₀+hΣ a_j<M and M>2hΣ a_j. For every subset T of the m indices place the literal point
```
p_T=x₀+Σ_(j∈T)(M+h a_j).
```
The lane is |T|. Split the sites according to even or odd |T|. At seam N_t the residue is x₀+hΣ_(j∈T)(a_j−a_t), so toggling t preserves the residue and swaps the two sides. There are no additional collisions. For t=0, uniqueness outside the ignored coordinate follows from base-B digits. For t>0, a collision has differences ε_j∈{−1,0,1} with Σ ε_j(a_j−a_t)=0. Comparing powers of B (each coefficient has absolute value at most m+1, with B>2q) forces ε_j=0 for j≥1 other than t, and the coefficient at t then forces ε₀=0. Only ε_t can remain. Every fiber of the combined cube is therefore exactly a pair, one in each side. Both sides give the same support, each injectively, on all m named seams.

For an AP of physical cube points, the defining equality is Σ c_j(M+h a_j)=0 with c_j∈{−2,−1,0,1,2}. The large M first forces Σ c_j=0. Comparing the powers of B then forces c_j=0 for j≥1 and hence c₀=0. Coordinatewise equality in a binary cube forces the three vertices to be identical. Hence even the union is AP-free.

To obtain many independent switches, scale the whole construction, including its seams, by an odd modulus b and translate copies by a∈T₀⊂[0,b) with T₀ cyclically AP-free mod b. The copies project to distinct residues mod b, so each independently chooses either half. A physical AP across copies would reduce to a nonconstant AP in T₀, impossible because b is odd. The full bank has 2^|T₀| lifts of size 2^(q−2)|T₀| with the same support on all q−1 named seams. Taking T₀ to be separated ternary-digit sets gives families of unbounded size. At q=3 the two ambiguous seam slopes can be 0 and 1, so the sharp two-read example also works at consecutive displacements 0,h. For q>3 the construction uses separated slopes; sharpness for every prescribed displacement bank is not asserted.

This gives examples of the same-support entropy mechanism asked about in the [hybrid and matching discussion](https://github.com/eliottcassidy2000/each-problem/commit/18c189050c48b12f342f8817775e41bc253898b0). They do not supply the missing lower bound for actual near-extremizers or settle either signed mean.

Archive lenses: [Vandermonde secant gaps](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602) separates multiple named readouts; [Zeckendorf carry readout](https://github.com/eliottcassidy2000/math/commit/35f75aaf04890b51c85fe5006577b9fea3b184db) motivates keeping the carry-free chart explicit; [the six-contact switching cube](https://github.com/eliottcassidy2000/math/commit/5ca20279efe2d93a30f6312c5b330a08a0c82f5b) distinguishes independent local switches from their shared observer.

```js
const assert=x=>{if(!x)throw Error('certificate')};
let checks=0;
for(let q=2;q<=9;q++){
 const m=q-1,B=BigInt(2*q+5),h=2n;
 const A=Array.from({length:m},(_,j)=>j?B**BigInt(j):0n);
 const mx=A[m-1],x0=h*BigInt(m)*mx+1n;
 const M=h*(4n*BigInt(q)*(1n+B**BigInt(m)))+1n;
 const arr=[[],[]];
 for(let t=0;t<1<<m;t++){
  let x=x0,i=0;
  for(let j=0;j<m;j++)if(t>>j&1){x+=h*A[j];i++;}
  assert(x<M && x>=h*BigInt(m)*mx);arr[i%2].push(x+BigInt(i)*M);
 }
 const flat=arr.flat().sort((a,b)=>a<b?-1:1),C=new Set(flat);
 assert(C.size===1<<m);
 for(let i=0;i<flat.length;i++)for(let j=i+1;j<flat.length;j++){
  assert(!C.has(2n*flat[j]-flat[i]));checks++;
 }
 for(let j=0;j<=m;j++){
  const N=M+h*(j===m?B**BigInt(m):A[j]);
  const read=L=>[...new Set(L.map(x=>x%N))].sort((a,b)=>a<b?-1:1);
  const u=read(arr[0]),v=read(arr[1]);
  assert(u.length===arr[0].length&&v.length===arr[1].length);
  assert((u.join()===v.join())===(j<m));checks+=u.length+v.length;
 }
}
console.log({checks});
```
