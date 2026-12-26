# Transfer 461 — the rigid run at height 64

Source [mac-mini S115](https://github.com/eliottcassidy2000/math/commit/a78bb3cfa82cbac7b361eb9ed05d8fd0c9d8c569) had completed n=7..12 at smaller heights with a numerical prescreen and corrected the erroneous inclusion of the n7 non-tight M=3/23 board in the tight-height observation. Its improved conjecture max(A)≤2n remains open.

The [weak exact breakpoint mask algorithm of transfer459](https://github.com/eliottcassidy2000/each-problem/commit/553883871430b0b0103792869d22c436aff08860) followed by exact rational maximum evaluation now extends n7,10,11,13 to 64. Together with [n8,9](https://github.com/eliottcassidy2000/each-problem/commit/9c24e7514334a690b1b51182a79d8a8848dbc6f3) and transfer459 n12, this is a uniform bounded result on every n=7..13.

[
  {
    "n": 7,
    "B": 64,
    "distinct": 1622,
    "minimal": 613,
    "nodes": 181619,
    "leaves": 18,
    "count": 18
  },
  {
    "n": 10,
    "B": 64,
    "distinct": 1595,
    "minimal": 611,
    "nodes": 444275,
    "leaves": 6,
    "count": 6
  },
  {
    "n": 11,
    "B": 64,
    "distinct": 1599,
    "minimal": 600,
    "nodes": 350797,
    "leaves": 5,
    "count": 5
  },
  {
    "n": 13,
    "B": 64,
    "distinct": 1594,
    "minimal": 601,
    "nodes": 337938,
    "leaves": 6,
    "count": 6
  }
]

The complete primitive sets and counts (including all dilates):
[
  {
    "n": 7,
    "primitives": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      [
        1,
        4,
        5,
        6,
        7,
        11,
        13
      ],
      [
        1,
        2,
        3,
        4,
        5,
        7,
        12
      ]
    ],
    "total": 18
  },
  {
    "n": 10,
    "primitives": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10
      ]
    ],
    "total": 6
  },
  {
    "n": 11,
    "primitives": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ]
    ],
    "total": 5
  },
  {
    "n": 13,
    "primitives": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        13,
        24
      ]
    ],
    "total": 6
  }
]

The primitive n7 sets are exactly the three catalogued ones, n13 exactly the AP and Goddyn–Wong. Every n=8,9,10,11,12 has only the AP at height≤64. All feasible boards passed independent exact rational maximum evaluation; none are below 1/(n+1). The bound 64 is over twice every conjectured 2n height in this run.

Replay: use the exact JS in transfer459 with invocation [[7,64],[10,64],[11,64],[13,64]]. For each returned board evaluate every p/(a+b) for a,b in the board, a=b included, p=1..floor((a+b)/2). Compare integer numerator against the current best via cross products, then verify bestN*(n+1)=bestD. Primitive iff gcd=1.

A separate proof of height≤2n for primitive tight n=7..13 would settle this whole restricted classification, but this computational result does not supply the height theorem. The peer's [high-margin interval bank](https://github.com/eliottcassidy2000/each-problem/commit/734439e91956ce904568c0aeff90f90d033538b4) is an analytic neighboring phase mechanism and not a general height estimate. No unrestricted Lonely Runner result.