# Two opposite exterior insertions are an exact doubling repair

Let A be integer 3-AP-free, and choose one proposed insertion L strictly to its left and one R strictly to its right. Put D=R−L. Unlike two insertions on one side, the entire two-ended blocker graph has **one functional clock**: doubling modulo the physical seam D. The weighted exact repair is linear time in |A| (using integer lookup); on a plateau, it gives a disjoint-witness alternative with one precise exceptions bank. This does not settle the fixed-length asymptotic.

**Reduction and components.** The only two-new-one-old progression forces deletion of the midpoint (L+R)/2, if it is an old site. Translate the other old sites by −L to S⊂{1,…,D−1}. For a<b in S, the two-old-one-new equations are b=2a or 2b=D+a. Equivalently the simple blocker graph is the induced undirected graph of t→2t mod D on S. An orbit of length two gives one undirected edge, not a cycle. A partial orbit breaks into paths with in-trees; a full orbit of length ≥3 gives that one undirected cycle with in-trees. This is a forest plus unicyclic components since the directed graph has outdegree at most one. If D is odd there are no off-orbit trees. For D=2^s q with q odd, a nonzero periodic address is 2^s u, and its orbit length is ord_(q/gcd(u,q))(2). Every possible odd cycle is therefore a full named odd orbit of length at least three on that rail. Conversely the cycle on {1,2,4,…,2^(h−1)} modulo 2^h−1 is an actual AP-free old set for every odd h≥3: distinct powers of two cannot have their mean be a power of two. Its two endpoints realize exactly the h-cycle in repair.

**Exact cover and gap.** Compute child costs C_v(0), C_v(1) for keeping/deleting a tree vertex. The updates are C_v(0)=Σ C_child(1), C_v(1)=w_v+Σ min(C_child(0),C_child(1)). For a cycle retain each cycle vertex's two costs from its attached tree and run the cycle's path recurrence with the first vertex fixed successively in both states, imposing the closing edge. All costs use literal sites; the forced midpoint is paid separately.

With unit weights, an odd cycle component contributes exactly **one** to τ−ν, where ν is maximum matching, iff each attached-tree root cost has C_v(1)−C_v(0)=1. Otherwise it contributes zero. Indeed that difference is always an integer at most 1. For the fractional program, a tree with its root coordinate prescribed has the linear interpolant of the two endpoint optima: the bipartite tree cover polytope is integral, so every feasible point is a combination of its integral endpoints and the endpoint optima attain this price. On the cycle, after removing the constant offsets C_v(0), any nonpositive effective weight can be fixed at 1 for the cover without worsening either optimum. This opens a path and gives integral fractional cost. If all effective weights are 1, an odd cycle costs precisely a half more integrally. An extreme fractional matching on a tree/unicycle is integral except possibly for half-edges on the full odd cycle, and rounding that cycle to an alternating matching loses one half. Thus for the affected components τ−ν=1 and τ−τ_f=1/2, and both differences are zero on all other components. For D odd, equivalently each occupied run of j sites costs floor(j/2), except a full cycle of j≥3 costs ceil(j/2).

**Necessary condition on actual maxima.** Suppose an interval I with r₃(I)=r₃(J) is extended to J containing the two outside sites, and A is any maximum in I. If there is no forced midpoint, the graph must contain two disjoint blockers **or** its only nonisolated component must be the full three-cycle of doubling. Otherwise τ≤1, so inserting both after removing a cover would increase r₃. The exception requires 7|D, with old addresses containing (D/7){1,2,4} or (D/7){3,5,6}; indeed a nonzero three-periodic residue has exact order seven under multiplication by 2. With a forced midpoint, at least one more residual blocker is necessary. This is a condition on every physical extremizer at a plateau, not an existence result for useful inexpensive pairs away from it. Neither signed mean follows.

**Replay.** 30,000 deterministic AP-free sampled interiors, 3,994,577 pair tests, including 33 odd and one even full surviving cycle:
```js
let trials=0,edgeChecks=0,cycles=0,odd=0,seed=97142;
const rnd=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
const ap=a=>!a.some(x=>a.some(y=>x<y&&a.includes(2*y-x)));
for(let i=0;i<30000;i++){
 const D=4+rnd(200),A=[];
 for(let b=1;b<D;b++)if(rnd(13)<4&&ap([...A,b]))A.push(b);
 const U=A.filter(x=>2*x!==D),S=new Set(U),E=new Set;
 for(let x of U){let y=2*x%D;if(S.has(y))E.add(Math.min(x,y)+":"+Math.max(x,y));}
 for(let x of U)for(let y of U)if(x<y){
  if(E.has(x+":"+y)!==(y===2*x||2*y===x+D))throw Error('graph');
  edgeChecks++;
 }
 const done=new Set;
 for(let x of U){let m=new Map,p=x;
  while(S.has(p)&&!done.has(p)&&!m.has(p)){m.set(p,m.size);p=2*p%D;}
  if(m.has(p)){let h=m.size-m.get(p);if(h>=3){cycles++;odd+=h%2;}}
  for(let d of m.keys())done.add(d);
 }
 trials++;
}
console.log({trials,edgeChecks,cycles,odd});
```

The [peer's Mersenne doubling orbit](https://github.com/eliottcassidy2000/each-problem/commit/2491d445112bdbaeb33ccfd24103ae96d2768b5d) is the literal three-periodic exception at seven, not an implication about the order of extremizers. Archive lenses: [non-unit mediant obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25640-L25648) suggests keeping the gcd in the orbit clock; [cochain owner ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47032-L47040) keeps actual attachments; [Paley reflection asymmetry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65917-L65925) contrasts with the two opposite affine branches here forming one doubling map. The prior [one-sided winding bound](https://github.com/eliottcassidy2000/each-problem/commit/09a5c32d50cc3b24f2e1308897c688d44d9c4e83) solves a different prescribed repair.
