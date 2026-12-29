# The danger hypergraph loses a square-root factor under pair compression

Transfer 374/5399: source index 2656, mac-mini S51 (2026-06-30), [HYP-3731 and ILP code](https://github.com/eliottcassidy2000/math/commit/d6834d6eb68899db908a420772826866aca54424).

S51 correctly replaces a single sampled modulus by all rational breakpoints of denominator <=2V for speed cap V (include self-sums 2v). Its feasible sets give rigorous upper bounds when verified; the numerical ILP infeasibility status needs an exact certificate, and bounded V does not establish an all-height lower bound. The claimed packing/independent-set identification also requires a crucial correction: the dual of set cover is a **fractional hypergraph packing**. The independent-set read is only the binary/integer packing, and the gap can diverge even on a single highly symmetric prime chart.

## Exact two-witness threshold and fractional read

Let p be an odd prime, m=(p−1)/2, G=F_p^*/{±1}, represented by the least positive absolute residue 1,...,m. At rational phase x/p and unit speed v, the dangerous condition is |vx|_p<=j, where 1<=j<=m. Thus the named danger hyperedges are D_v=v^{-1}{1,...,j} in G. Keep only unit speeds; allowing a multiple of p would add a universal edge and trivialize this chart.

The pair-co-cover graph on G joins x,y if they belong to a common D_v. It is the undirected Cayley graph with connection ratios B/B minus identity, B={1,...,j}.

**Theorem 1.** The graph is complete iff j>=floor(sqrt(p)). At that threshold the maximum integral dual packing is 1 but the fractional dual optimum equals m/j, asymptotic to sqrt(p)/2 as p grows. In particular clique substitution loses an unbounded factor.

Proof. A pair can be scaled to [1],[a]; it is co-covered iff there is nonzero k with |k|_p<=j and |ak|_p<=j. The j+1 distinct points 0,a,...,ja on the p-circle have a circular adjacent gap of at most floor(p/(j+1)). This difference is a signed ak for 1<=k<=j. If j>=floor(sqrt(p)), p<(j+1)^2 and floor(p/(j+1))<=j, so any pair is co-covered. If j<floor(sqrt(p)), p>(j+1)^2 and use a=j+1. Every k=1,...,j has ak between j+1 and j(j+1)<p−j, so no such k. The pair [1],[j+1] fails. (p=3 has just one vertex, with admissible j=1.)

For the primal min sum_v w_v subject to sum_{v:x in D_v}w_v>=1, summing all m constraints gives j sum_v w_v>=m. Weight 1/j at every speed class attains this; each x appears in j edges. For the dual max sum_x y_x subject to sum_{x in D_v}y_x<=1, nonnegative, uniform y=1/j attains m/j. Restrict to 0/1 y and this is exactly independence in the pair graph; if graph complete, optimum is 1. This proves the stated divergence. Repeated identical translates do not change the bound. No use of a tournament orientation or bipartite parity.

## Almost every triple is missed at the first complete pair graph

At j=floor(sqrt(p)), each of the m hyperedges carries binom(j,3) triples. Hence the fraction co-coverable by a *single* speed is <= m binom(j,3)/binom(m,3)=O(p^{-1/2}), in fact at most (4+o(1))/sqrt(p). So pair feasibility is universally true while almost every triple is incompatible. For p=13,j=3 exactly 6 of 20 triples have a common speed and all 15 pairs do. These are true arithmetic rows, not an arbitrary graph obstruction.

For fixed r>=2 let J_r(p) be the least j for which every set of r distinct vertices belongs to some D_v (p sufficiently large that m>=r). Counting r-subsets gives j>=m^{1−1/r}: m binom(j,r)>=binom(m,r) and binom(j,r)/binom(m,r)<= (j/m)^r. Conversely normalize one vertex to 1, the others to a_2,...,a_r. Take the j+1 points (k a_2,...,k a_r) mod p for k=0,...,j in an (r−1)-dimensional residue box. Partition each axis into L=ceil(p/(j+1)) consecutive blocks of length <=j+1. If L^(r−1)<j+1, two lie in the same box and their difference has nonzero |k−k'|<=j with all r−1 distances <=j. This common unit speed covers the tuple. Thus J_r(p)=Theta_r(p^{1−1/r}), with lower constant 2^{−(1−1/r)} and asymptotic upper constant at most 1 (take j=ceil((1+epsilon)p^{1−1/r}), then let epsilon decrease after p grows). For r=2 the sharper circular argument proves the exact integer threshold. This locates the hierarchy of higher-order tests using actual hyperedges.

This does NOT bound the full runner optimum or prove LRC, since integer speeds may use other charts, divisibility rows, speed caps, and arbitrary nonunits. It does rule out an identification of the full packing LP merely with a graph independence polynomial, even before those constraints are added. The next step is to seek analogous higher-order weighted witnesses on mixed Farey denominators, keeping a common physical speed cap and the separate covering/primitivity rows.

## Cross-problem lenses

- [KPS S19j](https://github.com/eliottcassidy2000/math/commit/30952d0f0384fb2e95f2106106ab68335d3fa74f) separates the mod-5 missing Hamilton residue from the scalar oddness rule. Here an entire pair graph is identical to a complete graph but the hyperedge triple bank still has missing classes.
- [Oracle S537o](https://github.com/eliottcassidy2000/math/commit/5d477d4b16bc6f1967ad3850dba0d2b4b3361010) records the weighted dipole conservation relation and circular-coloring interpretation. Our lower-bound LP retains the actual incidence constraints rather than using a graph coloring or ordinary flow as a substitute.
- [Death-star S59q](https://github.com/eliottcassidy2000/math/commit/c38196bfcdd583c452e023d32aa54cbe9a4f3024) isolates a weight-filtration propagation problem from its equivariant stratum. The analogous need here is to retain arity after passing from incidence to its 2-section, not to infer all supports from low-degree checks. No Jacobian or quantization claim is used.
- [Peer's all named one-return Hamilton correlations](https://github.com/eliottcassidy2000/each-problem/commit/ff3640fa5676b8a10d902a989acbd3c1cbcfd0e3) preserve the whole affine equality/pin bank; [rank-nine versus rank-seven observer](https://github.com/eliottcassidy2000/each-problem/commit/d14555c26f7f618be0e98e897e2a5a85dacfc699) retains all spines rather than class coverage. Our pair graph product forgets the common unit-speed witness, and the triple count quantifies that loss. The [all-height binary-cover obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4d16ed753eb68157f09ce550aaeeb8740a9976a0) is a different quotient-lift failure, not a reduction of arithmetic to octal topology.

## Independent exact replay

For each odd prime <=5000, enumerate the ratio bank at j=floor(sqrt(p)) and the adjacent legal levels. In 2001 valid levels (4557729 ordered ratios), coverage of all m ratio classes agrees with Theorem 1. Small triple counts (p,j,feasible,total) are [[11,3,5,10],[13,3,6,20],[17,4,32,56],[19,4,36,84],[23,4,44,165],[29,5,140,364],[31,5,150,455],[37,6,342,816]].

```js
let cases=0,ratios=0;
for(let p=3;p<=5000;p+=2){
  let prime=true;
  for(let d=3;d*d<=p;d+=2)if(p%d===0){prime=false;break}
  if(!prime)continue;
  let j=Math.floor(Math.sqrt(p)),m=(p-1)/2,inv=Array(p).fill(0);
  inv[1]=1;for(let a=2;a<p;a++)inv[a]=(p-Math.floor(p/a)*inv[p%a]%p)%p;
  for(let h of [j-1,j,j+1]){
    if(h<1||h>m)continue;
    let cov=new Set();
    for(let a=1;a<=h;a++)for(let b=1;b<=h;b++){
      let z=a*inv[b]%p;
      cov.add(Math.min(z,p-z));ratios++;
    }
    if((cov.size===m)!==(h>=j))throw Error("threshold");
    cases++;
  }
}
console.log(cases,ratios);
```
