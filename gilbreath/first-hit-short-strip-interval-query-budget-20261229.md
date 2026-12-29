# Exact coarse interval-read price for a first-hit Gilbreath parity strip

**Scope:** arbitrary bit model for a named finite prime-gap strip. It does not certify the leading one or the source of an all-zero strip on actual consecutive primes.

This extends [Lagrange's zero-strip query theorem](https://github.com/eliottcassidy2000/each-problem/commit/8ceee1eea27224120ec75b1b4f759f224bf8257d) in two ways: all short strips, and deciding the *first* vanishing depth rather than an unmarked vanishing row. The [staircase address/survival atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md) already separates the two marks; here the separation costs an exact number of physical queries.

Let x∈F₂^N, D adjacent XOR; define K_r=ker D^r for 1≤r<N. A physical interval query reads x_i XOR x_j for any two named endpoints. This is the parity of the intervening half-gap sum when x=(p_i−1)/2 mod2.

## 1. Short-strip completion of zero-row budget
Write B(N,r) for the exact worst-case number of interval reads to decide x∈K_r. Let M be the least power of two ≥r. For N≥M, the previous theorem gives B=N−r at powers of two, and B=N−M/2 otherwise.

If r<N<M put L=M/2, s=r−L, t=N−L; then 0<s<t<L. Define
J={i+j : 0≤i<t−s, j is a binary submask of s}.
Then **B(N,r)=|J|**, with this set union interpreted as the disjoint union of its integer sites, not multiplicity.

Proof: in characteristic two D^r=D^s(1+shift^L). Thus set z_i=x_i+x_{i+L} for 0≤i<t. The target D^r x equals D^s z on its t−s output coordinates. Pascal parity says precisely the indices in J are active columns of this latter map. In the full x-coordinate constraint matrix the columns for x_i and x_{i+L} are identical for each i<t; the other coordinates are zero columns. Because N<M, the named pairs are disjoint. There are exactly 2|J| nonzero physical columns.

On the all-zero transcript, every connected component of the interval-query graph can be toggled independently. To accept correctly, each component indicator must annihilate the target matrix. No component containing a nonzero column can contain just one nonzero column, even if it contains arbitrary zero columns. Thus the maximum number of components is N−|J|. Pair identical active columns, leave all other coordinates isolated, and read those |J| named pairs. Then z is known on all active sites, which suffices to decide the target. This attains the lower bound even without feedback.

Example N=12, r=11: a single target bit, but four interval reads are necessary. Unlike unrestricted XOR, the physical query must pair the support of the row.

## 2. Exact earliest positive vanishing depth
Define the first positive zero depth of a finite tape to be min{r≥1 : D^r x=0}, when the set is nonempty (the range ends at r=N−1). For 2≤r<N, deciding whether that first depth equals r is deciding membership in K_r\K_{r−1}: nesting of the zero kernels means all previous depths are nonzero iff depth r−1 is nonzero.

**Theorem:** the exact worst-case number of interval reads, adaptive or fixed, is B(N,r−1). For first positive depth1 it is B(N,1)=N−1.

Proof: upper bound. Use an optimal fixed bank for zero depth r−1. Its query-graph fiber is a coset of a subspace L contained in K_{r−1}, so both depth-r−1 and depth-r rows are determined by its observations. Test the required predicate.

Lower bound. Fix any accepted x∈K_r\K_{r−1}; such inputs exist since the finite monic recurrence has dim K_j=j, 1≤j<N. An adaptive transcript on x has consistent inputs x+L, where L consists of bits constant on each component of that transcript's query graph. If L is not contained in K_r, some consistent input fails the depth-r constraint. If L⊂K_r but L is not contained in K_{r−1}, choose l∈L\K_{r−1}. Since K_{r−1} has codimension one in K_r, both x and l have the same nonzero coset, so x+l∈K_{r−1}; this input must instead be rejected. Thus an accepting transcript forces L⊂K_{r−1}. It consequently contains at least B(N,r−1) edges, by the component-partition lower bound for that zero depth. This covers every adaptive algorithm. If one additionally distinguishes an all-zero input at depth0 from an all-one input, interval reads alone cannot detect that first-hit-0 difference because global complement is invisible. An extra named absolute bit is then needed.

## 3. Exact finite replay

78 independent kernel-component partition computations through N=13, including 13 short-strip cases. Short-strip table (N,r,B(N,r),unrestricted row length N−r):
6, 5, 2, 1
7, 5, 3, 2
7, 6, 2, 1
10, 9, 2, 1
11, 9, 3, 2
11, 10, 2, 1
12, 9, 4, 3
12, 10, 4, 2
12, 11, 4, 1
13, 9, 5, 4
13, 10, 5, 3
13, 11, 5, 2
13, 12, 2, 1
Replay (small sizes, using XOR column signatures and exhaustive subset partition DP):
```js
function queryCost(n,r){if(r<=0)throw Error("depth");let M=1;while(M<r)M*=2;if(n>=M)return r===M?n-r:n-M/2;let L=M/2,s=r-L,t=n-L,active=new Set;for(let j=0;j<=s;j++)if((j&s)===j)for(let i=0;i<t-s;i++)active.add(i+j);return active.size}
function brute(n,r){let col=Array(n).fill(0);for(let i=0;i<n-r;i++)for(let j=0;j<=r;j++)if((r&j)===j)col[i+j]^=1<<i;let M=1<<n,z=new Int32Array(M);for(let s=1;s<M;s++){let b=s&-s,k=31-Math.clz32(b);z[s]=z[s^b]^col[k]}let dp=new Int16Array(M).fill(-100);dp[0]=0;for(let s=1;s<M;s++){let b=s&-s;for(let t=s;t;t=(t-1)&s)if((t&b)&&!z[t])dp[s]=Math.max(dp[s],1+dp[s^t])}return n-dp[M-1]}
for(let n=2;n<=13;n++)for(let r=1;r<n;r++)if(queryCost(n,r)!==brute(n,r))throw Error("mismatch");
```

## Cross-topic transfer
- [Scale-separation slack preserving a tower rung](https://github.com/eliottcassidy2000/math/commit/bc42b87032d3c2fd294c6e473a99bbf5e986c075): the previous-member condition must be preserved along the terminal reduction; in the query model that precisely changes K_r to K_{r−1}.
- [Delsarte dual versus far-element escape](https://github.com/eliottcassidy2000/math/commit/103698eb3a6bac23c06ecfeba8e6e2a1c0c8c946): lower bound is certified on *all* unobserved completions of an accepting transcript, not average output agreement. Here the dual obstruction is a concrete component toggle.
- [Platonic K4 mark](https://github.com/eliottcassidy2000/math/commit/ee4522f9460790ec6aaff5e390ac8972fb7833bd): physical pair queries are edges of a graph on the named sites, and the correct components rather than the algebraic output count determine cost.

The result identifies the exact price of an additional first-hit mark in the parity observer. Actual consecutive primes impose additional arithmetic conditions outside the arbitrary-bit model, and the first entirely binary *integer* fold is not equivalent to the first all-zero parity row. No Gilbreath proof or claim about prime zero-strip location follows.
