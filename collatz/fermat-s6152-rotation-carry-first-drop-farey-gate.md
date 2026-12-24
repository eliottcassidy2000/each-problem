# S6152 — rotation-sum correction to the first multiplier-drop gate

Pass217/base1450. [Archive passage and Farey gate](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_passage_flags_and_farey_gate_20261126). Exact refinement of its first-slope-drop test, not a universal descent or cycle proof.

Let α=log₂3, p the first shortcut time with 3^j<2^p, j its odd count. If the i-th odd step occurs after t_i shortcut steps (i indexed from zero), previous no-drop implies t_i<=floor(αi). The additive intercept divided by the final multiplier is precisely Σ_i 2^t_i/3^(i+1), hence bounded by
(1/3)Σ_{i=0}^{j−1}2^(−{αi}).
This beats the crude j/3 without assuming any independence. Every consecutive block of 53 rotation points has sum <53·727/1000. Indeed as phase θ increases, the sum decreases between its discontinuities, so maximum occurs at θ=−jα mod1 for j=0,...,52. Each term at such a phase is exactly rational: for k=i−j>=0 it is 2^floor(log₂3^k)/3^k, for k<0 it is 3^(−k)/2^ceil(log₂3^(−k)). Integer powers certify them; round each term upward to 10^-12. The largest resulting sum is 38.521282118831 (<38.531), attained at j=52. Hence for j>=72057431991, the old Farey lower bound already proved by the source, the intercept/multiplier is <(243/1000)j (discard at most52 remaining terms and use their trivial 1/3 bound).

If first slope drop fails actual strict descent from x>=2^71 (the verified range used by the source), then
0<p/j−α<=243/(1000 x log 2).
Derive by x≤λ(x+intercept), log(1+t)≤t. This uses the old j lower bound only for failure, not for arbitrary short trajectories.

**New absolute source gate:** at x>=3,200,000,000,000,000,000,000, the smallest relaxed Farey denominator is 137528045312, numerator 217976794617, rather than the old j=72057431991/p=114208327604 obtained at that same source size using j/3. So no failure at first slope drop before shortcut time 217976794617 for this source range. This does NOT raise the global verified convergence range; it is conditional on encountering a first drop in the stated time.

Exact certificate for the new interval: neighboring fractions
103768467013/65470613321 < α < α+243/(1000*3200000000000000000000*log 2) < 114208327604/72057431991.
Their determinant is one; their mediant lies inside the relaxed interval. Bound log2 and log3 with the elementary atanh series as in the archive. The displayed strict comparisons can be reproduced by summing 200 terms and rounding downward on 10^90 grid; 401 grid units bound tail and rounding, since t<=1/2. Use lower endpoint l3/h2 and upper h3/l2+243/(1000*x*l2), where l/h denote rigorous log bounds. The source's previous neighbor pair [103768467013/65470613321,10439860591/6586818670] gives the old mediant. The 53-phase proof is exact independently of these log approximations.

At x=2^71 the refined interval still contains the old mediant; no false global improvement is claimed. The old first crossing remains the possible bottleneck for x between that range and the new gate. For the first denominator alone the refined x upper bound is below 3.2e21.

## Three roots
- Archive negative anchor -5 expanding packet: many legal rising blocks can be compressed; the new rotation ledger prices the additive term *before* the actual first crossing.
- S6144 rational prime masks: local modular constraints are not exact positive descent; the Farey gate is a real inequality on one actual path.
- S6151 balanced return denominator: equal-bit-count words can have differing exact carries; the most delayed odd positions furnish the universal upper envelope.
- [KPS S305 signed cap-3 first descent51](https://github.com/eliottcassidy2000/each-problem/commit/9754177e678cd250b413623fad1b837cc9083611) likewise retains the exact first-hit intercept. Different grammar, no transfer of its finite horizon to Collatz.

Open: forcing a slope drop at any finite time on every orbit, or eliminating the narrow first-mediant source interval with native-word constraints.
