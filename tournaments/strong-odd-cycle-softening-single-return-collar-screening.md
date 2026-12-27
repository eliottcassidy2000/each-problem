# A strong single-return collar screens, rather than preserves, the sharp soft OCF correction

The [softening question](https://github.com/eliottcassidy2000/each-problem/commit/38dbbb9c93dcdb3860cc9d695b3a65d9a6539879) asks whether the critical ratio e^c at penalty t=c/N (N is the number of directed odd cycles) survives on strong tournaments. The natural strong collar around the sharp ordinal-sum examples does not preserve that ratio. For r>=1 blocks, each an arbitrarily large one-return tournament, the strong collar gives

    Z(c/N)/H → 1 + c·2^(−r)                    (fixed r, all block sizes →∞).

For r→∞ the ratio instead tends to 1, even with fixed block sizes >=3. In contrast a strong one-return tournament with no internal blocks has limit 1+c. Thus the naive collar is not a construction attaining e^c in the strong class. The strong-class optimum remains open.

## A general clique-versus-residual comparison

Suppose K vertices of a conflict graph form a clique C, and m=N−K are residual. Make all conflicts touching the residual bank hard but leave the clique penalty t. Call that partition function Z_0(t). With t fixed, assign parameter s to conflicts touching the residual. Differentiating in s, assign each differentiated edge to one residual endpoint. After deleting that marked endpoint the rest of the clique weight is unchanged; the factor from edges incident to the deleted endpoint is bounded by 2 d s^(d−1)≤2 for 0≤s≤1/2, as in the original deletion argument. Sum over at most m possible marked endpoints. Hence

    Z_0(t) ≤ Z(t) ≤ exp(2mt) Z_0(t).

Let S range over independent residual sets with their activity-two hard distribution. Let K_S be the number of clique sites disjoint from S in the conflict graph. Then Z_0(t)/I_res=E Z_{K_{K_S}}(2,t) and H/I_res=1+2E K_S. Uniformly for c fixed and t=c/N,

    Z_0(t)/H
      = 1 + 4t E binom(K_S,2)/(1+2E K_S) + O_c(1/N).

For a clique of size k, terms using j>=3 sites have t^{binom(j,2)}≤t^j. Divide by 1+2k and sum the exponential series; this gives O_c(t) uniformly for 0≤k≤N, and hence the displayed remainder by averaging weighted ratios. In particular *any* conflict bank with all but o(N) sites in one clique has limsup≤1+c. A single pivotal return edge can already spoil the e^c regime.

## The actual strong collar and its moment screening

Take the ordinal sum of r one-return blocks. Add outside vertices u,v, orient u→all old sites→v, and use the arc v→u. This tournament is strong. Every cross-block directed cycle uses the return v→u. In the odd-cycle conflict graph these collar cycles form a clique; all residual sites are the internal odd cycles of the old blocks. A residual packing independently chooses at most one cycle from each block.

Write block size b=d+2, d>=1. In a block let A_d count directed spanning paths over all subsets, including one path on the empty subset; let B_d be its signed sum by subset parity. Then

    A_d=2^(d+2)+3^d−1,     B_d=(−1)^d−1.

A subset without both return endpoints is transitive. With both endpoints and j internal sites it has 1+2^j paths for j>=1: one forward ordering and one for every choice of internal sites before versus after the return arc. At j=0 only the single reverse ordering exists. This gives both formulas. There are 2^(d−1) residual cycles (choose an odd number of internal sites), so the local hard normalizer is W_d=1+2^d. If a residual cycle uses j internal sites, the remaining block is a transitive set of size d−j. Thus the random remaining all-subset path count A_d(S) has moments

    E A_d(S)   = [A_d + 3^d−1]/W_d,
    E A_d(S)^2 = [A_d² + 5^d−3^d]/W_d.

Indeed an odd choice of j appears with weight 2 binom(d,j), and contributes 2^(d−j) or 4^(d−j), respectively. The remaining signed sum B_d(S) always has magnitude at most two.

A collar odd cycle uses an odd number of old vertices. Ordered concatenation of its per-block paths therefore gives

    K_S=(∏ A_di(S) − ∏ B_di(S))/2,
    K=(∏ A_di − ∏ B_di)/2.

The residual count m=∑2^(d_i−1) is o(K) in both regimes in the statement. Moreover the signed products are negligible in the first and second moments: E A_di(S)≥4, so 2^r/∏ E A_di(S)→0 if r→∞, and also for fixed r as all d_i→∞. Cauchy gives ∏ E A_di(S)^2 ≥ (∏ E A_di(S))², which bounds both mixed and squared signed errors. Let

    R_d = (A_d²+5^d−3^d) / [A_d(A_d+3^d−1)].

The critical correction is consequently c∏ R_di up to o(1), by substituting the two moments and N~K in the clique formula. R_d→1/2 as d→∞. Uniformly for d>=1, 3^d−1≥A_d/5 and 5^d−3^d≤(5/6) A_d(3^d−1), since A_d≥3^d and 5^d/[3^d(3^d−1)]≤5/6. These give R_d≤1−1/36. Thus the correction vanishes for r→∞, even when old blocks stay small. For no internal blocks the one-return conflict graph is an exact clique and the same expansion gives 1+c.

The distinction is between the *number* of collar cycles and the number that survive a hard residual packing. Their ratio, not connectivity by itself, governs the soft correction.

## Three archive parallels

* [Two-ended tiled apex collars](https://github.com/eliottcassidy2000/math/commit/da1e2016741ab73ab8ad437c2b819385aef3feba) show that the collar can erase variation that survives in the bulk. Here the exact two-vertex collar screens a product of block contributions.
* [Signed slab degree parity](https://github.com/eliottcassidy2000/math/commit/c007b6222b008d00400ac7821e8d513d6f1391b3) retains an exact signed register before summing. The odd-path restriction here likewise requires both ordinary and parity-signed path sums.
* [Colored partition-function discrepancy](https://github.com/eliottcassidy2000/math/commit/da3dff48b4f0fa9739ba5ee2bb4f9ce0fd61c52c) distinguishes a genuine two-variable interaction from an equal-price aggregation. Here keeping residual and clique penalties separate lets a derivative charge only the residual sites.
