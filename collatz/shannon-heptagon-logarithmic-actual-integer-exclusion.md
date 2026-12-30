# Actual integer heptagon exclusion beyond the ternary window

Extends [all-seven Haar survivor theorem](https://github.com/eliottcassidy2000/each-problem/commit/613bc872a48b44ea626fa7f15ad4d58e5898a1e6), [uniform pressure tail](https://github.com/eliottcassidy2000/each-problem/commit/0deb8cba20bdfbc9f62771c5c885087c179caa87), and Ramanujan's arithmetic finite-window count (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798670275034159). The new step excludes actual compensated slopes >1 on that logarithmically growing window, not just the slope-fenced candidates.

Let h∈{0,...,6}, u a positive integer unit modulo 3, q=3^h u, k≥1, x=2^(11k)q−17. For every positive prefix endpoint y of the first 11k shortcut steps, write K for its odd count. Let
    R(X)=floor(log(X/log X)/log(57/20)).
There exists an effective X₀ such that, uniformly in k≥1, as X→∞, a fraction at least a_h−O(1/log X) of units u≤X has no smaller positive rival reaching ANY such y in ≤K+h+R(X) odd departures, irrespective of the other shortcut-step count. The exact conservative a_h from the Haar certificate, h=0,...,6, are
    .3650, .3804, .8214, .2832, .8764, .8738, .7783.
The same proportions hold conditional on u odd. The depth R≈1.049 log₃X exceeds the ordinary ternary residue-window depth. It remains finite, not an unbounded integer stopping or nonjoining theorem.

## 1. Integer counting for the fenced union

The normalized unit mass of all rescued cylinders is ≤1−a_h. Take the new disjoint cylinders at each depth r≤R and denote their number by c_r. The uniform bound μ(E_r)≤60(19/20)^r gives c_r≤40(57/20)^r. After the unit permutation v=2^(11k)u modulo 3^r, a cylinder contains at most X/3^r+1 integers u≤X. Therefore the total count in the union is at most (2/3)(1−a_h)X+O((57/20)^R). The conditional unit count is 2X/3+O(1). For odd units use CRT with 2, giving X/(2·3^r)+1 and total X/3+O(1). The error is O(X/log X). This counting argument does not exchange an infinite union with natural density.

## 2. Actual slope fence at this depth

The [six-shadow lemma](https://github.com/eliottcassidy2000/each-problem/commit/706334c2c47ee40fe260b81c096516e8080dafd6) already excludes every smaller rival with ≤K+h odd departures. For an alleged smaller odd rival using K+h+r with 1≤r≤R, strip its first r odd departures to recover an actual negative shadow with slope A₀=2^D/3^h≥1 and magnitude n/A₀<20. As in the [unshadowed classification](https://github.com/eliottcassidy2000/each-problem/commit/7aa932fd189fe9b329f72aee252f1afa318277a2), its full inverse slope is A=2^(D+E)/3^(h+r), E the sum of r positive exponents. For arbitrary r the intercept satisfies
    N/A < 20 + Σ_{j=1}^r 3^(j−1)/2^j = 19+(3/2)^r.
Indeed each suffix denominator has at least the number of required halvings, and A₀≥1. Hence the rival z=A(x+17−N/A)>A(x−C_r), C_r=2+(3/2)^r.

Ignore u<X^(1/2), only O(√X) exceptional integers. Then x≳X^(1/2), and C_r=O(X^θ) uniformly for r≤R, where θ=log(3/2)/log(57/20)<1/2 (equivalent to (3/2)^2<57/20). If A>1 but z<x, then
    0<A−1<C_r/(x−C_r)=O(X^(θ−1/2)).
In particular A<2 for large X, so D+E=O(log X) because h+r=O(log X).

Use the classical effective linear-forms-in-logarithms theorem for the multiplicatively independent fixed rational numbers 2 and 3 ([Matveev, Izvestiya 64:6 (2000)](https://doi.org/10.1070/IM2000v064n06ABEH000314)). It supplies absolute constants c,C>0 with |a log 2−b log 3|≥c max(2,|a|,|b|)^−C for any nonzero such form. Applied to (a,b)=(D+E,h+r), the form is nonzero by unique factorization, giving A−1≥log A≥c'(log X)^−C for A>1. This contradicts the power-decaying upper bound for sufficiently large X. Equality A=1 is impossible since h+r>0. Thus any actual smaller rival in this logarithmic range must obey A<1, exactly the fence used in the finite cylinder count. Even starting rivals reduce to their first odd site, which is still smaller; pure-even rivals are excluded by y≥x.

The onset is effective in principle from the cited theorem, not presented as a practical small cutoff. No assumption on positive Collatz convergence is used. For the surviving integers, every indicated prefix is protected through K+h+R(X) actual odd steps, including the formerly uncontrolled intercept branch in that range. Larger inverse horizons may still contain smaller rivals. Since the retained integers can vary with X, this does not produce a fixed global survivor. It provides a genuine physical finite-height result beyond the all-depth Haar-only distinction.
