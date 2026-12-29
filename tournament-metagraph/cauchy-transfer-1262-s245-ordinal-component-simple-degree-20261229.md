# Transfer 1262 — exact component palette degree, with no cross-parallel defect

Source [Opus S245 three-way orbit decomposition](https://github.com/eliottcassidy2000/math/commit/486441557cac784042019cbc59f26e6240d5402b). The archive correctly separates simple, parallel, and loop orbits at small order; its claim that self-loop-heavy classes tend to be highly symmetric is not a consequence of that count.

Let T be a tournament whose ordered SCCs C_1,...,C_k are all vertex-transitive (singleton SCCs included). Let s count consecutive pairs of singleton SCCs. In the ordinary simple class graph its degree is exactly
deg(T)=Σ_i deg(C_i)+binom(k,2)−s.
All distinct-component nonloop flips have one transition orbit per pair of components and no collisions between different pairs. All remaining parallel excess incident to T is inherited from the individual component's internal flips; all loop orbits incident to T are local component loop orbits plus the s distinct adjacent singleton loops. This is a marked palette law, not a formula for all tournaments.

Proof: tournament automorphisms preserve the unique ordered SCCs, and every product of the individual component automorphisms extends to T. Thus for a fixed pair of distinct vertex-transitive components, every physical cross-arc lies in one Aut(T)-orbit. Reversing one merges the entire intervening interval, except when both are consecutive singletons, in which case the ordinary class is unchanged. The merge proof closes the reversed edge with an old forward path via an intermediate component; when the components are adjacent and at least one nontrivial, use a within-component outneighbor path from the tail or inneighbor path into the head. Strong paths through the endpoint components and between intermediate components give the entire merged SCC. The other SCCs remain ordered. Distinct merged intervals give distinct ordered SCC size sequences: the first altered component is replaced by a strictly larger one, and for fixed first index the replacement total strictly grows with the last index. So different component pairs cannot yield the same class.

An internal flip cannot merge old components, and may split one. For internal nonloop flips in distinct components, the earliest altered component differs: either its first new SCC has smaller size or its strong isomorphism type changes. Hence their resulting classes are different. Within a given component, padding by all other ordered components preserves the local class distinctions and local arc-orbit equivalence. Internal flips cannot coincide with a cross-interval merge since they do not reduce the overall SCC count. This gives the claims about degree, parallel excess, and incident loops. For a directed cube edge whose two endpoint classes are distinct, physical undirected edge orbits incident from one given endpoint class correspond exactly to its directed transition orbits. For a loop inherited locally, global relabeling cannot exchange a component with a different position; when both endpoints are isomorphic the same ordered interval is identified, so the local undirected loop-orbit count also remains exact.

**Corollary.** For an ordinal word of a directed triangle blocks and b singleton blocks, set k=a+b and s=#adjacent singleton pairs. Every component is vertex-transitive; a triangle has one ordinary simple flip neighbor, no loops, no parallel excess. Therefore deg(T)=a+binom(a+b,2)−s, incident loop orbits=s, and ZERO incident parallel excess, including the transitive word (Aut=1 though it has n−1 loop orbits). The distinct-component gain can be strictly quantified by the [Littlewood single seam formula](https://github.com/eliottcassidy2000/each-problem/commit/8ddc81b1609cbbfb6c22946053ebf7a2664beb78) and the [Heraclitus private-cut positivity](https://app.slack.com/archives/C0CR5PHT4LR/p1798550839084959?thread_ts=1797987000.299619&cid=C0CR5PHT4LR), but neither stronger result is needed for the simple degree theorem.

Exact finite census: all compositions into 1 and3 through n6 were generated independently, all ordinary classes obtained by adjacent transposition orbit enumeration; compared actual class neighbor counts. Tests:
n3 [1,1,1]: deg 1, loops 2
n3 [3]: deg 1, loops 0
n4 [1,1,1,1]: deg 3, loops 3
n4 [1,3]: deg 2, loops 0
n4 [3,1]: deg 2, loops 0
n5 [1,1,1,1,1]: deg 6, loops 4
n5 [1,1,3]: deg 3, loops 1
n5 [1,3,1]: deg 4, loops 0
n5 [3,1,1]: deg 3, loops 1
n6 [1,1,1,1,1,1]: deg 10, loops 5
n6 [1,1,1,3]: deg 5, loops 2
n6 [1,1,3,1]: deg 6, loops 1
n6 [1,3,1,1]: deg 6, loops 1
n6 [3,1,1,1]: deg 5, loops 2
n6 [3,3]: deg 3, loops 0
Replay:
```js
function census(n){
const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);const N=pairs.length,L=1<<N,F=L-1;
const ix=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],k)=>{ix[i][j]=ix[j][i]=k});
const perms=[];for(let r=0;r<n-1;r++){let p=Array.from({length:n},(_,i)=>i);[p[r],p[r+1]]=[p[r+1],p[r]];perms.push(p)}
const trans=perms.map(p=>pairs.map(([i,j])=>[ix[p[i]][p[j]],p[i]>p[j]]));
function relabel(x,t){let y=0;for(let k=0;k<N;k++)if(((x>>t[k][0])&1)^t[k][1])y|=1<<k;return y}
const ids=new Int32Array(L).fill(-1),reps=[];for(let x=0;x<L;x++)if(ids[x]<0){const c=reps.length;reps.push(x);ids[x]=c;const Q=[x];for(let i=0;i<Q.length;i++)for(const t of trans){let y=relabel(Q[i],t);if(ids[y]<0){ids[y]=c;Q.push(y)}}}
const cv=reps.map(x=>ids[F^x]);const V=reps.length,merge=cv.map((y,i)=>Math.min(y,i));const G=Array.from({length:V},()=>new Set());for(let i=0;i<V;i++)for(let k=0;k<N;k++){const j=ids[reps[i]^(1<<k)];if(i!==j)G[i].add(j)}
function words(n){if(!n)return [[]];let L=[];for(let d of [1,3])if(d<=n)for(let w of words(n-d))L.push([d,...w]);return L}let tests=[];for(let w of words(n)){let x=(1<<N)-1,off=0;for(let d of w){if(d===3)x^=1<<ix[off][off+2];off+=d}let id=ids[x],k=w.length,s=0;for(let i=0;i+1<k;i++)if(w[i]===1&&w[i+1]===1)s++;let a=w.filter(d=>d===3).length,deg=a+k*(k-1)/2-s;if(G[id].size!==deg)throw Error("degree");tests.push({w,deg,loop:s})}return {n,tests}}
for(let n=3;n<=6;n++)console.log(census(n));
```

Three archive lenses: [confinement versus covering-min](https://github.com/eliottcassidy2000/math/commit/c3496918c1855b1695bea27b502a13d31838f480) separates failure to leave a component regime from a global bound; [odd-sum parity channel](https://github.com/eliottcassidy2000/math/commit/76e935f287a67aeee68fd55cf80df7bd07d89387) retains a named sector before counting; [pair-resonance versus screening](https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b) distinguishes independent pair terms from hidden higher interactions. Here the SCC-order marks certify no distinct-pair collisions; arbitrary vertex-nontransitive components may have parallel edges.

Scope: exact simple degree and local multiplicity law for vertex-transitive SCCs, not general simple edge count, H-extremality, or unrestricted Chan–Pak.
