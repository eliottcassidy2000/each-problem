# Sharp four-step all-radix fence in the small-prime degree-seven arc bank

[Archive exact small-primary inventory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md). Extend the [degree-five two-step fence](https://github.com/eliottcassidy2000/each-problem/commit/5a00bc460f7d1727c7ff520ce3d5e670f1c03509) to the full restricted S7 bank supported on 2,3,5,7 (not the unclassified larger-prime sectors).

**Theorem.** For every integer b and every anchored f of degree ≤7 in this restricted small-primary bank, the first four multiplied phases bf,b²f,b³f,b⁴f lie in the arc iff every subsequent phase does. Four is sharp. Every surviving scalar orbit has preperiod at most 2 and period dividing 2; b⁴=b² modulo the exact additive order of f.

Proof is a finite primary certificate plus an exact global transfer. Reconstruct the four exact primary lists (counts 173,145,483,97) by the archived circular difference enumeration at caps 256,243,25,49 and period 4,9,5,7 respectively. For each centered word divide its denominator and all numerators by their gcd to get exact order n; for every b mod n, iterate t=1 mod n, t←bt mod n. Check all values v via 25 min(vt mod n,−vt mod n)≤3n. Stop at first violation or repeated t. Exact counts:
```
prime  phases  pairs     stable   fixed  period2  max preperiod  latest first failure
2       173    34113       741     569     172          2                4
3       145    12817       505     361     144          2                4
5       483    12051      1447     965     482          1                2
7        97     4705       289     193      96          1                1
```
63,686 primary phase/residue pairs, no sampling. In the combined bank the periods of the input coordinate j in distinct primary parts are coprime. By CRT one can isolate every primary part with all others at their anchored zero value. Thus if a combined phase stays in the arc for four steps, each part does as well. The primary certificate gives local periodicity from step two with period dividing two. Equality of actual phases then holds globally from step two; no counting of the Cartesian product of multiplier residues is needed. In particular any joint width failure, even with all parts locally viable, must already occur by step three. This is an exact composition proof; checking primaries alone without initial joint checks would not suffice.

Sharpness: at p=2 take four-cycle (0,-5,0,-5)/128, b=54; at p=3 take (0,-8,8) mod 81 repeated, b=40. Both first fail at step four. They are pure-primary members of S7 by the archived finite difference criterion. The four-step budget is therefore not just a convenient cutoff. No pi-specific approximation supply follows.

Replay recipe is exactly the archived primary generators, followed by the single finite t loop above. Iterate all words including zero (n=1), all b=0..n−1, and record first repeat index and length or failing index. No external numerical approximation used.

Three archive lenses: [intrinsic guard-debt period-four carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2), [ramified Farey six-four fold](https://github.com/eliottcassidy2000/math/commit/0bb64ab884a40dc672b8cd0874f7d5b81fe228b6), [ramified golden Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2). Kaczynski's [two correlated samples](https://github.com/eliottcassidy2000/each-problem/commit/9043ce28a9d23f0f08c40619745b7295375f5064) similarly exploits shared denominator information; the four-step budget here comes from a complete small-prime finite state bank, not a bound on all rational approximants.
