# Winding two on a named circular tournament support: odd transition sets

Follow-up to the [support-gap theorem](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) and [Cauchy's fixed-winding first/last register](https://github.com/eliottcassidy2000/each-problem/commit/01189a9abdf562eb1aa3f7a51ea92769740bb204). For winding two, the exact register shrinks from cubic to quadratic arithmetic operations, and a closed formula holds on the full support.

Let n=2m+1 and arcs advance 1,...,m around Z/n. Given k≥3 sorted marked sites x_0<...<x_{k-1}, extend x_{i+k}=x_i+n. A winding-two cycle lifts to a monotonically increasing cycle of circumference 2n. It chooses exactly one of the two preimages of each marked site. Its unique deck translate chooses the other preimage of every site, so each cycle corresponds to a binary sheet word up to global complement. Extend the word antiperiodically: b_{i+k}=1-b_i. Mark the boundary i when b_i differs from b_{i-1}. The set of boundary indices modulo k has odd cardinality, and conversely every odd boundary subset determines the word up to complement.

Between consecutive boundary marks j<h (including wrap), the run consists of sites j,...,h−1. The directed lifted edge from the opposite color immediately before to the opposite color immediately after has forward length x_h−x_{j-1}. Thus the exact requirement is x_h−x_{j-1}≤m for every consecutive pair of boundaries. These lengths also dominate each ordinary consecutive gap: any internal gap belongs to the expanded span of its run, and a boundary gap belongs to an adjacent expanded span. Consequently the condition checks all edges of the lift, not just cross-seam edges. There is no further cycle-cover exclusion, since the selected lift sites are traversed in their unique clockwise order along the entire double cover. Nonempty odd boundary sets with one mark cannot pass the length test.

## Quadratic count

Fix the smallest boundary a. Let D_j^e count paths of increasing boundaries from a to j of parity e, including both ends (D_a^1=1). For new h>a,
D_h^e = sum D_j^{1-e} over a≤j<h with x_h−x_{j-1}≤m.
The eligible j form a final interval, whose left endpoint moves monotonically as h increases. Maintain the two parity sums with a sliding window, requiring O(k) additions/subtractions per a. Close at j only if x_{a+k}−x_{j−1}≤m, and retain odd parity. Total O(k²) arithmetic operations, O(k) memory; arbitrary precision counts have O(k) bits. This works for uneven physical gaps without normalizing them or assuming a full interval.

## Closed full-support answer

For k=n, the condition is precisely that all gaps between consecutive marked boundaries be at most m−1. For m≥2 start with 2^(2m) odd subsets. Call an occupied boundary bad if the following m−1 boundaries are unoccupied; this is exactly a gap of at least m. For each of the n possible bad starts, m+1 remaining bits have even parity, giving 2^m choices. Two bad starts must have directed separations at least m in both directions, hence distances m,m+1. Exactly one unforced bit remains; parity forces it to be occupied. The resulting configurations have gaps m,m,1 and there are exactly n such sets, each with two bad starts. Three bad starts cannot occur because 3m>2m+1. Inclusion-exclusion therefore gives the exact number of winding-two Hamilton cycles:

C_2(2m+1)=2^(2m)−(2m+1)2^m+(2m+1).

For n=5,7,9,11,13 this is 1,15,121,683,3277. It adds to the single winding-one cycle, but higher winding classes are not included. The formula also has the bounded-composition form sum over odd r of n/r times [z^n](z+...+z^(m−1))^r.

## Three archive connections

- [Paley(27) minority torus windings](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/research/hardy-paley27-hamilton-winding-and-chiral-orbits.md): winding class separates cycles before symmetry quotient. Here the twofold deck quotient is free and exact, unlike the 3D coordinate symmetry quotient.
- [Lucas first certificate shell](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/riemann_tournament_certificate_winding_lucas_first_shell_20261211.md): that shell prices each cycle by length minus twice winding. Here winding 2 at fixed support gives one whole price stratum, with odd transition subsets as its new code rather than unconstrained compositions.
- [Folded binary Cayley omitted directions](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/lovasz_binary_cayley_exact_hamilton_direction_budget_20261211.md): the odd sheet-change is an actual endpoint-parity constraint, not a claim about the number of available paths. Here the odd transition condition and local expanded spans together are sufficient.

Cauchy's general q-run chart remains the relevant reference for higher winding; the new q=2 compression is a different representation with fewer updates, not a claim of polynomial counting for all q.

## Replay

10,712 exact checks, every marked subset of size≥3 at odd n≤13 against direct DFS and the full formula through n=101. JavaScript, wrap in a function or replace final return by console.log.

```js
function counts(n,A){
 const m=(n-1)/2,k=A.length, x=i=>A[(i%k+k)%k]+n*Math.floor(i/k);
 let c=0n;
 // each boundary index i means switch between i-1 and i; choose smallest index a
 for(let a=0;a<k;a++){
  const dp=Array.from({length:k},()=>[0n,0n]);dp[a][1]=1n;
  let lo=a, sums=[0n,0n];
  for(let h=a+1;h<k;h++){
   sums[0]+=dp[h-1][0]; sums[1]+=dp[h-1][1];
   while(lo<h&&x(h)-x(lo-1)>m){sums[0]-=dp[lo][0];sums[1]-=dp[lo][1];lo++;}
   dp[h]=[sums[1],sums[0]];
  }
  for(let j=a;j<k;j++)if(x(a+k)-x(j-1)<=m)c+=dp[j][1];
 }
 return c;
}
function brute(n,A){let ans=0n,m=(n-1)/2,k=A.length;function rec(i,mask,sum){if(mask===(1<<k)-1){let d=(A[0]-A[i]+n)%n;if(d>0&&d<=m&&sum+d===2*n)ans++;return;}for(let j=1;j<k;j++)if(!(mask>>j&1)){let d=(A[j]-A[i]+n)%n;if(d>0&&d<=m&&sum+d<2*n)rec(j,mask|(1<<j),sum+d);}} rec(0,1,0);return ans;}
let checks=0,results=[];for(let n=3;n<=13;n+=2){for(let mask=1;mask<1<<n;mask++){let A=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1);if(A.length<3)continue;let g=counts(n,A),b=brute(n,A);if(g!==b)throw Error(JSON.stringify({n,A,g:String(g),b:String(b)}));checks++;}results.push([n,String(counts(n,Array.from({length:n},(_,i)=>i)))]);}for(let n=5;n<=101;n+=2){let m=BigInt((n-1)/2);let f=(1n<<(2n*m))-BigInt(n)*(1n<<m)+BigInt(n);if(counts(n,Array.from({length:n},(_,i)=>i))!==f)throw Error("formula "+n);checks++;}return {checks,results};
```
