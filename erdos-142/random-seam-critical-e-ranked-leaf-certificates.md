# Random seam cleanup through the leaf threshold e

This extends the [all-lane local tree law](https://github.com/eliottcassidy2000/each-problem/commit/fa6f8a3ea867aa5cc26b21ec5937c03a787d3ac1) from c<=1 to **every c<=e** under precisely its good-shell, thin-bin energy and fixed q assumptions, with Kd -> lambda, c=(q-1)lambda. No independence of actual same-label edges is assumed. The conclusion is
```
alpha(G)/R -> p + c*p²/2 in probability,  p=exp(-cp).
```
At q=3 and Kd->1 (c=2) this is 0.6080367865 of the actual parent; at c=e it is 3/(2e). This is a supercritical graph result, not the assertion that all components are finite. For c>e the certificate gives explicit bounds, not an exact optimum.

## 1. Local weak limit, including the infinite component

Use the physical potential-edge and repeated-label estimates in the linked proof. For every fixed radius r and finite colored rooted tree ball T, grow its v-1 required edges along their named lane directions. The same typical-residue box count gives (1+o(1))(R/q)m^(v-1) injective embeddings, m=dJ -> infinity. Remove embeddings for which a required label also creates a different edge incident to any selected vertex. The three/four-point relation counts in that proof are o(R m^(v-1)); none of these estimates uses c<=1. Require the v-1 labels once each and avoid the remaining labels incident to vertices strictly inside radius r. Forbid non-tree edges between the finitely many selected boundary vertices as well (O_T(1) further labels; no required label among them by admissibility). The number of forbidden labels is at most (1+o(1))(q-1)m times the number of interior vertices, plus O_T(1). Hence the expected rooted-ball frequency has liminf at least the colored Poisson branching probability: lambda^(v-1) exp(-c times #interior)/Aut_root,color(T), with root lane probability 1/q. This argument does not require boundary leaves to have no children outside the ball, unlike the finite-component argument. Distinct rooted-ball types are disjoint; their Poisson probabilities sum to one for every fixed r, for all finite c. Therefore the expected empirical rooted-ball law converges to the colored Poisson(c) Galton-Watson law at every fixed radius, and forgetting colors is now legitimate. Only the annealed local law is needed below.

## 2. Deterministic ranked certificates (any finite simple graph)

Initialize all oriented-edge messages unassigned. In each simultaneous round, assign an unassigned message u->v:
* A if all messages w->u for w!=v are already B (empty list allowed);
* B if at least one such message is already A.

These assignments are disjoint and irrevocable. Record the first assignment round as its rank. At termination the rank of an A is 1+max of the other incoming B ranks (max empty=0); the rank of a B is 1+min of the other incoming A ranks. The same rank equations hold for every message assigned by a finite cutoff.

Define Z = vertices with all incoming messages B, C = vertices with at least two incoming A, and P = edges with A on both directions. Each endpoint of P has exactly one incoming A (from its partner) and the others B, so P is a matching disjoint from Z and C.

**Lower certificate:** include all Z and one endpoint of each P edge, choosing the endpoint with smaller outgoing A rank (tie arbitrary). Z has no internal edge and cannot touch a pair endpoint: each sends A to every neighbor, forcing its neighbor to be C if that neighbor sends B back. Two chosen endpoints u,v of different mutual-A pairs cannot be adjacent. Write their partners u',v'. The B message u->v has rank exactly rank(u'->u)+1, since u has only one incoming A. The message v->v' is A, so its rank is at least rank(u'->u)+2. Similarly rank(u->u') >= rank(v'->v)+2. Choice of the smaller ranks gives an impossible cycle of inequalities. Thus alpha>=|Z|+|P|.

**Upper certificate:** match each center v in C to its incoming A neighbor u of least A rank (ties arbitrary). Since v has at least two A's, v->u is B, and u->v being A forces all other incoming messages to u to be B. Thus u lies in Z. Distinct centers cannot select the same u: if v and w do, rank(v->u)>=rank(u->v)+1 because the other A ranks at v are not smaller than that selected rank. But u->w being A forces rank(u->w)>=rank(v->u)+1, hence rank(u->w)>=rank(u->v)+2. Swapping v,w is contradictory. This matching of C into Z is disjoint from P. Every independent set omits at least one endpoint of each matched edge, giving alpha<=|V|-|C|-|P|.

Both arguments are valid at every finite message cutoff if Z,C,P are read from the assigned messages, with the following harmless convention: a center's chosen A-neighbor may only obtain its final B message in the next round, but it is nevertheless eventually Z, and the rank argument proves disjointness using those assigned messages. The lower bound needs no such extension. For the upper bound it is enough that the partners are distinct, outside P and outside C, all of which follows from the same rank argument. Therefore fixed-radius statistics already give finite-time bounds. This avoids a global leaf peeling assumption and avoids using Konig on nonbipartite graphs.

## 3. Poisson limit and the e threshold

Let a_t,b_t be the probabilities of A,B on a cavity edge in the limiting tree after t rounds, starting at a_0=b_0=0. Independence of the Poisson child branches gives
```
a_(t+1)=exp(-c(1-b_t)),  b_(t+1)=1-exp(-c*a_t).
```
Both are increasing. Put a=lim a_t, b=lim b_t and y=1-b. They solve a=e^(-cy), y=e^(-ca), with a<=y because unresolved probability y-a>=0. For c<=e this implies a=y=p. Indeed if a<y, put u=ca,v=cy (c>0), so u e^v=v e^u=c, hence log(v/u)=v-u. Write t=(v-u)/2>0. Then u=t(coth t-1), v=t(coth t+1) and log c=log(t/sinh t)+t coth t. Its derivative 1/t-t/sinh²t is strictly positive and its limit at zero is 1. Thus c>e. At c=0 the conclusion is obvious.

Fixed-radius frequencies from section 1 now yield, by taking graph size to infinity first and then t->infinity, expected Z density a, C density 1-e^(-ca)(1+ca), and P edge density c a²/2 (equivalently root exactly one A and all others B, probability c a exp(-c(1-b))=c a²). The deterministic bounds give
```
a + c*a²/2 <= liminf E alpha/R <= limsup E alpha/R
             <= exp(-ca)*(1+ca) - c*a²/2.
```
They agree for c<=e because a=e^(-ca). At c>e the lower and upper may differ by (1+ca)(y-a); one may also retain the largest lane (at least 1/q), but the remaining core is not solved. This is a local-algorithm threshold, not a claim that the maximum independence number has a phase transition exactly there.

Finally the peer's Efron-Stein bound Var(alpha)=O_q(K theta d R²)=o(R²) is unchanged for fixed finite c, since changing a seam's literal physical edges bounds the change in alpha. So convergence in probability follows throughout c<=e, even in the presence of a giant component.

## 4. Exhaustive finite control

Every labeled simple graph on 1..6 vertices (33,867 boards) was checked: both ranked constructions were literal independent sets and matchings, and the inequalities against brute-force alpha all held. 20,264 boards had nonzero gap. No random graph independence assumption is needed for these checks.

```js
let checks=0,unres=0;for(let n=1;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=0;m<2**E.length;m++){let adj=Array.from({length:n},()=>[]),edges=[];E.forEach(([i,j],k)=>{if(m&(1<<k)){adj[i].push(j);adj[j].push(i);edges.push([i,j])}});let state=new Int8Array(n*n),rank=new Int8Array(n*n);for(let t=1;t<=n*n+1;t++){let upd=[];for(let i=0;i<n;i++)for(let j of adj[i])if(!state[i*n+j]){let v=adj[i].filter(k=>k!==j).map(k=>state[k*n+i]);if(v.includes(1))upd.push([i*n+j,2]);else if(v.every(x=>x===2))upd.push([i*n+j,1])}if(!upd.length)break;for(let [i,s] of upd){state[i]=s;rank[i]=t}}
let P=[],used=new Set,match=[],I=[];for(let i=0;i<n;i++){let ins=adj[i].filter(k=>state[k*n+i]===1);if(adj[i].every(k=>state[k*n+i]===2))I.push(i);if(ins.length>=2){let u=ins.sort((a,b)=>rank[a*n+i]-rank[b*n+i])[0];if(used.has(i)||used.has(u))throw Error("matching");used.add(i);used.add(u);match.push([i,u])}if(ins.length===1){let j=ins[0];if(i<j&&state[i*n+j]===1){P.push([i,j]);I.push(rank[i*n+j]<=rank[j*n+i]?i:j)}}}
for(let [i,j] of P){if(used.has(i)||used.has(j))throw Error("pair matching");used.add(i);used.add(j);match.push([i,j])}
let S=new Set(I);if(edges.some(([i,j])=>S.has(i)&&S.has(j)))throw Error("ind set");let alpha=0;for(let z=0;z<2**n;z++)if(edges.every(([i,j])=>!(z&(1<<i))||!(z&(1<<j))))alpha=Math.max(alpha,z.toString(2).replaceAll("0","").length);
if(I.length>alpha||alpha>n-match.length)throw Error("bound");if(I.length!==n-match.length)unres++;checks++;}}
console.log({checks,unres});
```

Three connections: [fixed matching resources](https://github.com/eliottcassidy2000/math/blob/a45d58b1645fe8fbf2c06ccbe3e50c4622d22813/research/erdos600_cap_one_fixed_matching_number_exact_extremum_20261214.md), [score coboundary projection](https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a), and [layered prime-site frontier](https://github.com/eliottcassidy2000/math/commit/db77b255dba5164244ae564d5bc44ae270ef031e) retain the witness rather than merely its count. The threshold e comes from the two-cycle equation, not the branching threshold 1 or a numerical echo from another e. Neither signed mean of Erdős #142 follows.
