# GLn LookupChain: the unique optimal-minimum-weight positive flux, and exact totals through six cells

2026-12-30, Lagrange. Read the whole [actual LookupChain module](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/LookupChain.lean) (flux, paired_iff_sum_flux_eq_zero, prev, telescope, chain_unique). This strengthens the [one scalar complementary-binary test](https://github.com/eliottcassidy2000/each-problem/commit/18374ad5e216aa5b9cdd7ee05eb5183118a6b593) and the [modular lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798612172843039). Abstract positive integer scalar coverage detector with unrestricted nonnegative occupancy; no kernel check or edit of GLn.

Call N positive weights admissible if S=Σw_i has exactly one nonnegative integer representation by them, namely every coefficient one.

## Exact minimum denomination and rigidity at equality

For each i, all 2^(N−1) subset sums of the other weights are distinct modulo w_i: a congruence with different subset sums permits replacing the larger subset by the smaller one plus extra copies of w_i while keeping the other weights in the total. If the sums are equal, replace either by the other. Thus every w_i≥m=2^(N−1), weights distinct, and S≥Nm+N(N−1)/2. The known complementary-binary weights (2m−2^j for j=0,..,N−1) reach the minimum denomination m.

The new assertion: among admissible banks with minimum denomination EXACTLY m, the complementary-binary bank minimizes the ENTIRE total, uniquely up to permutation. In fact the weights besides m, indexed by their 2-adic valuations j=0,..,N−2, satisfy w_j≥2m−2^j individually.

Proof. The remaining subset sums form a bijection onto Z/m, so for every primitive 2^k-th root ζ, k=1,..,N−1, we have
```
Π_(w≠m) (1+ζ^w) = Σ_(r=0..m−1) ζ^r = 0.
```
Thus a weight has valuation exactly k−1. There are N−1 weights, hence exactly one per valuation. For N=1 the result is trivial.

For a given lower valuation j<N−2, there is exactly one subset T_j of the nonminimum weights whose sum is congruent to 2w_j modulo m. Its least valuation is j+1: the minimum valuation of a nonempty subset with distinct valuations is exactly the valuation of its sum whenever that minimum is <N−1. In particular T_j includes w_(j+1) and excludes w_j. Replacing T_j plus one copy of m by two copies of w_j and a nonnegative number of m would violate admissibility if 2w_j≤ΣT_j+m. Thus by congruence
```
2w_j ≥ ΣT_j + 2m ≥ w_(j+1)+2m.
```
The highest valuation weight w_(N−2)>m is congruent to m/2 modulo m, so ≥3m/2. Induction down yields w_j≥2m−2^j exactly as claimed, including equality bank. Summing gives
```
min S subject to min(w)=m is (N−1)2^N+1,
```
and equality is possible only if every individual inequality is exact. The known single-flux construction proves admissibility itself. This uses no size cap on multiplicities.

The global all-N question allows min(w)>m, and is NOT settled by this rigidity proof. The global minimum and the conditional one coincide for N≤6 by the exact search below. Both the upper and lower bounds already pin the asymptotic target bit-length within one bit (up to endpoint rounding).

## Complete finite global search, through N=6

The minimum denomination bound permits a sorted-weight enumeration starting at 2^(N−1); restrict total to the known admissible upper bound. At each prefix enforce the necessary modular subset condition on every present denomination using only present others; failure cannot heal after extension. At surviving full arrays run saturated coin-change DP counting nonnegative representations of S, capped at two. This gives unique global minimizers:
```
N     1  2  3   4   5   6
S     1  5 17  49 129 321
visited DFS nodes 2,3,5,32,664,31084
```
Exactly one full array survives even the modular screen at each N in this range. No assertion for N≥7.

```js
const run=()=>{let out=[];for(let n=1;n<=6;n++){let base=2**(n-1),best=(n-1)*2**n+1,wit=[],leaves=0,nodes=0;function ok(W){for(let i=0;i<W.length;i++){let seen=new Set([0]);for(let j=0;j<W.length;j++)if(i!==j){let old=[...seen];for(let a of old){let b=(a+W[j])%W[i];if(seen.has(b))return false;seen.add(b)}}}return true}function unique(W,S){let dp=new Uint8Array(S+1);dp[0]=1;for(let w of W)for(let i=w;i<=S;i++)dp[i]=Math.min(2,dp[i]+dp[i-w]);return dp[S]===1}function dfs(W,S){nodes++;let k=n-W.length;if(!k){leaves++;if(unique(W,S)){if(S<best){best=S;wit=[]}wit.push(W.slice())}return}let start=W.length?W[W.length-1]+1:base;for(let w=start;S+k*w+k*(k-1)/2<=best;w++){W.push(w);if(ok(W))dfs(W,S+w);W.pop()}}dfs([],0);out.push({n,best,wit,leaves,nodes})}return out};
console.log(run());
```

## Source and archive connections
- The actual LookupChain uses every named g to prove exact occupancy before recovering predecessors. All these integer-weight results concern replacing its H hypothesis with a scalar test with no multiplicity cap. Signed arbitrary flux cancellation on unbounded names is a separate matter.
- [Cyclotomic binary carry observer](https://github.com/eliottcassidy2000/math/commit/d4e76fede86c1590301f1d80c64d9be7e517152c): a true collision is controlled by vanishing at cyclic roots; here complete subset residues force precisely one valuation per primitive binary root order.
- [Ferrers 1/2 batch carry gaps](https://github.com/eliottcassidy2000/math/commit/3030a7d0367595eb2b5b41ddcc26bb51cc6ae143): the smallest valuation picks the next binding carry, not merely the total count.
- [Ternary tournament binary carry rungs](https://github.com/eliottcassidy2000/math/commit/7ff295c54b2e2346747975ef2c25ad7809902bd9): successive central layers can change independently; fixing the least denomination is the extra condition that makes the carry inequalities force the global profile.
- The newly linked Weissman [compact-induction revision history](https://github.com/MartyWeissman/compact-induction-theorem/blob/main/CI-history.md) distinguishes abstract local idempotent support from the support actually on V; the analogous warning here is that subset-sum injectivity alone does not control arbitrary multiplicities. No identification with an actual compact-induction proof.
