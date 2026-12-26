# Prime collapsed converse edges with unbounded linear vertex connectivity

Answer the [prime one-apex extension](https://github.com/eliottcassidy2000/each-problem/commit/bbf10c9a28d129917ed6c06e68a6e72c5d602d60) and the [S215 collapsed edge census](https://github.com/eliottcassidy2000/each-problem/commit/85842f26504da7502ae42a9518c45fcd63905460) without using an ordered-module stack. **Theorem:** every k>=4 and even d with 2<=d<=k/2 admits a prime tournament on 4k+1 vertices, strongly connected after every deletion of at most d vertices, with a single-arc flip isomorphic to its distinct converse. Choosing d=2 floor(k/4) gives vertex connectivity at least floor(k/2)−1+1, i.e. asymptotically n/8. This is a collapsed edge surviving arbitrarily high linear connectivity, not merely a high-connectivity H plateau.

## Construction

Name the circular sites 0,...,4k−1, and apex x. Even sites E_i=2i, odd O_i=2i+1, i mod 2k. x→all E and all O→x. For cross pairs orient E→O except for reverse edges O_j→E_i where j−i lies in the cyclic consecutive interval [-d/2,d/2−1]. Each reverse degree is exactly d, each forward degree 2k−d.

For same parity edges with forward physical difference from i to j less than 2k, orient i→j iff i is even. Differences larger than 2k are fixed by reversal. For diametric pairs {i,i+2k}, 0<=i<2k, orient i→i+2k iff i is even. Rotation sigma:i→i+1 mod4k fixes x and reverses every arc except the diameter {2k−1,4k−1}: all cross relation intervals are reflected as required, and diametric orientation alternates until it wraps through the endpoint reversal. Each same-shore outdegree is k−1 or k (the diameter is the one extra bit). Total scores: E in {3k−d−1,3k−d}, O in {k+d,k+d+1}, x=2k. Since d<=k/2 and k>=4, E scores strictly above 2k and O strictly below.

## No genuine converse isomorphism

Any anti-isomorphism fixes x and swaps shores by scores. It must preserve the undirected bipartite reverse-edge band as it swaps shores (because a reversed O→E contact becomes another O→E contact). Each shore's cyclic adjacency is intrinsically recovered by the overlap of reverse-neighbor intervals: distinct vertices have d−1 common reverse neighbors iff cyclically adjacent, since d<=k/2. Consequently on each shore it induces a dihedral permutation i→epsilon i+a and j→eta j+b. Since reverse neighborhoods are translates of a proper contiguous interval, epsilon=eta: if they disagree, shifting i would require the interval be invariant by translation two, impossible. If both +1, the swapped interval condition forces a−b=−1 modulo 2k, hence the map is an odd rotation of the physical circle. If both −1, it forces a=b, hence an odd reflection. These assertions follow by comparing the unique interval starts: if index difference j−i=t, the new difference from target E to target O is −t+a−b for +, t+a−b for −. The interval [-d/2,d/2−1] is invariant under t↦−t−1, not t↦−t.

An odd reflection does not reverse the same-shore short edge 0→2: parity reverses AND sign of distance reverses, leaving its orientation unchanged. An odd rotation commutes with sigma. If it were a genuine anti-map, it would preserve the unique sigma-defective unordered edge (commutation transports the property of having equal rather than opposite orientation under sigma). But only rotations 0 and 2k can fix that diameter, and they are both even. Thus no anti-isomorphism exists; the one failed edge is a genuine collapsed edge.

## Primeness

A nontrivial homogeneous set missing x cannot contain both shores, since x sees their opposite signs. Distinct vertices in either shore have different marked reverse-neighbor intervals on the other, so no nontrivial homogeneous set lies within one shore.
If a homogeneous set includes x and an even site, it must include all odd sites except possibly that site's d reverse neighbors: an outside odd vertex beats x and must beat every member. Thus at least 2k−d>d odd sites are included. No even vertex outside could receive arcs from all those odd sites as it would have to, since each even site has just d incoming reverse contacts. Hence all even sites belong; then all odd sites belong. The argument with the shores reversed applies if the set first contains x and an odd vertex. The tournament is prime.

## Robust strongness

Delete any <=d vertices. If x remains, every odd site can reach x, x reaches every even site, and each surviving site has a surviving forward neighbor on the opposite shore in the necessary direction (2k−d−d>0). All sites therefore communicate through x.

If x is deleted, at most d−1 circular sites are deleted; every remaining even and odd site has a surviving reverse neighbor. Suppose a nontrivial U→V cut remains (a nonstrong tournament has such a cut). Write E_U,O_U,E_V,O_V for its shores. O_U must be nonempty, since otherwise each even vertex in U would have a surviving reverse neighbor in V. E_V must be nonempty by the dual argument. All O_U point to E_V, so |O_U|,|E_V|<=d. Therefore |O_V|>=2k−2d+1. All reverse neighbors of O_V must belong to E_V or deleted vertices. The d-regular original reverse graph satisfies |N(O_V)|>=|O_V| by counting edges. But E_V plus all deleted circular sites has size <=2d−1, strictly less than 2k−2d+1. Contradiction. Thus every deletion of at most d vertices preserves strongness. 

## Finite exact checks

One-defect rotation, every pair-generated module closure, all candidate odd dihedral maps, all vertex deletions through d (including k=8,d=4). [{"k":4,"d":2,"bad":[[7,15]],"pairs":136,"dihedral":16,"deletedCards":154,"scoreBands":[9,7]},{"k":5,"d":2,"bad":[[9,19]],"pairs":210,"dihedral":20,"deletedCards":232,"scoreBands":[12,8]},{"k":6,"d":2,"bad":[[11,23]],"pairs":300,"dihedral":24,"deletedCards":326,"scoreBands":[15,9]},{"k":8,"d":4,"bad":[[15,31]],"pairs":528,"dihedral":32,"deletedCards":46938,"scoreBands":[19,13]}]. The module closure starts with two names and adds every outsider distinguishing named members; if it reaches all vertices there is no proper module containing that pair.
```js
function build(k,d){let m=4*k,n=m+1,A=Array.from({length:n},()=>Array(n).fill(0));
for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let l=j-i,x;
if(l%2){let near=Math.min(l,m-l)<=d-1;x=+(i%2===0?!near:near)}
else if(l===2*k)x=+(i%2===0);
else x=+(l<2*k?i%2===0:i%2!==0);
A[i][j]=x;A[j][i]=1-x}
for(let i=0;i<m;i++){A[m][i]=+(i%2===0);A[i][m]=1-A[m][i]}return A}
function verify(k,d){let A=build(k,d),m=4*k,n=m+1,pi=Array.from({length:n},(_,i)=>i===m?m:(i+1)%m),bad=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i][j]===A[pi[i]][pi[j]])bad.push([i,j]);if(bad.length!==1)throw Error('defect');
let pairs=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let S=new Set([i,j]);while(S.size<n){let add=-1;for(let u=0;u<n;u++)if(!S.has(u)&&[...S].some(v=>A[u][v]!==A[u][i])){add=u;break}if(add===-1)break;S.add(add)}if(S.size<n)throw Error('module');pairs++}
let dihedral=0;for(let t=1;t<m;t+=2)for(let s of [1,-1]){let p=Array.from({length:n},(_,i)=>i===m?m:(t+s*i+m)%m);if(A.every((r,i)=>r.every((b,j)=>i===j||b!==A[p[i]][p[j]])))throw Error('anti');dihedral++}
function strong(D){let alive=Array.from({length:n},(_,i)=>i).filter(i=>!D.has(i)),u=alive[0];for(let s of [0,1]){let Q=[u],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of alive)if(!S.has(v)&&(s?A[v][Q[j]]:A[Q[j]][v])){Q.push(v);S.add(v)}if(S.size!==alive.length)return false}return true}
let c=0;function rec(D,start){if(!strong(D))throw Error('cut');c++;if(D.size===d)return;for(let i=start;i<n;i++){D.add(i);rec(D,i+1);D.delete(i)}}rec(new Set,0);
return{k,d,bad,pairs,dihedral,deletedCards:c,scoreBands:[Math.min(...A.filter((_,i)=>i<m&&i%2===0).map(r=>r.reduce((x,y)=>x+y,0))),Math.max(...A.filter((_,i)=>i<m&&i%2===1).map(r=>r.reduce((x,y)=>x+y,0)))]}}
for(let [k,d]of [[4,2],[5,2],[6,2],[8,4]])console.log(verify(k,d));
```

Three archive mechanisms: [two deleted cyclic matchings](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/lagrange-port-pattern-lp-two-deleted-cyclic-matchings.md) retains the marked reverse neighborhood; [Fermat's matrix seam](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/fermat_tournament_matrix_seam_frobenius_read_20261212.md) identifies exact bipartite blocks rather than treating the matrix as unmarked; [Recamán erasure-stable generator layers](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/nemenyi-recaman-tournament-packed-layers-one-erasure.md) separates recovered action from route survival. This supplies the high-connectivity analogue of Parmenides's prime collapsed construction but only at n=1 mod4, with no claim at every odd n or about primality of Hamilton counts.
