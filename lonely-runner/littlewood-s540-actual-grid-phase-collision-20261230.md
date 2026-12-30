# S540: an actual LRC phase collision invisible to EVERY lattice grid

Transfer 1777, source [S540 five faces](https://github.com/eliottcassidy2000/math/commit/27c5978b9de08dd7beff6fc668dcfc6f3468793d). Its rank-one lattice analogy must retain the marked box center and boundary grid: a uniform-volume expectation does not determine the actual box intersections. The archived [endpoint-denominator inversion](https://github.com/eliottcassidy2000/math/commit/cb27d320f3164b111daece662cf4cae8f351b876) gave a synthetic rational-set collision. Here it is realized by actual positive primitive speed sets.

## Actual pair, all grid resolutions and both inequalities

At threshold 1/4 take A={1,2,6} and B={2,5,6}. Their exact weak good sets are
G_A = [1/4,7/24] ∪ [17/24,3/4] ∪ {3/8,5/8},
G_B = [1/4,7/24] ∪ [17/24,3/4] ∪ {1/8,7/8}.

Proof by simple interval intersection. For A, the first two speeds give [1/4,3/8] and [5/8,3/4]. Speed 6 has intervals [(4j+1)/24,(4j+3)/24], j=0,...,5. Intersect them. For B, speeds 2 and 5 give [1/8,3/20], [1/4,7/20], and their two reflected intervals; intersecting the same speed-6 intervals gives the stated B. These are exact endpoints, not finite-grid approximations.

For every positive integer q, the count of weak safe points on the q-grid is identical:
floor(7q/24)−ceil(q/4)+1 + floor(3q/4)−ceil(17q/24)+1 + 2·1[8|q].
Their strictly safe time sets are identical (the interiors of the two positive-length intervals), so every strict grid count is identical too. Their uniform good mass is 1/12. Nevertheless at the marked time 1/8 B is weakly safe while A is not; at 3/8 the converse holds. Thus even the complete infinite weak/strict lattice census cannot recover the physical safe-time set, and this collision holds on actual integer-speed data, not just rational-set models. Both isolated pairs have the same reduced denominator eight, but the numerators differ.

The same construction at speed 14 gives A'={1,2,14}, B'={2,5,14}. Their four shared positive intervals are [1/4,15/56], [17/56,19/56], [37/56,39/56], [41/56,3/4], with the same competing isolated pairs as above. It follows by the same intersection using width 1/28. This is a second actual collision, not a claim that every d≡2 mod4 works.

## The exact lattice budget (and AP wall test)

For general integer speeds at threshold 1/n, all good-set endpoints have denominators dividing Q=n·lcm(v_i). The good set lies inside (0,1), is a finite union of disjoint closed rational intervals and isolated points, and no interior point of a positive component has clearance exactly 1/n (the contacting runner would be unsafe on one side). If P denotes the number of positive-length components, I the number of isolated points, μ the good measure, then on every kQ grid:
weak count = kQ μ + P + I, strict count = kQ μ − P.
Two such grid sizes and both inequalities recover μ,P,I. But the preceding actual collision shows that they cannot recover the marked phases even if supplemented with ALL grid sizes. This refines the earlier denominator-only theorem by separating point components.

For initial segment {1,...,n−1}, the weak safe set at threshold 1/n is exactly reduced k/n for 1≤k<n: by pigeonhole, the n circle sites 0,t,...,(n−1)t have a gap ≤1/n; all pair distances ≥1/n iff they are the regular n-gon. Thus there is no strict good mass. Put L=lcm(1,...,n−1). The bare L-grid in S540 misses EVERY one of these actual witnesses when n is a prime power p^e, since v_p(L)=e−1. It captures all of them when n has at least two distinct prime divisors (each prime-power factor of n lies below n, so n|L). On a kL grid the AP count is φ(n) if n|kL and zero otherwise. At n=4, L=6, the box-volume heuristic predicts 6/8=3/4 points but finds zero; at n=8, L=420, the expected count is 420·(3/4)^7 > 56, while actual count is zero. The corrected Q-grid always captures the AP wall. This is an infinite exact failure of the unmarked rank-one-density heuristic, not a counterexample to LRC.

## The eclipse correction

If C(t) counts blockers (danger intervals open at both boundary points), then μ_good = 1−E C+E(C−1)_+. Summing pair intersections instead of the excess is not valid: E binom(C,2) overcounts by E binom((C−1)_+,2). For the n=4 AP, exact open-cell coverage masses at C=1,2,3 are 16,4,4 over 24, with no C=0 cells. Pair overlap equals 16/24, greater than eclipse excess 12/24; the extra 4/24 comes from triple overlap. Thus the archived claim that pair overlap exceeding excess forces positive lonely measure fails on the elementary tight AP. The actual identity, not its pair approximation, is what must be controlled.

Archive lenses: [grid denominator inversion](https://github.com/eliottcassidy2000/math/commit/cb27d320f3164b111daece662cf4cae8f351b876), [three-distance AP regime](https://github.com/eliottcassidy2000/math/commit/c32d36dbb5f2f2622b97ffd7a7716c29af3792bc), [unit-wall contacts](https://github.com/eliottcassidy2000/math/commit/9786b1201a63eb52ee666a2f4796b0d93666042e). Peer [Gauss observer-frame collision](https://github.com/eliottcassidy2000/each-problem/commit/307a32d8dc815bf4474ca4d500de5095d2b28ba8) loses endpoint counts when only pair differences are retained; our actual-speed collision loses endpoint numerators even when every lattice count is retained. No unrestricted proof, and no identification of signed zero crossing counts with a braid linking invariant.

**Exact minimum in the three-speed case.** Enumerate all 19 primitive triples with maximum ≤6. For each of the 171 unordered pairs, construct its closed good intervals from the rational walls. For common endpoint denominator L, grid count is linear in q plus an L-periodic residual. Comparing q=1,...,2L consequently proves or refutes equality at all resolutions (difference of consecutive-period probes determines the slope). The sole matching pair is {1,2,6} and {2,5,6}; thus these are the first full-grid census collision at n=4 by maximum speed. The exact interval proof above independently certifies equality at every q.
