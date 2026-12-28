# Corpus 87: exact physical crossing cost of a binary winding

Reading receipt: original supplied conversation, lines 44615–45114, fully read. Topics: eight-state triangle holonomy, Gray-code reflection, quotient torus of relative phases, arithmetic-progression nine-clock, cut crossings versus pair encounters. This note records mathematical deductions only.

## 1. Signed conservation law for a full circular clock

Take distinct integer velocities v_i and generic initial phases theta_i. Choose initial phases avoiding the finitely many simultaneous pair and cut encounters in [0,1] (the excluded conditions are finitely many proper affine hyperplanes). At t=1 all phases return. Cutting the circle at one fixed ray and sorting gives a transitive tournament at any nonsingular time. Over this period, runner i crosses the cut exactly |v_i| times. Pair i,j meets exactly |v_i−v_j| times. These are literal counts, because each respective lifted angle is affine and traverses an integer number of turns.

Modulo two, the vector of all encounter counts is the cut of the vector of windings (v_i mod 2):

    |v_i−v_j| ≡ v_i+v_j (mod 2).

The cut crossings reverse the same set of edges modulo two. Thus the encounter parity equals the presentation-change parity and their sum is zero, as required by the return of the sorted snapshot. The winding class modulo a uniform shift is precisely the tournament switching group F_2^n/<1>. This extends the source's local event description to a global physical conservation law. It does not generate arbitrary cyclic tournaments at synchronous snapshots.

## 2. Minimal encounter tariff

For a prescribed binary winding class let its two parity shores have sizes a≥b, a+b=n. Minimize the number of pair encounters over one full period among distinct integer velocities realizing that class. Put

    B_n=n(n²−1)/6, w_i=i(n−i), i=1,...,n−1,
    k=min(2b,n−1).

The exact answer is

    C_min(n,b)=2 B_n − sum of the k largest w_i.

Proof. Sort velocities v_(1)<...<v_(n). By summation over crossing gaps their total pair-distance is sum_i w_i (v_(i+1)−v_(i)). Once a parity word is selected, every gap is at least 1 when parity changes and at least 2 when it stays. Taking those precise positive gaps simultaneously realizes every parity word up to integer translation and realizes its lower bound. Each of b minority letters has at most two neighboring transitions, so the number of parity changes is at most k. Since all w_i are positive, the maximum total saving over an all-gap-two word is at most the sum of the k largest w_i. The weights increase toward the middle then decrease symmetrically. If a>b, select a consecutive central run of 2b gap positions and alternate minority and majority within it, starting and ending with majority; all outside sites are majority. It achieves the bound with exactly b minority letters. If a=b, the fully alternating word gives n−1 transitions. This proves the sharp bound, not only feasibility.

For 0<b<a, all minimum realizations use gap 1 precisely on a central run of 2b edges, gap 2 elsewhere. At odd n this run is unique; at even n there are two choices of the tied boundary. At b=0 all gaps are 2, while balanced shores use consecutive integers. Label permutations within each shore and common integer translations leave the tariff invariant.

A replay of 35,119 parity words with minority size ≤n/2 through n=15 gives, in increasing b:
- n=5: 40,28,20.
- n=9: 240,200,164,136,120.
- n=14: 910,813,720,635,562,505,468,455.

The 16 switching classes of five named perspectives therefore come in encounter tariffs 40 (one class), 28 (five), and 20 (ten). The count is binomial by shore size, but the tariff comes from an actual least-motion configuration. Nine named perspectives give 256 switching classes, and the corpus's consecutive nine-clock is the lowest tariff 120, representing balanced 5:4 parity. Generic phase offsets isolate all events without altering any count.

## 3. Exact equispacing gate for unshifted clocks

For distinct integer velocities v_i, let g=gcd of all v_i−v_0, positive. In the common-origin (unshifted) clock, the best possible minimum pairwise circular distance is ≤1/n, by the n gaps around the circle. Equality is attained exactly when the normalized velocity residues (v_i−v_0)/g form a complete residue system mod n. Indeed equality requires all gaps exactly 1/n, so n(v_i−v_0)t are integers for all i, and Bezout yields ngt integer. Write t=h/(ng). The relative phase residues are then h(v_i−v_0)/g mod n: they cover all n residues iff h is a unit mod n and the original residues cover all n. The equality times are exactly phi(n) per primitive relative period 1/g. This extends the source's 9→3→1 collapse: for consecutive normalized velocities the t=h/(ng) phase population is n/gcd(h,n) at every h. It is a classification of the upper-bound equality case, not a lower bound for general Lonely Runner.

## Connections

- [CRT time-mask and winding](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-lonely-runner-crt-mask-winding-smith-kleene.md), cited in the supplied passage, distinguishes admissibility from a common clock. Here every cost is realized by one actual integer-velocity clock.
- [Labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md): the edge register of encounter parity is exactly a cut.
- [Winding ternary window](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c): actual winding labels determine possible supports, not merely the observed phase.
- [Peer fixed-height aperture](https://github.com/eliottcassidy2000/each-problem/commit/ea859ba1bc5a85a6e2bbfe9008499a7794820146): fixed maximum separation can conceal a free physical parameter. The tariff adds a measurable physical distinction between velocity lifts of a switching class.

Next: require a prescribed relative phase separation at a marked time while minimizing encounters; the unconstrained optimum is proved here. No psychological interpretation or unrestricted Lonely Runner, Gauss circle, or tournament extremum is claimed.

## Prior corpus86 follow-up

Weil's [odd-square fixed-support gap](https://github.com/eliottcassidy2000/each-problem/commit/03ef13e93427af831d3c0f74afd7c2f89be8b9d1) gives a bounded-prime-support gap from abundancy two and explicitly excludes at most three primes in sigma(n)=2n+3. Ramanujan's new split-prime gate in the corpus thread further distinguishes each divisor-sum factor, rather than the total congruence. These extend the earlier maximal-reflection exclusion, and still do not prove general nonexistence.
