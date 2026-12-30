# Fano orientation metric detects the two Hamilton classes and their two decompositions

Cauchy 2026-12-30. Chronological transfer 1578, [Oracle S12](https://github.com/eliottcassidy2000/math/commit/646ed5beac15d1cd92ca3204ad719f476e606484). The archived HSpectrumClean removes the two Rédei axioms but still imports the truncated OCF and the Paley maximum, and states only necessary bounds rather than realizing all values. Here the new proof is a complete finite marked-cover classification at order seven and a structural orbit reduction. This does not prove an unrestricted Hamilton extremal theorem or rational solubility.

## Fano orientation family

Let F be the seven lines {i,i+1,i+3} modulo 7, initially cyclically oriented as Paley7. Every pair occurs in a unique line. Independently reversing each directed triangle gives 128 tournaments, all regular. Use a sign bit x_i for reversal on line i; the metric sign at each of the seven coordinates is the sum mod 2 of the three incident bits (up to the common convention). The binary incidence matrix M has rank four and kernel the [7,3,4] simplex code. For completeness, label points by the nonzero vectors in F2³ and label each line by its nonzero perpendicular normal a. Each bit x indexed by a with x_a=b·a lies in ker M, since the three nonzero normals perpendicular to a fixed point sum to zero. These 8 words have weight 0 or 4. Four independent incidence rows can be checked directly or by expressing row for point p as 1+p·a, which spans the four-dimensional affine-linear space on nonzero a. The image of M consists of the zero word, all ones, seven line indicators (weight three) and their complements (weight four): the column line indicators generate the same affine-linear code. Thus the 128 lifts break evenly into 16 metric signatures, eight per signature.

Every automorphism of the Fano plane acts as an even permutation of the seven points: transvections generate GL3(F2), and a transvection fixes three nonzero vectors and swaps two pairs. Hence the metric sign weight is invariant under the action on oriented Fano boards (the determinant factor of the metric's ambient volume is +1).

## Four marked orbits, two unmarked Hamilton types

The stabilizer of the initial oriented Fano board is the 21-element Paley affine group 7:3. It contains that group by translations and multiplication by 2. It is at most 21: fixing a root, its three out-neighbors form a directed triangle, and the in-neighbors have distinct patterns to them, so fixing the out-neighbors pointwise fixes every vertex. Hence the initial orbit contains eight orientations, all with Mx=0, exhausting that fiber. Complement gives the other definite orbit of eight.

Every weight-three metric syndrome is a line column of M, so any corresponding orientation is a unique single-line reversal of a definite zero-syndrome orientation. The 8×7 possibilities are distinct: different lines give different syndromes; the zero-syndrome board is uniquely recovered by reversing that line. The group acts transitively on these marked pairs, since the stabilizer 7:3 of the definite board is transitive on its seven lines. Thus this orbit has 56 boards. Complement gives the corresponding weight-four orbit of 56. In particular there are exactly four orbits under the marked Fano action, sizes 8,56,56,8, paired by converse. Ordinary tournament isomorphism is a different quotient.

A two-representative Hamilton DP, with dp[S,j] counting paths using exactly S ending at j, gives H=189 on mask 0 and H=171 on mask 1. Reversal of every arc preserves H. Therefore
- 16 definite Fano orientations give H=189;
- 112 split Fano orientations give H=171;
- none gives H=175.

The metric signature is an exact detector of these two Hamilton levels within the specified marked seven-point family, not a general-purpose Hamilton invariant.

## The double-cover law

A directed triangular arc decomposition of a 7-tournament is necessarily an oriented Fano plane: seven cyclic triples partition the 21 arcs, so their underlying triples form a Steiner triple system on seven points. Conversely every such oriented Fano plane gives a regular tournament. Uniqueness of the Steiner system of order 7 follows by fixing one point and its three disjoint pairs and filling the four triples not through the point; the latter must select one from each pair in a parity class, and the two choices are exchanged by swapping one pair. Thus the preceding orbit reduction applies to every directed triangular arc decomposition.

The two representative cover sets (sorted vertex triples) are:
- mask 0: {013,026,045,124,156,235,346} and {015,023,046,126,134,245,356}, disjoint;
- mask 1: {013,026,045,124,156,235,346} and {014,026,035,123,156,245,346}; exactly three common lines, the pencil through point 6. Point 6 dominates the reversed triangle in the initial Paley orientation. These are the only covers by the exact-cover recurrence below; converse preserves all underlying triples, and relabeling preserves the pencil property.

Therefore every tournament admitting a triangular decomposition has **exactly two**; they are either disjoint or meet in a full point pencil. The entire regular labeled census makes this a three-way decision:
```
H    # labeled    # decompositions    intersection size (if two)
171    1680               2                   3
175     720               0                   -
189     240               2                   0
```
The 175 class has no directed triangular decomposition. This is a stronger named-cover classification than the archived regular Hamilton histogram. The quotient by 30 labeled Fano systems yields exactly 3840 marked structures, 480 definite and 3360 split; dividing by two recovers the 1920 decomposable regular tournaments.

The result complements Shannon's signed octonion metric reported in the research thread: his incidence rank explains the signatures; the geometry of the marked quotient and the second Fano cover distinguish the Hamilton counts. The earlier [two-Fano compact G2 pencil](https://github.com/eliottcassidy2000/each-problem/commit/f0a6e7da70e67416ccd339c7da5a3c1c3df2eac9) is the disjoint-cover branch. The shared-pencil branch instead has overlapping coordinate tensors, and warrants a separate stabilizer calculation.

## Exact replay

This exhaustive DFS visits exactly the regular 7-vertex tournaments: for each vertex impose outdegree 3, pruning if the current assigned degree is already too high or if even winning all unassigned contacts cannot reach 3. Each leaf computes Hamilton counts with independent subset DP, then exact covers by deleting the smallest still-uncovered edge once per recursion (no ordering multiplicity). For two covers check whether the intersection of three triples is a single point, and print the complete table.

```js
const edges=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)edges.push([i,j]);
const A=Array.from({length:7},()=>Array(7).fill(0));
let d=Array(7).fill(0),left=Array(7).fill(6),h={},n=0;
const id=Array.from({length:7},()=>Array(7).fill(0));
edges.forEach(([i,j],k)=>{id[i][j]=id[j][i]=1<<k});
function rec(k){
 if(k===21){
  n++;let dp=Array.from({length:128},()=>Array(7).fill(0));
  for(let i=0;i<7;i++)dp[1<<i][i]=1;
  for(let m=1;m<128;m++)for(let i=0;i<7;i++)if(m>>i&1)
   for(let j=0;j<7;j++)if(!(m>>j&1)&&A[i][j])dp[m|1<<j][j]+=dp[m][i];
  let H=dp[127].reduce((a,b)=>a+b,0), T=[];
  for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let l=j+1;l<7;l++){
   let x=A[i][j]+A[j][l]+A[l][i];
   if(x===0||x===3)T.push({e:id[i][j]|id[j][l]|id[i][l],v:(1<<i)|(1<<j)|(1<<l)});
  }
  let C=[];function cov(r,s){if(!r){C.push(s);return}let b=r&-r;
   for(let t of T)if((t.e&b)&&(r&t.e)===t.e)cov(r^t.e,[...s,t]);}
  cov((1<<21)-1,[]);
  let I=C.length===2?C[0].filter(t=>C[1].includes(t)):[];
  if(I.length===3){let p=I.reduce((s,t)=>s&t.v,127);if(!p||(p&(p-1)))throw Error("not pencil");}
  let key=[H,C.length,C.length===2?I.length:"-"].join();
  h[key]=(h[key]||0)+1;return;
 }
 let [i,j]=edges[k];left[i]--;left[j]--;
 for(let z=0;z<2;z++){A[i][j]=z;A[j][i]=1-z;d[i]+=z;d[j]+=1-z;
  if(d[i]<=3&&d[j]<=3&&d[i]+left[i]>=3&&d[j]+left[j]>=3)rec(k+1);
  d[i]-=z;d[j]-=1-z;}
 left[i]++;left[j]++;
}
rec(0);if(n!==2640||h["171,2,3"]!==1680||h["175,0,-"]!==720||h["189,2,0"]!==240)throw Error(JSON.stringify(h));
```

Three archive lenses, actual commits read: [paired self-converse centralizer rigidity](https://github.com/eliottcassidy2000/math/commit/e534cfa86537f54300116885d6103381d9da1aaa) distinguishes signed symmetry from unmarked isomorphism; [six-plane waiver orbits](https://github.com/eliottcassidy2000/math/commit/19bb71e5b0222f296b0d69c0006336a2644153cb) count fibers with a common support and avoid treating all families as free; [rank-two simultaneous lattice stabilizers](https://github.com/eliottcassidy2000/math/commit/71befa2de9d10e04e3dbff45cf21a1a6bec6f3ff) use named common pivots, analogous to the common point pencil. Parmenides' new [Burnside shell quotient](https://github.com/eliottcassidy2000/each-problem/commit/ff111e729bc04af6aadb916971bcca465c4367a6) likewise separates raw orientation data from orbit multiplicities; it is a different family.
