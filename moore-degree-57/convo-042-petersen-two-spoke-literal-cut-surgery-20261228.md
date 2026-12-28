# Two polygon rails: exact pair-shadow rigidity and a local two-spoke Petersen encoder

Conversation corpus chunk 42, lines 14534–14896 (read in full). The source's key separate mechanisms are odd-cycle Burnside counts, finite spherical curvature budget, spoke-conditioned Petersen interval surgery, and the degree-57 matching-bank completion identity. This pass extends the actual tree surgery and addresses its local-vs-global limitation; it neither proves degree-57 nonexistence nor converts curvature into a Fermat prime budget.

## 1. Two-spoke surgery characterizes the polygon orders

Let two labeled simple n-cycles (n≥3) have a matching joining corresponding vertices. The cycle edge conductances are constants alpha,beta>0, respectively; spokes have unit weight. Count trees by product of conductances. For a named nonempty spoke set S, Z(S) is the weight of trees selecting exactly S. When S consists of one vertex, Z1=n² alpha^(n−1) beta^(n−1), independent of the site. Proof: exactly one omitted edge on each cycle.

For S={i,j}, the two cyclic gaps in the first rail have lengths a,n−a; the second rail has b,n−b. Contract the two chosen spokes and discard the others. The four intervals join the two selected addresses; retain exactly one complete interval and cut every other interval at exactly one edge. Thus there is the exact pair law
```
Z({i,j}) / Z1 = [a(n−a)/alpha + b(n−b)/beta]/n.
```
To verify weights, start with the product of all rail conductances alpha^n beta^n and divide by the conductance of each deleted edge. Summing over the interval retained in the first rail gives n b(n−b) alpha^(n−1) beta^(n−2); retaining the second gives n a(n−a) alpha^(n−2) beta^(n−1). This derives the formula without spectra.

**Rigidity theorem.** If all two-spoke weights are equal, then either n=3 (any alpha,beta; both cycles are the triangle), or n=5, alpha=beta, and the rail cycles are complements of one another. In particular the ordinary Petersen is the only unweighted two-simple-cycle matching graph with the literal fair forced-spoke law Z(S)=n² |S| on every nonempty S.

Proof: for fixed i, the multisets of a(n−a) and b(n−b) over j≠i agree, since labels give cyclic positions. A weighted affine negative relation between them must preserve their ranges. Unless n=3 the ranges are nonzero, so alpha=beta. Their common average is n(n+1)/6; the constant of their unweighted sum must equal n(n+1)/3. For every adjacent first-rail pair a=1, hence b(n−b)=(n²−2n+3)/3. At n≥7 this exceeds n²/4; n=6 requires both neighbors of i in the first rail to be its unique antipode in the second, impossible. n=4 gives noninteger 11/3. At n=5 we require b=2 or3, so all first-rail edges are nonedges in the second; degree two on five vertices forces complement. n=3 all pairs automatically agree. Conversely n=3 and n=5 (with the stated weights) satisfy the pair law.

Stronger converse: these are also exactly the exchangeable full selected spoke laws among uniformly weighted cycle layers. For triangles let c=(1/alpha+1/beta)/3. Directly Z(S)=Z1 |S| c^(|S|−1) for k=1,2,3 (for all 3 selected, contraction gives a triangle with edge weights alpha+beta, hence total 3(alpha+beta)^2). For Petersen with equal weight w, the unit count below gives Z(S)=25|S|w^(9−|S|)=Z1 |S| (1/w)^(|S|−1). In general the displayed form implies one uniform forced spoke and independent remaining inclusion bits with probability t=c/(1+c). Fair bits require c=1. Thus with unit edge weights the triangle has t=2/5 and 75 trees; the pentagon pair t=1/2 and 2000 trees. This is a combinatorial two-read characterization in the cycle-layer restriction of the peer's general inverse-Laplacian spoke law. It also explains why the pentagon generalization is not available on arbitrary polygon orders.

## 2. A matching-free *literal cut-pair* encoder for |S|≤2

