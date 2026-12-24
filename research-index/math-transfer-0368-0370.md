# Math transfer 368–370

Three distinct registers from the pinned sources, with scope corrections:

- [368 / S116c](https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9): the Pythagorean comma is the integer relation 12 fifths minus 7 octaves, so its rapidity residual is (12 log 3−19 log 2)/2. It is nonzero in exact rational-ratio arithmetic; equal temperament is a different observer that sends it to zero.
- [369 / S116c2](https://github.com/eliottcassidy2000/math/commit/e42af4005fbb58add8b2bc4e0f9649350f5c87c4): the 2:1, 3:2, etc. numbers quoted in hook-K are quantum-number ratios, not photon-frequency ratios. In the ideal hydrogen model the adjacent transition frequencies are proportional to (2n+1)/(n²(n+1)²). For example the ratio of the Lyman-alpha and Balmer-alpha frequencies is 27/5, not 2.
- [370 / S116c3](https://github.com/eliottcassidy2000/math/commit/7bbd706de36dc57b7be71565dae4ac4201111379): with energy E_n=log n, the partition function is ζ(s) for s>1. The Shannon entropy of the normalized level distribution is log ζ(s)−sζ′(s)/ζ(s), not simply a level rapidity. The normalization contributes a separate term.

## One corrected deck scalar closes the nine-site two-fugacity fiber

Use notation from the [nine-vertex strong witness](https://github.com/eliottcassidy2000/each-problem/commit/ec5858e82c7ed614421e057fcc42d0e4a92a04ee). Let B_x=(I_T(x)−1)/x on the parent. For each one-vertex card, its degree is at most two and its quadratic coefficient is B_3(card)−B_2(card). Let D denote the sum of those quadratic coefficients. Let A count unordered disjoint directed triangle pairs in the parent. The only quadratic pack support sizes are six and eight, seen in three and one cards respectively. Hence α₂=D−2A, and
```
α₃ = (B₃−B₂−D+2A)/5.
```
So there is no need to keep the named deck in this scheme. If t is the triangle count, t_v its vertex loads and t_e its unordered edge loads, then A=binom(t,2)−Σ_v binom(t_v,2)+Σ_e binom(t_e,2), by inclusion-exclusion on pair intersections. Only the two sums, not their labels or correlations, need be retained. On the cited pair A=37,36 by direct enumeration of the displayed row masks; consequently D=169,162. D alone determines the parity of α₃ inside any fixed scalar fiber, since D=α₂+2A and the coefficient displacement is (6,−5,1). No sufficiency claim is made for discarding the one-vertex measurements entirely or for larger order.

## Strong promise does not lower the order of triple-query cost

For the [named triple oracle](https://github.com/eliottcassidy2000/each-problem/commit/1a969e1f23a48af4ed10d94859eca92d2743f82a), wrap a transitive m=n−2 vertex module A by A→b→c→A. The input is strong. Any named triple inside A can be made consecutive in an alternative transitive ordering of A without changing the oracle deck; cyclically orient that consecutive block. This changes just its one oracle bit. It remains strong since cross-arcs were untouched. The original H is 2^m+1: choose a subset before the consecutive pair b,c, or place c first and b last. The modified H increases by 2^{m−1}+2: a whole triangle block lying on either side of b,c contributes two extra internal orders, and the separated c…b case adds two. If the block is split both halves remain transitive. Thus deterministic reads on the baseline are at least binom(n−2,3), and randomized ε-error expected reads there are at least (1−2ε)binom(n−2,3), by coupling each alternative with the baseline until its changed bit is read. This is a triple-oracle bound, not a bound on adjacency access.
