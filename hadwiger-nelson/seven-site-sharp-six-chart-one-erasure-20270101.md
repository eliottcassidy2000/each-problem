# Sharp simultaneous one-erasure regular seven-tournament row frame

**Proved, exact finite certificate.** Six regular tournaments on seven labeled vertices suffice for simultaneous full rank at every root after deleting any one tournament. Six is necessary by dimension. Together with the independent local K5 and perfect-ten constructions, the rank-erasure ladder for 0,1,2,3 deletions is 5,6,9,10. This is an algebraic frame theorem only, not an actual Hadwiger–Nelson color/Trace realization.

Use edges in lexicographic (i,j), 0<=i<j<=6; bit1 means i beats j (global converse has same rank). The six masks are
157447, 22129, 615757, 1006027, 1395561, 1132185.
At each root, rows have length6 with three plus and three minus, hence lie in the five-dimensional zero-sum subspace. Dropping last coordinate is an isomorphism of this subspace with R^5. All 42 signed 5x5 determinants (seven root rows, deleting each of six boards in order) are

|root| determinants |
|---|---|
|0|−16,−16,16,−16,−16,16|
|1|16,−16,−16,−16,−16,16|
|2|−16,16,16,−16,−16,−16|
|3|−16,−16,16,−16,−16,16|
|4|−16,−16,16,16,16,16|
|5|−16,−16,16,16,16,16|
|6|−16,−16,−16,−16,−16,−16|

Thus exact six-chart simultaneous one-erasure feasibility; any five of this bank prove the zero-erasure minimum.

## Constructor, rather than random subset search
At each vertex, choose the least other vertex as reference, negate each balanced row if needed so its reference sign is negative. The two remaining negatives are an edge of an auxiliary K5. The five remaining coordinates are 1−2(e_i+e_j), an invertible linear transform of the signless edge vector (matrix J/2−2I). The signless incidence rank on a connected graph is |V| for nonbipartite and |V|−1 for bipartite, since equations y_i+y_j=0 alternate signs along edges. Full rank on 5 sites requires a connected nonbipartite graph (two disjoint nonbipartite components cannot fit in five sites).
A six-distinct-edge bank survives any one deletion iff graph is two triangles meeting at one vertex. Indeed edge-deletion connectivity implies no bridges and degree>=2, so the connected five-vertex six-edge graph is bicyclic. Suppressing degree-two paths yields either a theta (two degree3 branch vertices) or a figure-eight (one degree4 vertex), since a separated dumbbell would contain bridges. Theta has either no odd cycles or both odd cycles sharing the same path, so a single edge kills all odd cycles. The figure-eight has two edge-disjoint cycles, each necessarily length3 on this five-site simple graph. There are 5*3=15 local masks. Repetitions are not needed. Enumerate the 1,320 regular converse classes, keep at each root the 15 admissible six-masks, and choose one fixed mask at root0. Extend a bank without repeating local classes at any root, deleting candidate masks not containing the partial bank. Choose the next least-populated missing root0 slot. This search reached the displayed witness in ten recursion nodes. The short independent determinant certificate below does not require trusting that search.

## Independent upper rungs
A direct exact-cover search found a separate ten-frame (105 recursion nodes):
157447,22129,957843,1471179,1222293,1651929,740173,404841,1512357,735715.
All ten local unoriented splits occur once at all seven roots. Their Gram (on six physical coordinates) is 12I−2J, diagonal10/off-diagonal−2. Removing up to three distinct K5 edges leaves a connected graph (edge connectivity4) with at least7 edges (maxcut6), hence nonbipartite. Thus nine suffice for two erasures and ten for three. The two-erasure lower bound follows even with repeated labeled edges: a graph on five sites surviving two erasures has every degree>=3, hence at least8 edges. If exactly8 edges, some site pair is nonadjacent (at most8 distinct edges), and their cut contains at least6 incident edges counting multiplicities. Deleting at most2 edges leaves a bipartite graph. Seven is also impossible by degree count. Three erasures force minimum degree4, hence at least10. This independently reproduces the already reported tight-ten/upper-rung construction, while six is the new missing rung. No claim of unique frames.

