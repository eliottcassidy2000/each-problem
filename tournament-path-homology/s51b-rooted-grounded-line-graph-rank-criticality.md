# S51b transfer: all-order rooted line-graph certificate for TT rank-criticality

Source [opus S51b](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) found the three-bad-edge projection insufficient and an extra global cocycle by SVD. This gives an explicit integral binary-support witness and a deterministic independent column selection at every order. It also answers the [seven-site characteristic-two star-selection dependence](https://github.com/eliottcassidy2000/each-problem/commit/4a7d3a1830e221e000ff04707b71d7e49a6b7aba) without assuming an arbitrary simultaneous selection of vertex stars is independent.

## Rooted cycle basis and grounded line graph
Choose a vertex r. Put O=outneighbors and I=inneighbors. On the complete undirected edge lattice, orient each edge according to the tournament. The r-star is a spanning tree; fundamental cycles z_e for nonroot edges form an integral basis of Z1, with coefficient +1 on the named nonroot arc. Each is the boundary of the triple {r,endpoints} with an appropriate sign. The only triples not transitive are exactly the arcs e in the bipartite graph B_r consisting of O→I, in which case z_e is the directed triangle r→O→I→r.

First select every transitive triangle containing r. Their boundaries form distinct unit-coordinate columns for all noneligible e; quotient by them. A transitive triangle away from r meets at most two eligible arcs because B_r is bipartite. If none, its image is zero. If one, its image is ±z_e (a ground incidence). If two, they share an endpoint and its image is ±(z_e−z_f): both arcs have the same direction O→I. Conversely any two eligible arcs sharing an endpoint form a TT with the third connecting edge, so the equality graph is exactly the line graph of B_r. Ground edges are labeled by the actual TT that produces them, including repeated grounds at one vertex.

As in [S51](https://github.com/eliottcassidy2000/each-problem/commit/096134733038ceec26e97a330224d5eb513de33f), differences of allowed cyclic 2-paths with shared forbidden endpoint face have their boundaries already in the TT span; thus the full H1 equals this quotient. Each line-graph component contributes one free Z iff it has no ground, and zero otherwise. Integral rank and torsion follow immediately.

Select any spanning tree of every line-graph component, taking the corresponding TT columns, and one grounding TT if the component is grounded. Together with the root TT columns they are an integral basis of B1, with unit eliminations, and their order-by-order partial sums are independent over every field. This is a safe alternative to arbitrary star-row elimination.

## The rank-critical test and cocycle

For any named TT τ, choose r outside it (n=3 is immediate). Starting with the grounded line graph above, omit only its edge or ground constraint. If τ has no eligible arc it cannot be rank-critical. Otherwise:

1. If τ contains exactly one eligible arc, it is rank-critical iff it supplied the only ground incidence in that component.
2. If τ contains two eligible arcs, it is rank-critical iff their equality edge is a bridge and at least one of the two sides after removing the bridge is ungrounded. This includes the case the original component was ungrounded, since splitting increases rank of the quotient by one. If the original component was grounded then exactly one side is ungrounded in the critical case.

After omitting τ, assign 1 to every eligible coordinate in the newly ungrounded component (choose the appropriate one if the original was already free) and 0 elsewhere; gauge all r-star edges to zero. This produces a global integral cochain annihilating every surviving TT and evaluating ±1 on τ. Thus rank-criticality of any TT is field-independent, with no SVD or numerical rank. It can be read by a bridge/ground census on a single rooted bipartite graph with named contacts. In case 2 the equality edge is a line-graph bridge: the common endpoint has degree 2 and its removal separates the two edge sides in the underlying graph. A degree ≥3 would give a third incident edge and a triangle in the line graph.

The rule can test a proposed flip H1 witness by checking which new TT curls are nonzero; it does not establish that every bad triple is rank-critical in every order. In particular this is a structural reduction, not a proof of the unrestricted H2 conjecture.

## S51b explicit seven-site witness census
Replayed every 592 normalized board in S51's n=7 rank-critical class (parent beta1=0 and three bad vertices 0→1→2,0→2). For the four allowed roots outside this triple all 2368 rooted graphs have exactly one newly ungrounded component. 1984 root tests use the unique-ground case and 384 use a bridge. The minimum number of nonzero edge coordinates among these four root gauges is 3,4,5,6 with counts 256,192,120,24 respectively. This is a minimum among star gauges, not a global minimum across all possible coboundaries. Hence the bad-edge-only projection cannot be taken as a full cochain support certificate. All component witnesses are integral unit certificates, including the nonsurgical flips.

```js
function make(n){let edge=Array.from({length:n},()=>Array(n).fill(-1)),p=[],trip=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){edge[i][j]=edge[j][i]=p.length;p.push([i,j])}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let ij=1<<edge[i][j],ik=1<<edge[i][k],jk=1<<edge[j][k];trip.push([ij|ik|jk,ik,ij|jk,(1<<i)|(1<<j)|(1<<k),i,j,k])}return {n,p,trip,edge}}function b1(T,bits,skip=-1){let rows=new Int32Array(T.p.length),r=0;for(let [m,a,b] of T.trip){if(m===skip)continue;let x=bits&m;if(x===a||x===b)continue;let y=m;while(y){let i=31-Math.clz32(y);if(rows[i])y^=rows[i];else{rows[i]=y;r++;break}}}return (T.n-1)*(T.n-2)/2-r}function card(T,bits,v){let j=0,b=0;for(let k=0;k<T.p.length;k++){let [x,y]=T.p[k];if(x===v||y===v)continue;if(bits&(1<<k))b|=1<<j;j++}return b}function survey(n){let T=make(n),C=make(n-1),lookup=Uint8Array.from({length:1<<C.p.length},(_,i)=>b1(C,i));let cnt={},ex={};let N=1<<T.p.length;for(let bits=0;bits<N;bits++){if(b1(T,bits))continue;let bad=[];for(let v=0;v<n;v++)if(lookup[card(T,bits,v)])bad.push(v);let k=bad.length;cnt[k]=(cnt[k]||0)+1;if(k>=3){let [x,y,z]=bad, e=T.edge;let m=(1<<e[x][y])|(1<<e[x][z])|(1<<e[y][z]);let a=1<<e[x][z],b=m^a;let ct=(bits&m)===a||(bits&m)===b,rc=b1(T,bits,m);let key=[k,ct,rc];cnt[key]=(cnt[key]||0)+1;if(!(key in ex))ex[key]=[bits,bad];}}return{cnt,ex}}
function audit(T,b,r,omitMask){let arc=(i,j)=>i<j?!!(b&(1<<T.edge[i][j])):!(b&(1<<T.edge[i][j]));let O=Array.from({length:T.n},(_,i)=>i).filter(i=>i!==r&&arc(r,i)),I=Array.from({length:T.n},(_,i)=>i).filter(i=>i!==r&&arc(i,r));let E=O.flatMap(i=>I.filter(j=>arc(i,j)).map(j=>T.edge[i][j])),pos=new Map(E.map((e,j)=>[e,j])),par=E.map((_,i)=>i),ground=[],om=[];function root(i){while(par[i]!=i)i=par[i];return i}
for(let [m,a,d,q,i,j,k] of T.trip){if((b&m)==a||(b&m)==d||q&(1<<r))continue;let hits=[T.edge[i][j],T.edge[i][k],T.edge[j][k]].filter(e=>pos.has(e)).map(e=>pos.get(e));if(m===omitMask){om=hits;continue;}if(hits.length===1)ground.push(hits[0]);else if(hits.length===2)par[root(hits[0])]=root(hits[1]);}
let G=new Set(ground.map(root)),free=new Map;for(let i=0;i<E.length;i++){let p=root(i);if(!G.has(p))free.set(p,(free.get(p)||0)+1)}return {free:[...free.values()],hits:om.length}}
const T=make(7),C=make(6),lookup=Uint8Array.from({length:1<<C.p.length},(_,i)=>b1(C,i));
let mask=(1<<T.edge[0][1])|(1<<T.edge[0][2])|(1<<T.edge[1][2]),hist={},types={},cnt=0;
for(let b=0;b<1<<21;b++){
 if((b&mask)!=mask||![0,1,2].every(v=>lookup[card(T,b,v)])||[3,4,5,6].some(v=>lookup[card(T,b,v)])||b1(T,b))continue;
 cnt++;let m=Infinity;
 for(let r=3;r<7;r++){let a=audit(T,b,r,mask);if(a.free.length!==1)throw Error("missing witness");
  m=Math.min(m,a.free[0]);types[a.hits]=(types[a.hits]||0)+1;}
 hist[m]=(hist[m]||0)+1;
}
if(cnt!==592||JSON.stringify(hist)!=='{"3":256,"4":192,"5":120,"6":24}'||types[1]!==1984||types[2]!==384)throw Error("census");
```

## Next
Use all roots simultaneously: a hypothetical bad noncritical triple must fail the unique-ground and bridge tests at every outside root. Seek contradiction with the H1-positive deletion cards. This is much stronger than restricting a witness to the three bad edges, and it supplies concrete incidence instead of a rank-only numerical invariant.
