# S59: optimal adaptive quartic sector moment gate clears the AP failures

Transfer codex:2026-06-20:S59. The actual [source log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53049), [Bonferroni-four script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_truewide_bonferroni4_gate_codex_s59.py), and [cap definitions and integration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_wide_branch_ridge_codex_s47.py) read. In the six inner sectors the old upper bound is U4=p0+p5+5p6; it can fail on AP rows although the actual p0 is safe. This is not a limitation of all fourth moment bounds. The correct adaptive fourth-order dual is a bank of only six polynomials.

## Theorem
Let C be the number of missed inner sectors, supported on {0,...,6}, and p_j=P(C=j). Given only the first four factorial moments and total mass, the EXACT best upper bound on p0 is
```
p0 + min {
 p5+5p6,
 p3/10+p6,
 (p3+p4)/5,
 (p1+p6)/5,
 2p1/9+p4/45,
 p1/3+p2/15
}.
```
Here each displayed expression including p0 is the expectation of a degree-four polynomial, hence is computable from the given four moments alone; no knowledge of the individual p_j is required to use the formula. The expression is written in terms of p_j only to exhibit its exact slack. In particular the alternative (root set 1,2,4,5) clears every consecutive AP sector row k=8,...,12 against the archived cap. Dilation by any positive integer leaves all seven masses unchanged, so this also clears their entire dilation families. This does not prove arbitrary-shape LRC or the unrestricted proposed true-wide cap.

## Proof
The primal finite LP maximizes p0 under the five moment equalities and p_j>=0. Its dual is minimizing E f(C) over real polynomials f of degree <=4 with f(0)>=1 and f(j)>=0 for j=1,...,6. Normalize f(0)=1 by scaling if needed: the expectation is nonnegative, so this cannot worsen it. The resulting four-dimensional feasible polyhedron is pointed because a polynomial of degree <=4 with zero evaluations at 0,...,6 is zero. A finite optimum is attained at a vertex (finite LP duality; feasible by the constant polynomial). At a vertex at least four independent point inequalities are tight, so f has four distinct roots among 1,...,6 and f(z)=prod_(a in roots)(z-a)/prod_(a in roots)a. Conversely such a root bank gives a feasible vertex when the evaluations are nonnegative. The sign between the first and second roots, and between the third and fourth roots, is negative. Therefore both pairs must be consecutive. The only six possibilities are (1,2,3,4), (1,2,4,5), (1,2,5,6), (2,3,4,5), (2,3,5,6), (3,4,5,6). Evaluation at the remaining two positive integers gives the six penalties above. All equality statements refer to the optimal *moment problem*, not necessarily another geometrically realizable sector chart.

For example, a fixed alternate quartic has f(z)=(z-1)(z-2)(z-4)(z-5)/40. It penalizes p3 by only 1/10 and p6 by 1, instead of p5+5p6. The old Bonferroni ray is only one vertex of the six-vertex bank.

## Independent exact replay
Literal wall integration with D=lcm(7b for positive labels), BigInt midpoint sector-mask tests, and polynomial evaluation:
```
k  old U4       optimal U4     archived cap       optimal roots
8  353/735      2633/7350      2243/5880          1,2,4,5
9  1621/2940    3259/7350      1979/4004          1,2,4,5
10 10999/17640  37/70          55/91              1,2,4,5
11 12161/17640  26603/44100    66/91              1,2,4,5
12 140003/194040 624359/970200 6/7                1,2,4,5
```
For the archived true-wide leader (0,4,6,8,10,12,14,15,16), old U4=391/980, optimal U4=40781/117600. This also has optimal roots (1,2,4,5). For the additional structured rows (0,3,6,9,12,15,18,21,26), (0,2,4,6,8,10,12,14,16,19), and (0,10,11,12,13,14,15,16), the same quartic gives exact optimal 217691/573300, 1039963/2234400 and 197191/840840 respectively. All strict cap comparisons hold.

A discovery-only floating accumulator scanned 22,668 primitive true-wide translated AP/single-perturbed AP inputs: lengths 8..12, d=1..12, m=0..70. It found no violating old bound, but is NOT a rigorous scan certificate; selected extreme rows above were independently integrated exactly. The exact result is the six-polynomial moment theorem and the listed families/rows. This is complementary to the owner's earlier adaptive moment LP for lonely-runner live mass, which uses different support/observable and odd/even root constraints. Here the target is zero missing labels and four moments.
