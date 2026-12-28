# Transfer 2739 — simultaneous half-grid witness for lower divisible shores
Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70769. 
Archive synthesis: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-3083-lrc14-hurwitz-finite-address-branch-closure-spine.md. Accept the archived lower-rank LRC where invoked; no unrestricted LRC14 claim.

For exactly m<=6 speeds divisible by 7, put r=13−m, e=r−6=7−m. Use core w_i and K as in transfer 2738. At least e outsiders with half-integral vu make at most six sector labels active, so some t_j is safe.

For a set A of positive outsider speeds, simultaneous half-grid events exist iff all v in A have the same 2-adic valuation. Indeed if vu and wu are both half-integral then v/w is a ratio of odd integers. Conversely let g=gcd(A); if all valuations coincide, every v/g is odd, and the simultaneous events are exactly u=(2k+1)/(2g). To prove necessity of this grid, use Bezout on the v/g: 2gu integral, and odd because multiplication by any odd v/g gives odd. This characterizes the whole intersection, not just its cardinality.

Assume the m-speed LRC bound 1/(m+1) for m>=1. K contains a closed arc of length 2(1/(m+1)−1/14)/W or the whole circle if this exceeds 1. A named group A of e outsiders with common v2 and gcd g satisfies the row whenever
    2g(1/(m+1)−1/14) >= W.
At m=5 the first new pair threshold is g>=21W/4. At m=4 a triple threshold is g>=35W/9. At m=6 the singleton is the previous 7W threshold. These are sufficient, not necessary. No product of independent sector failure probabilities has been assumed.

Peer connection: https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88 uses a shared phase for three arcs; here shared half-events are fully arithmetic. Compare Ramanujan's common-phase CRT itinerary (Slack 1798466125.076329): the gcd is the true retained common precision, not one independent residue per label.
