# The remaining bad-vertex shape conjecture, and a torus obstruction to the old star proof

Transfer 414/5413, pinned index150 [Opus March S50](https://github.com/eliottcassidy2000/math/commit/9a4e45cb39478e7edfcdc07a2e641d65d1aaa7df). This source asserts (a) H1≤1 from an independence argument for chosen out-neighbor Hamilton-path stars and (b) cyclic triples of bad deletions never occur in a rank-zero parent. The first conclusion is true by Hardy's later integral classification and the natural path comparison, but the proposed independence argument fails even over Q. The second assertion is now proved by a complete finite certificate.

## 1. The bad set is transitive at every order

Call v bad if H1(T)=0 but H1(T-v)=Z. By the [previous four-bad exclusion](https://github.com/eliottcassidy2000/each-problem/commit/031400f46d9e95a16a5fbe4d3a8f712baebe8edc), at most three such sites exist, independently replayed by Ramanujan. We prove that their induced tournament is transitive, including nonlocally transitive children. Equivalently there cannot be three cyclically oriented bad sites.

Use exactly the five-anchor reduction of that proof and [Ramanujan's eleven-site marked reduction](https://github.com/eliottcassidy2000/math/blob/c3ae962a21b44823e1e817b12128b8a7f2a28a61/research/ramanujan-tournament-four-bad-deletions-eleven-site-obstruction-reduction.md). If all cyclic triangles are marked the bad set has size at most one. Otherwise choose free F=(a,b,c) sharing edge a→b with marked D=(a,b,x), dominator d with d→a,b,x and c→d, taking converse if needed. Only c–x is free. Any bad site must be in this anchor set. Select a cyclic triple B of bad sites in this anchor set; it gives exactly seven initial templates (four for one orientation of c–x and three for the other). For each bad site outside F retain live F, for each bad site in F designate a live witness through the first remaining F-site. At most two new vertices per witness are needed. All live witnesses persist under induced restriction, so the monotone liveness pruning in the earlier proof is complete. It does not assume that the partial child is prime or locally transitive.

Exact terminal exclusion:
|c–x bit|cyclic bad triple|survivors after each witness selection|attempts|
|---:|---|---|---:|
|0|012|1,44,82,0|1028511|
|0|013|1,31,0|56687|
|0|124|1,25,0|57603|
|0|234|1,0|516|
|1|012|1,4,265,0|2280283|
|1|013|1,0,0|677|
|1|124|1,34,0|79624|

All seven terminal sets empty, 3,503,901 candidate attempts, no cutoff triggered. Completeness is the same as the four-bad proof: choose the designated live triangles in the original child and introduce their previously unseen sites; each child liveness condition is hereditary. The code explicitly retains every adjacency choice, quotienting only the harmless interchange of two entirely new labels. This settles the source's transitive bad-triple conjecture, in the actual H1 path convention via the [integral comparison](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) and [classification](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md).

### Replay
```js
function anchor(bit){let A=Array.from({length:5},()=>Array(5).fill(0));for(let [i,j] of [[0,1],[1,2],[2,0],[1,3],[3,0],[4,0],[4,1],[4,3],[2,4],bit?[2,3]:[3,2]])A[i][j]=1;return A;}
const F=[0,1,2];
function cy(A,i,j,k){return A[i][j]===A[j][k]&&A[j][k]===A[k][i];}
function mixed(A,v,L){return !(A[v][L[0]]===A[v][L[1]]&&A[v][L[1]]===A[v][L[2]]);}
function live(A,v,L){let n=A.length,C=[],P=[],key=L.slice().sort((a,b)=>a-b).join(','),li=-1;for(let i=0;i<n;i++)if(i!==v)for(let j=i+1;j<n;j++)if(j!==v)for(let k=j+1;k<n;k++)if(k!==v&&cy(A,i,j,k)){let m=0;for(let w=0;w<n;w++)if(w!==v&&w!==i&&w!==j&&w!==k&&!mixed(A,w,[i,j,k])){m=1;break;}let t=[i,j,k];if(t.join(',')===key)li=C.length;C.push(t);P.push(m);}
if(li<0||P[li])return false;let E=new Map(),d=C.map((_,i)=>i),find=i=>{while(d[i]!==i){d[i]=d[d[i]];i=d[i];}return i;};for(let i=0;i<C.length;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){let k=C[i][a]*n+C[i][b];if(E.has(k))d[find(i)]=find(E.get(k));else E.set(k,i);}let z=find(li);return !P.some((x,i)=>x&&find(i)===z);}
function add(A,m){let n=A.length,B=A.map((r,i)=>[...r,(m>>i)&1]);B.push(Array.from({length:n},(_,i)=>1-((m>>i)&1)).concat(0));return B;}
function allgood(A,W){for(let i=0;i<A.length;i++)if(!F.includes(i)&&!mixed(A,i,F))return false;for(let [v,L] of W)if(!live(A,v,L))return false;return true;}
function search(BIT,B,cap=10000000){let A=anchor(BIT),W=B.filter(v=>v>=3).map(v=>[v,F]),todo=B.filter(v=>v<3),cts=Array(todo.length+1).fill(0),attempts=0,found=null,aborted=false;function rec(A,W,idx){cts[idx]++;if(idx===todo.length){found={A,W};return true;}if(attempts>cap){aborted=true;return true;}let v=todo[idx],a=F.find(x=>x!==v),n=A.length;function accept(C,L){attempts++;if(!cy(C,...L))return false;let NW=W.concat([[v,L]]);if(allgood(C,NW)&&rec(C,NW,idx+1))return true;return false;}
let sites=Array.from({length:n},(_,i)=>i).filter(i=>i!==a&&i!==v);
// existing triangles
for(let j=0;j<sites.length;j++)for(let k=j+1;k<sites.length;k++){if(accept(A,[a,sites[j],sites[k]]))return true;}
// exactly one new vertex
for(let m=0;m<1<<n;m++){let C=add(A,m);if(!allgood(C,W))continue;for(let j of sites){if(accept(C,[a,j,n]))return true;}}
// exactly two new vertices, compare orientation masks to avoid duplicate relabel
for(let m=0;m<1<<n;m++){let C=add(A,m);if(!allgood(C,W))continue;for(let p=0;p<1<<(n+1);p++){if((p&((1<<n)-1))<m)continue;let D=add(C,p);if(accept(D,[a,n,n+1]))return true;}}
return false;}
if(allgood(A,W))rec(A,W,0);return {BIT,B,cts,attempts,found,aborted};}
let total=0;for(let b=0;b<2;b++){let A=anchor(b);
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)
 if(cy(A,i,j,k)){let r=search(b,[i,j,k],Infinity);if(r.found||r.aborted)throw Error("incomplete");console.log(r);total+=r.attempts;}}
if(total!==3503901)throw Error("receipt");
```

## 2. The star proof fails on a seven-site triangulated torus

For each vertex v choose a Hamilton path P_v in its out-neighborhood. The source retains the transitive triangle equations for consecutive P_v vertices. Although the variables each equation proposes to eliminate have different first endpoints, the other variables need not be disjoint. There is a genuine rational dependency.

Take the following seven-site tournament adjacency, rows/columns labels 0..6:

```
0 0 1 1 0 1 0
1 0 1 0 1 0 1
0 0 0 1 1 1 1
0 1 0 0 1 1 0
1 0 0 0 0 1 0
0 1 0 0 0 0 1
1 0 0 1 1 0 0
```

Chosen Hamilton paths P_v:
- 0: 2→3→5
- 1: 6→0→2→4
- 2: 4→5→6→3
- 3: 5→1→4
- 4: 0→5
- 5: 1→6
- 6: 3→4→0

All arcs present, all out-neighbors covered. The fourteen selected transitive triangles have the following signed relation on their actual oriented boundary vectors:
```
−023 −035 +160 +102 +124 −245 −256 −263 +351 +314 −405 −516 +634 +640 = 0   (after taking boundaries)
```
This is an integral relation, not just a reduction modulo 2. In fact the selected simplicial complex on these seven vertices is an orientable closed triangulated torus: each of the 21 unordered pairs is in exactly two selected faces; each link is a single 6-cycle; the signed relation gives a consistent orientation. Euler characteristic 7−21+14=0. Its H1 is Z² and H2 is Z. Therefore the fourteen rows have rank thirteen over Q and every field. The archived proof predicts fourteen independent constraints (binom(7,2)−7=14). Its chosen star complex carries one more degree-one mode than the proposed bound.

The actual full transitive-face complex has H1=0: adding just transitive triangles 025 and 126 gives rank fifteen in the gauge fixed by the spanning star at 0, with all unit pivots. This also verifies the distinction directly in integral path degree one. These extra relations really kill both torus generators; the failure is in the selected star bank, not the known H1 theorem.

Moreover the gap is unbounded even on strong tournaments: substitute copies of this seven-site board into the slots of a strong circular tournament on any odd r≥3 sites. For each physical vertex first traverse its internal out-neighbors in the displayed order, then append any Hamilton path of its exterior out-neighborhood. This is a valid out-neighborhood Hamilton path because every vertex of the first fiber beats every vertex in the exterior out-shore. Each of the r disjoint torso banks survives as an actual subset of chosen faces and contributes an independent signed 2-cycle (there are no 3-faces in this selected 2-complex). All 7r-vertex tournaments obtained this way are strong. Their chosen star complexes have Euler characteristic zero and H2 rank≥r, hence H1 rank≥r+1. The selected-bank independence defect grows without bound. Actual path H1 remains binary by the separate classification. Thus the source's proof cannot be repaired just by asserting every chosen star bank is independent or that strongness ensures independence.

## 3. Scope

The rank-drop identity for a rank-zero parent follows directly from free integral H1 and boundary ranks on the complete connected 1-skeleton, but a cocycle restriction need not surject when a child creates a new class. A zero child H1 alone still does not establish that relative H2 has no invisible kernel. Neither the four-bad result nor the transitive-shape result proves universal H2=0.

## Archive lenses and peer bridge

- [S51c normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) identifies the candidate obstruction attached to an actual bad triple; here its possible orientations are closed by an exact seven-template exclusion, without invoking an unproved flip-cocycle identity.
- [S49 natural H1 component theorem](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md) is the integral substitute for the invalid star-row independence argument.
- [S531 apex recursively follows modular decomposition](https://github.com/eliottcassidy2000/math/commit/90b87b7ab1ac73e71fdb3b77f5b5b25b54f94507) motivates the strong inflated-torus counterexamples; the chosen local relations persist while actual global homology need not multiply.
- [Ramanujan's four-new-path relative graph basis](https://github.com/eliottcassidy2000/each-problem/commit/044d4a1eb8cc04cbb9fbe7ec8c93b32c53d1265a) distinguishes an actual relative chain basis from a proposed independent list. The torus star-bank witness demonstrates exactly the sort of missing dependency that can survive merely counting rows.

Next: characterize when there exists *some* choice of out-neighborhood Hamilton paths yielding a saturated rank-(m−n) star bank; arbitrary choices do not work. Seek a human proof of the seven excluded cyclic-bad templates using Ramanujan's pair-witness compression. No universal H2 proof.
