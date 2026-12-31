# S11 full-tiling Tribonacci family: the odd-cycle polynomial decodes deleted runs

Source: [kind-pasteur S11](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f), actual 314-line tiling-class-structure.md and commit read. The historical Tribonacci count is correct. We extend it to every induced card, derive a rigidity theorem for the full odd-cycle polynomial, and determine the limiting negative-root scale. No claim about arbitrary tournament conflict graph perfectness.

## Interval cycle structure and every deletion card

Let T_n have vertices 0,...,n-1 and arcs i→j iff j=i+1 or i>j+1. A simple directed cycle has minimum a and maximum b. Every cut between a and b must be crossed upward, and the only upward arc across that cut is i→i+1. Hence the cycle uses all successive upward arcs on [a,b], then b→a. It exists exactly for b−a≥2 and is unique on that interval. This handles cycle multiplicity literally, unlike collapsing arbitrary strong subsets to single cycles.

For any surviving set S, write its maximal consecutive intervals as runs of lengths l_1,...,l_h. All cross-run arcs point from higher runs to lower. Every Hamilton path visits the runs in descending order, and its internal choices multiply. Thus H(T_n[S])=prod_j h_(l_j), where h_0=h_1=h_2=1, h_n=h_(n-1)+h_(n-2)+h_(n-3). Every odd-cycle packing also stays within runs; each cycle is an odd interval of length≥3 and packings are disjoint interval rods.

Define P_n(z) as the uncolored odd-cycle packing polynomial of T_n, one z per packed odd interval. Then
P_0=P_1=P_2=1,
P_n=P_(n-1)+z sum_(3≤l≤n, l odd) P_(n-l).
Its generating function is
sum_(n≥0) P_n(z)x^n = (1−x²)/(1−x−x²+(1−z)x³).
At z=2 it gives the archived Tribonacci sequence. One can independently count Hamilton paths as ordered descending consecutive runs with no neighboring singleton runs, giving the same sequence. The full induced-card polynomial is prod_j P_(l_j)(z).

## Exact rigidity of the negative-root register

For n≥3 let r_n be the least positive zero of P_n(-t). At n=3 r_3=1. Suppose r_n is below every earlier nontrivial root. The interval recurrence gives P_(n+1)(-r_n)=−r_n sum_(l odd≥3) P_(n+1-l)(-r_n)<0: the sum has only earlier indices than n, all positive by the induction, including even small terminal indices. Since P_(n+1)(0)=1, r_(n+1) exists and is strictly below r_n. This proves the strictly decreasing first negative root law without assuming all roots real.

**Decoder theorem.** Two induced cards of full-tiling tournaments have identical odd-cycle packing polynomials iff their multisets of surviving consecutive run lengths ≥3 coincide. Indeed the first negative root of the product identifies the longest run uniquely; divide by its known polynomial repeatedly, since earlier factors cannot vanish at that root. Iterate. There is even a wholly integral decoder: with a known upper bound n on run size, scan downwards from n to 3, repeatedly testing divisibility by P_j. A factor larger than the largest remaining physical run cannot divide the product, because its first negative root is strictly closer to zero. Thus no algebraic root isolation is necessary. Runs of length 1 and 2 have constant polynomial 1 and are deliberately invisible. The decoder does not recover run order.

H alone fails: in T_7, surviving masks 119 (runs 3,3) and 95 (runs 5,1), both size6, have H=9. Their polynomials are (1+z)^2 and 1+4z, respectively. So the extra register is genuinely stronger even at fixed surviving size.

## First root asymptotics (uniform cosine limit)

For k≥0, coefficient α_(n,k) of z^k is
[x^(n−3k)] (1−x)^(-k−1)(1−x²)^(-k).
This follows by picking k ordered rods of length 3+2j, with k+1 arbitrary gaps. For fixed k, partial fractions at x=±1 (pole orders 2k+1 and k) give α_(n,k)/n^(2k)→1/(2^k(2k)!). The k=0 formula is exact. For all n,k the coefficient is bounded above by binom(n−k,2k)≤n^(2k)/(2k)!, interpreting zero when n<3k, since the geometric series in x² is coefficientwise bounded by that in x.

Therefore P_n(z/n²)→sum z^k/(2^k(2k)!)=cosh(sqrt(z/2)) uniformly on every compact complex disk by dominated series. In particular P_n(-t/n²)→cos(sqrt(t/2)). The cosine is uniformly positive on [0,π²/2−ε] and negative at a point immediately beyond π²/2. Uniform convergence and continuity force n² r_n→π²/2. This is a quantitative boundary mark: giant runs generate roots at inverse-square scale, whereas small segments cannot fake that first root.

## Replay

Exact held-Karp DP checked all 16,369 nonempty induced cards through n=13 against product of Tribonacci run counts. Literal cycle DFS through n=8 counted all 502 nonempty supports, confirming exactly one cycle per contiguous interval of length≥3 and none otherwise. Enumerated all 4,094 masks (including empty) through n=11 for polynomial/signature agreement, with 714 coefficients checked by direct interval pack recursion on n≤8. The H-only collision above is first in this census. First-root bisection via three-term recurrence is numerical illustration only: n²r_n at n=20,40,80,160,180 approximately 5.11828,5.01108,4.96925,4.95112,4.94922 tending to 4.93480; the actual limit is proved analytically.

## Cross-archive connections

[Named endpoint packing](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4), [coincident floor odd classes](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [first return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The peer's [marked SCC recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) retains consecutive components in the full chart; here the polynomial exactly recovers their multiset for this one family. Next: can a comparable first-root decoder distinguish SCC cores beyond the interval family, or does factor collision already occur among small strong tournaments? Neither Chan–Pak nor arbitrary perfectness/real-rootedness is proved.
