# Sharp simultaneous branch-pair saturation for abelian Moore templates

**Complete theorem about a finite group-translation model, not a proof/disproof of an unrestricted Moore graph.** Source-reading receipt C086 (convo.md, half-open UTF-16 offsets 848957–860799; full attachment 1,147,554 code units, FNV1a d581282c), 23rd of 115 chunks. The chunk concerns projective-plane flags and the hypothetical degree-57 second shell, six conjectures' shared realization problem, 168/456 and the marked nine-address plane, Gaussian/opposite Eisenstein norms, octahedral and Legendre shell identities, and the Berggren sum/difference coordinates. The counts 57·56=456·7 and 504=456+48 are exact address identities; they do not identify tournament isomorphism classes with flags, prove the six conjectures equivalent, or validate the linked new preprint. Here is a sharp quantitative extension of the chunk's abelian translation obstruction.

## 1. Literal matching model

Let n≥7, G a finite abelian group of order q=n−1. There are n branches, each a copy of G. For each pair i≠j choose skew voltages a_ij=−a_ji (a_ii=0), and match x in branch i to x+a_ij in branch j. The direct and two-step route multiset from branch i to branch j (through every other branch) has q entries
```
M_ij = {a_ij} multiset-union {a_ik+a_kj : k not in {i,j}}.
```
Call an unordered pair good when M_ij lists every element of G once. In a diameter-two Moore graph this is necessary: each leaf in one branch has one neighbor in every other branch, and any leaf in a distinct branch has exactly one direct edge or a two-step path, never both. In this model goodness is independent of starting label.

**Theorem.** At most floor(n²/4) pairs are good, and if equality holds, the good-pair graph is balanced complete bipartite. For every odd n≥7 and G=Z/(n−1), this bound is attained. In particular, degree 57 and G=C56 permit exactly 812 good pairs at most, leaving at least 784 of the 1596 branch pairs bad. This is sharp within the model.

### Upper bound
Write s_i=Σ_j a_ij, S=Σ_{g∈G}g. Since inversion permutes G, 2S=0. Summing the route multiset of any good pair gives
```
S = s_i - s_j - a_ij,   a_ij = s_i - s_j - S.
```
Consequently every common good neighbor k of i,j gives the very same two-step displacement s_i−s_j−2S=s_i−s_j. If i,j is good, it can have at most one common good neighbor. Thus the good graph contains no two triangles sharing an edge (even as a non-induced subgraph).

Elementary extremal proof: a triangle-free graph has at most floor(n²/4) edges by Mantel's argument: each edge has endpoint degree sum ≤ n, hence Σ deg²≤ne and 4e²/n≤Σ deg². For a graph containing a triangle, no outside vertex is adjacent to two of its vertices (that would share a triangle edge). Delete those three vertices. The deleted edges total at most n. Inductively e≤n+floor((n−3)²/4)≤floor(n²/4) for n≥7, with strict inequality at n≥7. Base n=4,5: direct same triangle deletion gives ≤4,6; n=6 gives ≤9 since the remaining three vertices have at most three edges. If e=floor(n²/4) then the graph is triangle-free, with equality in the usual balanced bipartite extremal theorem (or choose a maximum-degree vertex, bound edges by Δ(n−Δ), and inspect equality: its independent neighbor set and remaining vertices must form the complete bipartition).

### Attaining all 812 cross pairs
For odd n, put a=floor(n/2), b=ceil(n/2), use cyclic shore labels mod a and mod b, and write t=q/2, the unique involution of G=Z/q. Allocate the (q−2)/2 inverse pairs ±1,…,±(t−1) bijectively among the nonzero opposite-difference pairs of the two shore cycles. Their even-size shore also has its single self-opposite difference, labeled t. Thus each shore's internal label function η is skew, locally injective on nonzero differences, and its range on them is disjoint from the other shore's range. Together these two ranges partition G\{0}. Put a_ij=η(j−i) inside a shore and a_ij=t across shores (skew because −t=t). For a cross pair its direct route is t, and the intermediate routes give t plus each nonzero element once. All ab cross pairs are good. The bound forces precisely these pairs. Here (a,b)=(28,29); 13 and 14 inverse pairs are assigned respectively, with involution 28 on the even shore. This is an actual complete translation board, not a Moore graph.

## 2. A weighted physical repair obstruction

Define δ_ij=q−|support M_ij| and D=Σ_{i<j} δ_ij. A bad pair has δ≥1. Let e be the good graph edge count and c_ij its common-neighbor count. For ANY pair, all its c_ij common good neighbors give one and the same displacement as proved above; thus δ_ij≥c_ij−1 (trivial if c=0). Consequently
```
D ≥ max( binom(n,2)−e, Σ_v binom(deg(v),2)−binom(n,2) ).
```
The second term is minimized for fixed e by distributing the degree sum 2e as evenly as possible. At n=57, for e≤301 the first bound is ≥1295; for e≥302 the second is ≥1309 since at e=302 the degrees are 23 copies of 10 and 34 copies of 11, giving 2905−1596=1309. Hence every abelian model at degree57 has D≥1295, even if its number of good pairs is not extremal.

