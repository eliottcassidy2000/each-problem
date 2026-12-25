# Transfer 488 — degree-two ghost cycles are literal bipartite flows

Source [Opus S58's ghost-cycle equivalence](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9). The rank identity is valid, but absence of a ghost does not imply injectivity of the old-card inclusion; these are opposite support restrictions (see [Hardy's example](https://github.com/eliottcassidy2000/each-problem/commit/a513e9fb2eb30fc9ee2d50f99f1f994c08df5d13)). We move one degree down and give exact geometric control.

## Theorem 1: all through-root 2-cycles have a bipartite basis

In a tournament T mark v. Put A=N⁺(v), B=N⁻(v), and let G have bipartite edges a--b iff a→b, a in A, b in B. The integral space of 2-cycles supported only on paths containing v is canonically the ordinary integral cycle lattice of G, with the oriented edge a→b represented by

    z_ab = [v,a,b] - [a,b,v].

More precisely a cycle is sum c_ab z_ab with all row/column sums of c zero. This is valid for both distinct and regular path conventions: at degree 2 a tournament's allowed path cannot repeat a vertex.

Proof: delete v in every path and inspect that ordered old pair. For an old ordered pair (x,y) with x→y, if v and the pair do not form a directed triangle, at most one insertion of v is legal, so its coefficient must vanish. If v→a→b→v, the endpoints v,a,b and a,b,v are both legal, and the old-face coefficient forces them opposite. The middle path b,v,a has the forbidden old face b,a uniquely, forcing its coefficient zero. The remaining faces of sum c_ab z_ab are independent spokes with coefficients the signed endpoint marginals; they vanish iff all marginals vanish. Thus rank = |E(G)|−|V(G)|+components(G), including isolated vertices. Fundamental bipartite cycles form an integral basis.

## Theorem 2: regular convention, integral ghost-free H2 in every tournament

The repeated-root allowed path [v,a,b,v] has boundary

    [a,b,v] - [v,b,v] + [v,a,v] - [v,a,b].

For a circulation c, summing gives exactly -sum c_ab z_ab, since the middle terms sum to zero by marginals, even though individually forbidden. The resulting primitive is an invariant chain. This proves every single-root-supported H2 cycle is a boundary over ℤ (and all coefficient fields). It does NOT prove H2=0 because classes may require old paths as well.

## Theorem 3: distinct convention, explicit support-local fillings

If the circulation uses only A0,B0, and there is a spare vertex w∈A\A0 beaten by every vertex of B0, then the sum of allowed distinct columns

    sum c_ab ([a,b,v,w] - [v,a,b,w])

has boundary sum c_ab z_ab, because the old-face [a,b,w] cancels in each pair and every residual term depends on just a or b. The converse gives the symmetric B-side condition. In particular adding just one homogeneous twin of v fills every ghost H2 class from the old board (regardless of twin orientation).

Each bipartite square also has a local integral filling without a spare vertex. Orient its A-pair a→a'. Write P_b=[v,a,a',b]+[a,a',b,v]. Then ∂(P_b−P_b')=z_ab−z_a'b−z_ab'+z_a'b'. For an induced hexagon or octagon, every choice of internal shore orientations likewise admits an integral filling using only the root and that cycle's vertices. The following unit-pivot certificate checks all 64 hexagon boards and 512 dihedral representatives of the 4,096 octagon boards. It reduces the actual oriented circulation to zero using raw 3-path boundaries, retaining all forbidden faces. Thus whenever the return graph has no induced cycle of length≥10, every distinct-convention ghost H2 cycle is a boundary: chorded even cycles split integrally along their chords, and all chordless cycles have local fillings. In particular this holds for every tournament on at most 10 vertices.

