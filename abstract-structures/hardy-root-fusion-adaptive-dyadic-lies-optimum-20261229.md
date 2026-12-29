# The adaptive odd root-fusion chart game: exact lie/erasure tariff

This closes the adaptive question in [Shannon's nonadaptive full partition result](https://github.com/eliottcassidy2000/each-problem/commit/56bf7ae9f19bcd89018e0420371f6c1df8dc110b) and our [prime-support distance](https://github.com/eliottcassidy2000/each-problem/commit/f3a39ea29ef1f81c0d22312016a65d57dadd99d3), in the binary case.

Assume c>=3 odd, m=2, every n_i even, and old separated G0 exact. More generally the proof applies whenever every old line has order exactly two under the chosen modulus. The unknown offset is x in F2^c. A partition report is the exact fused linear read, possibly arbitrarily corrupted or erased; repeated physical reports are allowed. Let A=2^(c−1), the number of odd nonempty supports, and t,e be the lie and erasure budgets.

**Theorem.** Minimum adaptive worst-case number of whole-chart reports is
q*=2t+e+2+floor(t/(A−1)).
The corresponding nonadaptive optimum is ceil(A(2t+e+1)/(A−1)). In particular c=3,t=2,e=0 needs six adaptive rather than seven nonadaptive reports; t=0,e=2 still needs four in either model.

## Lower bound
First charge e erased initial queries, so work with no erasures. Put r=floor(t/(A−1)), and suppose q=2t+r+1 reports suffice. Give truthful responses on an arbitrary x for the first s=Ar+1 nonerased queries (s<=q). Since c is odd, each partition has an odd-sized block; its indicator is a nonzero invisible difference. Pick one such indicator per chart. By pigeonhole some odd indicator y occurs at least r+1 times among the s charts. Thus the alternate state x+y agrees with at least r+1 reports and needs at most s−(r+1)=(A−1)r<=t lies so far, while x needs none. The remaining q−s=2t−(A−1)r reports are no more than their combined remaining lie budgets. Regardless of adaptive queries, choose shared truthful replies when both states agree, or alternate their requested actual responses so that each opposite state spends no more than its remaining budget. Both states remain consistent at the end. In particular an early declaration on that transcript cannot be valid. Thus q reports fail and the claimed lower bound follows.

## Upper bound: exact critical-pair steering
Use only partitions with one odd block B (any of A possible supports) and paired complement. Their kernels on F2^c are exactly the lines spanned by indicator(B); hence each valid report has precisely two possible states, one in each parity class (even/odd total coordinate sum). Responses outside a valid image have no matching state and are even easier.

Ignore erased answers, and plan Q=2t+r+2 nonerased reports. After n reports, let u_x count agreement with state x. The viable states have n−u_x<=t. At most one state in each parity class gains agreement per report, so total agreement per parity <=n. Maintain the invariant for all distinct viable x,y:
u_x+u_y <= T_n=n+Q−2t−1=n+r+1.
Initially true. A pair is critical if equality holds. Since T_n>n, critical pairs have opposite parity, and two disjoint critical pairs cannot exist (their four agreements would exceed 2n). Therefore the critical graph, if nonempty, is a star or a single edge.

Choose an odd block B whose difference indicator is not the difference of any critical pair. This is always possible: if all A possible indicators were blocked, the critical star would have one center x and every opposite-parity vertex y as its leaf. Each leaf then has the same agreement u_y=T_n-u_x>=r+1. Since A u_y<=n, each such leaf needs n-u_y>=(A−1)u_y>t lies, contradicting viability.

By choosing an unblocked query, no critical pair can both gain an agreement. Its sum grows by at most one. A noncritical pair grows by at most two, also leaving it within T_(n+1)=T_n+1. Eliminated candidates cannot reappear, because their lie counts never decrease. The invariant is preserved. At n=Q, two viable states would each have u>=Q−t, with sum >=2Q−2t = T_Q+1, impossible. Recover the unique viable state. Erasures cost at most e extra physical reports; ignore them in the invariant.

This constructs a steering strategy with explicit finite computation per query (track 2^c scores and forbid critical star differences); no reliance on a finite search for the all-t/c proof.

## Independent minimax replay
For c=3, candidate states 0..7, odd differences 1,2,4,7. Enumerate all four cosets per query. Recursion win(s,q), where s stores truncated lie counts in [0,t+1]: return true if at most one candidate alive; false if q<=2t−the sum of the two smallest viable lie counts (adversary can keep that pair). Otherwise return true iff some query has all four outcome successors winning with q−1. Invalid responses weakly eliminate more candidates and cannot be harder. Exact dynamic search for t=0..10 yields adaptive optima
2,4,6,9,11,13,16,18,20,23,25,
matching the theorem; nonadaptive optima
2,4,7,10,12,15,18,20,23,26,28.
The formula proves all budgets and arbitrary odd c; this small game is an independent check.

Three archive lenses: [named bipartite clock bounds](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [layer-specific localization](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [literal endpoint gap](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The critical-star obstruction is about the physical chart reports, not number of bits within a report. General higher 2-primary line orders and odd primes are not covered by this binary adaptive theorem.
