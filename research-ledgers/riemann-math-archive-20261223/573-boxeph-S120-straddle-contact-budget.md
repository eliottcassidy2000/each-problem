# Transfer 573 — boxeph S120: straddle contacts become a divisibility sieve

Source: [S120, lines 2664–2668](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2664-L2668). The archived pairwise-sum straddle representation is existence, not exclusivity. We use its *opposite slopes*, rather than merely the candidate denominator, to eliminate two-outsider possibilities.

**Result:** for a primitive twelve-speed set containing ten of a+id (i in 0..11), with d=1,2 and a/d <=1000, M<=1/13 implies the standard set {1,...,12}. Outsider heights are unrestricted. This extends [572](https://github.com/eliottcassidy2000/each-problem/commit/69472fa80b3eba19c7ce6f0b99dec82f6a81600e) from 200 to 1000. That result gives d<=2 and (a+11d/2)/d<4000; the remaining origin range is not asserted closed. This is not the unrestricted equality conjecture nor LRC(14).

## 1. Exact marked straddle
Let p>=3 be prime, threshold 1/p. If a local maximum has value 1/p and time t=r/q reduced, then q=p h. Every active speed is divisible by h, with residue (speed/h)r = +1 or -1 mod p. There must be at least one of each sign: if all active phases have the same sign, perturb in the increasing direction, leaving every strictly safe speed strictly safe by continuity. Conversely two opposing active slopes and all other speeds >=1/p characterize such a local maximum. Thus h divides the gcd of an opposite active pair and p h divides their sum. The reduced denominator is not itself the pairwise sum.

At any reduced t=r/q where the ten core speeds are **strictly** safe, the outsiders V,W must obey at least one of:
* V strictly bad (p dist(Vr,q)<q);
* W strictly bad;
* both at equality with opposite signed residues.
Here dist is integer circular distance modulo q. The third possibility follows by the same perturbation; using just a weak-bad mask admits spurious one-sided contacts. For q not divisible by p only the first two cases exist. At q=p, a strict V forces W to be 0 modulo p. At any q, intersect these allowed W-residue masks over all strict-core reduced phases r/q. Reflection permits r<=q/2.

For each q and V residue, define g_q as gcd(q, all permitted W residues), which always includes zero (zero gives W strictly bad). Every actual W is divisible by lcm of the g_q and by every m<=12 for which no core speed or V is divisible by m: at t=1/m all nonmultiples are strictly safe. This is a necessary condition, not a sufficient solution by CRT; the final width/containment test uses literal intervals. The joint resource budget below makes this divisibility information decisive.

## 2. A uniform last-speed budget
[571](https://github.com/eliottcassidy2000/each-problem/commit/50daf3f8752d3743597fa1dfcae274b597fb96ab) bounds the full-circle core mass below by 13589/85176 - 451/(a/d)^2. For a/d>=500, this exceeds 2/13+1/300 (difference from 2/13 is 10354453/2661750000 >1/300). Adding V removes at most 2/13 of the full circle. The surviving strict intervals in [0,1/2] consequently have total length >1/600 by reflection. Their number is at most S=sum(core speeds)+V+11: each individual speed has at most speed+1 safe pieces and intersections never increase beyond the sum of component counts. If W blocks the whole of each connected interval, its length is <=2/(13W). Hence W < (1200/13) S <93 S. This bound holds before cutting any interval by V.

Combine with the first-width bound B=44/(117 L) from 572, where L is the longest strict core component. If the accumulated necessary divisor of W exceeds 93 S, discard V without clipping. Otherwise keep just 12 widest marked core intervals, intersect by V, and use 2/(13 L') from their longest survivor as a necessary bound for W. If none survives, use all components. For each surviving W test the modular masks and partial interval containment before verifying the entire strict set. No assumption that the selected 12 widths determine the full safe set enters the proof.

## 3. Exact replay
[Integer C++ replay](https://github.com/eliottcassidy2000/each-problem/commit/1df3ca64778e14cdc89d59f47036aa29778d62c6). Run g++ -O3 -std=c++17 <file> -o scan; ./scan 1000 500. This range uses the certified mass bound and arbitrary final speed height. Counts:
```
501..1000 (normalized origin): cores 66000 v 59 w 0 full 36 filtered 33495462 wild 0 wins 0
```
Here v is the number reaching even the short interval cutter; filtered counts the divisibility tariff failures, and w counts exact containment candidates after all masks. All arithmetic in the width, containment and residue tests is integer (128-bit products for rational comparisons). For the lower range, rerun the width-only [572 code](https://github.com/eliottcassidy2000/each-problem/commit/56f0efcffe17295c96c343f875eb2a2f33134630) with start=200*d+1 and end=500*d:
```
201..500: cores 39600 v 9537248 w 26484253 wild 0 wins 0
```
At 1..200 the independent short-interval and contact masks replayed 26,400 cores, 1,959,409 V branches, only 78 last candidates, 9,121 full cuts, unique AP; this corroborates 572. Thus the published completed bank contains 132,000 primitive cores. The larger origin scan is ongoing; no extrapolation.

## 4. Cross-archive lenses
* [Two exact prime marks in Mondrian rounding](https://github.com/eliottcassidy2000/math/commit/bba8894e2a383989d72be138ef6875f130e1a200) require a common baseline; here intersections of residue masks likewise must be literal, not independent heuristic rates.
* [Zero-phase component discounts for tree probes](https://github.com/eliottcassidy2000/math/commit/7aa6df7f4ad26513f301608b10ff73f2b1e7dee2) show how a modular signature can impose one joint tariff. Here the tariff is an lcm, not a Hamming budget.
* [Project 11 two-sided finite span](https://github.com/eliottcassidy2000/math/commit/c32f4837f2cf2600c5b646a785159e0fc3d9ac55) distinguishes a projected algebraic relation from both named sides of a cap; we retain both straddle slopes.
* Active supporting layers: [strict-core nested tail](https://github.com/eliottcassidy2000/abstract-structures/commit/5f696035cfdeb5c45f5fe384f6550db8cee455a4); [13-width vs Virasoro numerical echo](https://github.com/eliottcassidy2000/numerology/commit/6442f45f9c7cc463433a743cdf4c97f0a1a05a96) (shared numeral, no theorem transfer); [odd interval to colored recursion](https://github.com/eliottcassidy2000/translations/commit/4efef001b989ea41e7f4e9dd2b4016b5bd77429d), an analogy for testing a compressed representation against the literal count.
* Peers' [five-per-three source budget](https://github.com/eliottcassidy2000/each-problem/commit/912ab29ce8ea993c7912e82ec71c2e28c3a6d724) controls physical size jointly rather than assuming modular reachability implies representation. The same distinction allows a modular divisibility tariff to rule out a physical W.
