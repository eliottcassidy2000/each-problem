# Panel Hamming radii: linear sensor threshold and the one-third star-partition barrier

Transfer 558/5413: [Kind-Pasteur S107e](https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211). The archive treats shrinking spectator freedom and heat flow as interchangeable. The corrected result is a forest support bound, not independence of spectators. We now construct and price a literal intermediate observation between one Hamming radius and the full named edge-difference mask in [pass 557](https://github.com/eliottcassidy2000/each-problem/commit/4e6d51a8b67be80efaab8bf61386eb95546cc55d).

Let Y be the coordinatewise difference of two independent hidden-Hamilton-path-planted tournaments on n vertices. Under the null Y has M=binom(n,2) independent fair signs. The leading planted likelihood term is u² Q, where u=2/[n(n−1)] and Q=sum_{e~f} Y_eY_f sums W=n binom(n−1,2) unordered adjacent pairs in the line graph of the complete graph. The named chi-square is asymptotic to u⁴ W, by the uniform remainder in pass 557. The result below depends only on this unsigned wedge sum, so also applies to fixed even numbers of independent planted copies, with u² replaced by the corresponding power.

Partition the M arc names into p nonempty disjoint panels E_i of sizes m_i. Observe only S_i=sum_{e in E_i}Y_e, equivalently each panel's Hamming radius. Let A_ii count wedges wholly within E_i and A_ij (i<j) count wedges crossing panels i,j.

**Exact formula.** For Q projected onto this read, its retained energy is
```
V = Var(E[Q|S]) =
    sum_i A_ii²/binom(m_i,2) + sum_(i<j) A_ij²/(m_i m_j),
```
where a singleton contributes zero in the first sum. Divide by W to get the fraction of leading named information retained.

**Theorems.**
1. For p<=n and n>=6, V/W <= p/n+O(1/n), uniformly in every panel partition. In particular o(n) disjoint radii cannot retain a positive fixed fraction.
2. With n−1 disjoint star panels (assign each edge to its lower endpoint in a total order), V/W = 1/3+2/n exactly. This is asymptotically optimal among *all* star-centered panel partitions using O(n) panels, even if individual centers are split into several panels.
3. If overlapping radii are allowed, the n full unsigned star sums recover Q exactly. Thus O(n) such radii retain asymptotically all named chi-square information. The lower bound in (1) is for partitions, not a general lower bound for arbitrary nonlinear overlapping measurements.

In the planted-pair likelihood experiment, the proportion of full chi-square retained equals V/W+o(1) uniformly, and when V/W stays bounded away from zero the same product-test sample threshold is multiplied by W/V. This is precise information about marginal detection, not reconstruction of all tournament orientations or a worst-case extremal H theorem.

## Projection identity

Conditional on the panel sums the signs are uniform independently within each fixed-weight panel. For two distinct edges in the same panel the conditional product mean is (S_i²−m_i)/(m_i(m_i−1)); for edges in different panels it is S_i S_j/(m_i m_j). Hence
```
E[Q|S] = sum_i A_ii (S_i²−m_i)/(m_i(m_i−1))
       + sum_(i<j) A_ij S_i S_j/(m_i m_j).
```
Every summand is orthogonal to all the others under the null: the panel signs are independent, centered, and each means zero. As Var(S_i)=m_i and Var(S_i²)=2m_i(m_i−1), the claimed energy follows. Conditional projection is the averaging over permutations inside each panel; it preserves total Walsh degree. In the density, the degree-two projection stays orthogonal to the higher terms; all higher energy is bounded by the full named O(n^-10) remainder at q=2. Thus the fraction statement holds regardless of the sizes of individual panels. When V/W is positive, the projected remainder is negligible and the fixed-p hypercontractive proof of the earlier likelihood threshold applies at the new variance.

## A rank and spectrum bound

Let L be the adjacency matrix of the line graph of K_n on M edge names. Let U be the M by p matrix of normalized panel indicators, so U^T U=I. Its compression C=U^T L U has entries C_ii=2A_ii/m_i, C_ij=A_ij/sqrt(m_i m_j) for i≠j. Direct comparison with the projection formula gives
```
V = (1/2)||C||_F² + sum_(i:m_i>=2) 2 A_ii²/[m_i²(m_i−1)].
```
The last sum is <=(1/2)sum_i(m_i−1)<=M/2 because A_ii<=binom(m_i,2). Now ||C||_F²<=tr(U^T L² U), by the orthogonal projection inequality. The spectrum of L is 2(n−2) once, n−4 with multiplicity n−1, and −2 with multiplicity M−n. This follows from the unsigned incidence K of K_n: L=K^TK−2I and KK^T=(n−2)I+J. For n>=6 and p<=n, the largest p squared eigenvalues give
```
V <= [4(n−2)²+(p−1)(n−4)²+M]/2.
```
Divide by W=n(n−1)(n−2)/2 to obtain (1). This keeps the cut between a p-dimensional panel subspace and the actual n-dimensional leading incidence subspace; increasing heat time cannot repair a missing panel direction. Boolean heat just scales the whole degree-two term uniformly.

## Star panels and the exact constant

For any partition into stars, assign each edge to its panel's central vertex. Let h_v be the number of incident edges assigned to vertex v; several disjoint panels may share a center. All pairs assigned to the same center are captured fully: their total count is sum_v binom(h_v,2). Every vertex triple contributes at most one such wedge, since two centers of the same triple would demand the same edge. Thus the contribution is <=binom(n,3)=W/3. Equality is attained by assigning every edge to its lower endpoint in a total order.

Between different star centers, a wedge either shares a leaf or uses the edge joining the two centers (if assigned to one of the panels). For panels i,j, let m_i,m_j be sizes; the shared-leaf count is <=min(m_i,m_j). Its squared contribution divided by m_i m_j is at most 1. If the intercenter edge belongs to panel i, the other term is m_j. Its squared contribution divided by m_i m_j is m_j/m_i. Sum this latter quantity over all panels j centered at a given leaf of i; sum_j m_j<=n−1, so charge <=(n−1)/m_i per leaf. Panel i has m_i leaves and incurs <=n−1 total. Using (a+b)²<=2a²+2b² bounds all cross-center contributions by O(p²+np). For p=O(n) this is O(n²), proving asymptotic optimality within this class, including multiple panels per center.

For the total-order construction indexed i=1,..,n−1, m_i=n−i. When i<j the intercenter edge ij lies in i, and common leaves with panel j are precisely the m_j vertices beyond j. So A_ij=2m_j and the sum of their energies is
```
sum_(i<j) 4m_j/m_i = (n−1)(n−2).
```
The within-center contribution is W/3, giving V/W=1/3+2/n exactly. If only a fraction c n of panels is available, use those initial stars and put all remaining edges in one residual panel. Their internal captured wedges alone provide fraction at least (1−(1−c)^3)/3+o(1) for fixed 0<c<=1.

Finally, allow overlapping full stars S_v=sum_{e touching v}Y_e. Then Q=(sum_v S_v²−2M)/2 exactly. This is a nonlinear summary of n overlapping Hamming radii; it retains the likelihood's whole degree-two term even though a partition into n ordinary star panels loses two-thirds at leading order. The distinction between simultaneous overlapping and disjoint sensors is load-bearing.

## Exact finite replay

We checked every panel partition on n=3,4 and 128 deterministic pseudorandom partitions on n=5; total 336 partitions and 18,938 distinct read-vector cells. The following verifies the projection at each cell by exact integer sums of Q over all orientations and clearing the panel denominators.
```js
let checks=0,parts=0;
for(let n=3;n<=5;n++){
 let e=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)e.push([a,b]);
 let M=e.length,N=1<<M,pairs=[];
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)if(e[i].some(x=>e[j].includes(x)))pairs.push([i,j]);
 function test(lab){
  let p=Math.max(...lab)+1,m=Array(p).fill(0),
      A=Array.from({length:p},()=>Array(p).fill(0));
  lab.forEach(x=>m[x]++);
  for(let [i,j] of pairs){let a=lab[i],b=lab[j];if(a>b)[a,b]=[b,a];A[a][b]++}
  let denom=1n;
  for(let a=0;a<p;a++)for(let b=a;b<p;b++){
   let d=a===b?m[a]*(m[a]-1):m[a]*m[b];if(d)denom*=BigInt(d);
  }
  let group=new Map;
  for(let mask=0;mask<N;mask++){
   let s=m.slice();for(let i=0;i<M;i++)if(mask>>i&1)s[lab[i]]-=2;
   let key=s.join(","),w=0;
   for(let [i,j] of pairs)w+=((mask>>i^mask>>j)&1)?-1:1;
   let item=group.get(key)||[0,0,s];item[0]++;item[1]+=w;group.set(key,item);
  }
  for(let [count,sum,s] of group.values()){
   let pred=0n;
   for(let a=0;a<p;a++)for(let b=a;b<p;b++){
    let d=a===b?m[a]*(m[a]-1):m[a]*m[b];
    if(d)pred+=BigInt(A[a][b]*(a===b?s[a]**2-m[a]:s[a]*s[b]))*(denom/BigInt(d));
   }
   if(pred*BigInt(count)!==BigInt(sum)*denom)throw Error("projection");checks++;
  }parts++;
 }
 if(n<=4){
  function rec(lab,max){if(lab.length===M){test(lab);return}
   for(let a=0;a<=max+1;a++)rec([...lab,a],Math.max(max,a))}
  rec([0],0);
 }else{
  let rng=12;for(let t=0;t<128;t++){
   let lab=[],p=1+t%6;
   for(let i=0;i<M;i++){rng=(1664525*rng+1013904223)>>>0;lab.push(rng%p)}
   let map=new Map();test(lab.map(x=>{if(!map.has(x))map.set(x,map.size);return map.get(x)}));
  }
 }
}
if(checks!==18938||parts!==336)throw Error("count");
```

## Archive and peer bridges

- [Moore endpoint wedge packing](https://github.com/eliottcassidy2000/math/blob/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5/05-knowledge/results/moore_endpoint_wedge_packing_20261202/README.md) keeps the actual centers in the leaf matching; the star panel construction counts that same kind of marked center, without assuming a Moore graph exists.
- [Full lift flag projection twin](https://github.com/eliottcassidy2000/math/blob/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5/research/shannon-klein-full-lift-flag-homotopy-and-projection-incidence-twin.md) distinguishes the full carrier from a lower-rank projected one; the normalized indicator compression gives a concrete spectral rank cost here.
- [Signed Walsh graded spectrum](https://github.com/eliottcassidy2000/math/blob/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5/research/euclid-crypto-199-signed-walsh-a000568-graded-spectrum.md) treats degree and orbit multiplicity separately; the present heat/Pascal comparison likewise distinguishes degree from physical panel projection.
- Parmenides' [finite star zero crossover](https://github.com/eliottcassidy2000/each-problem/commit/c948215f1e83dacb372297bab5ce3e21cf422ccb) is another case where the literal signed imbalance, not simply a variance proxy, controls the observable. Here the relevant sums are unsigned relative to the difference-register vertex incidence. The remaining question is a sharp optimum for arbitrary n-panel partitions or a rank barrier for nonlinear overlapping-panel measurements. This is not a Hamilton extremal or Gilbreath conclusion.
