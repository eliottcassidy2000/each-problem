# The exact backward branch kernel for arbitrary speed packets

The [rational-geometric BONF5 proof](https://github.com/eliottcassidy2000/each-problem/commit/f59c37dc457dc38c6573929107941a1db8f10d08) uses the full backward phase law. That law has an exact extension to *arbitrary* ordered positive integer speeds v_0,…,v_(n−1). The correct branch count is the ratio of two suffix gcds, not necessarily the reduced numerator of the neighboring speeds.

Set g_i=gcd(v_i,…,v_(n−1)), Y_i={v_i t}, and Z_i={g_i t} for Haar t on the circle. Knowing Y_i,…,Y_(n−1) is equivalent to knowing Z_i: use v_j/g_i for one direction and integer Bézout coefficients for the other. Also
```
Z_(i+1) = Q_i Z_i mod 1,     Q_i=g_(i+1)/g_i .
```
Conditional on all future phases, Z_i is uniform on the Q_i lifts of Z_(i+1). Multiplication by v_i/g_i permutes the Q_i branch offsets, since gcd(v_i/g_i,Q_i)=1. Thus **the current phase itself is uniform on an equally spaced Q_i-grid**, with a shift determined by the future. The exact Markov state to carry is Z_i, not just the last visible phase Y_i. At the terminal site Z_(n−1)=Y_(n−1) is uniform. A nonadjacent quotient can lose the local numerator completely: for ordered speeds (2,4,6), the local ratio 4/2 has numerator 2, but g=(2,2,6), so the first conditional branch count is one.

## An order-independent test for a useful ordering

Fix an integer branch threshold B. For a current set S, call v∈S eligible if
```
Q(S,v)=gcd(S minus v) / gcd(S) ≥ B,
```
when |S|≥2. Delete any eligible v and repeat, stopping with one terminal speed or failure. This is a complete greedy test for existence of an order whose every nonterminal branch count is at least B. Indeed if S is reduced without deleting v, the gcd h of the other elements grows by divisibility; h/gcd(h,v) grows by divisibility as well, prime by prime. An eligible move thus cannot make any other move ineligible. Given a successful order, move any presently eligible choice to its front; all displaced moves remain legal on smaller sets. If the chosen vertex was the old terminal one, the new last vertex needs no test. Conversely the completed greedy sequence certifies itself. The proof works also for a branch count required to be divisible by a fixed integer, and for any feasibility requirement on the branch count upward closed under divisibility. This does not optimize a mixed list of actual conditional bad probabilities.

For thirteen speeds and the bad arc of length 1/7, the conditional probability of a bad read is at most ceil(Q_i/7)/Q_i. The bad-count law is dominated by an independent Poisson-binomial law with these bounds plus the terminal Bern(1/7), using a backward stepwise coupling. If the greedy test succeeds at B=16, then each bound is at most 3/16, and the source's decreasing BONF5 payoff gives the same positive certificate 13989/917504. If the greedy condition is instead divisibility by 7, the conditional bad probability equals 1/7 at every step, so the bad indicators themselves are iid. These are sufficient criteria; they do not characterize all BONF5-positive packets.

For a genuinely piecewise-rational example, take twelve consecutive ratios alternating 16/3 and 17/5, and clear denominators with v_i=(product of the first i numerators)(product of the remaining denominators). All numerators are coprime to every denominator, so the suffix gcd is exactly the accumulated numerator product: after division the first and last elements of the suffix are coprime. Every branch then has size 16 or 17 and the certificate applies. Without that cross-coprimality rule, the suffix calculation, not a local ratio picture, is required.

Three archive lenses: [the annular braid observation](https://github.com/eliottcassidy2000/math/commit/88e27d2f81facca6132c49fdaaa8570fe7ef0340) separates globally retained phase from a time-local slice; [the search-resistant Farey rung](https://github.com/eliottcassidy2000/math/commit/10d4a82ddd9bf27b3a5cda5a5146b7ed468fd4da) motivates distinguishing the existence of an ordering from a naive choice by size; [aligned far-element monotonicity](https://github.com/eliottcassidy2000/math/commit/a8bc692cb5bd4b4f156be5560919e06e2e27648e) keeps the actual boundary alignment. No unrestricted Lonely Runner result follows.
