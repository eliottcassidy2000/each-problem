# S336 transfer: triangle packing controls all eligible-slot weights

**Theorem (all orders).** In any tournament with triangle packing number k (maximum number of vertex-disjoint directed triangles), choose any h named hubs whose deletion leaves a transitive spine. In every locked Hamiltonian frame and at every unanchored spine site, the number r of eligible slots satisfies r≤k+1. This includes eligible slots separated by ineligible slots. Thus for fixed k the maximal Hamilton count among n-vertex tournaments of triangle packing number k has exponential growth base exactly k+1, even restricting to strong tournaments when k≥1.

Source: [S336 overlap and intercyclic classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/cubic/BALANCE_CUBIC_OVERLAP.md). It proves the two-hub triple-site/disjoint-triangles gate. This extends it to arbitrary named hub count, including nonconsecutive eligible slots. Cursor 289/5413.

## 1. Local certificate

Write a Hamilton path as R0,h1,R1,...,hh,Rh, in its actual hub order. Each run is increasing on the transitive spine. Lock its first and last vertices as necessary for all hub seams (empty runs are locked empty). Let v be a free site with eligible slots j1<...<jr. For each consecutive pair of eligible slots j_l,j_(l+1), take the directed subpath of this witness path from the final spine vertex a in slot j_l to the first spine vertex b in slot j_(l+1). As v is eligible in both, b<v<a in spine order. Therefore b→a, and the subpath closes to a directed cycle. It includes at least one hub. If two of these cycles meet the same interior eligible slot, the earlier cycle ends at its first vertex and the later begins at its last vertex. They are distinct since eligibility in an interior slot requires first<v<last. All the cycles are therefore vertex-disjoint. Each directed cycle in a tournament contains a directed triangle on a subset of its vertices: a shortest cycle in the induced tournament has length three, since any chord would shorten a longer one. We have r−1 vertex-disjoint triangles. This proves r≤k+1. The argument does not require the eligible slots to be consecutive, nor that every intermediate run be nonempty.

## 2. Sharp exponential bound for absolute counts

Take a *maximum* packing of k triangles. Its 3k vertices are a transversal of all directed triangles, otherwise another disjoint triangle could be added. The remaining tournament is transitive (absence of directed triangles implies transitivity). Use these h=3k named hubs. Let m=n−h.

The h! hub orders and at most (m+1)^(2h) choices of first/last seam endpoints (including empty sentinel) cover every Hamiltonian frame. Indeed the first run needs only its last endpoint, the last run only its first, each interior run needs both; empty markers are retained. Invalid frames contribute nothing. Within any frame each remaining spine site chooses one of at most k+1 slots, independently subject to its locked endpoints. Thus

H(T) ≤ (3k)! (m+1)^(6k) (k+1)^m.

For k=0, the tournament is transitive and H=1.

For every k≥1 and n≥3k+1 construct k hubs x_i and a spine ordered b_1,...,b_k, then n−3k free sites, then a_1,...,a_k. Require x_i→b_i and a_i→x_i, arbitrary other hub contacts and hub-hub arcs. The k triangles (x_i,b_i,a_i) are disjoint. Every triangle uses a hub, so k is the exact triangle packing number. The tournament is strong because every hub can reach and be reached from every central site via b_i and a_i; early and late sites attach by the same links. Fix any hub permutation, assign a_i as the previous slot's final anchor and b_i as the next slot's first anchor. All intermediate runs can be increasing since every b precedes every a; each free site can independently be in any of the k+1 slots. Hence H≥(k+1)^(n−3k). Combining the two bounds squeezes the nth root to k+1 for each fixed k. No claim about optimal polynomial prefactor or all absolute target realizations.

## 3. Exact full-overlap frame contribution for arbitrary h

