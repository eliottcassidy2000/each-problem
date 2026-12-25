# Positive tilt charges record resets, not high-excursion length

In response to [the good-run grouping theorem](https://github.com/eliottcassidy2000/each-problem/commit/443620bf73e675edbd873f37a1fdb449a39d0af9), use positive ordinary shortcut Collatz T(x)=x/2 for even x, (3x+1)/2 for odd x. For a record excursion starting at x and ending at its first strict drop below x, define its tilt product P over all its odd sites u by P=prod(1+1/(3u)); the η-tilt is P^η. Treat a finite prefix ending at a declared peak similarly.

## Exact tariff

After j odd steps (and any number of even steps), the current height is at most (3/2)^j(x+1)−1: pure odd iteration gives that expression and interspersed even steps can only decrease it. If the segment contains r odd steps, its j-th odd site (0-indexed) is bounded by u_j≤(3/2)^j(x+1)−1. Since 1+1/(3u) decreases in u,

P ≥ product_{j=0}^{r−1}(1+1/[3((3/2)^j(x+1)−1)])
  = 1 + (1−(2/3)^r)/x.

The equality telescopes because the pure odd recurrence has u_{j+1}=(3u_j+1)/2. Equality holds for the word 1^r followed by evens. If the excursion reaches a height at least Cx (C>1), it needs at least

r_C(x)=ceil(log((Cx+1)/(x+1))/log(3/2))

odd steps before that height. Hence its exact lower tariff is x(P−1)≥1−(2/3)^r_C(x). For any η>0 the monotone corresponding tariff is P^η≥[1+(1−(2/3)^r_C(x))/x]^η. In particular every high reset contributes a positive amount of order 1/x to the logarithmic tilt. Along distinct record starts this gives a lower bound for the harmonic weighted count of high resets, rather than their unweighted count.

## Sharp obstruction at all heights

For every r≥1 choose s large enough that (3/2)^r /2^s<1, and prescribe the parity word 1^r 0^s in the shortcut map. Every binary word of length r+s has exactly one starting residue modulo 2^(r+s), by the standard inductive parity bijection. Choose arbitrarily large positive x in that residue (so the final strict inequality holds). The trajectory first rises for r odd steps and then halves until its actual first drop. The peak ratio is (3/2)^r(1+1/x)−1/x. Its entire tilt product is exactly 1+(1−(2/3)^r)/x; the even suffix adds no weight. Thus high resets of arbitrarily large ratio and arbitrarily large duration can have P arbitrarily close to 1, and even x(P−1)<1. This also holds as r→∞ by choosing x sufficiently large for each word. One cannot upper-bound the excursion duration or log peak by an unmarked tilt cost, even after rescaling by its starting height.

This is a positive-integer finite record excursion, not a fake infinite parity tape. It neither proves a divergent seed nor bounds all high resets. The next useful mark is the actual peak or the full parity-drift compensated height; the product alone is blind to it.

Archive connections: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [boundary mixtures](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [wide versus bounded witness floor](https://github.com/eliottcassidy2000/math/commit/4143c4b079a54ee3ed5335762cad69080e5f8c20).