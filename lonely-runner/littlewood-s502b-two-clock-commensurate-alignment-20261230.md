# S502b: exact two-clock boundary alignment at every commensurate scale

Source [S502b overlay code](https://github.com/eliottcassidy2000/math/blob/426ebe3dbb9d775060c7b2ff4ed8efc1bc449900/04-computation/lrc_tournament_clock_overlay_s502.py), [HYP-1967](https://github.com/eliottcassidy2000/math/blob/426ebe3dbb9d775060c7b2ff4ed8efc1bc449900/05-knowledge/hypotheses/HYP-1967-lrc-two-clock-corridor.md). The finite audit found boundary alignment ratios 3/7 at n=14 and 3/11 at n=18. The invariant holds at **every scale with n|2d**. Here is a general core theorem explaining it, including the exact exception when every core speed is odd.

## Setup

Fix n≥3, threshold 1/n, nonempty finite distinct positive integer core speeds Q (usually |Q|=n−2). Let B be the set of all t∈R/Z such that ||qt||≥1/n for every q∈Q and equality holds for at least one. Let C⊆B be the subset on a core half-turn wall: 2(q−q')t integral for a distinct pair q,q' from Q∪{0}. At integer scale d≥2 append unit speed, making the speed set {1}∪dQ, plus the observer 0 for the half-turn clock. Let B_d denote its lonely boundary set and C_d the subset on any physical half-turn wall. These are distinct time sets, not a multiset of owners.

**Theorem.** If n divides 2d, put L=d(1−2/n), a nonnegative integer, and let e=2 if 2d/n is odd and every q∈Q is odd, and e=0 otherwise. Then
```
|B_d| = L |B| + e,
|C_d| = L |C| + e.
```
In particular if Q has an even speed, the alignment ratio is exactly |C|/|B| whenever the denominator is nonzero, on the entire commensurate ladder. No approximation, dyadic-only assumption, or extrapolation from three rows is needed.

## Proof

A physical core boundary is t=(k+u)/d for u∈B and integer k, with anchor safety 1/n≤t≤1−1/n. Its allowed k's satisfy
```
d/n−u ≤ k ≤ d(1−1/n)−u.
```
The interval has integer length L. Its endpoints are not integers: d/n is either an integer or a half-integer and u can be neither 0 nor 1/2. Indeed u=0 cannot be safe, and at u=1/2 every core distance is 0 or 1/2, neither equal to 1/n with n≥3. Thus exactly L integers occur for every u. Distinct u give disjoint lifts.

A core-core half-turn wall at such a lift is exactly the condition 2(q−q')u∈Z, independent of k. A *mixed* wall involving the unit-speed runner would have 2(dq−1)t∈Z for q∈Q∪{0}. Multiply this condition by d, using dt=k+u: necessarily 2(dq−1)u∈Z. But any u∈B can be written (nj±1)/(nq₀); its reduced denominator is divisible by n because the numerator is coprime to n. Thus n|2(dq−1), impossible since n|2d and n≥3. So no mixed wall occurs on any of these lifted core boundaries. They contribute exactly L|C| aligned events.

The only remaining physical boundaries are the two anchor points t=1/n,1−1/n. Their core phases dt mod1 are 0 if 2d/n is even (unsafe), and 1/2 otherwise. The latter is safe precisely when all q are odd, and then no core endpoint is active. Each of the two extra anchor points is on a core half-turn wall since 2dqt is integral. That proves the exact correction e.

## Archived hard rows, completely enumerated core boundary deck

For n=14, Q={1,...,13}\{6}, the core boundary phases below 1/2 are
```
1/14, 29/182, 9/56, 29/168, 27/154, 3/14, 5/14
```
and their reflections 1−u. Of them, precisely 1/14,3/14,5/14 and their reflections align with a half-turn core wall. Hence |B|=14, |C|=6 and d=7j gives exactly 84j boundaries and 36j alignments for every positive j.

For n=18, Q={1,...,17}\{8}, the core phases below 1/2 are
```
1/18, 37/306, 35/288, 37/288, 7/54, 5/18, 73/198,
107/288, 109/288, 89/234, 7/18
```
and their reflections. Precisely 1/18,5/18,7/18 and reflections align. Thus |B|=22, |C|=6 and d=9j gives 176j boundary events and 48j alignments. This recovers the two recorded ratios 3/7 and 3/11 for all commensurate scales, not only the dyadic ladders.

To reproduce a core deck exactly, enumerate t=(nk+1)/(nq) and (nk+n−1)/(nq), 0≤k<q, q∈Q, reduce by gcd and deduplicate. For a reduced fraction a/b test each q by n min(qa mod b,b−(qa mod b))≥b. For alignment check every distinct pair of core speeds including 0 by b|2(q−q')a. Reusing this same direct endpoint enumeration after appending unit and scaling the core verified the general formula in 570 cases: n=3..12, Q formed by deleting one speed from 1..n−1 and its all-odd/all-even variants, and six consecutive multiples of n/gcd(n,2). Every comparison used exact integer arithmetic. Separate scans at the hard rows through d≤2,000 yielded no exceptions, consistent with the theorem.

## A general exact period for noncommensurate scales

For arbitrary d≥2 the core lift count at u is max(0,floor(d(1−1/n)−u)−ceil(d/n−u)+1). Pure core alignment remains independent of d. For nonaligned u, mixed walls require 2t≡2q u mod1 for q∈Q∪{0}, leaving at most two circular times per q; retain those in [1/n,1−1/n] which also satisfy dt≡u mod1. Deduplicate the rational time list before counting. Anchor-only points are handled separately and depend on d mod n. Thus if P is any common multiple of n and twice the reduced denominators of all u∈B, the mixed-candidate counts and anchor-only counts repeat under d→d+P. The core lift count increases by P(1−2/n) at each u. Both resulting physical counts are affine-periodic with that period, even outside commensurate scales, and their ratio tends to |C|/|B| as d→∞ if |B|>0. This is a bounded exceptional-wall correction, not a proof that every speed set has a safe point.

## Connections

- [S481 exact skip-ladder debt](https://github.com/eliottcassidy2000/each-problem/commit/bf6ec1548a66eed1fce7810a57d1e422ba93df6a): the old scalar debt and the clock alignment have different invariants; the latter is exactly linear on these scales.
- [S493 fan-masked signed bridge period](https://github.com/eliottcassidy2000/each-problem/commit/ead1e56b8cc285f87f411429f2d91958cbba07bb): period-based corrections similarly separate a normalized footprint from its raw size.
- [S500 unmarked homometric walls](https://github.com/eliottcassidy2000/each-problem/commit/7b06b021f2ed36892084f8416f1530ea3a4ce80c): the marked boundary denominator is essential; total wall counts do not give alignment.
- [S22 complete skip-penultimate maximizing-time deck](https://github.com/eliottcassidy2000/each-problem/commit/0a3768c1caf18de078a56e49776f257023ed0637) supplies exact core phases for a separate family, so the same overlay compilation can be applied without reconstructing a giant physical clock.

This resolves the precise HYP-1967 commensurate boundary-alignment claim, not the stronger corridor-vector prediction or unrestricted Lonely Runner conjecture.