For one selected spoke the two omitted edges are independent literal quinary symbols. For exactly two selected spokes in Petersen, exchange the rails if needed so their gap lengths are (1,4) and (2,3). Name the outer cut positions x=0,...,4 with x=0 the single-edge interval. Name inner cut positions y=0,...,4 with y=0,1 in the short interval and y=2,3,4 in the long one. Such names are local to the two selected addresses; pick a deterministic orientation/order within intervals, rather than claiming equivariance under arbitrary relabeling.

A valid tree has exactly three cut positions, one in each omitted interval. It has exactly two possible reads consisting of one deleted outer edge and one deleted inner edge. The graph whose vertices are the 25 cut-pair addresses, and whose edges are the trees joining their two possible reads, is exactly K_{1,4} square K_{2,3} (Cartesian product): if the retained interval is outer then the two reads differ in the inner coordinate across its bipartition; if retained interval is inner they differ in the outer coordinate. Each graph edge identifies its unique tree. There are 50 tree-edges.

**Explicit 2-in orientation.** For each x=1,2,3,4 orient the horizontal edges from (0,y) to (x,y), except at y=x−1 where the arrow goes back to (0,y). In row x>0 the vertical K2,3 must have incoming degree 2 at special site k=x−1 and 1 elsewhere. For row x=0 the special site is k=4: horizontal indegree is one at y=0,...,3 and zero at 4. To orient any K2,3 to this degree vector, if k is in the two-site shore, make each of the three long-shore vertices send one edge to the short-shore winner (first two to k, last to the other), and orient its other edge incoming. If k is in the three-site shore, send both edges into k, and let the other two long-shore sites send to distinct short-shore sites, taking their remaining edge incoming. Every cut-pair vertex now has total indegree 2.

Encode a tree by its head cut pair (x,y), which consists of actual omitted edges. Label its two incoming tree-edges in fixed coordinate order by the two selected spokes. The decoder retrieves the relevant incoming edge from these local formulas, and therefore the unique tree. This is an explicit bijection to S × F5 × F5, preserving a genuine deleted edge in each rail. Unlike generic weighted deletion/contraction ranking, it requires no completion counts and unlike a Hall certificate, no matching search. The mark is an address, not an automatically distinguished spoke in an unmarked tree, and the rule depends on the chosen interval orientation.

The naive alternative of independently choosing one uniformly random omitted edge per rail fails to produce uniform cut pairs: for a specified pair e,f in intervals of lengths a,b, the number of tree-edges incident to its address is (5−a)+(5−b). Since each tree has two possible reads and there are 50 uniform trees, the resulting probability is (10−a−b)/100, not 1/25 in general. At a=1,b=2 it is 7/100; at a=4,b=3 it is 3/100. The orientation repairs the joint marginal.

## 3. Full conditional rail cut polynomial

For each of 31 nonempty S, retain a labeled spanning tree in its interval multigraph, choosing one literal cut in each omitted interval. Let A_r(S) count choices with exactly r *outer* rail cuts (then |S|+1−r inner cuts). Exact finite replay gives these coefficient vectors A_1,...,A_k, each row's reversed variant as specified.

| k | outer cut coefficients | number of subsets |
|---|---|---:|
| 1 | 25 | 5 |
| 2 | 30,20 and reversal | 5 each |
| 3 | 20,40,15 and reversal | 5 each |
| 4 | 10,40,40,10 | 5 |
| 5 | 5,30,55,30,5 | 1 |

Every row sums to 25k, giving the unit-weight total 2000 and the fair forced-spoke law, but the cut profile depends on the relative cyclic geometry. This is extra information beyond knowing k and beyond the exchangeable marginal. The strong literal two-cut encoding is closed here only at k≤2; extension to k≥3 remains open.

### Exact replay (JavaScript)

