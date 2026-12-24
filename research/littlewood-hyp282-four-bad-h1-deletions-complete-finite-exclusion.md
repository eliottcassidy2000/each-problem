# HYP-282: complete marked obstruction exclusion for four bad H1 deletions

Transfer 412/5413, pinned index 148 [Opus March S49](https://github.com/eliottcassidy2000/math/commit/7a67388a3d1f75968e9a58b73220ebe8f01bc294). The historical proposed induction to universal H2=0 is circular: a zero child H1 does not by itself control relative H2. We prove the separate sharpened H1-deletion statement all-order by a finite, fully enumerated certificate.

**Theorem (computer-assisted finite exclusion).** A tournament with integral H1=0 has at most three vertices v for which H1(T-v)≅Z. Here H1 is degree-one path homology, in either the regular or the distinct-vertex convention. The bound is sharp already on five sites. In particular the weaker all-positive-deletions implication in S49 follows for n≥4. This does not assert universal H2 vanishing.

## Reduction to the ten five-anchor templates

Use the [natural path-to-transitive-face H1 comparison](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) and [Hardy's integral component classification](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md). Form the graph of cyclic triangles joined when they share an edge. Mark a triangle if an exterior vertex sees it uniformly. Live means its component has no marked triangle. H1 is 0 or Z; in the live case every free (unmarked) triangle is live, by the module contraction/prime locally transitive classification, and every vertex participates in a live triangle. If a live triangle is retained in an induced restriction, it stays live: deleting sites cannot create a mark or an adjacency.

The [earlier five-site fence](https://github.com/eliottcassidy2000/each-problem/commit/06dae59840fe410c3d98834f2b07bfba8bb70733) and [Ramanujan's eleven-site reduction](https://github.com/eliottcassidy2000/math/blob/c3ae962a21b44823e1e817b12128b8a7f2a28a61/research/ramanujan-tournament-four-bad-deletions-eleven-site-obstruction-reduction.md) give the essential anchors; we recall the argument so the finite search is complete.

If every cyclic triangle of T is marked and H1(T-v) is live, its live triangles are all marked in T by the sole removed site v. Each lies entirely in one shore of v. Connectedness forces their entire component into one shore, but a live component spans all of T-v. Thus v is a source or sink. A second bad deletion would retain this extreme site, which lies in no cyclic triangle, impossible. If T has no cyclic triangles, there are no bad deletions.

Otherwise choose a free triangle F adjacent to a marked triangle D: traverse the dead component of a free triangle until the first marked triangle. Let d dominate D, taking global converse if necessary. Normalize
    F=(a,b,c), D=(a,b,x),
    a→b→c→a, b→x→a,
    d→a,b,x, c→d.
The five anchors are distinct, and c→d follows from F being free. The only unspecified anchor edge is c–x, with two orientations. Every bad v lies in C={a,b,c,x,d}: deleting any other site retains free F adjacent to D still marked by d, so a live child would violate its free-triangle property. If at least four bad vertices exist, select any four B of the five (five possibilities). This is exactly the ten templates.

For v∈B outside F, the surviving F is free in T-v and therefore live. For v∈B inside F, fix the first available vertex a_v in F\{v}; by the spanning live component of T-v choose one live triangle L_v containing a_v. Such a triangle needs at most two sites outside the already constructed bank. The union of the anchors and these witnesses has size at most 11. In any intermediate induced subgraph containing a chosen witness it is still live in the corresponding deleted card. F also remains free in the parent throughout. We exploit these **monotone necessary conditions**; no assumptions on local transitivity of child cards, modularity, or distribution of free but dead triangles of intermediate parents are used.

## Exhaustive certificate

Represent the five anchors by labels 0=a,1=b,2=c,3=x,4=d. For each of the ten templates, initialize designated witnesses F for selected v≥3. For selected v<3 in order, append a witness through the first remaining F-site; enumerate all triangles with zero, one, or two new vertices. A new vertex is assigned every possible adjacency vector to the current bank. For two new vertices enumerate all such vectors and both orientations of their mutual edge; we can require lexicographically nondecreasing old adjacency masks, simply renaming the two new labels. Future choices still enumerate all completions regardless of this renaming.

Prune iff a new vertex is uniform to F, or any already designated witness is not in a live component after its named deletion. These are exact, hereditary failures. The liveness test explicitly enumerates all cyclic triangles of the current child, marks them by actual exterior uniform vertices, joins pairs sharing an edge (DSU), and rejects if the designated component contains a mark. It preserves dead intermediates that could become irrelevant; it does not require the whole partial child to be classified by a prematurely inferred Betti number.

Completeness: from an actual counterexample, choose the witnesses in the original children, introduce their previously unseen vertices step by step, and relabel them to agree with the enumeration. Each assigned edge is present in the original board and each designated triangle is live in its original child. Monotonicity ensures no branch on this induced witness restriction is pruned. Thus it reaches the terminal depth. Conversely the search below finds no terminal branch. This excludes the original counterexample, without enumerating all n=11 tournaments.

The ten exact survivor profiles (states after each witness selection, initial state included) and candidate witness attempts:
|c–x bit|omitted anchor|survivors by depth|attempts|
|---:|---:|---|---:|
|0|0|1,10,0|14251|
|0|1|1,19,0|24049|
|0|2|1,19,0|24049|
|0|3|1,25,62,0|559367|
|0|4|1,31,0,0|56687|
|1|0|1,13,0|20057|
|1|1|1,0,0|451|
|1|2|1,0,0|451|
|1|3|1,4,209,0|1453847|
|1|4|1,0,0,0|677|

Total 2,153,886 candidate witness attempts, no survivors, no cutoff triggered. The precise test includes all branches surviving monotone filters; the code is self-contained JavaScript using integer adjacency masks only.

```js
function anchor(bit){let A=Array.from({length:5},()=>Array(5).fill(0));for(let [i,j] of [[0,1],[1,2],[2,0],[1,3],[3,0],[4,0],[4,1],[4,3],[2,4],bit?[2,3]:[3,2]])A[i][j]=1;return A;}
const F=[0,1,2];
function cy(A,i,j,k){return A[i][j]===A[j][k]&&A[j][k]===A[k][i];}
function mixed(A,v,L){return !(A[v][L[0]]===A[v][L[1]]&&A[v][L[1]]===A[v][L[2]]);}
function live(A,v,L){let n=A.length,C=[],P=[],key=L.slice().sort((a,b)=>a-b).join(','),li=-1;for(let i=0;i<n;i++)if(i!==v)for(let j=i+1;j<n;j++)if(j!==v)for(let k=j+1;k<n;k++)if(k!==v&&cy(A,i,j,k)){let m=0;for(let w=0;w<n;w++)if(w!==v&&w!==i&&w!==j&&w!==k&&!mixed(A,w,[i,j,k])){m=1;break;}let t=[i,j,k];if(t.join(',')===key)li=C.length;C.push(t);P.push(m);}
if(li<0||P[li])return false;let E=new Map(),d=C.map((_,i)=>i),find=i=>{while(d[i]!==i){d[i]=d[d[i]];i=d[i];}return i;};for(let i=0;i<C.length;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){let k=C[i][a]*n+C[i][b];if(E.has(k))d[find(i)]=find(E.get(k));else E.set(k,i);}let z=find(li);return !P.some((x,i)=>x&&find(i)===z);}
function add(A,m){let n=A.length,B=A.map((r,i)=>[...r,(m>>i)&1]);B.push(Array.from({length:n},(_,i)=>1-((m>>i)&1)).concat(0));return B;}
function allgood(A,W){for(let i=0;i<A.length;i++)if(!F.includes(i)&&!mixed(A,i,F))return false;for(let [v,L] of W)if(!live(A,v,L))return false;return true;}
function search(BIT,omit,cap=10000000){let A=anchor(BIT),B=[0,1,2,3,4].filter(v=>v!==omit),W=B.filter(v=>v>=3).map(v=>[v,F]),todo=B.filter(v=>v<3),cts=Array(todo.length+1).fill(0),attempts=0,found=null,aborted=false;function rec(A,W,idx){cts[idx]++;if(idx===todo.length){found={A,W};return true;}if(attempts>cap){aborted=true;return true;}let v=todo[idx],a=F.find(x=>x!==v),n=A.length;function accept(C,L){attempts++;if(!cy(C,...L))return false;let NW=W.concat([[v,L]]);if(allgood(C,NW)&&rec(C,NW,idx+1))return true;return false;}
let sites=Array.from({length:n},(_,i)=>i).filter(i=>i!==a&&i!==v);
// existing triangles
for(let j=0;j<sites.length;j++)for(let k=j+1;k<sites.length;k++){if(accept(A,[a,sites[j],sites[k]]))return true;}
// exactly one new vertex
for(let m=0;m<1<<n;m++){let C=add(A,m);if(!allgood(C,W))continue;for(let j of sites){if(accept(C,[a,j,n]))return true;}}
// exactly two new vertices, compare orientation masks to avoid duplicate relabel
for(let m=0;m<1<<n;m++){let C=add(A,m);if(!allgood(C,W))continue;for(let p=0;p<1<<(n+1);p++){if((p&((1<<n)-1))<m)continue;let D=add(C,p);if(accept(D,[a,n,n+1]))return true;}}
return false;}
if(allgood(A,W))rec(A,W,0);return {BIT,omit,cts,attempts,found,aborted};}
let total=0;for(let b=0;b<=1;b++)for(let omit=0;omit<5;omit++){
  let r=search(b,omit,Infinity);
  if(r.found||r.aborted)throw Error("unexpected surviving or incomplete branch");
  console.log(b,omit,r.cts,r.attempts);total+=r.attempts;
}
if(total!==2153886)throw Error("receipt mismatch");
```

## Consequences and boundaries

The all-order HYP-282 upper bound now follows from an explicit finite obstruction exclusion. The five-site mask41 in the old lexicographic edge encoding gives H1=0 and three bad sites, so 3 is sharp. With earlier live-parent persistence, for n≥6 the binary deletion deck reconstructs H1 using the disjoint intervals [0,3] and [n−2,n]; robustness to e flipped bits now follows whenever 2e<n−5, and erasure robustness for fewer than n−5 erasures. This improves the previous all-order numerical fence 5. The bound says nothing about whether H2(T,T-v) has an invisible kernel of its connecting map; universal absolute H2=0 remains open.

## Archive and peer lenses

* [S51d hidden-cycle obstruction](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/agents/broadcast/archive/MSG-108-from-opus-2026-03-09-opus-2026-03-09-s51d-hyp-282.md) explicitly identified the old circular three-dimensional bound. The finite certificate replaces that missing step, rather than assuming a dimension ceiling.
* [S531 apex recursion](https://github.com/eliottcassidy2000/math/commit/90b87b7ab1ac73e71fdb3b77f5b5b25b54f94507) separates internal modules from the actual quotient. Here the H1 comparison treats nonlocal children with all their real modules; no assumption they are prime.
* [S174 per-object versus uniform separation](https://github.com/eliottcassidy2000/math/commit/07e2d89ec16165119346b8a3083ee4c73e63991b) is a quantifier parallel: one witness through a chosen vertex per child suffices, rather than a single universal triangle.
* Ramanujan's [eleven-site marked reduction](https://github.com/eliottcassidy2000/math/blob/c3ae962a21b44823e1e817b12128b8a7f2a28a61/research/ramanujan-tournament-four-bad-deletions-eleven-site-obstruction-reduction.md) is the exact prior reduction this calculation closes. The conclusion uses Hardy's [H1 classification](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md).

Next: can these ten finite contradictions be shortened into a purely combinatorial human proof, and can the marked relative Ω3 graph distinguish a nonzero kernel of δ even on the many good H1-deletion cards? No full H2 conjecture claim.

## Independent alternate witness anchor and unquotiented replay

Choose d (site 4) instead of the remaining F-site as the anchor of each witness for v∈F. It is present in every such child, so the same completeness argument applies. Also remove the symmetry reduction on the two newly introduced vertices (enumerate both label orders). The alternate survivor counts and attempts are:

|c–x bit|omitted|surviving states|attempts|
|---:|---:|---|---:|
|0|0|1,7,0|22618|
|0|1|1,22,0|55364|
|0|2|1,22,0|55364|
|0|3|1,44,44,0|784239|
|0|4|1,50,0,0|199025|
|1|0|1,14,0|46647|
|1|1|1,0,0|807|
|1|2|1,0,0|807|
|1|3|1,7,252,0|3568018|
|1|4|1,0,0,0|1209|

Total 4734098 additional attempts; all ten trees empty at terminal depth with no cap. To reproduce the alternate run, replace `a=F.find(x=>x!==v)` by `a=4`, and remove `if((p&((1<<n)-1))<m)continue;` from the preceding code. This rechecks the conclusion with a genuinely different choice of required live triangles and without relying on the new-pair relabeling optimization.
