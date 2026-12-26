# The antipodal-free skeleton classifies components of the local blue-flip graph

Transfer 838, raw ordinal 575, Opus S90de [source](https://github.com/eliottcassidy2000/math/commit/f4ff52bb433c262ffa141540e5aeb273929ec4d4). In this March code, a *local blue* flip means changing one free chord while both fixed-Hamilton-spine tilings are reflection-symmetric. It is NOT the later native blue line that complements all free chords. We give the complete component invariant for precisely this early local graph.

Source audit: the n=5 families of eight blue and 27 black simple class edges overlap in five edges. The union has 30, so the blue support fraction is 8/30, not 8/35 (the latter counts the color labels twice on overlapping edges). The reported 10.4% loop rate at n=5 also contradicts the statement that most flips are loops. The isomorphism class count and reflection-fixed tiling count are correct.

## Matched skeleton theorem

A self-converse tournament T admits an involutory anti-isomorphism tau with at most one fixed vertex. The full group of symmetries allowing converse has order twice the odd order of Aut(T); all its involutions are conjugate under Aut(T) (Sylow 2 conjugacy, multiplying the conjugator by tau if necessary). Thus all choices of tau produce isomorphic reduced skeletons. Delete exactly the m=floor(n/2) arcs between tau-paired vertices, and call the remaining oriented graph S. Its missing edges recover the pair matching; the central fixed vertex, when present, is intrinsically the unique vertex incident to no missing edge.

**Theorem:** for every odd n>=3 and even n>=4, the connected components of the March local-blue simple graph on self-converse classes are exactly the isomorphism classes of S. With fixed S the component is a quotient by Aut(S) of an explicitly described cube graph on the m missing directions. For odd order this graph is the full cube; for even order it is a cube with certain parallel edges removed, as below. In either case isomorphisms of S preserve the allowed moves. The n=2 case is a singleton.

Proof of necessity: in any common reflected Hamilton-spine presentation a flip stays reflection-fixed iff it changes a single reflection-fixed chord, hence an antipodal arc not belonging to the displayed spine. Its deletion leaves S unchanged. Isomorphic presentations agree on S up to isomorphism, by the Sylow argument above.

Proof of sufficiency at odd n: let c be the center vertex. For each pair choose u_i to be the member beating c and v_i=tau(u_i) the one losing to c. The induced tournament on the u_i has a Hamilton path. Following it, then c, then its mirrored reverse gives a symmetric Hamilton path for *every* completion of S, because no pair arc is used. So every cube edge is allowed. All identifications arise from Aut(S) by the Sylow argument. This group acts by pure coordinate permutations, since the center canonically orients every pair. Consequently each component is a graded cube quotient, with intrinsic grade the number of u_i->v_i arcs. Each component has all m+1 grades, no loops, is bipartite, and has diameter exactly m: the two all-equal completions are unique opposite vertices, and the distance is the minimum Hamming distance over the coordinate permutations.

At even n, choose arbitrary labels u_i,v_i=tau(u_i) for the pairs, and let x_i=1 mean u_i->v_i. A candidate half-path chooses one representative per pair, orders them by a directed Hamilton path on that transversal, and ends at a representative of pair i. It can be completed by its mirrored reverse exactly when the last representative beats its mate. Let C_i be the subset of {0,1} of admissible terminal bits: 1 if some half-path ends at u_i, 0 if one ends at v_i. These sets depend on S alone. A full reflected path exists using central pair i iff x_i belongs to C_i. Therefore the exact rule is
```
 x ~ x XOR e_j  iff  some i != j has x_i in C_i.
```
Equivalently this is the union of full codimension-one subcubes x_i=b over i and b in C_i. No arbitrary decision about a changing Hamilton witness is needed.

Every completion is self-converse and has a symmetric Hamilton path: tau followed by reversal acts involutorily on the odd set of ordered Hamilton paths (Redei), hence has a fixed path. Thus some C_i must contain both signs; otherwise choosing every x_i opposite to its only allowed sign gives no fixed path. For m>=2 there must also be a second nonempty C_j. Indeed if only i could terminate a half-path, then in *every* transversal tournament the terminal SCC would have to be the singleton chosen i-representative, since every vertex in the terminal SCC can end a Hamilton path (use a cycle in a nontrivial strongly connected SCC and the ordered composition). It would follow that every representative of every other pair beats both i-representatives, contradicting the anti-isomorphism. Choose such i,j. The double-sign i makes each i-slice a whole connected cube, and the hyperplane from j provides a bridge between them. This proves connectivity. In the quotient of completions, two outcomes coincide if and only if an S-isomorphism carries the matching assignments to one another (conjugate the original isomorphism of tournaments to commute with tau). This proves the theorem for even order as well.

The even labeled distance is exact: if at least two pairs have double-sign sets, every cube edge is legal. Otherwise, the unique double-sign i is the only potentially obstructed direction. Two completions at Hamming distance d have graph distance d unless they differ at i and every other nonempty C_j is inactive at both endpoints and cannot be activated along a shortest path. In the latter case it is d+2: toggle one such j, change i, then undo j. In the exceptional case each other active-coordinate j must be equal and inactive at both endpoints (if it differs, one endpoint is active). This gives diameter <=m+1, and the quotient distance is the minimum over S-isomorphisms. No assertion that every C_j is nonempty is needed; the tests below see all pairs active through m=4.

## Closed component counts, odd and even

Write lambda for a partition of m into odd lengths l_1,...,l_k, let q be the number of ones, z_lambda=product_l l^{m_l} m_l!, and
```
 b(lambda)=sum_i (l_i-1)/2 + sum_(i<j) gcd(l_i,l_j).
```
This is the pair-orbit count under an odd-cycle permutation. We obtain the component counts:
```
 odd (n=2m+1):   sum_lambda  2^{2b(lambda)}/z_lambda
 even (n=2m):    sum_lambda  2^{2b(lambda)-k}(1+q*2^{1-k})/z_lambda .
```

For odd n, orient the pair names canonically by the center. On each unordered pair of pair labels i,j, there are two free bits: the direction of the u_i-u_j arc and the symmetric cross bit (u_i->v_j iff u_j->v_i by anti-symmetry). Thus S is exactly a tournament U on m sites with one arbitrary undirected graph B on the same sites, up to simultaneous permutations. Only odd-cycle permutations can preserve U. For each such permutation there are 2^b fixed tournaments and 2^b fixed undirected graphs. Burnside yields the odd count. Moreover the grade-refined class polynomial (not just component count) is
```
 sum_lambda (2^{2b(lambda)}/z_lambda) product_i (1+y^{l_i}).
```
The product keeps the missing orientation bits constant on each cycle. At y=1 this recovers the count of ordinary self-converse classes of size 2m+1. For odd n the entire component has exact cube quotient structure; weighting by its size or by Hamilton presentations would produce a different grade law.

Even n lacks the center. In arbitrary pair frames the 2x2 contact table from (u_i,v_i) towards (u_j,v_j) has form [[a,b],[1-b,1-a]]. If a=b, one member of pair i beats both vertices of pair j. If a!=b, one member of pair j beats both vertices of pair i. Exactly one pair owns the contact, and a sign at that owner specifies which member dominates. Thus S is a tournament U on pair labels, with a sign on each outgoing arc at its tail. Swapping a pair frame reverses all signs on its outgoing arcs and does not affect any other tags. First take this row-complement quotient, then take the ordinary permutation quotient.

For a fixed odd-cycle permutation preserving U, there is one row-class to choose per tail cycle. If that row has outneighbors, their orbits under the return permutation (an odd-order map) give c_i binary choices up to whole complement, i.e. 2^{c_i-1}. A row without outneighbors has one choice. Odd order ensures a row's pattern cannot return to its complement without eventually returning to itself under an even power; hence there is no missing twisted sector. Summed over tail cycles, sum_i c_i is the arc-orbit count b(lambda). The number of nonempty tail-row cycles is k except when U has a sink, necessarily a fixed singleton, when it is k-1. Such a sink occurs in q * 2^{b-(k-1)} invariant tournaments: choose one fixed point, and orient all edges toward it, removing exactly k-1 pair orbits. Thus summing weight 2^{b-k} over all 2^b invariant U, plus one extra copy for each of these sink boards, gives the even formula. This removes the pair-frame labels without assuming trivial stabilizer.

## Exact census

| n | local-blue components | self-converse classes | distinct nonloop blue edges | classes with local blue loop |
|---:|---:|---:|---:|---:|
|3|1|2|1|0|
|4|1|2|1|1|
|5|2|8|8|0|
|6|3|12|11|7|
|7|12|88|126|0|
|8|18|176|296|86|
|9|176|2752|5456|0|

At n=5 the blue graph is literally two squares (each pair skeleton has no nontrivial permutation automorphism). At n=7 it consists of ten 3-cubes and two paths on four vertices: the latter arise when U is cyclic and B is complete or empty, giving cyclic rotation of the three missing bits. The grade counts there are (12,32,32,12), and at n=9 they are (176,688,1024,688,176). The direct replay computes the pair-skeleton orbits, completion quotients, every permitted half-path terminal set, and independently checks actual reflected paths on 3,238 completion cards. At even n=8 two skeleton classes have just one double-sign terminal pair, fourteen have four, and two have three; all 18 components are connected. The table counts local single-tile flips, not the all-tile complement graph.

## Three archived lenses and scope

* [Blue forest constraints](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session31_mirror_mrb_20261022/blue-forests/BLUE_FOREST_CONSTRAINTS.md): precise reflection-fixed coordinate count, and the distinct older all-free complement convention.
* [Half-tiling folding isomorphism](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/the-blue-subgraph-IS-the-half-tiling-metagraph-a-proven-folding-isomorphism-opus-20260701.md): preserve a literal orbit address before quotienting. The present cube is on *antipodal arcs only*, not every reflection-fixed tile orbit.
* [Score-refined twisted Burnside](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/cauchy-crypto040-self-converse-score-burnside-unique-root.md): keeps named paired information; the new center grade and row-tag count are different refinements.
* [Gauss's touching-window packing polynomial](https://github.com/eliottcassidy2000/each-problem/commit/93da500acafa74c95e7d157e360c8aed95c07891) is another instance of a physical endpoint changing which moves are legal, not simply a scalar count. No theorem for the complete native blue graph or unrelated open conjectures follows.

## Exact replay
```js
function perms(n){return n===0?[[]]:perms(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)]))}
function pop(x){let c=0;for(;x;x&=x-1)c++;return c}
let report=[];for(let m=1;m<=4;m++)for(let odd of [0,1]){if(!odd&&m===1)continue;let n=2*m+odd,P=perms(m),tau=i=>i===2*m?i:(i+m)%(2*m),pairpos=(a,b)=>a<b?[a,b]:[b,a],vars=[],lookup=new Map;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(odd&&j===2*m)continue;if(j===i+m&&i<m)continue;let key=i+","+j;if(lookup.has(key))continue;let q=pairpos(tau(i),tau(j)),idx=vars.length;vars.push([i,j]);lookup.set(key,[idx,0]);lookup.set(q.join(","),[idx,+(tau(i)<tau(j))]);}let K=vars.length;if(K!==m*(m-1))throw Error("K");for(let i=0;i<m;i++){lookup.set(i+","+(i+m),[K+i,0]);vars.push([i,i+m])}
function arc(x,i,j){if(i>j)return 1-arc(x,j,i);if(odd&&j===2*m)return +(i<m);let [idx,sg]=lookup.get(i+","+j);return ((x>>idx)&1)^sg}
let g=[];for(let p of P)for(let s=0;s<(odd?1:2**m);s++){let v=Array.from({length:n},(_,i)=>i===2*m?i:p[i%m]+m*((i>=m)^((s>>(i%m))&1)));let to=vars.map(([i,j])=>{let a=v[i],b=v[j],[k,sg]=lookup.get(pairpos(a,b).join(","));return [k,sg^(a>b)]});g.push(to)}
function transform(x,g){let y=0;for(let i=0;i<g.length;i++){let [k,s]=g[i];y|=(((x>>i)&1)^s)<<k}return y}
let S=2**K,F=2**m,skmap=new Int32Array(S).fill(-1),clmap=new Int32Array(S*F).fill(-1),cls=0,comps=0,edge=0,loops=0,skhist={},weight=Array(m+1).fill(0),diamHist={},checked=0;for(let s=0;s<S;s++)if(skmap[s]<0){let id=comps++,where=[];for(let gg of g){let t=transform(s,gg)&(S-1);skmap[t]=id;if(t===s)where.push(gg)}let term=Array(m).fill(0);if(!odd){for(let mask=0;mask<F;mask++)for(let p of P){let h=p.map(i=>i+m*((mask>>i)&1));if(h.slice(1).every((v,j)=>arc(s,h[j],v))){let j=h[m-1]%m;term[j]|=1<<(h[m-1]<m?1:0)}}}else term.fill(3);

// For each fixed skeleton check all completions vs direct full reflected Hamilton paths.
let seen=new Uint8Array(F);for(let mask=0;mask<F;mask++)for(let p of P){let h=p.map(i=>i+m*((mask>>i)&1));let path=[...h,...(odd?[2*m]:[]),...h.slice().reverse().map(tau)];for(let x=0;x<F;x++){let T=s+(x<<K);if(path.slice(1).every((v,j)=>arc(T,path[j],v)))seen[x]|=odd?(F-1):(1<<(h[m-1]%m));}}
for(let x=0;x<F;x++){if(!seen[x])throw Error("no fixed path");if(!odd){let avail=0;for(let j=0;j<m;j++)if(term[j]&(1<<((x>>j)&1)))avail|=1<<j;if(avail!==seen[x])throw Error("term mismatch");}}
let both=term.filter(x=>x===3).length,active=term.filter(Boolean).length;if(!both||active<2&&m>=2)throw Error("center");let z=both+","+active;skhist[z]=(skhist[z]||0)+1;
let local=new Int32Array(F).fill(-1),reps=[];for(let x=0;x<F;x++)if(local[x]<0){let k=reps.length;reps.push(x);for(let gg of where){let y=transform(s+(x<<K),gg)>>K;local[y]=k}if(odd)weight[pop(x)]++;cls++}
let adj=Array.from({length:reps.length},()=>new Set),hasLoop=new Set;for(let x=0;x<F;x++)for(let j=0;j<m;j++){let allowed=odd||term.some((t,i)=>i!==j&&(t&(1<<((x>>i)&1))));if(!allowed)continue;let a=local[x],b=local[x^(1<<j)];if(a===b)hasLoop.add(a);else adj[a].add(b)}
let di=0;for(let a=0;a<adj.length;a++){let D=Array(adj.length).fill(-1);D[a]=0;let q=[a];for(let i=0;i<q.length;i++)for(let b of adj[q[i]])if(D[b]<0){D[b]=D[q[i]]+1;q.push(b)}if(q.length!==adj.length)throw Error("disconnect");di=Math.max(di,...D)}diamHist[di]=(diamHist[di]||0)+1;edge+=adj.reduce((a,b)=>a+b.size,0)/2;loops+=hasLoop.size;checked+=F;
}report.push({n,m,comps,cls,edge,loops,weight,skhist,diamHist,checked})}console.log(report);
```
