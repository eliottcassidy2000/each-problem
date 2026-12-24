# Sharp binary Gram tomography bank, including one erasure

Source [tournament Gram binary tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_gram_binary_tomography_20261209/README.md) gives rooted recovery from unweighted plus one distinct-weight matrix and a regular-module collision when a cut fails to split it. Three structural roots: [paired binary tilings](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paired_tilings_multiplication_wedge_20261209/README.md), [primitive tournament Moore holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primitive_tournament_moore_holonomy_20261208/README.md), [integer Gram criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_real_integer_pick_matrices_20261209/README.md). Here the measurements are **only binary marked Grams** with no unweighted Gram supplied as an extra measurement.

Let A be the labeled tournament adjacency, and choose k subsets S_j of its vertices once and for all. Receive A diag(1_(S_j)) A^T for all j. Give each column i its k-bit signature s_i of membership in these subsets.

**Exact criterion:** this bank reconstructs every labeled tournament iff the zero signature occurs at most once and every nonzero signature occurs at most twice. Consequently the sharp number of binary Gram reads is
```
k_min(n) = ceil(log2(n+1))-1
```
(n>=1), with no supplied ordinary Gram. If one adversarial erased read must be tolerated, the sharp number is instead ceil(log2(n+1)) for n>=2. This is about fixed banks and complete matrices, not individual scalar entropies or an efficient algorithm for deciding conjectural arithmetic Gram positivity.

## 1. Necessity: the physical module

If two vertices have zero signature, flipping their mutual arc changes only their two adjacency columns, neither measured. If three vertices share a nonzero signature, form a regular cyclic triangle module on those three labeled sites, and choose the rest of the board with uniform contacts to it. Reverse that triangle. Each subset either includes or omits the entire module, so the marked Gram remains unchanged by the regular-module calculation in the source (this also follows directly from the one-out-neighbor permutation matrices on the two orientations). Thus labels cannot be recovered. The same obstruction applies to any larger repeated signature by taking only three of its vertices.

## 2. Sufficiency: normalized signature eigenspaces and the two-column orientation

Append the known all-ones row to A, giving B. Each marked augmented Gram Z_j=B diag(s_ij) B^T is reconstructible from its original Gram: the extra column and row are the measured diagonal, because all entries are binary, and the bottom-right is |S_j|. Let r_i be the Hamming weight of signature i and let H=sum Z_j. By the source's full-column-rank lemma (A+A^T=J-I), B has independent columns. Thus H is invertible on the span V of the nonzero-signature columns. The commuting endomorphisms Z_j H^(-1)|_V act on column b_i by eigenvalue s_ij/r_i. Different nonzero signatures have different normalized eigenvalue tuples, even if they have different Hamming weights. Their common spectral projectors are exact rational polynomials in these maps on V; multiply a projector by H and divide by the common r_i of its group to obtain
```
G_C = Σ_(i∈signature group C) b_i b_i^T.
```
For a singleton group, the final column of G_C recovers b_i. A group of size two, say {u,v}, is also completely recoverable. At rows u and v the restriction to columns u,v has diagonal zeros and exactly one offdiagonal one. Thus the two entries G_C[u,u],G_C[v,v] are 1,0 in some order. If G_C[u,u]=1, then row u of G_C is exactly b_v^T (because A_uv=1 and A_uu=0); subtract b_v b_v^T and use the final coordinate to recover b_u. The other case interchanges u,v. Finally if a single zero-signature column i is omitted, its entries are determined by A_ji=1-A_ij for all j≠i and diagonal zero. This proves sufficiency without splitting all signature pairs.

There are 2^k-1 nonzero signatures, each of capacity two, and the all-zero signature of capacity one. Any n up to 2^(k+1)-1 can be assigned such a bank, proving the optimum. E.g. 3 labeled sites need only one cut on two sites; 7 need just two full matrices; 15 need three. The source's distinct-column spectral reconstruction is the singleton special case.

## 3. One erased probe: exact optimum

For any prescribed erased coordinate the remaining signatures have to satisfy the same criterion. Therefore for every adjacent pair of signatures (vertices of the k-cube), their combined multiplicity is <=2. For the edge from zero to any unit vector the stronger combined bound is <=1. Along any coordinate the disjoint perfect matching of cube vertices partitions the labels, and summing these capacities gives n<=2^k-1 (one edge has bound 1, the others bound 2).

Attainment: use every nonzero k-bit signature once, optionally omit some. After deleting any coordinate, each nonzero shortened signature has at most two lifts, and the zero shortened signature has at most the one nonzero lift. Hence reconstruction succeeds by the theorem. For n>=2 the resulting sharp number is ceil(log2(n+1)). For arbitrary s known erasures the exact feasibility criterion can be expressed without matrix algebra:
- every three distinct labels have at least s+1 coordinates on which their signatures are not all equal;
- every two distinct labels have at least s+1 coordinates on which at least one signature is 1.
Otherwise the bad coordinates can be erased so that three signatures coincide or two become zero; conversely these are precisely the two ways a surviving bank can fail. We do not claim an exact minimum k for s>=2.

## 4. A different loss than the endpoint Walsh rank

The low-rank hidden regular module is a physical ambiguity of measurements, whereas the preceding [endpoint Walsh rank law](https://github.com/eliottcassidy2000/each-problem/commit/928b7522b39b0d946b0674ad840575c4bf3c8e22) is a cancellation in a uniform average over boards. Both distinguish two named endpoint ports from three, but the proof here is a literal recovery of every column. The peer's [universal projection orbit collision](https://github.com/eliottcassidy2000/each-problem/commit/d4eb9a86967ea698f5a44c545e66b2b4080969e2) gives a parallel caution: a coarsened cycle index may be identical even when the joint port orbit differs. The repeated signature group is safe only up to size two because the tournament identity supplies its missing orientation. No statement about arbitrary binary matrices follows without that identity.

## 5. Independent finite replay

Every labeled tournament through n=6 has distinct response for the minimum bank with signatures floor((i+1)/2), i=0,...,n-1; and after each possible erasure of the robust bank with signatures i+1. Counts:

| n | minimal k | base boards | robust k | board-erasure tests |
|---:|---:|---:|---:|---:|
|2|1|2|2|4|
|3|1|8|2|16|
|4|2|64|3|192|
|5|2|1024|3|3072|
|6|2|32768|3|98304|

Replay:
```js
function count(n,sig,k,erase){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
let masks=Array(k).fill(0);for(let i=0;i<n;i++)for(let j=0;j<k;j++)if(sig[i]>>j&1)masks[j]|=1<<i;
let N=1<<E.length,seen=new Set();for(let t=0;t<N;t++){let a=Array(n).fill(0);for(let q=0;q<E.length;q++){let [i,j]=E[q];if(t>>q&1)a[j]|=1<<i;else a[i]|=1<<j}let key=[];
for(let z=0;z<k;z++)if(z!==erase)for(let i=0;i<n;i++)for(let j=i;j<n;j++){let x=a[i]&a[j]&masks[z],c=0;while(x){x&=x-1;c++}key.push(c)}
key=key.join(",");if(seen.has(key))throw Error("collision");seen.add(key)}return N}
for(let n=2;n<=6;n++){let k=Math.ceil(Math.log2(n+1))-1;
 count(n,Array.from({length:n},(_,i)=>Math.ceil(i/2)),k,-1);
 for(let j=0;j<k+1;j++)count(n,Array.from({length:n},(_,i)=>i+1),k+1,j)}
```