```js
function fillCycle(k,u,v){let n=2*k+1,A=Array.from({length:n},()=>Array(n).fill(0)),cnt=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){A[i][j]=u>>cnt&1;A[j][i]=1-A[i][j];A[i+k][j+k]=v>>cnt&1;A[j+k][i+k]=1-A[i+k][j+k];cnt++}for(let i=0;i<k;i++)for(let j=0;j<k;j++){A[i][j+k]=+(i===j||i===(j+1)%k);A[j+k][i]=1-A[i][j+k]}for(let i=0;i<k;i++){A[n-1][i]=1;A[i+k][n-1]=1}let B=new Map();function add(m,j,v){let x=(m.get(j)||0)+v;if(!Number.isSafeInteger(x))throw Error("overflow");if(x)m.set(j,x);else m.delete(j)}function reduce(x){for(let [j,b] of B){let a=x.get(j)||0;if(a)for(let [i,v] of b)add(x,i,-a*v)}return x}function ins(x){reduce(x);if(!x.size)return;let z=[...x].find(([i,v])=>Math.abs(v)===1);if(!z)throw Error("nonunit");let [j,s]=z;if(s<0)for(let [i,v] of x)x.set(i,-v);B.set(j,x)}for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(A[a][b])for(let c=0;c<n;c++)if(c!==a&&A[b][c])for(let d=0;d<n;d++)if(d!==a&&d!==b&&A[c][d]){let x=new Map(),w=[a,b,c,d];for(let j=0;j<4;j++)add(x,w.filter((_,i)=>i!==j).join(","),j%2?-1:1);ins(x)}let T=new Map(),r=n-1;for(let j=0;j<k;j++)for(let [a,s] of [[j,1],[(j+1)%k,-1]]){add(T,[r,a,j+k].join(","),s);add(T,[a,j+k,r].join(","),-s)}return {rem:reduce(T).size,rank:B.size}}
function permMask(k,m,p){let bits=Array.from({length:k},()=>Array(k).fill(0)),c=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){bits[i][j]=m>>c++&1;bits[j][i]=1-bits[i][j]}let r=0;c=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)r|=bits[p[i]][p[j]]<<c++;return r}
for(let k of [3,4]){
 let M=1<<(k*(k-1)/2),seen=new Set(),ok=0;
 for(let u=0;u<M;u++)for(let v=0;v<M;v++){
  if(seen.has(u*M+v))continue;
  if(k===4)for(let sh=0;sh<k;sh++)for(let sign of [1,-1]){
   let p=Array.from({length:k},(_,i)=>(sh+sign*i+k)%k),
       q=Array.from({length:k},(_,i)=>(sh+sign*i+(sign===-1?-1:0)+2*k)%k);
   seen.add(permMask(k,u,p)*M+permMask(k,v,q));
  }else seen.add(u*M+v);
  if(fillCycle(k,u,v).rem)throw Error("nonzero residual");
  ok++;
 }
 console.log({k,ok,covered:seen.size});
}
```

All units are actual ±1 pivots, and computation uses exact safe integers with overflow assertion. The dihedral action on the return cycle sends a_i to a_(s±i), b_i to b_(s+i) or b_(s−i−1); it fixes the marked root and the cross orientations. Hence no unsupported reduction of the shore graph is being made.

## Archive roots and peer connection

- [Recursive metagraph overlap](https://github.com/eliottcassidy2000/math/commit/698187d925c7dc18a2e4b9d171af1df3d622a0c0): the exact joint port graph, not a count of contacts, is the invariant.
- [Cuboid three axes minus fixed](https://github.com/eliottcassidy2000/math/commit/99d6b122dbcee9b97c70c65b4a8a1f68fd1274be): separate forbidden faces before interpreting a signed cancellation.
- [Two-dimensional lattice chromatic dichotomy](https://github.com/eliottcassidy2000/math/commit/244cea606b15971190e5ba0224abb636a91c2f96): the bipartite cycle lattice is the right joint carrier, not the entire ambient tournament.
- The [peer's root-moving boundary and Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/a015a8c6116dfcdbc1fb835e13def61a2f63521e) separates forbidden symbol from physical transport; our repeated-root primitive supplies exactly that lost transport in degree two.

The all-length distinct-convention induced-cycle fill remains open; neither full H2 vanishing nor any H3 inclusion conjecture follows.
