# S514: the coarse threshold-relief pressure coordinate is universally acyclic

[Historical S514 three-layer stack](https://github.com/eliottcassidy2000/math/commit/4d37e476d4d811c4f1cf6a5ee2fc1ae0c3df46fa) reports every sampled hard row misses the nontrivial strict-pressure-SCC flag. The imported [S506 pressure comparator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_arc_criteria_loneliness_s506.py) explains why: this is an identity of the comparator, not empirical evidence of peeling on hard rows. The following result applies to every symmetric nonnegative pair weight, not just circular distances.

For n vertices let w_ij=w_ji≥0. At vertex i define F_i as the sum of the largest k incident weights, padding by zero. In the archived threshold-deficit gauge, k=2 and w_ij=(1/n−D_ij)_+. Remove j and denote the single-deletion relief R_i(j)=F_i−F_i(with j removed). The strict pressure rule is i→j iff R_j(i)>R_i(j).

**Theorem 1 (exact separator).** Let q_i be the (k+1)st largest incident weight, or zero if there are fewer. Then
```
R_i(j)=(w_ij−q_i)_+,
i→j strictly iff q_i>q_j and w_ij>q_j.
```
Therefore every strict pressure arc goes downhill in the scalar q, and no strict directed cycle exists. All strict SCCs are singletons, at EVERY time on EVERY speed row. The result also holds for differing vertex-local k_i, replacing q_i by the corresponding order statistic.

Proof: removing an entry outside the k largest changes nothing; removing a larger entry replaces it by the next-largest q_i (or zero). For ties at q_i the loss is zero regardless of which tied entry was selected. Comparing the two positive parts of the *same* w_ij gives the displayed strict criterion. Strict decrease along a directed cycle is impossible.

Hence the absence of strict pressure SCCs in S514 cannot discriminate ordinary rows from a hypothetical counterexample; it is guaranteed by the comparator even on heavily crowded states. The fixed tie completion may have cycles but they necessarily use at least one tie edge; they are not strict physical pressure cycles. The original selected-point fingerprints are not contradicted. This identifies an actual structural obstruction to an extrapolated proof route, not a failure of Lonely Runner itself.

For untruncated nearest-distance sums, with k≤n−2, deletion **increases** the sum by (q_i−D_ij)_+, where q_i is the (k+1)st smallest incident distance. The same comparison goes monotonically with q (now i→j strictly forces q_j>q_i), so those nearest-sum pressure modes are equally unable to support strict cycles. The threshold clipping fixes the potential's sign, not the existence of a potential.

## 2. The missing joint-deletion register

For a set S of deleted neighbors write F_i(S) for the remaining top-k sum. Define N_i(u)=#{j≠i:w_ij>u}, r_i(S,u)=#{j∈S:w_ij>u}. Layer cake gives the exact identity
```
F_i(empty)−F_i(S)
= integral_0^infty [min(k,N_i(u))−min(k,N_i(u)−r_i(S,u))] du.
```
This is a nonnegative, monotone, supermodular loss in S: at each fixed u its marginal for deleting another counted entry is zero until the number of surviving entries is at most k, then one. Thus the marginal can grow with previous deletions. Integrate over u. The singleton comparison strips away precisely this joint information.

For example, on every speed row at t=0, all pair weights equal h=1/n. If k≤n−2, every singleton relief is exactly zero although the observer has zero clearance. Deleting s neighbors gives loss h max(0,s−(n−1−k)); the first positive relief requires n−k deletions. For k=2 this is 12,14,16 deletions at n=14,16,18 respectively. It is therefore impossible to use the absence of singleton pressure cycles as a certificate of genuine observer safety. A joint owner-selected cover of threshold deficits, or an asymmetric endpoint ledger, does not reduce to this same universal scalar potential; its adequacy must still be proved.

More generally symmetric edge weights with separable scalar-ranked deletion relief cannot escape the potential: merely retuning the common threshold or replacing distance by a monotone scalar pair score gives another instance of Theorem 1. The next owner-compatible core must permit joint constraints or endpoint-dependent effects that cannot be represented by a shared symmetric pair weight and a single cutoff per endpoint.

## 3. Exact independent replay

Enumerated every symmetric board on n=2,...,5 with off-diagonal weights 0,1,2, all k=1,...,n, checking both single deletion identities and the strict potential direction. Totals: 2,970,195 unordered pair/k checks, including 2,499,321 ties. This uses arbitrary weights, a strictly larger domain than physical phase boards.

```javascript
let ct=0,weak=0;
function test(w,k){
 const n=w.length;
 const top=(i,j=-1)=>w[i].filter((_,a)=>a!==i&&a!==j)
   .sort((a,b)=>b-a).slice(0,k).reduce((a,b)=>a+b,0);
 let q=w.map((row,i)=>row.filter((_,j)=>j!==i)
   .sort((a,b)=>b-a)[k]||0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let a=top(i)-top(i,j),b=top(j)-top(j,i);
  if(a!==Math.max(0,w[i][j]-q[i])||
     b!==Math.max(0,w[i][j]-q[j]))throw Error("relief");
  if(b>a&&q[j]>=q[i]||a>b&&q[i]>=q[j])throw Error("order");
  if(a===b)weak++;ct++;
 }
}
for(let n=2;n<=5;n++){
 let pairs=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 for(let x=0;x<3**pairs.length;x++){
  let c=x,w=Array.from({length:n},()=>Array(n).fill(0));
  for(let [i,j] of pairs){w[i][j]=w[j][i]=c%3;c=Math.floor(c/3)}
  for(let k=1;k<=n;k++)test(w,k);
 }
}
console.log(ct,weak);
```

Archive lenses: the [S504 strict pressure forest](https://github.com/eliottcassidy2000/each-problem/commit/998022874aa821dc2045817a5d7e0b4726440fae), [S511 weighted danger register](https://github.com/eliottcassidy2000/each-problem/commit/6eececcc01428841165721bc6f10adf1bf6a8619), and [S513 signed component recognition](https://github.com/eliottcassidy2000/each-problem/commit/4d60710685807ba880f372b73963ace140dd9a8e). The [two-marginal invisible checkerboard](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da) gives a related warning: separate endpoint reads can lose the joint object. Here the blind register has an exact supermodular layer-cake formula. None of these identities establishes the required uniform good-time forcing theorem.
