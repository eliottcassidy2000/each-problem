# Linear tooth-coverage bound and all-height four-exterior AP census

This extends [the exact three-tail contact-graph census](https://github.com/eliottcassidy2000/each-problem/commit/dc18b5f08dffc4f6498ebb3f891485679e2e902a). Work at threshold delta=1/N; a bad tooth for speed w is [(j−delta)/w,(j+delta)/w]. The following measure bound avoids the exponential number-of-end-components bound.

For any interval I of length L and a single speed w, periodicity gives

    measure(I ∩ bad_w) <= 2 delta L + 2 delta(1−2 delta)/w.

To prove it, scale by w and split into floor(Lw) full periods and a remainder r in [0,1). Each full period contributes 2delta; the remainder contributes at most min(r,2delta). The maximal excess of that bound over the average 2delta r is 2delta(1−2delta). This is a sharp single-chain interval-discrepancy bound.

If k chains cover I, subadditivity gives, for N>2k,

    L <= [2delta(1−2delta)/(1−2k delta)] Σ_(i=1)^k 1/w_i
      <= 2k(N−2)/(N(N−2k) K),

where K=min speed. Thus the longest connected component of the union satisfies the same bound (finite because the bound applies to every covered subinterval). It does not presume that individual teeth are disjoint across chains. For k=1 it is the exact tooth diameter; for k=2,3 one can also use the earlier contact bounds 6/(NK),14/(NK), and for k=4,N>=16 the analogous 30/(NK) by induction. Taking the better bound is sound. In particular four chains have an all-height cutoff already at N=9; at N14 its coefficient is 16/(14K), rather than exponential 30/(14K).

## Exact recursion and finite classification

Core is 1..N−5, with four distinct ordered exterior speeds K_1>=N−4, K_2>K_1, K_3>K_2, K_4>K_3. Strictly safe set after each step is a finite union of positive-length intervals, restricted by reflection to [0,1/2]. Any final non-strict extension must cover every old safe interval. For a chosen remaining count k, use the longest current positive interval length L and the most favorable upper bound:

    K_next <= floor(2k(N−2)/(N(N−2k)L))

or the smaller contact bound where established. Recurse only through this finite range and report any earlier empty safe set as a distinct unbounded branch. No such dead partial branch occurred at N9..40.

All exact outputs (nodes by depth, maximum bounding/tested speeds, survivors):

```json
[
  {
    "N": 9,
    "nodes": [
      52,
      1629,
      213,
      32
    ],
    "maxs": [
      56,
      112,
      53,
      22
    ],
    "dead": [],
    "sur": [
      [
        5,
        6,
        7,
        8
      ]
    ]
  },
  {
    "N": 10,
    "nodes": [
      35,
      495,
      380,
      45
    ],
    "maxs": [
      40,
      60,
      46,
      26
    ],
    "dead": [],
    "sur": [
      [
        6,
        7,
        8,
        9
      ]
    ]
  },
  {
    "N": 11,
    "nodes": [
      30,
      240,
      166,
      25
    ],
    "maxs": [
      36,
      43,
      33,
      18
    ],
    "dead": [],
    "sur": [
      [
        7,
        8,
        9,
        10
      ]
    ]
  },
  {
    "N": 12,
    "nodes": [
      28,
      196,
      255,
      41
    ],
    "maxs": [
      35,
      39,
      36,
      21
    ],
    "dead": [],
    "sur": [
      [
        8,
        9,
        10,
        11
      ]
    ]
  },
  {
    "N": 13,
    "nodes": [
      27,
      187,
      290,
      50
    ],
    "maxs": [
      35,
      41,
      38,
      30
    ],
    "dead": [],
    "sur": [
      [
        9,
        10,
        11,
        12
      ]
    ]
  },
  {
    "N": 14,
    "nodes": [
      27,
      231,
      394,
      130
    ],
    "maxs": [
      36,
      49,
      54,
      35
    ],
    "dead": [],
    "sur": [
      [
        10,
        11,
        12,
        13
      ],
      [
        10,
        11,
        13,
        24
      ]
    ]
  },
  {
    "N": 15,
    "nodes": [
      27,
      211,
      382,
      105
    ],
    "maxs": [
      37,
      51,
      55,
      45
    ],
    "dead": [],
    "sur": [
      [
        11,
        12,
        13,
        14
      ]
    ]
  },
  {
    "N": 16,
    "nodes": [
      27,
      244,
      708,
      134
    ],
    "maxs": [
      38,
      56,
      67,
      35
    ],
    "dead": [],
    "sur": [
      [
        12,
        13,
        14,
        15
      ]
    ]
  },
  {
    "N": 17,
    "nodes": [
      28,
      231,
      538,
      86
    ],
    "maxs": [
      40,
      61,
      56,
      40
    ],
    "dead": [],
    "sur": [
      [
        13,
        14,
        15,
        16
      ]
    ]
  },
  {
    "N": 18,
    "nodes": [
      28,
      277,
      762,
      156
    ],
    "maxs": [
      41,
      66,
      55,
      42
    ],
    "dead": [],
    "sur": [
      [
        14,
        15,
        16,
        17
      ]
    ]
  },
  {
    "N": 19,
    "nodes": [
      29,
      263,
      822,
      130
    ],
    "maxs": [
      43,
      71,
      66,
      42
    ],
    "dead": [],
    "sur": [
      [
        15,
        16,
        17,
        18
      ]
    ]
  },
  {
    "N": 20,
    "nodes": [
      30,
      301,
      983,
      250
    ],
    "maxs": [
      45,
      75,
      61,
      65
    ],
    "dead": [],
    "sur": [
      [
        16,
        17,
        18,
        19
      ],
      [
        16,
        17,
        19,
        36
      ]
    ]
  },
  {
    "N": 21,
    "nodes": [
      30,
      297,
      961,
      364
    ],
    "maxs": [
      46,
      79,
      84,
      51
    ],
    "dead": [],
    "sur": [
      [
        17,
        18,
        19,
        20
      ]
    ]
  },
  {
    "N": 22,
    "nodes": [
      31,
      337,
      1506,
      389
    ],
    "maxs": [
      48,
      85,
      85,
      76
    ],
    "dead": [],
    "sur": [
      [
        18,
        19,
        20,
        21
      ]
    ]
  },
  {
    "N": 23,
    "nodes": [
      32,
      333,
      1202,
      248
    ],
    "maxs": [
      50,
      88,
      84,
      62
    ],
    "dead": [],
    "sur": [
      [
        19,
        20,
        21,
        22
      ]
    ]
  },
  {
    "N": 24,
    "nodes": [
      33,
      368,
      1597,
      526
    ],
    "maxs": [
      52,
      92,
      100,
      57
    ],
    "dead": [],
    "sur": [
      [
        20,
        21,
        22,
        23
      ]
    ]
  },
  {
    "N": 25,
    "nodes": [
      34,
      376,
      1682,
      357
    ],
    "maxs": [
      54,
      104,
      92,
      60
    ],
    "dead": [],
    "sur": [
      [
        21,
        22,
        23,
        24
      ]
    ]
  },
  {
    "N": 26,
    "nodes": [
      35,
      405,
      1854,
      579
    ],
    "maxs": [
      56,
      100,
      92,
      95
    ],
    "dead": [],
    "sur": [
      [
        22,
        23,
        24,
        25
      ],
      [
        22,
        23,
        25,
        48
      ]
    ]
  },
  {
    "N": 27,
    "nodes": [
      35,
      408,
      1816,
      747
    ],
    "maxs": [
      57,
      107,
      108,
      79
    ],
    "dead": [],
    "sur": [
      [
        23,
        24,
        25,
        26
      ]
    ]
  },
  {
    "N": 28,
    "nodes": [
      36,
      440,
      2454,
      931
    ],
    "maxs": [
      59,
      108,
      114,
      71
    ],
    "dead": [],
    "sur": [
      [
        24,
        25,
        26,
        27
      ]
    ]
  },
  {
    "N": 29,
    "nodes": [
      37,
      447,
      2104,
      547
    ],
    "maxs": [
      61,
      116,
      108,
      85
    ],
    "dead": [],
    "sur": [
      [
        25,
        26,
        27,
        28
      ]
    ]
  },
  {
    "N": 30,
    "nodes": [
      38,
      477,
      2472,
      841
    ],
    "maxs": [
      63,
      116,
      113,
      75
    ],
    "dead": [],
    "sur": [
      [
        26,
        27,
        28,
        29
      ]
    ]
  },
  {
    "N": 31,
    "nodes": [
      39,
      500,
      2949,
      845
    ],
    "maxs": [
      65,
      138,
      116,
      78
    ],
    "dead": [],
    "sur": [
      [
        27,
        28,
        29,
        30
      ]
    ]
  },
  {
    "N": 32,
    "nodes": [
      40,
      518,
      2862,
      1220
    ],
    "maxs": [
      67,
      124,
      123,
      161
    ],
    "dead": [],
    "sur": [
      [
        28,
        29,
        30,
        31
      ],
      [
        28,
        29,
        31,
        60
      ],
      [
        28,
        29,
        31,
        90
      ]
    ]
  },
  {
    "N": 33,
    "nodes": [
      41,
      529,
      2864,
      1429
    ],
    "maxs": [
      69,
      134,
      132,
      139
    ],
    "dead": [],
    "sur": [
      [
        29,
        30,
        31,
        32
      ],
      [
        29,
        31,
        32,
        60
      ]
    ]
  },
  {
    "N": 34,
    "nodes": [
      42,
      560,
      3752,
      3446
    ],
    "maxs": [
      71,
      132,
      171,
      104
    ],
    "dead": [],
    "sur": [
      [
        30,
        31,
        32,
        33
      ]
    ]
  },
  {
    "N": 35,
    "nodes": [
      43,
      573,
      3235,
      968
    ],
    "maxs": [
      73,
      143,
      132,
      108
    ],
    "dead": [],
    "sur": [
      [
        31,
        32,
        33,
        34
      ]
    ]
  },
  {
    "N": 36,
    "nodes": [
      44,
      600,
      3599,
      1514
    ],
    "maxs": [
      75,
      140,
      143,
      93
    ],
    "dead": [],
    "sur": [
      [
        32,
        33,
        34,
        35
      ]
    ]
  },
  {
    "N": 37,
    "nodes": [
      45,
      638,
      4538,
      1691
    ],
    "maxs": [
      77,
      172,
      144,
      96
    ],
    "dead": [],
    "sur": [
      [
        33,
        34,
        35,
        36
      ]
    ]
  },
  {
    "N": 38,
    "nodes": [
      46,
      644,
      4060,
      1861
    ],
    "maxs": [
      79,
      148,
      153,
      155
    ],
    "dead": [],
    "sur": [
      [
        34,
        35,
        36,
        37
      ],
      [
        34,
        35,
        37,
        72
      ]
    ]
  },
  {
    "N": 39,
    "nodes": [
      47,
      663,
      4170,
      2086
    ],
    "maxs": [
      81,
      161,
      156,
      135
    ],
    "dead": [],
    "sur": [
      [
        35,
        36,
        37,
        38
      ]
    ]
  },
  {
    "N": 40,
    "nodes": [
      48,
      689,
      4934,
      3006
    ],
    "maxs": [
      83,
      156,
      163,
      137
    ],
    "dead": [],
    "sur": [
      [
        36,
        37,
        38,
        39
      ]
    ]
  }
]
```

Totals: 1,144 / 14,307 / 60,504 / 24,779 tested branches, 100,734 combined. There are exactly 39 surviving non-strict boards in these 32 orders. The 32 arithmetic progressions and seven single-hole windings are the whole survivor set. Non-AP survivors occur at N14,20,26,32 (two),33,38. Since no speed in any survivor is divisible by N, t=1/N gives a matching floor witness; the survivor is tight, not below the floor.

Replay pseudocode, with interval endpoints stored as integer numerator-denominator pairs and comparisons by cross-multiplication:

```
intersect(G,w):
  H=[]
  for (a,b) in G:
    for j in floor(w*a) .. floor(w*b):
      l=max(a,(N*j+1)/(N*w)); r=min(b,(N*j+N-1)/(N*w))
      if l<r: H.append((l,r))
  return H
C(k,N) = 2*k*(N-2)/(N*(N-2*k))
if k is 2 or 3 (or k=4 and N>=16):
  C=min(C,2*(2^k-1)/N)
visit(G,chosen,k):
  K=last(chosen)+1, or N-4 if chosen empty
  for w in K..min_{(l,r) in G} floor(C(k,N)/(r-l)):
    H=intersect(G,w)
    if H empty: report survivor if k=1, otherwise dead partial
    else if k>1: visit(H,chosen+[w],k-1)
```

Use exact rational floors for independent replay. In this range all denominator-product and cutoff cross-multiplications fit exactly in 53-bit integers and the integer quotients are well clear of floating rounding ambiguity. The maximum tested exterior speed is at most 172. This proves the restricted four-exterior AP-core class in the given finite orders at *all heights*. It does not prove arbitrary four missing names, a symbolic classification at every N, or unrestricted LRC.