## Replay (exact determinant certificate)
~~~js
const six=[157447,22129,615757,1006027,1395561,1132185],
ten=[157447,22129,957843,1471179,1222293,1651929,740173,404841,1512357,735715],es=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)es.push([i,j]);
function row(m,i){return Array.from({length:7},(_,j)=>j).filter(j=>j!==i).map(j=>{let e=es.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));return ((m>>e&1)===(i<j?1:0))?1:-1})}
function det(A){A=A.map(r=>r.map(BigInt));let n=A.length,sign=1n,prev=1n;for(let k=0;k<n-1;k++){let p=A.findIndex((r,i)=>i>=k&&r[k]!==0n);if(p<0)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let v=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*v-A[i][k]*A[k][j])/prev;for(let i=k+1;i<n;i++)A[i][k]=0n;prev=v}return sign*A[n-1][n-1]}
for(let i=0;i<7;i++){
 let R=six.map(m=>row(m,i)),Z=ten.map(m=>row(m,i));if([...R,...Z].some(r=>r.reduce((a,b)=>a+b,0)))throw Error("regular");
 let d=R.map((_,k)=>det(R.filter((_,j)=>j!==k).map(r=>r.slice(0,5))));
 if(d.some(x=>x!==16n&&x!==-16n))throw Error("minor");console.log(i,d.map(String));
 let gram=Array.from({length:6},(_,a)=>Array.from({length:6},(_,b)=>Z.reduce((s,r)=>s+r[a]*r[b],0)));
 if(gram.some((r,a)=>r.some((v,b)=>v!==(a===b?10:-2))))throw Error("tight");
 let label=r=>{let sign=r[0];return r.map(x=>x*sign).join(",")};
 if(new Set(Z.map(label)).size!==10)throw Error("classes");
}
~~~

Prior: [five-class Petersen frame and parity erasure law](https://github.com/eliottcassidy2000/each-problem/blob/5ab5aecc0164841870fc1d35d4d2613d2df4feb9/hadwiger-nelson/lagrange-regular-frame-parity-and-sharp-erasure-cost.md), [Petersen two-atlas structure](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/three_to_five_duality_berggren_platonic_petersen_faces_20261208.md), [odd slot incidence span](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/heraclitus-pollock-odd-slot-span-law-octahedral-seven.md), [square/triangle transition](https://github.com/eliottcassidy2000/math/commit/29d36f57856ee4e5f6778a79721307e1e994530b). The local two-triangle figure-eight is an exact reason two odd cycles are essential, not a numerical analogy. The physical HN proof has much more than this simultaneous linear rank requirement.

## Optimal worst-case spectral robustness after a deletion

The bowtie gives a reference-free matching on the six physical neighbors. In the chosen reference chart, pair the reference with bowtie center, and pair the other four sites by the two noncenter edges. The six selected complementary sign rows are exactly the six possible splits with one of these three pairs split and the other two homogeneous with opposite signs (three choices of split pair, two unoriented sign configurations per choice). Consequently the 6x6 Gram is 6 on diagonal, +2 on matched pairs and -2 otherwise. Its spectrum is 0,4,4,4,12,12; the three pair-antisymmetric directions have eigenvalue4, the two pair-constant zero-sum directions eigenvalue12.

A deleted row v has squared norm2 in the pair-antisymmetric part and4 in the pair-constant part. The rank-one deletion leaves two eigenvalues4 and one eigenvalue12 unchanged. In the remaining orthonormal two-space its matrix is [[2,-sqrt(8)],[-sqrt(8),8]]. Thus every local single-deletion Gram has nonzero spectrum 4,4,12,5-sqrt(17),5+sqrt(17), independent of root or deleted chart. Product is1536; since the zero direction is the all-ones vector, each principal 5x5 minor is 1536/6=256, consistent with every coordinate-dropped square determinant of magnitude16.

This also proves the **sharp reweighting bound** for any one local bowtie and the simultaneous six-bank. Give nonnegative weights summing to 6. The minimum of the smallest eigenvalue on the zero-sum subspace over all six single erasures is concave in the weights (infimum of linear Rayleigh quadratics). Permuting the three matched pairs and switching their endpoints acts transitively on the six unoriented row classes, preserving each local optimization. Average a weight vector over that finite group; concavity guarantees no worse objective, and the result is the uniform weight vector. Uniform weights attain 5-sqrt(17). A simultaneous weighting cannot exceed this single-root optimum, and uniform weights attain it at every root. Hence the exact best worst-case surviving Gram lower eigenvalue is 5-sqrt(17) (or (5-sqrt(17))/6 for total weight1), not merely a nonzero determinant. This extends the independently identified bowtie matching spectrum without making any geometric trace assumption.
