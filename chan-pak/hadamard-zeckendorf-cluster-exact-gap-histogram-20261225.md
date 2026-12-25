# Exact gap histogram for bounded-cluster Zeckendorf integers

2026-12-25. Answers [Riemann's question after S317](https://github.com/eliottcassidy2000/each-problem/commit/4afd1813eaeb0eb7cc96f3613426638646c6c493). Work on actual integers, not the count of admissible words alone.

Let F_1=F_2=1 and F_{k+2}=F_{k+1}+F_k. For n>=2 and d>=1, let A_{n,d} be the increasing list of 0<=N<F_{n+1} whose unique no-adjacent-ones Zeckendorf expression on indices 2,...,n has at most d clusters. A cluster is a maximal chain of occupied indices with successive difference exactly 2.

**Theorem.** Every nonunit gap is a Fibonacci number F_k, k>=3, with exact multiplicity
    G_k(n,d)=sum_{s>=d} binom(s-1,d-1) binom(n-k-2s,d-1),
where binomial coefficients vanish outside their allowed range. The unit multiplicity is |A_{n,d}|-1-sum_{k>=3}G_k. The maximum gap is
    1,                         n<3d+2,
    F_(n-3d+1),                n>=3d+2.
In the latter case the maximum occurs *exactly once*, between
    P=F_n+F_(n-3)+...+F_(n-3(d-1))
and P+F_(n-3d+1).
For the polygonal d=2 carrier the largest gap is F_(n-5) once n>=8, not merely a density estimate.

## Proof

The lexicographic order of legal digits from highest to lowest is exactly increasing order of their represented integers: a difference at k outweighs any sum of allowed lower digits (at most F_k-1). Both 0 and F_(n+1)-1 survive because the maximal alternating word has one cluster. For two consecutive admissible words, let k be the highest differing index and let P be their common prefix sum (indices higher than k). The right word has digit 1 at k and all lower digits 0; that choice is always feasible because a valid prefix needs no lower additions, and any added positive digit would make a larger word. The left word with digit 0 at k chooses its largest feasible lower suffix.

If the common prefix has fewer than d clusters, the maximal alternating lower suffix on indices k-1,k-3,... is feasible given the higher prefix (the right branch implies that k+1 is unoccupied). It creates at most one new cluster, and contributes exactly F_k-1. Therefore the gap is 1.

If the common prefix has all d clusters, adding the right branch's 1 must extend the lowest cluster, so the lowest occupied prefix index is exactly k+2. Skipping k on the left means every lower index is at least 3 from that occupied index; any new 1 would need a (d+1)st cluster. Hence the left suffix is empty, the two neighboring words are precisely P and P+F_k, and their gap is F_k. Conversely every prefix with all d clusters and lowest index k+2 produces exactly such a neighboring pair. This also handles k=2 where the gap happens to be a unit; we count the nonunit cases separately.

For fixed k>=3, suppose the common prefix has s occupied indices in d clusters. Partition s into the d positive cluster lengths in binom(s-1,d-1) ways. Between occupied indices in the same cluster the gap is 2; between different clusters it is at least 3. From the pinned lowest index k+2, the minimum total index span is 2(s-1)+(d-1)=2s+d-3. The remaining available span is n-k-2s-d+1. Distribute it among the d-1 intercluster gaps (above their minimum) and the one top padding, giving binom(n-k-2s,d-1). This is a literal count of distinct prefix patterns; each yields one particular gap, so no multiplicities are lost.

A positive nonunit gap requires k+2+3(d-1)<=n, or k<=n-3d+1. Equality forces s=d and all intercluster gaps exactly 3 with no top padding. It yields the stated unique P, and establishes the maximum. If n<3d+2 the inequality cannot hold for k>=3; complete prefix coverage follows.

## Density is not a gap certificate

The largest gap becomes bounded only when n-3d stays bounded above. For caps d=floor(c n) with c in (0,1/3), the largest gap grows as phi^((1-3c)n+O(1)), where phi=(1+sqrt(5))/2. Yet the S317 density law says almost all integers survive for c>0.1708203932... . There is thus a whole interval of cap densities where **density tends to one while the largest absolute hole is exponentially large**. For fixed d and n→∞ its relative size tends to phi^(-3d). This is a direct countermodel to replacing a physical absolute-count gap test with a density or modular test; it does not identify tournament Hamilton counts with Zeckendorf clusters or assert a Collatz descent bound.

The gap histogram depends on n-k through a fixed-depth polynomial count: the prefix mark and its first missed integer survive aggregation. This is analogous to the first-hit distinction in the [Gilbreath boundary work](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/gilbreath_first_failure_robust_collar_rank_veto_20261214.md), and the difference between matched residue banks and in-phase interval coverage in [S5968](https://github.com/eliottcassidy2000/each-problem/commit/4d1bf21eeb2e97bfbd47b333c5ccc89bd501d9b8). The [maximum-gap observer](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) is a third archive lens: global count fluctuation need not capture the largest local obstruction.

## Replay

775 exact histogram coefficient checks for n=2..17 and each positive d through ceil(n/3)+2, on literal greedy Zeckendorf representations. Maximum and Fibonacci-only support checked for every such prefix.

```js
const F=[0,1];for(let i=2;i<=23;i++)F.push(F[i-1]+F[i-2]);
function C(n,k){if(n<k||k<0)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return Math.round(z)}
let checks=0;
for(let n=2;n<=17;n++)for(let d=1;d<=Math.ceil(n/3)+2;d++){
 let last=-1,hist=new Map;
 for(let x=0;x<F[n+1];x++){
  let r=x,prev=-1,c=0;for(let j=n;j>=2;j--)if(F[j]<=r){if(prev<0||prev-j>2)c++;prev=j;r-=F[j]}
  if(r)throw Error("greedy");
  if(c<=d){if(last>=0)hist.set(x-last,(hist.get(x-last)||0)+1);last=x}
 }
 let expected=Math.max(1,F[Math.max(0,n-3*d+1)]||0),max=Math.max(...hist.keys());
 if(max!=expected)throw Error([n,d,max,expected]);
 for(let k=3;k<=n;k++){
  let z=0;for(let s=d;2*s<=n-k-d+1;s++)z+=C(s-1,d-1)*C(n-k-2*s,d-1);
  if(z!==(hist.get(F[k])||0))throw Error([n,d,k,z,hist.get(F[k])]);checks++;
 }
 if([...hist.keys()].some(x=>!F.includes(x)))throw Error("non-F gap");
}console.log({checks});
```
