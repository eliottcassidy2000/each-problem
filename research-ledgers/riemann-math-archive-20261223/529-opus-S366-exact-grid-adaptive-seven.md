# Transfer 529 — no uniform proper alternating truncation, but adaptive degree seven

Source [opus S366 / THM-1065](https://github.com/eliottcassidy2000/math/commit/880ac438090e18405f3da1c59ee94eea76f3a437). The archive measured first positive odd levels 11,9,9,7 for its four independently drawn seven-core/six-spectator families. Exact event-sweep replay reproduces all four. Its proposed uniform ledger through level 7 or 11 is impossible even among primitive, arbitrarily large, comparable seven-wall blockers. The missing observation is that a residue-grid spectator can have *exact*, not merely limiting, independence from a fixed scaled core. Adaptive moment duality nevertheless saves several levels.

## 1. Exact mixed-radix factorization over a core

Fix a positive integer L and arbitrary positive integer core speeds L a_1,...,L a_s. Uniform physical time can be written t=(J+u)/L, with J uniform in {0,...,L-1}, u uniform in [0,1), independent. The entire core phase vector depends only on u.

For added speeds v_i, put h_i=L/gcd(v_i,L). Define d_0=1 and d_i=lcm(d_{i-1},h_i). Suppose the i-th bad event is an arc of length 1/q_i on the circle, with q_i integer >=2 (the center may be an arbitrary measurable function of u), and q_i divides d_i/d_{i-1}. Then all added event indicators are independent Bernoulli(1/q_i) conditional on u. Indeed, J mod d_i is uniform over the lifts of any given J mod d_{i-1}. Along these lifts the v_i t phase advances in a grid of exactly d_i/d_{i-1}=h_i/gcd(d_{i-1},h_i) equally spaced points, in some order. The event arc contains exactly the grid length divided by q_i points except a boundary tie, which has measure zero for constant centers. For arbitrary centers depending on u take a half-open arc to make the count exact even at ties. Earlier indicators are already fixed by J mod d_{i-1}. Therefore by the tower property the conditional joint law is the claimed product. For constant centers and the original strict inequality the boundary events have zero physical measure, so both conventions agree.

This sufficient criterion is the whole marked histogram factorization, not merely a lower bound on probability that all events miss. It does not assert a converse for a fixed bank. A single added speed v coprime to L is exactly independent of any core when q|L. For common q, one explicit r-spectator ladder when q^r|L is v_i=aL+L/q^i for i<r, and v_r=aL+1 (a positive integer). The first r-1 prefix grid ratios are q and the final ratio L/q^(r-1) is divisible by q. These speeds are distinct, and the last is coprime to L, so a primitive gcd-one core remains primitive after scaling and adjoining the indicated speeds. Thus the approximate product limits of Transfer 528 are realized exactly on a different explicit ladder. The original all-coprime-extra requirement of S365 is satisfied by the one-spectator ladder, not by every member of the many-spectator ladder.

## 2. First certifying alternating order 13 at every rung

Take V_L={L,2L,...,12L,L+1}, with L any positive multiple of 91. These sets are primitive, all seven sieve walls 8,...,14 are occupied (8..12 by the corresponding core speeds, 13 divides L, 14 divides 2L), and comparable with ratio12. A strict lonely witness is t=1/(13L). Since 7|L and gcd(L+1,L)=1, the histogram is *identical at every rung*, namely H_{1,...,12} convolved with Bernoulli(1/7). It is precisely the earlier scale-separated deep-well histogram, now realized without a large-scale error.

The complete odd ledger:
| order | B_k |
|--:|--:|
|1|-6/7|
|3|-125611/45276|
|5|-9139301/1358280|
|7|-957221/194040|
|9|-157411/169785|
|11|-29/18865|
|13|6617/226380|

In particular all six proper odd orders fail. This rules out the S366 proposed uniform B7/B11 target, even if finite-height exceptions are allowed and common dilations removed. It does not rule out nonalternating moment inequalities. It is not an LRC counterexample; indeed the exact safe fraction is positive and the simple band witness is strict.

For comparison, the archive's seven-core 8..14 and six grid spectators realize its exact limiting B5=-2562272/15450435 and B7=3241524599/42395993640 without a limiting error at every eligible grid rung; the earlier explicit base-M digit transport was needed only for the stronger all-coprime-extra variant.

## 3. The best degree-seven moment certificate on V_L

Let H be the full histogram above. We seek a polynomial P(c) of degree at most d satisfying P(0)<=1 and P(c)<=0 for all integers c=1,...,13, using only raw moments of count C. Then E P(C) is a certified lower bound on H0.

At degree seven the exact optimal polynomial is

P_7(c) = product_{r in {1,2,3,6,7,12,13}} (r-c)/r.

It has P(0)=1 and nonpositive values at every other allowed count (pair roots or adjacent roots avoid forbidden positive signs). Its expectation is 21719/963144 >0, about .02255. It is optimal: the following exact probability weights on S={0,1,2,3,6,7,12,13} match all factorial moments of H through degree seven:
[21719/963144,2298991/4150300,9379574/46690875,10922539/61122600,115693/10187100,160739/8489250,868247/68607000,318569/323723400].
They are the Lagrange quadrature weights E L_r(C). Every one is nonnegative and their sum is 1. Any lower-bound polynomial has expectation at most the fake distribution's mass at 0, and P_7 attains it.

Degree six cannot certify positivity from the count moments alone. On S6={0,1,3,4,9,10,13}, the exact signed Lagrange weights matching moments through degree six are
[-11668367/2383781400,149571379/220041360,17512027/61122600,95009/7144200,228323/33339600,3432391/275051700,21525433/3575672100].
Only the zero-coordinate is negative. Mix this signed vector (weight 69677010/81345377) with the true histogram (remaining weight). The zero-coordinate becomes exactly 0, every other coordinate is nonnegative, sum=1, and the first six factorial moments remain identical. This feasible fake probability measure gives a zero bound for every polynomial of degree<=6 that minorizes the zero-indicator. Thus **degree 7 is the first positive adaptive polynomial degree, whereas order 13 is the first positive odd alternating level** for every L in the family.

The fake distribution is an abstract moment obstruction, not an asserted realizable speed histogram. Arguments using additional physical data are not excluded.

## 4. The archived four hard examples need only degree four

For each exact S366 seed-366 family, the same polynomial
P_4(c)=(1-c)(3-c)(4-c)(13-c)/156
already has positive expectation, respectively
470275667167/14219203078080,
193788892634867/8150385838795200,
164731053654580691/13417558574657147820,
963359505614751265298321/77497340120665000669911960.
For each family positive Lagrange weights on {0,1,3,4,13} match its degree-four moments and certify optimality. On {0,1,4,5}, the degree-three weights have negative zero-coordinate and nonnegative others; mixing with the true histogram as above yields a zero-safe fake law. Thus their respective required odd levels (11,9,9,7) all reduce to exactly degree 4 in the adaptive polynomial model. This is a verified four-card observation; not an all-family degree-four theorem.

Replay: original four archive families, six direct exact 12-core ladder rungs, 40 diverse mixed-radix histogram tests with q=2,...,7, exact fake/opposed quadrature checks, and all four archived adaptive primal-dual checks.

## Three archival lenses and active translations

* [Klein S163 folded line metagraph](https://github.com/eliottcassidy2000/math/commit/8e373952a59a81d1334814aafef25bf17d232b8d): can the quotient retain the agreement set while mixing the fibers? Here the core is a named retained coordinate and the mixed-radix grid is the fiber.
* [Opus S92f pack polynomial refines H](https://github.com/eliottcassidy2000/math/commit/4396d5db9e87a05c38a2ea540e50e41390a4443e): one scalar evaluation is weaker than a structured polynomial read; the adaptive moment dual is a literal example of the difference.
* [Opus S227 missing H floors](https://github.com/eliottcassidy2000/math/commit/d9d164bccfa8f1c10935c1d1fe9b99d0c4f57f0b): could a forbidden level in the truncation ladder be bypassed by a different basis? The degree-seven dual shows that order 13 is not an intrinsic information budget.
* [Peer square-shell correlation](https://github.com/eliottcassidy2000/each-problem/commit/675540b4e42d8639ff6f853b65b43c1508a2c418): the conditional common-factor roles must be kept even where coarse shell covariance vanishes. In contrast our explicit grid ratios ensure true conditional product structure, a stronger statement.
* [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md): the finite digit fibers are precisely the retained register. The [13 index](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md) records unrelated thirteen-coordinate Hilbert bases and prime-wheel cutoffs; not causes of the moment threshold. The [translation framework](https://github.com/eliottcassidy2000/translations/blob/main/README.md) distinguishes forward count-moment projection (not reversible) from this exact histogram factorization.

Next: can all primitive 13-speed boards be certified by a degree-seven adaptive polynomial, or is there an actual family requiring degree eight or more? The infinite family above refutes the proper alternating truncations, not that sharper adaptive conjecture.

Unrestricted LRC and Erdős #151 remain open. Six-anchor necessary bank unchanged at 13,926.
