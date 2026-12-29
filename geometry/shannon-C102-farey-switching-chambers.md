# C102: exact Farey chambers of the relative-phase tournament

Source: convo.md chunk 102, lines 44635–45076, specifically the signed-triangle, Gray-code, relative torus and marked runner sections. This result concerns actual common time, not independent CRT phase choices.

**Theorem.** Give n≥2 runners speeds 0,1,...,n−1. For generic t modulo 1, order their phases and record the switching class of the transitive tournament obtained by cutting the circle. Exactly Σ_{d=1}^{n−1} φ(d) distinct labeled switching classes occur. Each occurs on precisely one open Farey chamber of order n−1. The chamber is recoverable from n−2 adjacent-label comparison bits, each a triangle holonomy with the marked zero runner. At a reduced boundary a/d, let s_j be the sizes of the residue classes of 0,...,n−1 modulo d. Exactly Σ_j[binom(s_j,2)(n−s_j)+binom(s_j,3)] of the labeled triangle holonomy bits change. For a fixed triple i<j<k, its bit flips exactly 2(k−i−gcd(j−i,k−j)) times in one complete period (including the reset).

**Proof.** Changing the starting cut cyclically rotates the order and switches the cut across the moved labels. Conversely, a marked root normalized to be a source uniquely fixes every other edge in a switching class: use the sign products of triples containing the root. For a transitive circular order this normalization gives precisely the linear order starting with that root. Thus switching classes are exactly the oriented labeled cyclic orders.

At generic t∈(0,1), the zero runner is first. Write x_k={kt}. Since x_k=x_{k−1}+t modulo 1, the comparison x_k<x_{k−1} is exactly the increment floor(kt)−floor((k−1)t), for 2≤k≤n−1. Their cumulative sums recover the entire floor vector (floor(t)=0). The set giving that vector is one open interval, the intersection of ((floor(kt))/k,(floor(kt)+1)/k). Its endpoints are precisely successive distinct rational cuts of denominator at most n−1. Every such rational cut changes at least one floor; every chamber fixes all pair comparisons, since any collision has denominator dividing a speed difference. Thus all chambers give distinct classes, and the Farey count follows. This is an exact higher-order refinement of the nine-runner 9→3→1 phase-collapse rule in the transcript.

At a/d, the coincident classes are exactly residues modulo d. On passing through the boundary, pairs in one residue class reverse their local circular order. Triangle holonomy reverses iff an odd number of its pairs reverse: one pair from a class of size s and one outside it, or three in a class. This is valid even for a class crossing the chosen cut, since a change of cut is a switching operation and hence invisible. For fixed triple, its pair collision sets have cardinalities α,β,α+β for α=j−i, β=k−j. All pairwise and triple intersections are the same gcd(α,β)-point set. Every event reverses the holonomy, so inclusion-exclusion yields the asserted count.

## Exact replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0;
for(let n=3;n<=40;n++){
 let F=[];for(let q=1;q<n;q++)for(let p=0;p<=q;p++)if(gcd(p,q)===1)F.push([p,q]);
 F.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let seen=new Set;
 for(let i=0;i<F.length-1;i++){
  let [a,b]=F[i],[c,d]=F[i+1],p=a+c,q=b+d;
  let order=Array.from({length:n},(_,k)=>k).sort((k,l)=>(k*p%q)-(l*p%q));
  if(seen.has(order.join()))throw Error("collision");seen.add(order.join());
  let pos=[];order.forEach((k,i)=>pos[k]=i);let fl=0;
  for(let k=1;k<n;k++){fl+=pos[k]<pos[k-1]?1:0;if(fl!==Math.floor(k*p/q))throw Error("read");checks++;}
 }
}
```
191326 exact checks. At n=3,4,5,9,15,33,40 the respective chamber counts are 2,4,6,22,64,324,474. The 64 and 324 are numerical echoes, not tournament-tiling equality claims.

## Typed cross-links
- [Farey graph carriers](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md): a floor tape now identifies an actual realized time chamber. Applied to the rotation angle {log₂3}, the same tape can certify multiplicative-budget crossing for bounded Collatz valuation clocks, but it does not control additive carries.
- [Pairwise ratio square-sum radius](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): the full holonomy arrangement carries named phase differences rather than only one distance radius.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): adjacent bits cumulate to a floor staircase; the physical boundary matters, unlike an unmarked parity sum.
- [Cauchy's new folded Pascal label automaton](https://github.com/eliottcassidy2000/each-problem/commit/0444a60cd6c38e6390d5231e2120a97e2a884248): both have exact binary comparison reads, but this one is a cumulative first-difference rather than a fold recursion.
- [Historical CRT time-mask work](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-lonely-runner-crt-mask-winding-smith-kleene.md): the actual line visits only the Farey-sized set of circular classes, not all (n−1)! possible labels.

No unrestricted Lonely Runner, Collatz or Chan–Pak claim. For nonconsecutive speeds the adjacency comparator no longer necessarily reconstructs all floor coordinates. Deriving exact collision-witness banks for such speed sets is the next test.
