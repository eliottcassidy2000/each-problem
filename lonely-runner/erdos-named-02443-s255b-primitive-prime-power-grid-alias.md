# S255b: exact composite and primitive prime-power witness aliases

Source [S255b corrected CRT bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44310). The preceding [S255](https://github.com/eliottcassidy2000/each-problem/commit/adeeb15fa11ee98d990f7f96cdd1ddeee5ee837f) normalized core P={1,...,11,13} has actual strict safe half-circle gaps G=((15/182,13/154),(29/70,41/98)). This pass distinguishes full denominator-grid witnesses from exact reduced denominators, an actual dyadic lift obstruction. No uniform witness bound in N is claimed.

## Exact classifications

1. For **every integer q>2520**, no strict witness j/q (not necessarily reduced) for P∪{N} iff N≡0,±12,±24 mod q. Last additional alias q=2520, N≡±36. This extends S36's prime-grid classification to all composite denominators.
2. For **every odd prime power q>3125**, no strict witness of EXACT denominator q iff N≡0,±12,±24 mod q. Last extra alias 5^5=3125 with N≡±36.
3. For **every dyadic q≥2048**, no exact-denominator strict witness iff N≡0,±12,±24 OR q/2±6,q/2±18,q/2±30 mod q. Last extra aliases q=1024, folded residues36,470 (=q/2−42).
4. At dyadic q≥4096, the latter six half-shifted aliases are precisely the extra cases that have witnesses on the full q-grid but none at reduced denominator q. Each has a witness already at exact denominator q/2: reducing them modulo q/2 yields ±6,±18,±30, none of the q/2 bad residues. Thus this is exactly a one-level dyadic lift loss, not a complete covering obstruction.

## Proof via trapped consecutive residues

Write D=70070, G endpoint integer pairs (5775,5915),(29029,29315) divided by D. The longer gap length1/245 serves as an anchor. A failed q-grid means every eligible j in this interval has the centered residue r_j of Nj mod q in [-q/14,q/14]. For a full consecutive interval of integers, adjacent differences equal a single centered k≡N mod q, |k|≤q/7. First and last span >q/245−2, so |k|≤q/[7(q/245−2)]<70 for q>2520. Thus any large full-grid alias must be in the bounded signed menu.

For odd prime power q large (q>5040 suffices), the eligible j are all except multiples of p. In the longer gap there are adjacent eligible integers, and successive eligible gaps are 1 or 2. A step1 identifies k with |k|≤q/7; a step2 difference congruent to 2k must equal 2k since |2k|≤2q/7 and |r_{j+2}−r_j|≤q/7. Span between the first and last eligible j is >q/245−4, so |k|≤q/[7(q/245−4)]<70. This is independent of the prime-power depth.

For dyadic q>5040, eligible j are exactly the odd ones. On the anchor the step2 residue difference is the same centered residue of 2N mod q; it is even, say 2k. Hence N≡k+λq/2 with λ=0 or1, and the same span bound forces |k|<70. On odd j this becomes exactly phase k j/q+λ/2. Reflection allows k≥0. The half-shift condition cannot be erased by tracking N only modulo q/2.

### Finite continuous menu and exact replay
For each k=1..70, λ=0,1, intersect the actual G gaps with the safe strips
 ((14j+1−7λ)/(14k),(14j+13−7λ)/(14k)).
The integer common denominator is 14kD. The maximum width is zero for λ0 exactly k=12,24 (k0 also fails); for λ1 exactly k=6,18,30 (k0 gives every G point safe). Among nonzero widths, the minimum is1/2520 (λ0 at k36) or1/1470 (λ1 at k42). Thus full grids q>2520 meet every positive interval in the menu; reduced prime-power grids q>5040 also meet every such interval, since maximum spacing of eligible j is ≤2/q. These computations include all relevant signed k and prove the infinite tails.

Check q=1..2520 for full grids and all prime powers q≤5040 for reduced grids. For every q obtain all j strictly between q a/D and q b/D in each component. On reduced prime powers discard j divisible by p. Test all folded residues 0≤N≤floor(q/2) via integer inequality 14 min(Nj mod q, q−Nj mod q)>q. This is a strict test, so endpoints never masquerade as open witnesses. Counts: 1590120 full-grid cases and 815224 reduced-grid cases at 717 prime powers. The last exceptional rows are q2520, odd q3125, dyadic1024. For the latter q≥2048 theorem, the two finite q=2048,4096 pass; q≥8192 is covered by the tail proof.

```json
{
  "continuous": [
    {
      "lambda": 0,
      "bad": [
        0,
        12,
        24
      ],
      "worst": {
        "k": 36,
        "inv": 2520,
        "best": 14014
      }
    },
    {
      "lambda": 1,
      "bad": [
        6,
        18,
        30
      ],
      "worst": {
        "k": 42,
        "inv": 1470,
        "best": 28028
      }
    }
  ],
  "lastOdd": {
    "p": 5,
    "q": 3125,
    "extra": [
      36
    ],
    "bad": [
      0,
      12,
      24,
      36
    ],
    "grid": 15
  },
  "lastDyadic": {
    "p": 2,
    "q": 1024,
    "extra": [
      36,
      470
    ],
    "bad": [
      0,
      12,
      24,
      36,
      470,
      482,
      494,
      506
    ],
    "grid": 3
  },
  "dyadic": [
    {
      "p": 2,
      "q": 2,
      "extra": [],
      "bad": [
        0,
        1
      ],
      "grid": 0
    },
    {
      "p": 2,
      "q": 4,
      "extra": [
        1,
        2
      ],
      "bad": [
        0,
        1,
        2
      ],
      "grid": 0
    },
    {
      "p": 2,
      "q": 8,
      "extra": [
        1,
        3
      ],
      "bad": [
        0,
        1,
        2,
        3,
        4
      ],
      "grid": 0
    },
    {
      "p": 2,
      "q": 16,
      "extra": [
        1,
        3,
        5,
        7
      ],
      "bad": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      "grid": 0
    },
    {
      "p": 2,
      "q": 32,
      "extra": [
        1,
        3,
        4,
        5,
        6,
        7,
        9,
        11,
        13,
        15,
        16
      ],
      "bad": [
        0,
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
        13,
        14,
        15,
        16
      ],
      "grid": 0
    },
    {
      "p": 2,
      "q": 64,
      "extra": [
        1,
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
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        25,
        27,
        28,
        29,
        30,
        31,
        32
      ],
      "bad": [
        0,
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
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32
      ],
      "grid": 0
    },
    {
      "p": 2,
      "q": 128,
      "extra": [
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
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        35,
        36,
        37,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        47,
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        59,
        60,
        61,
        62,
        63,
        64
      ],
      "bad": [
        0,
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
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        35,
        36,
        37,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        46,
        47,
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        60,
        61,
        62,
        63,
        64
      ],
      "grid": 0
    },
    {
      "p": 2,
      "q": 256,
      "extra": [
        19,
        31,
        36,
        43,
        48,
        55,
        67,
        74,
        79,
        86,
        91,
        103,
        115
      ],
      "bad": [
        0,
        12,
        19,
        24,
        31,
        36,
        43,
        48,
        55,
        67,
        74,
        79,
        86,
        91,
        98,
        103,
        110,
        115,
        122
      ],
      "grid": 1
    },
    {
      "p": 2,
      "q": 512,
      "extra": [
        36,
        48,
        60,
        72,
        84,
        96,
        108,
        154,
        166,
        178,
        190,
        202,
        214
      ],
      "bad": [
        0,
        12,
        24,
        36,
        48,
        60,
        72,
        84,
        96,
        108,
        154,
        166,
        178,
        190,
        202,
        214,
        226,
        238,
        250
      ],
      "grid": 2
    },
    {
      "p": 2,
      "q": 1024,
      "extra": [
        36,
        470
      ],
      "bad": [
        0,
        12,
        24,
        36,
        470,
        482,
        494,
        506
      ],
      "grid": 3
    },
    {
      "p": 2,
      "q": 2048,
      "extra": [],
      "bad": [
        0,
        12,
        24,
        994,
        1006,
        1018
      ],
      "grid": 6
    },
    {
      "p": 2,
      "q": 4096,
      "extra": [],
      "bad": [
        0,
        12,
        24,
        2018,
        2030,
        2042
      ],
      "grid": 13
    }
  ],
  "fullGridLast": [
    {
      "q": 2286,
      "extra": [
        36
      ],
      "J": 13
    },
    {
      "q": 2298,
      "extra": [
        36
      ],
      "J": 13
    },
    {
      "q": 2310,
      "extra": [
        36
      ],
      "J": 13
    },
    {
      "q": 2315,
      "extra": [
        36
      ],
      "J": 14
    },
    {
      "q": 2327,
      "extra": [
        36
      ],
      "J": 14
    },
    {
      "q": 2339,
      "extra": [
        36
      ],
      "J": 14
    },
    {
      "q": 2356,
      "extra": [
        36
      ],
      "J": 13
    },
    {
      "q": 2368,
      "extra": [
        36
      ],
      "J": 13
    },
    {
      "q": 2380,
      "extra": [
        36
      ],
      "J": 13
    },
    {
      "q": 2397,
      "extra": [
        36
      ],
      "J": 14
    },
    {
      "q": 2409,
      "extra": [
        36
      ],
      "J": 14
    },
    {
      "q": 2438,
      "extra": [
        36
      ],
      "J": 14
    },
    {
      "q": 2450,
      "extra": [
        36
      ],
      "J": 14
    },
    {
      "q": 2479,
      "extra": [
        36
      ],
      "J": 15
    },
    {
      "q": 2520,
      "extra": [
        36
      ],
      "J": 15
    }
  ]
}
```

At k36 the only half-circle strict interval is (29/70,209/504), length1/2520, so q2520 really has both ends on the grid and no interior point. At q3125 there is an interior grid point but its numerator is divisible by5. This can also be checked from endpoints directly: 3125·29/70=1294.642..., 3125·209/504=1295.88..., so the unique grid numerator1295 is nonprimitive. The two exceptional depths are thus distinct arithmetic failures, not a counting artifact.

Historical bridges: S36 phase-constrained exact prime covering; [S250 named rational window](https://github.com/eliottcassidy2000/each-problem/commit/17013b38042f82e0e33c1666c05f8deafa3c8a4d); [S38 equivariance obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md) (a lost local two-torsion label matters). The checkerboard obstruction in the current return-fiber discussion is the analogous information loss: marginal phase mod q/2 cannot recover the missing signed lift λ, although the full-grid continuous window is unchanged. This is a certified one-core arithmetic chart for the S255b gluing ledger, not global LRC14.
