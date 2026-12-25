# Transfer 697 — physical signed square-boundary realization of the ADE star

Source [KPS S116m13](https://github.com/eliottcassidy2000/math/commit/f0a6c1ce0a0305f827f04925242c1c53ed90497a) distinguishes irreducibility, quotient loss and the (2,3,7) echo. A fixed point or an indefinite metric does not imply a complexity lower bound. [Gauss's exact star Smith law](https://github.com/eliottcassidy2000/each-problem/commit/cad3f903194d7279b4095c21a4eb52adeb010f86) asks whether the affine-to-indefinite transition itself can be realized in a marked tournament boundary Gram. The answer is yes for a signed edge metric, and no for an ordinary positive-semidefinite Gram in the indefinite case.

## Construction, all stars and every subcubic tree

Let T be any finite tree of maximum degree 3 with N nodes. There is a tournament on 2N+2 vertices, with N named directed four-cycles whose selected arc union has exactly 3N+1 arcs. Their signed cycle vectors z_i in the ordinary oriented edge chain space and an integral diagonal metric W with entries ±1 have
```
(z_i^T W z_j)_(i,j)=2I−A(T).
```
Moreover the least number of negative selected arcs for this square-tree carrier is exactly N−ν(T), where ν(T) is the maximum matching size. If entries zero are also allowed, a single negative edge suffices for any three-arm star (and is mandatory in this carrier because the central square shares three nonzero unit edges).

Root T anywhere. Start with a directed four-cycle on four vertices. For each child of a node choose a different unused parent cycle arc u→v, add two fresh vertices a,b and the cycle u→v→a→b→u. This attaches one square along one directed edge, with no unintended shared edge since the other arcs use new vertices. Each nonroot node has one attachment and at most two children, so its cycle has at least one private arc; the root has at most three children. No opposite arc is required. The resulting partial orientation on 2N+2 vertices extends to a complete tournament by assigning all other edges arbitrarily. There are exactly N−1 shared arcs with multiplicity two; all others have multiplicity one. The geometric counts follow. Each chosen square is a circulation, i.e. lies in the kernel of the ordinary signed edge-to-vertex boundary.

Every square has to contain exactly one negative edge to have norm 2 with a ±1 edge metric. The negative shared arcs therefore form a matching in the tree, each paying for two squares. Every unmatched node needs a negative private arc. Consequently at least N−ν(T) negative edges are necessary. Choose a maximum matching, make its shared arcs negative and choose one private negative arc at each unmatched square. Give all remaining selected edges weight +1. Then the diagonal is 2 and neighboring off-diagonal entries are ±1 with the sign of their shared arc. Since T is a tree one can negate the whole vector at selected child nodes recursively, so every neighbor product becomes −1. Nonneighbors have disjoint edge supports. Thus the optimum is attained. The vectors are independent over every field since each has a private edge, and indeed form a primitive integral sublattice by those distinct private rows.

If zero weights are allowed and T is a three-arm star, put +1 on every shared edge and add positive private weight 1 at each leaf (degree one), enough to make the diagonal 2. On the degree-two arm nodes put all private weights zero. At the central node use one private edge of weight −1 and all other private weights zero. The shared positive count there is three, bringing it back to two with that one negative correction. Every shared edge must have weight magnitude one to realize off-diagonal magnitude one; three positive edges would already give diagonal at least three and no nonnegative inner product can subtract the surplus. Thus one negative edge is minimal in the nonnegative-plus-zero carrier with possible signed repair. More generally a zero weight is an omitted edge observation, not a negative squared norm.

## Star budget and transition

For p,q,r≥2, N=p+q+r−2, arm sizes L_i=p_i−1. The maximum matching is
```
ν(T)=Σ floor(L_i/2) + 1[at least one L_i odd].
```
If the center is unmatched, independent arm paths give the first term. If matched to arm i, the gain above that baseline is exactly one for odd L_i and zero otherwise. The optimal signed square construction therefore needs the following numbers of negative selected arcs:
- (2,3,5): N=8, vertices 18, ν=4, four negative arcs; positive definite Gram, determinant 1.
- (2,3,6): N=9, vertices 20, ν=4, five negative arcs; affine Gram with one free line.
- (2,3,7): N=10, vertices 22, ν=5, five negative arcs; one negative Gram direction, determinant −1.

The central Schur complement is 1/p+1/q+1/r−1 by the path determinant recurrence; hence the genuine Gram transition is positive to null to indefinite, while the minimum negative edge budget is 4,5,5 in this particular carrier. The rank-one negative correction in the zero-weight version gives the same transition with one negative edge throughout. A positive inner product cannot realize the negative direction at E10, and the ordinary path-homology boundary group of a complete tournament is a different object. This is an explicit **cycle-space signed edge Gram**, not a claim about homology torsion of the ambient tournament or about a positive definite Cartan form inducing complexity hardness.

## Replay
The finite check constructs the actual directed arcs, the optimal matching and the gauge, and checks every named Gram entry for p,q,r=2,...,10.
```js
let checks=0;
for(let p=2;p<=10;p++)for(let q=2;q<=10;q++)for(let r=2;r<=10;r++){
 let L=[p-1,q-1,r-1],par=[-1],arms=[];
 for(let l of L){let a=[],j=0;for(let i=0;i<l;i++){
  let k=par.length;par.push(j);j=k;a.push(k)}arms.push(a)}
 let n=par.length,children=par.map(()=>[]);
 for(let i=1;i<n;i++)children[par[i]].push(i);
 let edge=(a,b)=>a+","+b,ce=[[edge(0,1),edge(1,2),edge(2,3),edge(3,0)]],shared={},nextV=4;
 for(let i=1;i<n;i++){
  let pa=par[i],j=children[pa].indexOf(i)+(pa?1:0),arc=ce[pa][j],
    [u,v]=arc.split(",").map(Number),a=nextV++,b=nextV++;
  ce.push([arc,edge(v,a),edge(a,b),edge(b,u)]);shared[i]=arc;
 }
 let incid={};for(let i=0;i<n;i++)for(let e of ce[i])(incid[e]??=[]).push(i);
 let used=new Set(),neg=new Set(),k=L.findIndex(l=>l%2===1);
 if(k>=0){used.add(0);used.add(arms[k][0]);neg.add(shared[arms[k][0]])}
 for(let ar of arms)for(let j=0;j+1<ar.length;j++)
  if(!used.has(ar[j])&&!used.has(ar[j+1])){
   used.add(ar[j]);used.add(ar[j+1]);neg.add(shared[ar[j+1]])}
 for(let i=0;i<n;i++)if(!used.has(i))neg.add(ce[i].find(e=>incid[e].length===1));
 let sign=[1];for(let i=1;i<n;i++)sign[i]=-sign[par[i]]*(neg.has(shared[i])?-1:1);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let v=sign[i]*sign[j]*ce[i].filter(e=>ce[j].includes(e)).reduce((z,e)=>z+(neg.has(e)?-1:1),0),
   want=i===j?2:par[i]===j||par[j]===i?-1:0;
  if(v!==want)throw Error([p,q,r,i,j,v,want]);checks++;
 }
 let v=n-L.reduce((s,l)=>s+Math.floor(l/2),0)-(k>=0?1:0);
 if(neg.size!==v||nextV!==2*n+2||Object.keys(incid).length!==3*n+1)throw Error("counts");checks++;
}
console.log(checks); // 201933
```

## Related lenses

- [Positive Gram holonomy](https://github.com/eliottcassidy2000/math/commit/08e3279fc8492bb0ddeb2fd11abd4302879b337f) separates signed feasibility from a PSD witness. The E10 direction forces that distinction rather than being an ordinary squared norm.
- [Moore-57 named packet Gram](https://github.com/eliottcassidy2000/math/commit/b5e18a762bf5725b0e0972831d57a312e0722dec) recovers the cycle fingerprint from literal incidence before averaging. Here private edges certify the actual integral basis, not just a formal adjacency pattern.
- [Half-wedge Euler-square Smith clock](https://github.com/eliottcassidy2000/math/commit/92cfc8cd412a7508e93666a229d03a2dc469ed19) distinguishes a signed cycle clock from the sum of its entries; the local gauge and exact weight ledger here preserve the entire Cartan form.
- [Gauss's star Smith theorem](https://github.com/eliottcassidy2000/each-problem/commit/cad3f903194d7279b4095c21a4eb52adeb010f86) identifies its exact arithmetic determinant and torsion, now on one explicit physically orientable square carrier. The canonical [marked lattice atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) motivates distinguishing a primitive lattice basis from a possibly singular Gram. No assertion about proving Fermat or Pollock follows.