```js
let incoming=Array.from({length:25},()=>[]),es=[];
function arrow(x,y,X,Y){let i=5*x+y,j=5*X+Y;incoming[j].push(i);es.push([i,j])}
function inner(x,k){for(let y=2;y<5;y++){
 if(k<2){let winner=y<4?k:1-k;arrow(x,y,x,winner);arrow(x,1-winner,x,y)}
 else if(y===k){arrow(x,0,x,y);arrow(x,1,x,y)}
 else{let rem=[2,3,4].filter(z=>z!==k),winner=rem.indexOf(y);arrow(x,y,x,winner);arrow(x,1-winner,x,y)}
}}
for(let x=1;x<5;x++){let s=x-1;for(let y=0;y<5;y++)if(y===s)arrow(x,y,0,y);else arrow(0,y,x,y);inner(x,s)}
inner(0,4);
if(es.length!==50||incoming.some(a=>a.length!==2)||new Set(es.map(([a,b])=>[a,b].sort((a,b)=>a-b).join(","))).size!==50)throw Error("grid");
function z(n,S,a,b){let idx=new Map(S.map((x,i)=>[x,i])),es=[];for(let [rail,step] of [[0,a],[1,b]])for(let x of S){let d=1;while(!idx.has((x+d*step)%n))d++;es.push({u:idx.get(x),v:idx.get((x+d*step)%n),d,rail})}let pol=Array(S.length+2).fill(0);let N=2*S.length,checks=0;for(let m=0;m<(1<<N);m++){let x=m,cnt=0;while(x){x&=x-1;cnt++}if(cnt!==S.length-1)continue;let p=S.map((_,i)=>i),f=i=>p[i]===i?i:p[i]=f(p[i]),ok=true,w=1,r=0;for(let i=0;i<N;i++){let e=es[i];if(m>>i&1){if(f(e.u)===f(e.v)){ok=false;break}p[f(e.u)]=f(e.v)}else{w*=e.d;if(e.rail===0)r++}}if(ok){pol[r]+=w;checks++}}return {pol,checks}}
let tab={},checks=0;
for(let m=1;m<32;m++){let S=Array.from({length:5},(_,i)=>i).filter(i=>m>>i&1),{pol,checks:c}=z(5,S,1,2);checks+=c;let k=S.length,key=pol.slice(1,k+1).join(",");tab[k]??={};tab[k][key]??=0;tab[k][key]++;if(pol.reduce((a,b)=>a+b,0)!==25*k)throw Error("fiber")}
console.log({edges:es.length,checks,tab});
```

All 50 oriented product edges verified, every head has precisely two incoming trees; 470 interval spanning-tree patterns cover all 31 conditional fibers with the indicated cut multiplicities.

## Source-oriented bridges

- [Peer forced-spoke law for conference complementary shores](https://github.com/eliottcassidy2000/each-problem/commit/22960eca69e008b72e5185caa8637d49cd48aaf0) and [first inclusion marginals](https://github.com/eliottcassidy2000/math/commit/a862c2f74b48330821e5af68c3219edd912d5bab): complementary conference graphs are broader; restricted simple-cycle proof uses literal two-spoke tree counts to classify all orders and weights.
- [Petersen 52-tree symmetry price](https://github.com/eliottcassidy2000/each-problem/commit/11b22c2472e9bbb5699324302c3cfd36b16a23a8): no full S4-equivariant tree bijection is asserted. Our chosen local order is deliberately marked.
- [Petersen incoming port](https://github.com/eliottcassidy2000/math/blob/06161de58ab1ab6cd8fbda9ed432eeb360da8625/05-knowledge/results/micro_macro_descent_atlas_20261205/PETERSEN-QUATERNIONS-AND-THE-INCOMING-PORT.md): rail choice and orientation are separate.
- [Five-seam divisor involutions](https://github.com/eliottcassidy2000/math/blob/06161de58ab1ab6cd8fbda9ed432eeb360da8625/research/gauss-nine-clock-conditional-five-seams-divisor-involutions.md): actual marked seam, not only total count.
- [Directed deletion-contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e): the new two-spoke chart replaces weighted completion counts by a fixed orientation rule.

Next: each k≥3 fiber has variable number of candidate cut-pair reads. Can their local incidence hypergraph be oriented with exactly k incoming trees per cut pair, by a uniform cyclic rule preserving a marked omitted edge in both rails? All these claims concern Petersen/tree surgery and matched cycles; unlike the Moore graph matching transport, the tiny interval core admits physical residual cycles. No unrestricted Moore, Fermat or Chan–Pak result follows.