Under any actual Moore completion on the same marked root fibers, replacing undirected matching edges cannot preserve all q routes in a bad starting row. At most |support M_ij| original routes can remain, because distinct routes must have distinct endpoints. Therefore for every starting label, at least δ_ij original routes lose a physical edge. There are q starting labels per unordered pair (choose the lower-index branch as starting branch). Each removed original matching edge occurs in at most 1+2(n−2)=2n−3 such rows/routes: its direct route and one two-step route for each of the two choices of its other endpoint's third branch. Matching bijectivity gives exactly one starting label for each such route. Thus at least ceil(qD/(2n−3)) original matching edges must be replaced, and at degree57 this gives **654 replacements**. This lower bound is not claimed sharp. This is the root-branch layout, not the edge-rooted 56×56 exterior-grid layout.

## 3. Nonabelian regular translations: quotient bound
The same reasoning reads every good pair in an abelian quotient Q of a group G of order n−1, writing labels multiplicatively before projecting additively. Let k=|ker(G→Q)|. A good pair must list every quotient value exactly k times. Summing gives the same formula with S=kΣ_{g∈Q}g, still 2S=0. A good pair has at most k common good neighbors. Thus on each good edge deg(i)+deg(j)≤n+k, whence e≤floor(n(n+k)/4). In a group of order56 there is always a nontrivial abelian quotient: its Sylow-7 count is 1 or 8; in the first case quotient by the normal Sylow-7 gives a group of order8 with a quotient of order2, in the second the 48 nonidentity order-7 elements leave precisely eight elements containing the unique (normal) Sylow-2 subgroup, and the quotient is C7. Thus k≤28 and e≤1211; if there is a C7 quotient the stronger bound is e≤926. This separate elementary route does not rely on a graph automorphism or spectral integrality. It is not the stronger known deck-group/primitivity theorem. See the archived [deck action and Dynkin chart](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/moore-branch-holonomy-exceptional-six-name-dynkin-chart.md) and [Mačaj–Širáň](https://doi.org/10.1016/j.laa.2009.07.018) for the existing spectral/aut group context.

## 4. Independent finite replay (JavaScript)
```js
function labels(n){
 let q=n-1,a=Math.floor(n/2),b=n-a,sizes=[a,b],t=1,tab=[];
 for(let l of sizes){
  let f=Array(l).fill(0);
  for(let j=1;j<l/2;j++){f[j]=t;f[l-j]=q-t;t++}
  if(l%2===0)f[l/2]=q/2;
  tab.push(f)
 }
 if(t!==q/2)throw Error("inverse pair tariff");
 return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{
  if((i<a)!==(j<a))return q/2;
  const k=i<a?0:1,l=sizes[k];return tab[k][(j-i+l)%l]
 }))
}
function check(A){
 let n=A.length,q=n-1,g=0,m=0,all=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let seen=new Set([A[i][j]]);
  for(let k=0;k<n;k++)if(k!==i&&k!==j)
    seen.add((A[i][k]+A[k][j])%q);
  g+=+(seen.size===q);m+=q-seen.size;all++
 }
 return {g,m,all}
}
let cases=0,pairs=0;
for(let n=3;n<=129;n+=2){
 let r=check(labels(n));
 if(n>=7&&r.g!==Math.floor(n*n/4))throw Error("not saturated");
 cases++;pairs+=r.all;
 if(n===57)console.log(n,r);
}
console.log(cases,pairs);
let best=Infinity,where=0,n=57,M=n*(n-1)/2;
for(let e=0;e<=812;e++){
 let d=Math.floor(2*e/n),r=2*e-d*n;
 let w=(n-r)*d*(d-1)/2+r*(d+1)*d/2;
 let lb=Math.max(M-e,w-M);
 if(lb<best){best=lb;where=e}
}
if(best!==1295||where!==301||Math.ceil(best*56/111)!==654)
 throw Error("weighted defect");
```
64 cyclic candidates, 180960 named branch-pair checks, n57 gives good812, total1596, total missing displacement count40448 for this particular construction. (The lower bound1295 is universal and much smaller.) The result is an exact maximum over all abelian-group labelings of a fixed order n−1 when a cyclic witness is allowed, not a numerical search or proof of the unrestricted Moore graph problem.

## 5. Connections and next step
[Ordinary Aut Cayley hidden-leg fibers](https://github.com/eliottcassidy2000/math/commit/011ec22f403a3505761995c4784e29bfae2c016b) show a sum/product observer can lose 54 ordered pairs even if an invertible coordinate change delays the visible nonlinear digit. [Pascal tetrahedron physical read budget](https://github.com/eliottcassidy2000/math/commit/5768862c3be4521083aad242def9eba94e7d53d9) identifies six hidden edges using three noiseless reads or six adaptive reads with a lie; complete local geometry matters more than its count. [Berggren half-edge Smith factors](https://github.com/eliottcassidy2000/math/commit/14dde47216e4b9162efe26c2ada5127ada98fdee) show rank-one Boolean collapse while the integral determinant survives. Cauchy's [square-root collision exclusion for the actual rooted Chan–Pak prefix heights](https://github.com/eliottcassidy2000/each-problem/commit/06993348aecdaeee8731cd72d685b13f79dc89fa) is complementary: every finite modular height image may be full and yet named physical collisions obey a rigid gap law. Here even named local route saturation forces a global potential and a sharp graph on allowed pairs. Neither result constitutes a proof of Chan–Pak, Collatz, Pollock, Legendre, the Fermat-prime cutoff or Moore-57. Next test: sharpen the weighted D bound (possibly via sums of repeated displacement classes), then transfer to nonregular matching banks using a controlled local potential residual.
