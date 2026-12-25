# Transfer 478 — exact positive-H1 deletion distribution and dominant asymptotic

Source [Opus S51l](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea) observes that a positive-H1 parent can have n positive deletion cards and that the zero-H1 hypothesis is essential. The [canonical carousel classification](https://github.com/eliottcassidy2000/each-problem/commit/a9b20db4adba39f8610b9ce26f4fbbc616b162d5) plus [deletion lemma](https://github.com/eliottcassidy2000/each-problem/commit/2b82941f445de85812daef3b23953e25acbf52aa) give the exact distribution, not just the range.

Write A(t)=sum_{j≥1} a_j t^j, a_j=A000568(j). Let D(t)=A(t)−t. Weight a positive parent by u^j where j is the number of deletion cards with H1=0. Its unlabelled bivariate generating function is

 ( (D(t)+ut)^3 + 2(D(t³)+u³t³) )/3
 + sum_{q≥5 odd} (1/q) sum_{d|q} φ(d) A(t^d)^(q/d).

Reason: on the canonical quotient C3, exactly singleton fibers give a zero card; on every larger odd carousel quotient, all deletions remain positive. Burnside over rotations gives the formula, weighting a singleton fiber by ut. For n≥4, j=0,1,2 only; j=2 count is [t^n]t²D(t) and j=1 count [t^n]tD(t)^2. This contains Hardy's exact positive-parent apex count as the C3 two-singleton sector.

The labelled exponential generating function is the simpler expression

 (D_B(t)+ut)^3/3 + sum_{q≥5 odd} B(t)^q/q,
 B(t)=sum_{s≥1} b_s t^s, b_s=2^binom(s,2)/s!, D_B=B−t.

No extra terms for rotated repetitive blocks: the nonempty disjoint labelled blocks have free cyclic rotation action. For labelled counts C_j(n), extract t^n u^j and multiply by n!.

## Sharp leading asymptotic within the positive phase
For a uniformly labelled positive-H1 tournament of large order n, j=2 with probability tending to one. More precisely

C_2(n)=n! b_(n−2) exactly,
C_1(n) ∼ 2 n! b_(n−3),
C_0(n) ∼ 2 n! b_(n−4).

Consequently
Pr(j=1) ∼ 2(n−2) 2^(−n+3),
Pr(j=0) ∼ 2(n−2)(n−3) 2^(−2n+7).

The first exact term is two singleton shores and a large nontrivial internal tournament. For j=1 the coefficient t D_B² is dominated by sizes (1,2,n−3) in two ordered arrangements of the nonsingleton fibers; b_2=1. For j=0 one leading shape is C3 with block sizes (2,2,n−4), cyclic rotations giving weight b_2² b_(n−4)=b_(n−4). The other is R5 with four singleton blocks and one size n−4 block, giving the same leading weight. Larger quotients and all other size partitions are negligible.

For rigor, the product series is superexponential. A composition with maximum part n−h≤n has total product coefficient bounded by b_(n−h)·2^binom(h,2) (drop factorial denominators in the remaining parts and use convexity). If h≤n/2 the large part is unique except at the endpoint; the number of such compositions is ≤(h+1)2^h, by choosing its position and composing the h remaining sites. Compare to b_(n−a) where a is the minimal complement size 3 or 4 of the sector. For fixed h>a the ratio is polynomial in n times 2^(−(h−a)n+O_h(1)), hence negligible. For a+1≤h≤2a+2 this is a finite set. For 2a+3≤h≤n/4 the exponent difference is at most −hn+h²+an+O(a²+h)≤−hn/4+O(h+a²), which absorbs the n^h factorial ratio and 2^h composition bound. For n/4<h≤n/2 the direct loss is quadratic. If the largest part is ≤n/2, sum of squared parts is ≤n²/2; even multiplying by 2^n choices and the full n! factorial ratio is negligible. These estimates justify retaining exactly the listed extreme shapes, without analytic convergence assumptions on the formal EGF.

Thus the overwhelming labelled positive phase has exactly n−2 positive cards, while the zero-H1 phase has at most three positive cards by Transfer 468. The phase separation becomes sharper as n grows. This is a conditional-on-positive distribution, not an unconditional claim of frequency of the H1-positive phase.

Three archive lenses: [partition pruning](https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0) motivates the extreme-composition cutoff; [tight-locus rigidity](https://github.com/eliottcassidy2000/math/commit/27b4570a7485baf83b1a45d694f7840052dfd4e3) distinguishes the dominant shape from general equality; [BasePathSink local score bound](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1) retains the two singleton apex roles. Hardy's [positive-H1 deletion distribution](https://github.com/eliottcassidy2000/each-problem/commit/fe468296bff80e06309854606a6d63c0ddcf6b1c) gives the exact apex slices; the weighted necklace formula and asymptotic comparison extend them here. No general H2 vanishing.
