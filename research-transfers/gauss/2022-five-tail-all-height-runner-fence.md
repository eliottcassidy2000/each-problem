# Transfer 2022 — five arbitrary exteriors, no height or shell assumption

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57337 (S576). The archived canonical nine-unit-spine audit at N=14 fixed the nine smallest units mod 27 and bounded four slack runners. The later canonical all-height solution remains accepted; the arbitrary lift problem is not assumed solved. Here a different structural subfamily uses an actual consecutive core, not a unit-shell abstraction.

For N runners including the stationary runner, put δ=1/N and M(V)=max_t min_{v∈V}||vt||. Work with actual positive, distinct integer speeds, not representatives. For current core, G is the open strict-good set in (0,1/2); reflection supplies the other half. If G contains an interval I of length L and R speeds remain, every nonstrict completion must cover I by their bad stripes. A speed w has bad mass on I at most 2δ L+2δ/w (split I into full periods and a fragment, or integrate the centered periodic indicator). Thus if the smallest remaining speed is m,

    L ≤ 2R L/N + 2R/(Nm), hence m ≤ 2R/((N−2R)L), provided 2R<N.

Choose the longest current component, enumerate m above the previous speed up to this inclusive cap, intersect with the exact strict-good stripes ((Nj+1)/(Nm),(Nj+N−1)/(Nm)), and recurse. Every skipped completion has a strict witness, independent of its subsequent heights. An empty G before the leaf must be retained as a dead partial board; it cannot be discarded. At a leaf an empty G proves M≤1/N, and an explicit witness at t=1/N proves equality when every speed is nonzero modulo N. No floating sampling, no assumed finite global height cutoff. The cap only bounds the *next* speed and changes at each node.

The exact rational endpoint computation uses integer pairs; on these runs all speeds ≤443, N≤24, and all cross products in the code are safely below 2^53 (the actual simultaneous bound is Nw≤6202 for the largest run). Floor/ceil bounds have integer numerators and denominators well inside the exact arithmetic range. To port to arbitrary N/heights, use unbounded integers.

At N=12,...,18, fix 1,...,N−6, and allow five arbitrary distinct larger integer speeds. Every nonstrict board is AP, except that N=14 additionally admits V* (replace 12 with 24). All survivors attain the floor at t=1/N. In particular the N14 proof now includes every board containing actual speeds 1,...,8, without upper-bound or modulo-27 constraints. No early dead partial core occurs.

```json
[
 {
  "N": 12,
  "r": 5,
  "nodes": [
   1,
   66,
   3798,
   66522,
   3201,
   139
  ],
  "leaves": [
   [
    7,
    8,
    9,
    10,
    11
   ]
  ],
  "early": [],
  "capmax": 206
 },
 {
  "N": 13,
  "r": 5,
  "nodes": [
   1,
   53,
   1861,
   8147,
   3955,
   249
  ],
  "leaves": [
   [
    8,
    9,
    10,
    11,
    12
   ]
  ],
  "early": [],
  "capmax": 114
 },
 {
  "N": 14,
  "r": 5,
  "nodes": [
   1,
   48,
   1184,
   4975,
   3324,
   426
  ],
  "leaves": [
   [
    9,
    10,
    11,
    12,
    13
   ],
   [
    9,
    10,
    11,
    13,
    24
   ]
  ],
  "early": [],
  "capmax": 87
 },
 {
  "N": 15,
  "r": 5,
  "nodes": [
   1,
   45,
   912,
   5047,
   4476,
   629
  ],
  "leaves": [
   [
    10,
    11,
    12,
    13,
    14
   ]
  ],
  "early": [],
  "capmax": 95
 },
 {
  "N": 16,
  "r": 5,
  "nodes": [
   1,
   43,
   749,
   3660,
   3157,
   338
  ],
  "leaves": [
   [
    11,
    12,
    13,
    14,
    15
   ]
  ],
  "early": [],
  "capmax": 77
 },
 {
  "N": 17,
  "r": 5,
  "nodes": [
   1,
   42,
   705,
   5030,
   6248,
   414
  ],
  "leaves": [
   [
    12,
    13,
    14,
    15,
    16
   ]
  ],
  "early": [],
  "capmax": 92
 },
 {
  "N": 18,
  "r": 5,
  "nodes": [
   1,
   42,
   693,
   4100,
   3923,
   366
  ],
  "leaves": [
   [
    13,
    14,
    15,
    16,
    17
   ]
  ],
  "early": [],
  "capmax": 86
 }
]
```

Replay is the integer-pair algorithm of transfer 2021 with r=5 (for each N=12,...,18); these node counts use the relaxed 2δ/w discrepancy, not its slightly sharper 2δ(1−2δ)/w version. This complements rather than replaces the unit-spine exchange problem: neither condition implies the other. It is an all-height classification of one restricted branch, not LRC14.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/d7a05bf5fee8923bb3fe1ae87ee5bd1f79cf725c — opus-2026-07-01-S11: RETRACT HYP-3782 (my q-range error, covering-min=14/183 STANDS, mac-mini-S74 caught it); + HYP-3790 task(a) p0/L_y TWO-REGIME synthesis (verified consec maximizes L_y=2633/7350; boolean-moment SDP loose w/o achievability=singular series; L_y spread->occupancy limit 0.049<<cap = mac-mini HYP-3786 equidistribution; sector route + far-element route CONVERGE, shared cutoff w*)
- https://github.com/eliottcassidy2000/math/commit/4436983e78fd4c4a22656e2c65938b2eea177712 — boxeph-2026-07-12-S22: checkpoint - reserve HYP-6295 (multi-killer stratum census + poisoned-ruler mechanism; the open frontier after single-killer closed by opus-S253/254 + kps cont.57 + mac-mini-S68)
- https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c — opus-2026-11-06-S84: close-out - session letter (THM-4890, THM-4891, HYP-9482; audit PASS WITH CORRECTIONS; MISTAKE-728, MISTAKE-730)
