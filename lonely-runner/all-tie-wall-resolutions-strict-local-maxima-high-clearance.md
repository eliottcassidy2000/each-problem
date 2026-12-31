# Every AP antipodal tie resolution has a primitive local-maximum realization with global clearance approaching 1/2

Transfer of [Oracle S577o](https://github.com/eliottcassidy2000/math/commit/acb9a9db957c53eb6aaf6366891fd135ebd7b0ae). The actual source distinguishes 64 raw AP tie resolutions at n=14 from the 64 self-converse round isomorphism classes, and finds physical tight realizations only by bounded sampling. This result concerns labeled tie words and the exact local geometry, not the unproved claim about classes at *global* maximizers.

## A uniform primitive construction

Put n=2m≥4, with n−1 runners and the stationary observer at zero. For each of the m−1 antipodal label pairs (a,a+m), 1≤a<m, prescribe a bit b_a. Choose shifts L_a=b_a and L_(a+m)=1−b_a. Set the unpaired apex shift L_m=L_(m−1). For any positive integer K define
v_r=nK+r+nL_r, r=1,...,n−1.

These are positive distinct speeds with every nonzero residue mod n attained once. The apex and preceding residue have speeds differing by exactly 1, so the family is primitive, regardless of the bits. At t=1/n the phase of label r is exactly r/n. Its clearance is 1/n, and it is a strict local maximizer: the two active endpoints r=1 and r=n−1 move with opposite nonzero slopes. All other runners have strictly larger clearance there. This argument also applies at every unit t=j/n with the two active labels permuted; at nonunit ticks a runner lies at zero.

For sufficiently small positive perturbation ε, arc from label a to a+m is present iff their forward difference is less than 1/2, i.e. iff v_(a+m)−v_a<0. This occurs exactly if b_a=1, by construction. Other arcs have no tie and retain their exact polygon orientation. Negative ε reverses the tied arcs only. Thus **every** one of the 2^(m−1) labeled tie words is physically realizable on either named local side, not merely an artificial combinatorial resolution.

There is also a literal joint law across the unit-clock orbit. At any unit t=j/n, j is odd, so for the *same named label pair* (a,a+m) its difference is still half a turn. Its one-sided orientation is still determined by the identical speed-order comparison v_(a+m)−v_a, independent of j. All untied arcs are read by multiplication of the label residues by j. The simultaneous labeled resolution deck across all unit ticks therefore has exactly 2^(m−1) possible independent bit choices, not an independent choice of that many bits at each tick. In a canonical geometric ordering, transport the labels first.

## The local wall does not control the global margin

Let A=min v_r, B=max v_r. These lie between nK+1 and nK+2n−1. The physical time t*=1/(A+B) puts every phase in [A/(A+B),B/(A+B)], so the global clearance is at least A/(A+B) = 1/2−(B−A)/(2(A+B)), tending to 1/2 uniformly over every tie word as K→∞. It cannot actually be 1/2: the consecutive speeds v_(m−1),v_m have opposite parities and are coprime. The maximum common distance of these two speeds is a/(2a+1) if the smaller is a: their sum is odd, every maximum is a pair-sum pinch, and multiplication by a permutes its residues. This gives a matching-order upper bound 1/2−Θ_n(1/K) for the global clearance of V.

So all 2^(m−1) local tie words have primitive realizations whose global clearance tends to 1/2, even though the exact local height is pinned to 1/n. At n=14 we realize all 64 raw tie words, not 64 distinct isomorphism classes. This does not refute a theorem specifically about a globally optimal time. It shows that a tie-wall-only classifier, even strengthened by a strict local pinch or all unit-clock marks, cannot by itself characterize the global tight family. A global height or actual speed-lift register must be retained. The archive's bounded census and self-converse containment remain separate.

Replay: loop m=2,...,10 and all bit words, construct K=3 above, check consecutive apex, every ordered tied pair sign, and that A/(A+B)>1/n. Number of verified words by m:
```json
[[2,2],[3,4],[4,8],[5,16],[6,32],[7,64],[8,128],[9,256],[10,512]]
```

Three archival comparisons: [owner-labeled root and positional curvature](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10469-L10475) separates a local tied-arc read from the global metric; [exact label drift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27573-L27579) uses the same integer rates under one-sided perturbation; [rigid AP unit-clock orbit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56929-L56936) is precisely the local pattern that our lifted speeds preserve without copying the AP's global rigidity. The preceding [unbounded optimal-pinch gcd construction](https://github.com/eliottcassidy2000/each-problem/commit/d3bca37cb9b8ff78704c9ff1da6c7084b2cd3969) isolates a different lost mark (unreduced address); no global Lonely Runner result follows.
