# Random seam erasures in the Tribonacci staircase: exact annealed and quenched growth

Transfer 1458, [opus S13](https://github.com/eliottcassidy2000/math/commit/f2fd43400cbb2619ecdfca8966311cb8593142ef). The archive gives the all-backward-chart Tribonacci evaluation and asks for a transfer. The exact extension below allows arbitrary marked breaks and independent random breaks; it is not a random uniform tournament.

## Exact arbitrary seam board

On ordered sites 1,…,n, all arcs of distance at least two point from larger to smaller. An adjacent arc points upward iff its seam is open, otherwise downward. Any directed cycle starts at its minimum, must go upward by one until its first downward step, and that step can only close to its minimum (all intermediate sites already visited). Therefore every cycle is a contiguous interval of length ≥3 with all interior seams open. For a closed seam, all arcs across that cut point downward. Its maximal open blocks thus give an ordered product of the all-open boards, and the Hamilton count is the product of their counts h_l.

The odd-cycle packing identity at z=2 now gives the tiling by monomers (weight 1) and odd intervals of length ≥3 (weight 2). For the all-open board,

Σ_(l≥0) h_l x^l = (1−x²)/(1−x−x²−x³), h_0=h_1=h_2=1.

In particular h_3=3,h_4=5,h_5=9,h_6=17. This is the Tribonacci recurrence for l≥3. With arbitrary seam probabilities p_i, each disjoint selected interval uses a disjoint bank of internal seams, so the expected H is computed by the same tiling recursion with interval weight 2∏ p_i over its internal seams. With common p, the finite annealed generating function is

Σ E[H_n] x^n=(1−p²x²)/(1−x−p²x²−p²x³).

For 0<p<1 the denominator has a unique smallest-modulus root R>0 (the positive coefficients of x and x² imply strict triangle inequality off the positive ray), and the numerator is positive at R<1. Hence lim n^(-1) log E H_n=log λ(p), where λ>1 solves λ³=λ²+p²λ+p². At p=1 recover the all-open recurrence; p=0 gives H=1.

## Typical growth and CLT

Take an infinite i.i.d. seam tape, with probability p open. Complete blocks have independent lengths L with P(L=l)=(1−p)p^(l−1), l≥1. Let Y=log h_L. Since 1≤h_l≤3^l by the recurrence, the rewards have finite moments of every order. The product over full blocks and a final truncated block gives

γ(p)=lim_(n→∞) n^(-1) log H_n = E Y/E L = (1−p)² Σ_(l≥1) p^(l−1) log h_l, almost surely.

The strong law follows by applying the ordinary strong law to the iid length/reward pairs and inverting cumulative length; the last block grows at most O(log n) a.s. by the geometric tail and a union bound. The renewal-reward CLT gives (log H_n−nγ)/√n converging to a centered normal of variance

σ²(p)= E[(Y−γ L)²]/E L.

For completeness: apply iid CLT to the centered independent block reward Y−γL. The random number of completed blocks satisfies K_n/n→1/E L; replacing the deterministic index by K_n changes the normalized partial sum by o_P(1), using the maximal inequality for independent mean-zero increments on an arbitrarily small deterministic window around n/E L, then shrinking that window. The final reward/length discrepancy is O_P(log n). Variance is positive for 0<p<1, since length one has zero reward and length three has positive reward.

## Strict separation of the two growth rates

Set q=1−p and s=1/λ(p). The renewal root equation is

Σ_(l≥1) q p^(l−1) h_l s^l=1.

Indeed the left is q/p times (Σ h_l (ps)^l−1); substituting the Tribonacci rational function gives precisely 1−s−p²s²−p²s³=0. The series converges: since λ(p)>p λ(1), as follows by evaluating λ³−λ²−p²λ−p² at pλ(1) (negative for 0<p<1), the argument p/λ(p) is below the all-open radius.

Strict Jensen applied to exp(Y−L log λ) gives
E Y−E L log λ<log E exp(Y−L log λ)=0,
because Y−L log λ cannot be constant over lengths 1,2,3. Thus γ(p)<log λ(p) for every 0<p<1. At small p, γ(p)=p²log3+O(p³) but log λ(p)=2p²+O(p⁴). The difference is an intrinsic renewal contribution, not a missing spectral eigenvalue.

## Scope and connections

The named break mask makes the lossless deterministic product, akin to a marked Ferrers seam and the [rooted extension distinction](https://github.com/eliottcassidy2000/each-problem/commit/a3098563d95d315556c9757e6bfc380a86ad84f1). Randomization loses chronology unless the run lengths are retained. The result is structurally analogous to the [conditional Collatz bit-erasure mutation graph](https://github.com/eliottcassidy2000/each-problem/commit/8719aa7e7cdb6c1c2afed0bf29b2516184e778fa), but neither renewal independence nor the Tribonacci formula applies to actual Collatz trajectories. It also does not settle the maximal Hamilton path count.
