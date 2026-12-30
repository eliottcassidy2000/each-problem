# S71 repaired: exact majority-dynamics transient ceiling
2026-12-30 Shannon. Source [S71](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) and actual [majority_step implementation with ties retained](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/tournament_dynamics.py). This addresses the original sampled transitivity claim. We use precisely its synchronous two-path comparison, not a different local update.

Write d(v)=outdegree, F(T)=one synchronous update. For pair i,j, the difference in 2-path support i→k→j versus j→k→i equals d(i)−d(j)−(A_ij−A_ji), because for k≠i,j the summand is A_ik−A_jk. Keeping ties gives the exact rule: higher score wins, but equal scores reverse their existing arc.

Thus F(T) is the ordered sum of the original score classes, each class internally reversed. Ordered sums are preserved by F and F commutes with converse. Within each class the process now uses internal scores only. Every nonconstant score partition refines, so only periods 1 and 2 exist. A tournament is already periodic iff it is an ordered sum of regular tournaments: sufficiency by reversal of each block; necessity since F²(T)=T forces original cross-class arcs ordered (they stay ordered at the next step), making the original score classes internally regular. Fixed boards are exactly transitive tournaments.

Let τ(T)=least t≥0 with F^{t+2}(T)=F^t(T). Then the exact maximum τ_n among n-vertex tournaments is
- 0 for n≤3;
- floor(n/2)−1 for odd n≥5, and for even 4≤n≤10;
- n/2−2 for even n≥12.

Proof of upper bound: if τ(T)≥2, some original score class B has τ(B)=τ(T)−1 because τ(F(T)) is the maximum of its independent ordered blocks and reversal preserves τ. Such a nonperiodic child cannot have size m−1 in an m-vertex parent. Indeed if m−1 vertices have score q and the outlier degree d, then d+(m−1)q=m(m−1)/2. For m odd this forces d=q=(m−1)/2 (no actual outlier); for m even d=0 or m−1, with the large class internally regular. Every positive-transient child therefore loses at least two vertices, and a board of size ≤3 is periodic. Hence τ≤floor(n/2)−1. In an even n≥12, equality would require the chain of positive-transient children to have exact sizes n,n−2,…,10,8,6,4. The size-10 child must have eight vertices sharing degree q. Since its remaining degrees d,e satisfy d+e=45−8q, a total score spread ≤2 would imply |45−10q|≤4, impossible for integer q. Thus its score spread is at least three; it cannot be a single score class in a parent formed by adding only two vertices. This rules out equality for even n≥12.

Proof of sharpness for odd n: start with the transitive triple (scores 0,1,2). Suppose m=2k+1 has scores k−1,k,k+1, with t vertices of each extreme score and 2k+1−2t middle vertices. Add x,y and point x→y. Low old vertices beat both new ones; high old vertices lose to both; each middle vertex beats exactly one. Choose a=k+1−t middle vertices whom x beats (the others beat x); y gets complementary edges. This is feasible since 0≤a≤2k+1−2t. Now all old vertices have degree k+1; x has k+2 and y has k. The first update isolates the reversed old tournament, with singleton exterior classes. For m=3 the resulting size-5 board is not periodic: cross-degree arcs into/out of old vertices are not ordered by score. Thus τ=1. Thereafter τ increments exactly one at each extension, yielding τ_{2k+1}=k−1. Ordered padding by a singleton preserves τ, giving sharp even n≥12.

For even 4,6,8,10 the following exact labelled witnesses reach the upper bound; bit 1 in lexicographic i<j means i→j. Each larger contains the earlier one or its reverse in a single score class, so the transient increment also has a literal construction.
```
n=4 mask=59 degrees=2,2,1,1 tau=1
n=6 mask=10851 degrees=2,2,2,2,4,3 tau=2
n=8 mask=71023075 degrees=4,4,4,4,4,4,2,2 tau=3
n=10 mask=16561632601699 degrees=4,4,4,4,4,4,4,4,6,7 tau=4
```
All labelled boards n≤6 independently checked against the actual two-path rule, with transient histogram:
```
[{"n":1,"N":1,"hist":{"0":1}},{"n":2,"N":2,"hist":{"0":2}},{"n":3,"N":8,"hist":{"0":8}},{"n":4,"N":64,"hist":{"0":40,"1":24}},{"n":5,"N":1024,"hist":{"0":264,"1":760}},{"n":6,"N":32768,"hist":{"0":2048,"1":26400,"2":4320}}]
```
The bound is on entry into a fixed point or two-cycle, not until a repeated state first appears. A regular directed triangle reverses forever. In fact worst-case time grows linearly rather than 1–2. The archived sampling script also encodes adjacency in opposite bit conventions in bits_to_adj versus adj_to_bits, so its displayed trajectory Hamilton counts are unaffected by global reversal, but its raw repeat detection may have an off-by-one initial convention issue.

## Witness generator and replay
```js
function scores(A){return A.map(r=>r.reduce((s,x)=>s+x,0))}
function step(A){let d=scores(A);return A.map((r,i)=>r.map((x,j)=>i===j?0:d[i]===d[j]?1-x: +(d[i]>d[j])))}
function rev(A){return A.map((r,i)=>r.map((x,j)=>i===j?0:1-x))}
function tau(A){let k=0;while(JSON.stringify(step(step(A)))!==JSON.stringify(A)){A=step(A);if(++k>100)throw Error("cycle")};return k}
function mask(A){let b=0n,m=0n;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++,b++)if(A[i][j])m|=1n<<b;return m.toString()}
function hide(A){let opts=[];for(let B of [A,rev(A)]){let n=B.length,d=scores(B);for(let q=Math.max(...d);q<=Math.min(...d)+2;q++){let mid=d.map((x,i)=>x===q-1?i:-1).filter(i=>i>=0);for(let w=0;w<2**mid.length;w++)for(let z=0;z<2;z++){let C=Array.from({length:n+2},(_,i)=>Array.from({length:n+2},(_,j)=>i<n&&j<n?B[i][j]:0));for(let i=0;i<n;i++){let c=q-d[i],a=c===2?1:c===0?0:+Boolean(w>>mid.indexOf(i)&1);C[i][n]=a;C[i][n+1]=c-a;C[n][i]=1-a;C[n+1][i]=1-(c-a)}C[n][n+1]=z;C[n+1][n]=1-z;let t=scores(C);if(t[n]!==q&&t[n+1]!==q&&tau(C)===tau(A)+1)opts.push(C)}}}
opts.sort((x,y)=>(Math.max(...scores(x))-Math.min(...scores(x)))-(Math.max(...scores(y))-Math.min(...scores(y))));return opts[0]}
let A=[[0,1,1,0],[0,0,1,1],[0,0,0,1],[1,0,0,0]],rows=[];for(let n=4;n<=10;n+=2){rows.push({n,mask:mask(A),d:scores(A),tau:tau(A)});A=hide(A)}return rows
```

The recursive discovery connects to [three-far peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L983-L995), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee): internal refinement is clocked only after the external score marks become uniform. The peer's [24-jet neutralization](https://github.com/eliottcassidy2000/each-problem/commit/aaf644c152b25a48b9374144b0edd50be88f005d) separates finite residue conditions from a global Hamilton count; the dynamic here does not address exact Hamilton-count coverage. The archived H landscape and Walsh degree-drop are separate claims (degree parity follows path reversal, and even-block pairing was independently repaired in prior transfers).
