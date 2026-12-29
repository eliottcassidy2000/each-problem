# The self-converse score shadow is an isometric partition ideal

Transfer 1216, [Opus S198](https://github.com/eliottcassidy2000/math/commit/c8c6fb0765d84311a82f0828514a8e98b837d68a), proposes an eight-clock transition and a score obstruction for SC-backbone disconnection. A symmetric score list is not automatically realizable (the raw 35 multiset candidates at n=8 overcount), but the **entire actual score-quotient graph is connected and isometric** at every order. Thus these component breaks cannot follow from the bare score graph alone. This supplements the [density-one disconnected cube theorem](https://github.com/eliottcassidy2000/each-problem/commit/8d2bd52fc69532f5d0748d42d75447afe08b5325).

The underlying score characterization is Eplett's classical theorem ([1979 paper](https://doi.org/10.4153/CMB-1979-004-6)); below is a direct signed-port matching proof and a lift of every score-quotient edge by a literal antipodal reversal, not just separate realization of the endpoints.

## Exact local dictionary

Write n=2m+delta with delta=0 or 1. Fix an involution swapping pairs labeled i+,i-, with a fixed center if delta=1. A reversing tournament has complementary scores on each pair (center score m when present). Set x_i=score(i+)-(n-1)/2. On the four arcs between pairs i,j let u,v in {0,1} record i+ beating j+,j- respectively. Their contributions to centered scores (subtract one for each other pair) are (u+v-1,v-u). Thus one signed unit is assigned to exactly one endpoint of the edge ij of K_m, with four equally possible choices. Within pair i the arc gives ±1/2; if the center is present its arcs add another independent ±1/2. Write t_i for the signed sum of assigned units. Then x_i=t_i+epsilon_i/2 (even n) or t_i+(epsilon_i+eta_i)/2 (odd n), with signs independent. A literal antipodal flip reverses epsilon_i.

In particular the exact named score enumerator (vector exponent 2x) is
```
prod_{i<j}(z_i^2+z_i^-2+z_j^2+z_j^-2) prod_i (z_i+z_i^-1)^(1+delta).
```
It counts boards in a named reversing frame, not isomorphism classes.

## The Hall criterion and edge lifting

The unmarked score profile is determined by the weakly decreasing nonnegative partition a_i=|x_i|-(1-delta)/2. Its feasibility criterion is
```
sum_{i=1}^k a_i <= k(2m-k-1)/2 + delta*k   (1<=k<=m).
```
Necessity is the usual subset score constraint applied to the k lowest scores (m-1+delta-a_i); equivalently it is the bound from the signed-unit assignment.

For sufficiency orient each physical K_m edge toward the endpoint receiving its signed unit. Let k_i count these assigned edges. To realize arbitrary fixed nonnegative target x_i=a_i+(1-delta)/2 it suffices to have k_i>=r_i, where r_i=a_i for even n and max(a_i-1,0) for odd n. Indeed the possible t_i are -k_i,-k_i+2,...,k_i; adjusting by the local half-sign(s) can select the target. The assignment with these lower bounds exists by Hall: create r_i demand copies of vertex i and match them injectively to incident edges of K_m. For any subset S of vertices, its edge neighborhood has size |S|(2m-|S|-1)/2. At even n the prefix inequalities give all Hall constraints since a is sorted. At odd n, discard from S the vertices with a_i=0 and apply (1) to the remaining subset; the resulting bound is at most the neighborhood size for S. All unmatched edges can be assigned arbitrarily. Signs then realize the target and the local dictionary produces the actual board. This independently rederives Eplett's symmetric-score sufficiency.

Now let a high profile and a low profile differ by decreasing one positive coordinate a_i by one, with a possible re-sort. For the HIGH profile perform the preceding Hall construction, and then reassign every extra edge assigned to i to its other endpoint, until k_i equals r_i exactly. This cannot harm any other demand. Make all these r_i assigned units positive. At even n, choose epsilon_i=+1: x_i=a_i+1/2. Its antipodal flip gives a_i-1/2. At odd n (a_i>=1), choose both local signs positive: x_i=(a_i-1)+1=a_i. Reversing epsilon_i leaves x_i=a_i-1. All other scores are untouched except the complementary score at i-. The other sites can be completed using their own signs. Thus **every legal one-cell removal in the partition ideal lifts to a single physical antipodal reversal**, even with the same fixed involution at both ends. This is stronger than Eplett's endpoint characterization.

Conversely any physical arc reversal changes sorted scores in L1 distance at most 2 (sort matching is minimal among all permutations). For self-converse endpoints, symmetry doubles the L1 difference of the half-score profiles, so distinct profiles must differ by exactly one cell. This remains true even if the two endpoints use different reversing involutions.

Consequently the simple score-quotient graph, after identifying equal scores, is exactly the single-cell graph of the finite partition ideal cut out by (1). It is connected. In fact it is isometric in L1: componentwise minimum of two feasible sorted partitions remains a feasible sorted partition; remove cells from a to that minimum, then add cells to b while retaining sortedness. All intermediate partitions are below a or b and satisfy (1). The path length is sum_i |a_i-b_i|, which is also a lower bound for any path. This is a quotient property, not a claim that any two given physical boards at those profiles admit this path. The many disconnected typical physical cubes make that distinction important.

## Full fixed-frame replay through n=9

Enumerate the four unit choices per K_m edge and the independent local signs. For each board record sorted a and each antipodal flip. Compare with all partitions satisfying (1) and their one-cell edges. Counts:
|n|boards in frame|profiles|simple profile edges|
|---:|---:|---:|---:|
|2|2|1|0|
|3|4|2|1|
|4|16|2|1|
|5|64|5|5|
|6|512|6|6|
|7|4096|15|22|
|8|65536|19|29|
|9|1048576|48|94|
All sets agree exactly, not merely their sizes. In particular at n=8 only 19 of the 35 raw complementary multisets are legal, and the shadow has 29 edges. At n=9 it has 48 vertices and 94 edges. The finite code is reproduced below.
```js
for(let m=1;m<=4;m++)for(let odd=0;odd<2;odd++){
 let es=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)es.push([i,j]);
 let b=2*es.length+m*(1+odd),profiles=new Set(),adj=new Set();
 const key=v=>v.map(x=>(Math.abs(x)-(odd?0:1))/2).sort((a,b)=>b-a).join(",");
 for(let mask=0;mask<2**b;mask++){
  let v=Array(m).fill(0);
  es.forEach(([i,j],a)=>{let t=(mask>>(2*a))&3;v[t<2?i:j]+=t%2?2:-2});
  for(let i=0;i<m;i++){v[i]+=(mask>>(2*es.length+i))&1?1:-1;if(odd)v[i]+=(mask>>(2*es.length+m+i))&1?1:-1}
  let k=key(v);profiles.add(k);
  for(let i=0;i<m;i++){let d=((mask>>(2*es.length+i))&1)?-2:2;v[i]+=d;let l=key(v);v[i]-=d;if(k!==l)adj.add([k,l].sort().join("|"))}
 }
 let exp=new Set(),edges=new Set(),M=m-1+odd;
 function rec(a){if(a.length===m){exp.add(a.join(","));return}
 for(let x=0;x<=(a.at(-1)??M);x++){let k=a.length+1;if(a.reduce((s,t)=>s+t,0)+x<=k*(2*m-k-1)/2+odd*k)rec([...a,x])}}
 rec([]);
 for(let k of exp){let a=k.split(",").map(Number);for(let i=0;i<m;i++)if(a[i]){let c=[...a];c[i]--;c.sort((a,b)=>b-a);edges.add([k,c.join(",")].sort().join("|"))}}
 if(profiles.size!==exp.size||adj.size!==edges.size||![...exp].every(x=>profiles.has(x))||![...edges].every(x=>adj.has(x)))throw Error("mismatch");
}
```

## Archive connections and interpretation
- [KPS S105h, support-five versus support-six Walsh coefficients](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332) is a reason to retain the two physical bits on each pair of pairs before pooling into an integer score.
- [KPS S30, observer lattice](https://github.com/eliottcassidy2000/math/commit/6596bf18f0b6c6995cff2697d6bdf9d57773ba79) explicitly establishes that scores plus arc-use information are stronger than scores alone, with finite limits.
- [KPS S58, E-H correlation sign reversal](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e) considers threshold behavior of an aggregate. Here connectivity survives every order at the score level, so a physical transition must use a finer register.
- [Gauss's integral Fano comparison](https://github.com/eliottcassidy2000/each-problem/commit/341ada0f90209f5135927cf3f28fafd9c4203c28) likewise distinguishes literal integral realizability from an aggregate comparison. In this case it is a matching-based lift of each individual score edge; there is no identification of the Fano module with the score lattice.

The archive's Bott-octonion coincidences also need correction: three disjoint directed odd cycles require at least nine sites, no eight-site transition, and the archived odd-order connected prediction is refuted by the full cube results. No equivalence with Chan–Pak, Bott periodicity, or a Hamilton extremum is claimed.
