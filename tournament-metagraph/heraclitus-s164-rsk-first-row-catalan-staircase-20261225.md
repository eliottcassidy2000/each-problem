# S164 staircase RSK: exact first-row range and Catalan maximal chains

25 Dec 2026. Chronological source [S164](https://github.com/eliottcassidy2000/math/commit/a68b3b5a78a80fc1338c0b4b030b82a4a967eecd): actual staircase_rsk_paradox_s164d.py L1–230 (row insertion and transpose implementation), its full output L1–287, and broadcast/commit summary. This bounded receipt develops the RSK part of the session; it does not independently establish the archive's other evacuation or Hamiltonian conjectures.

For an ordered labeled tournament on n≥2 sites take its adjacency matrix A, write the 1 cells as a biword in increasing row then column, and use usual nondecreasing-row insertion as in the source. Let λ be the RSK shape. Then λ_1 is the largest number of 1 cells weakly increasing in both row and column (all cells distinct). This follows by the standard first-row patience-sorting invariant: after reading each letter, the jth row-one entry is the least possible ending letter of a nondecreasing subsequence of length j. Bumping the first strictly greater letter maintains that invariant.

**Theorem.** The exact range is every integer in [n−1,2n−3]. Moreover, λ_1=2n−3 exactly when the upper or lower strict staircase contains an entirely occupied monotone unit-step path between its two extreme corners. For a uniform labeled tournament, the expected number of these extreme paths is Catalan(n−2)/4^(n−2), so the probability of maximal λ_1 is at most this number (tends to zero as O(n^−3/2)).

Proof of lower bound: for each adjacent label pair {i,i+1} choose its actual oriented cell. These n−1 cells always form a weakly increasing chain in order of i, even when orientations alternate. Proof of upper bound: a distinct-cell chain has strictly increasing i+j, which is between 3 and 2n−1 in one-based coordinates. Its length is at most 2n−3.

The all-upper transitive tournament attains the upper bound. The lower bound is attained by the checkerboard orientation: for i<j orient upper when i+j is odd, lower when it is even. Inside either strict triangle all occupied cells have the same sum parity; a unit horizontal or vertical step cannot go from one strict triangle to the other without landing on the diagonal. Hence no pair of successive cells in a monotone chain can increase i+j by just one. The sum range then gives length at most n−1. One directed arc flip deletes one occupied cell and adds its transpose; the maximum chain length changes by at most one (remove the affected cell from either maximizing chain). A sequence of such flips between the two explicit extrema therefore realizes every intermediate length.

At upper equality a chain must contain exactly one cell at every sum value 3,…,2n−1 and each transition is a unit step. It cannot change strict triangle. On the upper side it starts at (1,2) and ends (n−1,n); the number of geometric paths staying strictly above the diagonal is Catalan(n−2). On the lower side the transpose enumeration is identical. Each path uses 2n−3 distinct unordered arc names, so has probability 2^−(2n−3) of being entirely occupied. Upper and lower maximal path events cannot coexist since they require opposite first-corner arc orientations. Linearity of expectation gives 2·Catalan(n−2)·2^−(2n−3)=Catalan(n−2)/4^(n−2), and the probability bound follows. This is a literal Dyck-path/staircase mechanism rather than a claim that a Catalan scalar determines the tournament.

## Labeled versus quotient correction

Under ordinary RSK, transposition swaps insertion and recording tableaux of the SAME shape for every nonnegative integer matrix, including permutation matrices: there is no exception where transpose-inversion gives the conjugate shape. Thus A^T=J−I−A proves converse invariance of the shape, as the archive eventually recognizes for 0–1 matrices, but not invariance under arbitrary simultaneous row/column relabeling. The transitive labeled order at n=3 has λ_1=3, while the same transitive tournament labeled with arcs 1→3,2→1,2→3 has λ_1=2; H=1 for both. Any numerical correlation from the archived labeled census must therefore not be read as an isomorphism-invariant identity. The fixed shape self-conjugacy of a partition and a self-converse tournament are also distinct assertions.

## Replay

Complete RSK first-row histograms (counts from n−1 through 2n−3):
n=2: 2;
n=3: 6,2;
n=4: 24,34,6;
n=5: 112,552,316,44;
n=6: 560,10094,15458,5944,712.
The checkerboard lower bound was also checked directly through n=100.

```js
function first(A){let P=[];for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)if(A[i][j]){let p=P.findIndex(x=>x>j);if(p<0)P.push(j);else P[p]=j}return P.length}
let ans=[];
for(let n=2;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let hist=Array(n-1).fill(0);
 for(let x=0;x<2**E.length;x++){
  let A=Array.from({length:n},()=>Array(n).fill(0));
  for(let [k,[i,j]] of E.entries())A[(x>>k)&1?i:j][(x>>k)&1?j:i]=1;
  let q=first(A);if(q<n-1||q>2*n-3)throw Error("range");
  hist[q-(n-1)]++;
 }
 ans.push(hist.join(","))
}
if(ans.join(";")!=="2;6,2;24,34,6;112,552,316,44;560,10094,15458,5944,712")throw Error("census");
for(let n=2;n<=100;n++){
 let A=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[(i+j)%2?i:j][(i+j)%2?j:i]=1;
 if(first(A)!==n-1)throw Error("checkerboard")
}
```

Three archive connections: [aligned metagraph constraints](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/micro_macro_descent_atlas_20261205/ALIGNED-METAGRAPH-CLIQUES-AND-THE-56-SLOT-BARRIER.md), [ballot staircases](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), and [two-block endpoint residuals](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe). Cauchy's [common Hamilton spine](https://github.com/eliottcassidy2000/each-problem/commit/be85159027b80f548d60df7be7288a6e82e6963e) similarly isolates literal physical paths, but the maximal RSK paths here are different: they are monotone paths in a matrix staircase, not directed Hamilton paths of the tournament.
