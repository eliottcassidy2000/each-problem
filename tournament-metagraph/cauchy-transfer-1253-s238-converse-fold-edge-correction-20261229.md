# Transfer 1253 — exact converse-fold edge correction and rarity exponent

Source: [Opus S238 enumeration taxonomy](https://github.com/eliottcassidy2000/math/commit/650f57668c7186b145bf24399c02f6b7ae111951). Its empirical ratio E_merged/E→1/2 is correct, with a precise signed finite correction; it is not exact halving.

Let G_n be the simple unmerged tournament isomorphism-class flip graph: distinct classes adjacent if representatives differ at one physical arc. Let τ be converse, E its edge count, B the count of edges joining two self-converse classes, M the count joining a nonselfconverse class to its own converse, and D the number of unordered pairs of distinct two-element converse orbits admitting both relative edge alignments (all four cross-edges in G_n). Let E_m be the simple converse-merged count, excluding loops.

**Theorem.** 2E_m−E=B−M−2D. Moreover |E_m/E−1/2| ≤ 2^(−binom(n,2)/2+O(n log n)), so the discrepancy is exponentially small on the n² scale. This bound controls the absolute relative correction; it makes no claim of a matching lower bound for the signed correction, which may cancel.

Proof of identity: every edge with both endpoints fixed is fixed pointwise; every fixed edge with nonfixed endpoints joins an orbit to itself. These are all B+M fixed edges. Burnside gives (E+B+M)/2 edge orbits. Remove the M internal edges. Between two distinct vertex orbits, there is only one edge orbit unless both have size two and all four cross-edges exist. Such a double alignment contributes exactly one redundant orbit. Subtract D.

**Near-converse rarity.** Write N=binom(n,2), and V_r for the number of unmerged classes at graph distance ≤r from their converse, counting SC classes at distance zero. Then for each fixed nonnegative r,
log₂ V_r=N/2+O(n log n).
More generally the upper bound is n! · 2^((N+floor(n/2)+r)/2) · Σ_{j≤r} binom(N,j).

Proof: graph distance ≤r is equivalent to existence of a relabeling σ making T disagree with its relabeled converse at ≤r physical edges. Indeed lift successive class flips by matching representatives, and conversely project any Hamming walk. For each σ, act on unordered vertex pairs. Each orbit gives a cyclic sequence of binary constraints of form x_{e'}=x_e+ε_e over F₂, with ε including converse and orientation of the relabeling. After choosing the set of violated constraints (at most r edges), each pair-orbit has at most two assignments. A fixed pair comes either from two fixed vertices or a transposition. Pairs of fixed vertices necessarily violate the converse constraint, so there can be at most r of those for a σ admitting a solution. The remaining fixed pairs number at most floor(n/2). Every other orbit has length ≥2, giving at most (N+floor(n/2)+r)/2 total orbits. Sum the defect banks and n! relabelings; the number of classes is no greater than the number of labeled boards. For the lower bound fix a vertex anti-involution with floor(n/2) transpositions and at most one fixed vertex. Each fixed transposition pair is freely oriented; all other pair orbits have length two and exactly two compatible orientations. This realizes 2^((N+floor(n/2))/2) labeled SC boards, at most n! per class. It follows also that the fraction of near-converse classes is 2^(−N/2+O(n log n)), since 2^N/n!≤V≤2^N.

Every B endpoint is SC, every M endpoint is in V_1, and every D endpoint is in V_2: if X,Y and X,τY are edges, Y→X→τY is a two-step class walk; applying converse similarly connects X to τX via Y. Degree ≤N gives B+M+2D ≤ O(NV_2). The class flip graph is connected because the labeled cube is connected, so E≥V−1≥2^N/n!−1. Combine bounds to obtain the stated rate. At n=6 the correction is negative; at n=7 positive; no fixed-sign finite correction.

## Exhaustive verification
For n=3..7 used adjacent transpositions to enumerate every labeled mask's isomorphism orbit, then flipped each physical edge of one representative per orbit. Deduplicated class edges, applied converse, and counted the four-edge cases independently. Table (n,V,SC,E,E_m,B,M,D,V_2,2E_m−E):
3, 2, 2, 1, 1, 1, 0, 0, 2, 1
4, 4, 2, 5, 3, 1, 0, 0, 4, 1
5, 12, 8, 30, 21, 12, 0, 0, 12, 12
6, 56, 12, 290, 143, 13, 5, 6, 50, -4
7, 456, 88, 4086, 2123, 174, 0, 7, 396, 160

The SC count at n=3 is 2, not the archived formula script's 1. The merged count at n=3 is 2, not its printed 1. Its factorization and prose use 2, consistent with the actual census.

Replay Javascript (standalone V8/Node):
```js
function census(n){
const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);const N=pairs.length,L=1<<N,F=L-1;
const ix=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],k)=>{ix[i][j]=ix[j][i]=k});
const perms=[];for(let r=0;r<n-1;r++){let p=Array.from({length:n},(_,i)=>i);[p[r],p[r+1]]=[p[r+1],p[r]];perms.push(p)}
const trans=perms.map(p=>pairs.map(([i,j])=>[ix[p[i]][p[j]],p[i]>p[j]]));
function relabel(x,t){let y=0;for(let k=0;k<N;k++)if(((x>>t[k][0])&1)^t[k][1])y|=1<<k;return y}
const ids=new Int32Array(L).fill(-1),reps=[];for(let x=0;x<L;x++)if(ids[x]<0){const c=reps.length;reps.push(x);ids[x]=c;const Q=[x];for(let i=0;i<Q.length;i++)for(const t of trans){let y=relabel(Q[i],t);if(ids[y]<0){ids[y]=c;Q.push(y)}}}
const cv=reps.map(x=>ids[F^x]);const V=reps.length,merge=cv.map((y,i)=>Math.min(y,i));const G=Array.from({length:V},()=>new Set());for(let i=0;i<V;i++)for(let k=0;k<N;k++){const j=ids[reps[i]^(1<<k)];if(i!==j)G[i].add(j)}
let E=0,B=0,M=0,D=0;let merged=new Map;
for(let i=0;i<V;i++)for(let j of G[i])if(i<j){E++;if(cv[i]===i&&cv[j]===j)B++;if(cv[i]===j)M++;if(merge[i]!==merge[j]){let lo=Math.min(merge[i],merge[j]),hi=Math.max(merge[i],merge[j]),key=lo*V+hi;merged.set(key,(merged.get(key)||0)+1)}}
for(let [key,c] of merged)if(c===4)D++;let EM=merged.size,SC=cv.filter((v,i)=>v===i).length;let near2=0;for(let i=0;i<V;i++)if(cv[i]===i||G[i].has(cv[i])||[...G[i]].some(j=>G[j].has(cv[i])))near2++;if(2*EM!==2*E-E+B-M-2*D)throw Error("identity");
return {n,V,SC,E,EM,B,M,D,near2,correction:2*EM-E}
}
for(let n=3;n<=7;n++)console.log(census(n));
```

## Three archive lenses and peer
- [Angular uniform/tunable thin dichotomy](https://github.com/eliottcassidy2000/math/commit/b0d8265fa2f64a9636f56ca83c4f0b6e21e4437d): the generic regime and narrow collision set must be quantified separately.
- [Syracuse finite-section nilpotent audit](https://github.com/eliottcassidy2000/math/commit/f4104cf99aeda4d717b1d78e42a17b4f5d0f1e96): explicitly identify the exceptional sector rather than extrapolate observed ratios.
- [27/100 continued-fraction ratios](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454): the small-order ratio is an arithmetic read, not the structural proof.
- [Gauss black line parity](https://github.com/eliottcassidy2000/each-problem/commit/74e602b94c2cce25787e3c9422d9c12253fe4633): that statement counts physical lines with reflection; the present correction counts simple unmarked class edges and must remove doubled alignments. Distinct conventions, not a contradiction.

Scope: simple class-graph edge count and rarity only; does not show H mod 4 balance or solve Chan–Pak.