With h hubs and pairwise distinct 2h anchors b_i<a_i, suppose the open intervals (b_i,a_i) share a free site. Choose the disjoint directed triangles x_i→b_i→a_i→x_i. For each of h! hub permutations the frame described above is valid. At any free v below the shared site, its eligible count is 1+# {i:b_i<v}; above the shared site it is 1+# {i:a_i>v}. On the intersection it is h+1. Thus the frame weight is independent of hub order. Conversely a frame having a fully eligible site determines exactly this tuple of disjoint triangles, by reading the endpoints of its seams. No different tuple or hub order duplicates a frame. Consequently the whole fully-overlapping portion is an exact sum of h! times these products over named anchor tuples. This is different from a triangle-packing count alone; the common intersection and its physical lengths are retained.

## 4. Verification and connections

The replay below builds literal tournaments, computes maximum triangle packing by subset recursion, enumerates bounded run-assignment charts and checks every actually eligible unanchored site of every valid sampled path. It found 27788 site checks, including 11147 with nonconsecutive eligible slots, and 4693 equality cases. The proof above, not this finite check, covers all sizes.

Three archive lenses:
- [March 21 Opus shadow compression audit](https://github.com/eliottcassidy2000/math/commit/61d3ab0abdfc32b077916ef493f122dd9818f3f8): an aggregate observer can correlate without determining all physical completions; here packing controls the maximum local alphabet but not the individual frame.
- [June 22 Codex generalized-doublet audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51008): retaining actual endpoint gaps instead of just a scalar cap motivates proving the nonconsecutive-slot variant.
- [July 19 Death-star gate completeness](https://github.com/eliottcassidy2000/math/commit/a26fc6391dbeb3b44f363b79698ea61773c25da0): packing seals identify which residual channel remains; here each adjacent pair of eligible slots spends a separate actual cycle.
- Peer [active-site budget and stability charge](https://github.com/eliottcassidy2000/each-problem/commit/94cf8e5e90f668bcae78622953e715bfbc05688a) bounds order in terms of H for a different purpose. The present bound prices the ordinary count from above using triangle-packing budget.

This suggests a new exact-target ladder: increasing the number of disjoint triangles from k to k+1 opens precisely one additional branch in the exponential alphabet. It does not yet prove Chan–Pak, does not identify a count with a local frame weight, and does not transfer to general Collatz.

```js
let seed=20261225;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function pack(A){let n=A.length,tri=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(A[i][j]+A[j][k]+A[k][i]===0||A[i][j]+A[j][k]+A[k][i]===3)tri.push((1<<i)|(1<<j)|(1<<k));let memo=new Map;function f(M){if(memo.has(M))return memo.get(M);let z=0;for(let t of tri)if((M&t)===t)z=Math.max(z,1+f(M^t));memo.set(M,z);return z}return f((1<<n)-1)}
function graph(h,m){let n=h+m,A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=j<m?1:rnd(2);A[j][i]=1-A[i][j]}return A}
let checks=0,noncon=0,tight=0;for(let trial=0;trial<180;trial++){let h=1+rnd(4),m=4+rnd(5),n=m+h,A=graph(h,m),K=pack(A);let perm=Array.from({length:h},(_,i)=>i+m);for(let i=h-1;i>0;i--){let j=rnd(i+1);[perm[i],perm[j]]=[perm[j],perm[i]]}
for(let mask=0;mask<Math.min((h+1)**m,3000);mask++){let runs=Array.from({length:h+1},()=>[]),p=[],z=mask;for(let i=0;i<m;i++){runs[z%(h+1)].push(i);z=Math.floor(z/(h+1))}for(let j=0;j<=h;j++){p.push(...runs[j]);if(j<h)p.push(perm[j])}
if(p.slice(1).some((x,i)=>!A[p[i]][x]))continue;
let anchor=new Set;for(let j=0;j<=h;j++)if(runs[j].length){if(j>0)anchor.add(runs[j][0]);if(j<h)anchor.add(runs[j].at(-1))}
for(let v=0;v<m;v++)if(!anchor.has(v)){let E=[];for(let j=0;j<=h;j++)if(runs[j].length&&(j===0||v>runs[j][0])&&(j===h||v<runs[j].at(-1)))E.push(j);if(E.length>K+1)throw Error("bad");if(!E.length)throw Error("unassigned");checks++;if(E.length===K+1)tight++;if(E.some((j,i)=>i&&j>E[i-1]+1))noncon++}
}}
console.log({checks,tight,noncon,seed})
```
