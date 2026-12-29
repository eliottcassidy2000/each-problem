# Rooted graft images: unique outlet, nested module chain, and polynomial-time graph decoder

Transfer 621 / 5415, chronological index 5268, S227 (2026-11-08). [Source graph-image criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/graft_images/PROOF.md). It explicitly left uniqueness of the marked module open and proposed examining all subsets. This note proves uniqueness for every prescribed gadget size, an exact chain classification for arbitrary sizes, and an O(n³) dense-input reconstruction algorithm. No scalar coverage or physical state inverse classification is claimed.

Priority reconciliation: S227 section 2 already proves saturation of the affine lattice of physical four-coordinate states. Transfer 619 independently recovered the affine lattice; credit that fact to S227 as well. The all-iteration Smith factors and four-read precision calculation in 619 are the further results.

## Definition

Write a rooted tournament as (T,t). A **qualifying module** M is a proper nonempty subset containing t such that all outside vertices see M uniformly, and exactly one outside vertex a loses to all of M. Every other outside vertex dominates all of M. Call a its outlet. The source's graph-image criterion says precisely that M is a graft copy with old source rooted at a, new gadget T[M] rooted at t, and edges M->a, (T-M-a)->M. Any fixed gadget B of prescribed size can be recognized by checking its rooted isomorphism type against qualifying modules of that size.

## 1. There is no branching of qualifying modules

**Theorem.** All qualifying modules containing the same root form a strictly inclusion-ordered chain; they have the same unique outlet. Consequently at each size there is at most one such module. If the chain is nonempty there is exactly one largest qualifying module N.

Proof: suppose qualifying M,N overlap at t but neither contains the other. Put X=M\N, Y=N\M, I=M∩N, Z=T\(M∪N). All X,Y,I are nonempty. Uniformity gives either X->I->Y with X->Y or the reverse: for example if x->y for x∈X,y∈Y then x->N and M->y, hence every x'∈X beats y and then all N, and every y'∈Y loses to every M. In the first case each vertex of Y is an outside loser for M, hence |Y|=1 and no vertex of Z loses to M. On the other hand every vertex of X dominates N, so N must have its single outside loser somewhere in Z. Since a vertex of Z sees M and N uniformly and their intersection is nonempty, it would also lose to M, contradiction. The opposite orientation follows by interchanging M,N. This excludes nonnested overlaps without any strongness assumption.

Now if M⊂N, the outlet a of N lies outside M and loses to M, so it must also be M's outlet. In particular all vertices of N\M dominate all of M. Thus all modules in the chain have one common outlet, and nested inclusion is also an ordinal-sum relation.

## 2. The entire chain is read off one SCC word

Let N be the largest module and decompose its induced tournament into the unique ordered strongly connected components C_1->...->C_l. Let t lie in C_h. Then the complete list of qualifying modules is

    C_i ∪ C_(i+1) ∪ ... ∪ C_l,   i=1,...,h.                (1)

Indeed for any qualifying M⊂N, every vertex of N-M dominates M. Therefore M is a terminal suffix of SCCs: an SCC cannot meet both M and N-M, since the cut has no edges going back, and all earlier components must lie outside. Conversely every such suffix containing t is uniformly dominated by the earlier components of N; outside N the original module's contacts and unique outlet remain unchanged. Thus it qualifies. There are exactly h choices of permitted size, and the sizes are strictly increasing in reverse suffix order.

A strongly connected qualifying gadget must be a SINGLE SCC of N; by (1) it can only be the final SCC C_l, and exists iff h=l. Singleton gadgets are included. So a rooted tournament can have AT MOST ONE possible final strong-gadget step, even if the allowed strong gadgets range over all orders and isomorphism types. Iterating removal of this unique module and marking its outlet gives a canonical maximal decomposition into strong graft steps, with a remaining nonempty rooted core; stopping any earlier gives a truncated representation. The maximal decomposition need not be the same as a factorization into nonstrong gadgets, whose choices are exactly the suffixes (1). These are statements on rooted graph structure, not closure of the numerical state.

## 3. An O(n³) recognition and reconstruction algorithm

The outlet is necessarily an out-neighbor of t. For each a∈N^+(t), delete a and compute the ordered SCCs D_1,...,D_r of T-a. Determine the maximal terminal run of SCCs ALL of whose vertices beat a. If this run does not contain t, a cannot be the outlet of a qualifying module. If it contains t, take N(a) to be its full union. Indeed:
* Any qualifying module with outlet a is dominated by its complement in T-a, hence is a terminal SCC suffix there.
* Every terminal SCC suffix containing t, all of whose vertices beat a, is a qualifying module with outlet a.

Thus at most one candidate a succeeds by the theorem, and the full terminal run gives its unique largest module N. Decompose N to obtain (1) (equivalently retain the corresponding terminal SCCs of T-a). In a dense tournament, SCC computation and ordering can be performed in O(n²); trying at most n-1 outlets costs O(n³). All permitted root-containing gadget sizes and exact induced rooted subgraphs are then listed without exponential subset search.

