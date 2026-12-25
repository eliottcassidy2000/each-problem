# The sparse star + Hamilton + Euler quotient has unbounded rank even when actual H1 is zero

Transfer 431/5413, index 167: [Opus March 9 S51i](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd). The archived code distinguishes all transitive triangles from the sparse bank formed by one Hamilton path per out-neighborhood. Full stars give the entire boundary lattice tautologically; the actual sparse program used only consecutive triples. The new obstruction applies to that actual program, with a specified global Hamilton path. It does not assert failure for every choice.

## Infinite strong rank-zero family

For each q≥1 use three macroshores A,B,C each containing q ordered copies of the seven-vertex torus bank from [the earlier star counterexample](https://github.com/eliottcassidy2000/each-problem/commit/1774e5715cfdd3d458057a745d3a1ecac654d959). Within a macroshore direct all inter-copy arcs in increasing copy order. Between macroshores use A→B→C→A. Add x, beaten by every old vertex except a=the first vertex of A, which x beats. The final order is n=21q+1. The old board is strong, and x has both an incoming and outgoing edge into the old board, so the new board is strong.

**Actual integral H1=0.** For the transitive-face simplicial complex X, delete a. Every remaining old vertex beats x, hence X−a is a cone. The link of a in X has all n−1 remaining vertices. Its edge graph contains complete subgraphs on the in- and out-neighborhoods of a, because any two same-side vertices and a form a transitive triangle. There is an edge across these two subgraphs: choose b in the first seven-site copy with a→b and c in C; then c→a→b and c→b. The link is connected. Adjoining the cone on this connected link to the contractible X−a gives integral H1(X)=0 by Mayer–Vietoris (or the relative sequence). The [natural degree-one path comparison](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) identifies this with actual path H1. The same argument works over every field. In particular B1 has rank E−n+1, E=binom(n,2).

**Sparse bank.** At each old v start its out-neighborhood Hamilton path with its prescribed local torus path. Append a Hamilton path through its exterior out-neighbors (obtain one by insertion). The internal segment beats all exterior old vertices. It beats x as well except when its last vertex is a; in that case x is a sink within the exterior and necessarily last there, with exterior old vertices nonempty. Thus the concatenation is legal. At x the single out-neighbor needs no triangle. All old internal bank faces survive. Every vertex has positive outdegree, so the sparse bank has E−n columns. Each of the 3q disjoint torus banks supplies an integral signed 2-cycle, with disjoint column supports and coefficients ±1; these are independent over every field. Thus its boundary rank is at most E−n−3q.

**Global HP bank is empty.** Beginning at x, then visit the corresponding first vertex in each of A,B,C, then the corresponding second vertex, and so on. This directed Hamilton path has no consecutive transitive triple: each triple of old vertices uses one of each macroshore and is cyclic, and x,a,first-B is cyclic as well. The alternating HP sum therefore vanishes. The archived global Euler vector (sum of all TT boundaries) adds at most one rank. Consequently
```
dim B1 / span(sparse star, consecutive HP TT, Euler) ≥ 3q
```
over every field, and its integral free rank is at least 3q. This is not simply the observation that the rank of the full-stars quotient is zero. It is an unbounded failure of the literal partial-bank program, even on strongly connected tournaments with vanishing actual H1. Nor is it evidence for a universal higher-homology statement.

## Independent finite replay

GF(2) rank of the actual edge-boundary columns (reversed signs coincide in this characteristic):
|q|n|star columns|star rank|full rank|combined rank|quotient|
|---:|---:|---:|---:|---:|---:|---:|
|1|22|209|206|210|207|3|
|2|43|860|854|861|855|6|
|3|64|1952|1943|1953|1944|9|
|4|85|3485|3473|3486|3474|12|

The lower bound is an equality in these four GF(2) replays; a general equality or classification of optimal banks is not claimed.

```js
const D=[[0,0,1,1,0,1,0],[1,0,1,0,1,0,1],[0,0,0,1,1,1,1],[0,1,0,0,1,1,0],[1,0,0,0,0,1,0],[0,1,0,0,0,0,1],[1,0,0,1,1,0,0]],P=[[2,3,5],[6,0,2,4],[4,5,6,3],[5,1,4],[0,5],[1,6],[3,4,0]];
function make(q){let m=7*q,n=3*m+1,x=n-1,A=Array.from({length:n},()=>Array(n).fill(0));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v;if(j===x)v=i!==0;else if((i/7|0)===(j/7|0))v=D[i%7][j%7];else if((i/m|0)===(j/m|0))v=1;else v=((j/m|0)-(i/m|0)+3)%3===1;A[i][j]=+v;A[j][i]=1-v;}
function ins(L){let H=[];for(let z of L){let i=H.findIndex(y=>A[z][y]);if(i<0)H.push(z);else H.splice(i,0,z);}return H;}
let F=[],All=[],HP=[x];for(let i=0;i<m;i++)for(let g=0;g<3;g++)HP.push(g*m+i);
for(let v=0;v<n-1;v++){let B=(v/7|0)*7,inside=P[v%7].map(i=>i+B),ext=ins(Array.from({length:n},(_,i)=>i).filter(i=>A[v][i]&&!inside.includes(i))),H=inside.concat(ext);if(H.length!==A[v].reduce((a,b)=>a+b,0)||H.some((a,i)=>i&&!A[H[i-1]][a]))throw Error('path');for(let i=1;i<H.length;i++)F.push([v,H[i-1],H[i]]);}
if(HP.some((v,i)=>i&&!A[HP[i-1]][v])||HP.some((v,i)=>i>=2&&A[HP[i-2]][v]))throw Error('global');
for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(A[a][b])for(let c=0;c<n;c++)if(A[b][c]&&A[a][c])All.push([a,b,c]);
let idx=Array.from({length:n},()=>Array(n).fill(-1)),E=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=idx[j][i]=E++;
function row([a,b,c]){return (1n<<BigInt(idx[a][b]))^(1n<<BigInt(idx[b][c]))^(1n<<BigInt(idx[a][c]));}
function rank(R){let B=new Map();for(let x of R)while(x){let y=x&-x;if(B.has(y))x^=B.get(y);else{B.set(y,x);break;}}return B.size;}
let B=F.map(row),T=All.map(row),Euler=T.reduce((a,b)=>a^b,0n);
return {q,n,faces:F.length,all:All.length,starRank:rank(B),fullRank:rank(T),combinedRank:rank([...B,Euler]),quotient:rank(T)-rank([...B,Euler])};}

console.log([1,2,3,4].map(make));
```

## Archive connections

- [Mixed-attachment parallel flag kernel](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/research/nemenyi-star-klein-mixed-attachment-parallel-flag-ker-decomposition.md): count the actual mixed attachment modes, not just local rank. Here the link of the apex-adjacent vertex is the connected attachment that kills actual H1 without killing the selected-bank dependency.
- [Honeycomb torus Smith interlace](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/05-knowledge/results/fermat_honeycomb_torus_homology_smith_interlace_20261211.md): oriented torus fundamental cycles survive as genuine integral face relations, not only binary parity relations.
- [Circuit-blind cut and path completeness](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/05-knowledge/results/riemann_tournament_circuit_blind_cut_and_path_complete_20261211.md): a Hamilton path can miss every local TT read at once; here the macroshore phase makes the consecutive triple bank literally empty.
- [Ramanujan's selected-star peeling and cyclic order](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/research/ramanujan-tournament-star-bank-peelable-rank-choice.md) offers the correct distinction between arbitrary and specially chosen banks. Our example is adversarial choices, not a counterexample to the existence of a saturated choice.

Next: can even the best choice of local paths and global path leave a growing quotient? Or can one choose a bank and a single extra TT that saturate B1 whenever H1=0? The literal all-star quotient and the sparse quotient are different questions.
