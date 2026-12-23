# The ternary anchor tree: exact robust physical comparison budget under unknown support

Source [S5930 parent, three moves, nested twin bit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_anchor_bucket_tetrahedron_20261208/README.md) and [four-bucket tetrahedron](https://github.com/eliottcassidy2000/math/blob/e6309c907893b6700088eddaf1cd533c2e34bcb0/05-knowledge/results/bucket_tetrahedron_absorption_carry_20261208/README.md). The chronological next [S5931 trace tower](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/three_to_five_trace_tower_20261208/README.md) shows the singleton and entire product block must be named jointly. Earlier [Petersen matching ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_pollock_chanpak_20261208/POLLOCK-PORTS.md) gives another literal graph of pair choices. Peer Euclid [S14 symmetric/antisymmetric lattice](https://github.com/eliottcassidy2000/each-problem/commit/b025627c77eb21b2622f741651b15536a8f4347e) and Parmenides [centered pair moment law](https://github.com/eliottcassidy2000/each-problem/blob/725c51049f86dd2460e59677739f0edd17026380/research-index/math-transfer-5110-5112-centered-card-moments.md) concern actual named XOR reads. Our observation bank similarly keeps actual relative endpoints, not only rank or average covariance.

## 1. The physical observation model

There are r reflected pairs, raw masks 00,01,10,11 at each site. The coarse ternary word says neither, unilateral or both. If U is the set of unilateral sites, then their binary choices x in F2^U are identified by one **global** simultaneous complement, exactly the source's fiber. A pair query (i,j) returns x_i+x_j mod2 if both sites are unilateral and carries no relative bit otherwise. The ternary support U is revealed before decoding, but a **fixed bank of named pairs** is selected before U is known. No pair may be read twice. We require recovery for every U with |U|>=s, where 2<=s<=r, despite e erased active reads and t adversarial wrong active reads. Let D=e+2t+1.

For known support U the code is the binary cut code on the comparison graph induced by U: the image of x is its edge coboundary. Modulo simultaneous complement, injectivity is equivalent to connectedness. The Hamming weight of the image of a nontrivial x is the size of the associated cut, so its minimum distance is exactly the graph's edge connectivity. Unique correction of e erasures plus t errors is possible iff this distance is at least D: if a cut is smaller, erase as many as e and split the rest between two putative codewords at distance <=t from the same observation. Conversely two mutually compatible codewords would have distance <=2t+e. Decode by exact minimum-disagreement over the known support; no efficiency claim is needed.

Hence the physical graph problem is: **every induced subgraph on at least s sites must have edge connectivity at least D**. Larger supports need no further tests: any cut on a larger support contains a cut of some s-subset meeting both shores, so ≥D edges.

## 2. Complete all-order optimal bank

If D>s−1 the task is impossible (an s-site cut at a singleton has at most s−1 distinct pair reads). Otherwise put k=r−s+D. Then the exact minimum number of fixed pair reads is
```
r−1                         if k=1,
ceil(r k/2)                  if 2<=k<=r−1.
```

Necessity: a vertex with degree smaller than r−s+D has an s-subset containing it and at most D−1 of its neighbors, by discarding up to r−s sites. Its singleton cut fails the required distance. Thus minimum degree >=k, so total edges >=ceil(rk/2). When k=1 (s=r and D=1) connectivity strengthens the edge lower bound to r−1.

Sufficiency: the following standard circular Harary-type construction is included with proof, so no assumption of abstract full rank is needed. For k=1 use a tree. For k even, k=2h, number the r vertices cyclically and join all pairs at circular distance <=h. This graph stays connected after deleting fewer than 2h vertices: a disconnection would require at least two runs of h consecutive missing sites between surviving pieces. It has exactly rh=rk/2 edges. For k=2h+1>=3, begin with the same power and add opposite chords. If r=2m, add the antipodal matching. If r=2m+1, add pairs (i,i+m) for 0<=i<=m, endpoints modulo r. In the latter case all vertices gain one opposite neighbor, except one gains two. The edge count is ceil(rk/2) in both cases. If deletion of 2h vertices disconnects the original cycle power, there must be exactly two gaps of h deleted vertices. The surviving vertices are two consecutive intervals, one of smaller size a<=m−h. With that interval indexed 0..a−1, every antipodal point (one at distance m if r even, both candidates at distances m and m+1 if r odd) lies in the *other* interval. The new chords therefore join the two components. Fewer deletions could not disconnect even the underlying power. So vertex connectivity is at least k.

After discarding any r−s or fewer vertices, vertex connectivity is at least D (a further deletion of fewer than D vertices cannot produce a disconnect). This implies edge connectivity at least D: if a cut had fewer than D edges, then deleting one endpoint per cut edge on either side with more than D−1 vertices would disconnect. If a shore instead has size a<=D, its min degree >=D forces at least a(D−a+1)>=D crossing edges. This proves the fixed bank optimum, including all mixed errors/erasures, without an appeal to a special finite census.

## 3. Anchor or support as a resource

For known unilateral support size c, specialize r=s=c. With no error/erasure the source's c−1 reference bits correspond to any spanning tree. For e erasures alone, adaptive comparison after revealing support achieves exactly c−1+e worst attempts whenever e<=c−2: choose an unused edge across two current components; an unerased read merges them. If there were no available edge, a component cut would have all its edges erased, impossible with e<c−1. Lower bound: an adversary erases the first e distinct reads, after which at least c−1 independent comparisons remain necessary. The fixed-bank optimum is ceil(c(e+1)/2) for e>=1, often much larger at high robustness. This adaptive statement concerns erasures only, not arbitrary lies.

For unknown support the cost can be dramatically higher even without any lies: if s=2 then all binom(r,2) pairs are needed, because each two-site fiber needs its unique comparison. The familiar r=5, s=3 case is eight pairs with no losses (square in a five-site carrier plus robust extra edges), ten if one erasure must be tolerated. The r=6, s=4 case requires nine pairs with no errors, twelve with one erasure, and all fifteen with one wrong read. These are actual graph budgets; the 8,10,15 echoes are not an identification with tournament classes or Mazur torsion.

The point is that the source's anchor reorientation has no information loss on a fixed known support, but the physical pair bank must survive the *choice of support* before its information is available. A global rank computation on all r sites cannot certify this. The formula supplies exact robust marks to the finite frame-comparison model, not a construction of global shtuka positivity or a Chan–Pak height selector.

## Exhaustive independent replay

All simple graphs on r=2,...,6, every induced support and every nontrivial cut, restricted to one orientation of each cut, give 9,956,978 exact cut checks. Every optimum agrees with the all-order formula.

```js
let checks=0;for(let r=2;r<=6;r++){let E=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)E.push([i,j]);
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const best=Array.from({length:r+1},()=>Array(r).fill(Infinity));
let all=1<<r;
for(let g=0;g<1<<E.length;g++){
 const cuts=Array.from({length:all},()=>Array(all).fill(0));
 // Evaluate each induced support's exact min cut.
 let robust=Array(r+1).fill(Infinity);
 for(let S=3;S<all;S++){let c=pc(S);if(c<2)continue;let U=S&-S;
 for(let A=(S-1)&S;A;A=(A-1)&S)if(A&U){let B=S^A,v=0;for(let k=0;k<E.length;k++)if(g>>k&1){let [i,j]=E[k];if(((A>>i&1)&&(B>>j&1))||((A>>j&1)&&(B>>i&1)))v++}robust[c]=Math.min(robust[c],v);checks++}
 }
 let e=pc(g);for(let s=2;s<=r;s++)for(let D=1;D<s;D++)if(robust[s]>=D)best[s][D]=Math.min(best[s][D],e)
}
for(let s=2;s<=r;s++)for(let D=1;D<s;D++){
 let k=r-s+D,pred=k===1?r-1:Math.ceil(r*k/2);
 if(best[s][D]!==pred)throw Error([r,s,D,best[s][D],pred]);}
console.log([r,best.map(a=>a.map(x=>Number.isFinite(x)?x:null))]);
}console.log(checks);
```