For a fixed rooted B, after identifying the sole subset of size |B| if it exists, test rooted isomorphism of its induced graph with B. In the fixed-gadget regime this has constant size cost. For unbounded B, the algorithm finds the sole candidate in polynomial time but does not claim polynomial-time tournament isomorphism.

## 4. Exact automorphism product and injectivity of graph grafting

For a fixed nonempty rooted gadget (B,r), let (A,a) be any nonempty rooted source. The rooted automorphism group of the actual graft is naturally

    Aut(G_B(A,a), r) ≅ Aut(A,a) × Aut(B,r).

Proof: every rooted automorphism sends the unique qualifying module of size |B| to itself and therefore fixes the unique outlet a outside it. Its restrictions are rooted automorphisms of both induced blocks. Conversely any pair of such automorphisms preserves the uniform cross-arcs by the named outlet, hence extends. This also proves that the map on rooted ordinary isomorphism classes from A to G_B(A) is injective: a rooted graft isomorphism must preserve the module of prescribed size and induces a rooted source isomorphism. Iteration with a prescribed rooted gadget sequence multiplies automorphism orders exactly and remains injective on rooted source classes. This is compatible with the source's graph-image counterexample at H=37: a numerical output state can coincide while its graph module is missing entirely.

A canonical maximal strong-graft factorization therefore gives a complete labelled-module certificate inside the graft grammar, even when a transfer is singular. Determinant/rank information on the four-state projection is not necessary for graph-level uniqueness; it controls a different kind of inverse.

## 5. Exact independent checks

Direct enumeration of all 33,867 labeled root-0 tournaments at orders 1,...,6; compute qualifying modules first by literal subset search, then independently compare with terminal SCC suffixes and the outlet. 13,175 have a nonempty qualifying bank; their total modules number 18,257. Counts by bank size 0,1,2,3,4,5 are respectively 20,692; 9,715; 2,342; 734; 264; 120. These are sanity checks, not the source of the universal theorem.

```js
function qualifying(A){
 let n=A.length,full=(1<<n)-1,M=[];
 for(let s=1;s<full;s+=2){
  let losers=0,valid=true;
  for(let v=0;v<n;v++)if(!(s>>v&1)){
   let t=A[v]&s;if(t===0)losers++;else if(t!==s){valid=false;break}
  }
  if(valid&&losers===1)M.push(s)
 }
 return M
}
function scc(A,mask){
 let n=A.length,rem=mask,out=[];
 while(rem){
  let first=31-Math.clz32(rem&-rem),f=1<<first,b=f,changed=true;
  while(changed){let old=f;for(let i=0;i<n;i++)if(f>>i&1)f|=A[i]&mask;changed=old!==f}
  changed=true;while(changed){let old=b;for(let i=0;i<n;i++)if(mask>>i&1&&A[i]&b)b|=1<<i;changed=old!==b}
  let c=f&b;out.push(c);rem&=~c
 }
 out.sort((a,b)=>A[31-Math.clz32(a&-a)]&b?-1:1);return out
}
let hist={},total=0,valid=0,qualCount=0;
for(let n=1;n<=6;n++)for(let k=0;k<1<<(n*(n-1)/2);k++){
 let A=Array(n).fill(0),idx=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,idx++)if(k>>idx&1)A[i]|=1<<j;else A[j]|=1<<i;
 total++;let q=qualifying(A);qualCount+=q.length;hist[q.length]=(hist[q.length]??0)+1;
 if(q.length){
  valid++;let N=q.reduce((a,b)=>a|b,0),comps=scc(A,N),suffix=0,expected=[];
  for(let i=comps.length-1;i>=0;i--){suffix|=comps[i];if(suffix&1)expected.push(suffix)}
  if(expected.length!==q.length||expected.some(x=>!q.includes(x)))throw Error("suffix")
 }
}
console.log({total,valid,qualCount,hist})
```

Archive and peer connections:
* [S227's graph-image hostile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/graft_images/PROOF.md) supplies the H37 state collision. The unique module is the sharp structural sidecar, not the state.
* [S224 SCC-word birth fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/proof/PROOF.md) retain ordered components. Here the exact suffix order resolves all nonstrong ambiguity.
* [S225 full-rank graft](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_graft_recovery_20261108/PROOF.md) has a numerical inverse with a nonunit lattice tariff. The graph inverse is instead integral at the module level and does not require full rank.
* [Hardy's score-cut decoder](https://github.com/eliottcassidy2000/each-problem/commit/87b1babc5f59325a5269965aaf6551115d117c72) uses one-return SCC boundaries under internal connectivity assumptions; our rooted one-outlet property supplies a uniqueness mechanism with no internal connectivity assumption. The corresponding *unrooted* canonical reconstruction remains a separate question.
