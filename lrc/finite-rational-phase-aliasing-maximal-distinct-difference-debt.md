# Finite rational phase observations cannot upper-bound distinct difference debt

The [restricted distinct-difference floor theorem](https://github.com/eliottcassidy2000/each-problem/commit/66b591b223ebd416f74c0cc33e554254fe11ed71) proves that a primitive covering family of 13 speeds with at most 19 positive distinct differences, including the difference set from zero, has clearance >=1/13. A hypothetical bad family therefore needs at least seven distinct differences outside the speed set. Can phase observations force this debt to be small? The following aliasing obstruction specifies what a global argument must add.

## The exact local no-go

Let V=(v_1,...,v_r) be distinct positive integer speeds including v_1=1, and let T be any finite set of rational test times. Let Q be a multiple of all denominators in T and of every integer modulus required by any covering condition. For every choice of integer lifts
```
v'_i=v_i+Q k_i,
```
the entire named phase vector at every t in T is identical, since Q k_i t is an integer. In particular all named half-turn arcs, threshold flags, nearest phase endpoint labels, differences of phases, and their phase-only statistics at these times are identical. All divisibility flags for the covered moduli are identical. Keep v'_1=1 so primitivity is unchanged.

Choose the other lifts successively so v'_i>2 max_{j<i} v'_j. Including zero, this makes every positive difference distinct: the new differences v'_i-v'_j are mutually distinct, and the smallest new one exceeds the preceding maximum positive difference. Thus the set {0} union {v'_i} has exactly binom(r+1,2) distinct positive differences, the maximum possible. Its missing-difference debt relative to V' is binom(r,2).

One may impose a compact largest/second-largest ratio <13 as well: after the initial lift choose each new speed in (2H,3H+Q) with H the previous maximum, using the first congruent representative above 2H. By making the first lifted speed large and keeping the common Q fixed, the final ratio is <3 (or any prescribed constant >2 eventually). This does not bound total height.

## Explicit near-extremal local contact at the archived 169 wall

Take V={1,...,12,182}, which covers every 2..14 because 13 and 14 divide 182 and the other divisors occur among 1..12. It is primitive. At t0=14/183 all first twelve phases are 14,28,...,168 divided by 183 and the final phase is 169/183. Thus the minimum clearance at t0 is exactly 14/183<1/13. The active phases 14/183 and 169/183 have opposite slopes: speed1 near the lower wall, speed182 near the upper. Their minimum gives a strict **local** maximum at t0, since moving slightly to either side decreases one active clearance. The remaining phases have strict slack.

Set Q=183*lcm(2,...,14) (or any common multiple). Keep speed1 fixed and independently lift every other speed as above. Every resulting family has the same covering flags, the same named phase configuration, the same active endpoint labels and slope signs, and the same strict local maximum value at t0. Yet the full positive difference set has 91 values and 78 missing differences, instead of a near-progression difference set. The compact top ratio can be kept <3 despite this maximal debt.

Therefore even exact near-extremal local phase values and named straddle signs, together with primitive covering and a compact top ratio, cannot imply a small distinct integer difference set. The argument also applies to any prescribed finite set of rational phase probes and their endpoint labels, after enlarging Q. It does not preserve exact physical derivative magnitudes, which already encode the speeds; nor does it preserve every real time or the global maximum clearance. The lifted sets are **not asserted to be global counterexamples**.

This distinguishes finite phase-only observations from the all-time condition M(V)<1/13. A successful inverse-additive proof must use a global physical constraint that kills independent congruence lifts, for example a sufficiently strong height bound, relations among exact slope magnitudes, or an all-time interval coverage argument. The existing seven-missing-difference theorem remains a necessary condition; no upper bound on its debt follows from one local resonance wall, even after adding finitely many rational phase-only checks.

Archive connection: [the compact-gap phase observer](https://github.com/eliottcassidy2000/each-problem/commit/723ee3aefc01e5c3d33f9d1accb139b3cc4ae44c) showed genuine safety flags lose a shuffle; here the lost information is an independent integer lift, not a phase ordering. The [S87 missing-difference analysis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4676-L4680) identifies the relevant local resonance but already treats the global inverse-additive step as open. Nothing here settles the compact-covering floor or general LRC.
