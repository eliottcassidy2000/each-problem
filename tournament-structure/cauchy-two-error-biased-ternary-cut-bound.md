# Bias improves the two-error genuine ternary cut theorem

Follow-up to Hadamard's genuine-center O(log k) bound and Euler's support-specific uniform constant 13.286 (Dec 28, 2026). N nonroot vertices, k=binom(N,2) free edge bits; the primary reads are systematic. Each redundant query reads mod-two parity of edges with one end L and one R, with all other vertices centered. Here is an independent improvement to the sufficient leading coefficient for two-error correction.

**Theorem.** For all sufficiently large N there is a bank of ceil(12.364 ln N) redundant genuine ternary queries whose joint systematic/redundant binary read has minimum distance at least five. The query distribution is independent per vertex with probabilities (P(L),P(C),P(R))=(731,538,731)/2000; root fixed centered. This is an existence result with a polynomial-time conditional-expectation construction for fixed two-error budget, not the optimal coefficient.

For a nonzero difference graph G with at most four edges, let v count its nonisolated vertices. Define polynomial coefficients a_j as number of ternary assignments with j centers and odd L–R crossing parity. Its detection probability is p_G=Σ a_j (538/2000)^j(731/2000)^(v−j). Enumerate all simple graphs with 1..4 edges and no isolated vertices on 2..8 sites. Up to identical (v,|E|,a_j) records there are 19; the complete record is below. Exact integer comparisons show
```
1−p_G < (9223/10000)^v
```
for every record. The tightest type in this particular biased bound is four disjoint edges, followed by a triangle. For the matching p_G=(1−(1−2·2(731/2000)^2)^4)/2; for the triangle it is exactly 6(731/2000)^2(538/2000). The balanced uniform method misses this adjustable tradeoff.

A difference with s≤4 data bits must be detected at least 5−s times to guarantee distance ≥5. With r independent rows failure probability is bounded by Σ_{j=0}^{4−s} binom(r,j)(1−p_G)^(r−j) ≤ 5(r+1)^4 (9223/10000)^(v(r−4)). Summing over all O(N^v) placements of each finite type tends to zero for r=ceil(12.364 ln N): indeed 12.364 times the first four positive terms of −log(1−0.0777)=Σ_{j≥1}0.0777^j/j already exceeds one. Hence a distance-five bank exists. The same proof with conditional expectation yields a deterministic finite search choosing colors one site/row at a time to keep the expected count of bad difference graphs below one. For each support graph one can compute its conditional detection probability by enumeration on at most eight sites for the currently partial row, and a binomial tail for future rows; there are polynomially many support graphs for this fixed error budget.

A root-only center does not work even for arbitrarily many extra queries: a free-edge triangle is invisible to all ordinary bipartition cuts, so the systematic distance is three. A square is also invisible. The improvement above is therefore genuinely bought by a variable center and a nonuniform phase distribution. The usual binary Hamming bound still requires redundancy ~4 log₂ N at leading order, so no optimality claim.

## Exact records and replay

```
[
  {
    "v": 8,
    "s": 4,
    "a": [
      128,
      512,
      896,
      896,
      432,
      96,
      8,
      0,
      0
    ],
    "numerator": "121982621067875594575482752",
    "denominator": "256000000000000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        2,
        3
      ],
      [
        4,
        5
      ],
      [
        6,
        7
      ]
    ]
  },
  {
    "v": 3,
    "s": 3,
    "a": [
      0,
      6,
      0,
      0
    ],
    "numerator": "1724917308",
    "denominator": "8000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        2
      ]
    ]
  },
  {
    "v": 4,
    "s": 4,
    "a": [
      0,
      16,
      8,
      0,
      0
    ],
    "numerator": "4599779488000",
    "denominator": "16000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        3
      ],
      [
        2,
        3
      ]
    ]
  },
  {
    "v": 7,
    "s": 4,
    "a": [
      64,
      224,
      336,
      248,
      76,
      8,
      0,
      0
    ],
    "numerator": "59533224733473812543296",
    "denominator": "128000000000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        3,
        4
      ],
      [
        5,
        6
      ]
    ]
  },
  {
    "v": 5,
    "s": 4,
    "a": [
      16,
      32,
      24,
      8,
      0,
      0
    ],
    "numerator": "11634758406901584",
    "denominator": "32000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ]
  },
  {
    "v": 5,
    "s": 4,
    "a": [
      16,
      24,
      36,
      8,
      0,
      0
    ],
    "numerator": "11762531081519248",
    "denominator": "32000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        2
      ],
      [
        3,
        4
      ]
    ]
  },
  {
    "v": 6,
    "s": 4,
    "a": [
      32,
      96,
      104,
      52,
      8,
      0,
      0
    ],
    "numerator": "27779761092693283808",
    "denominator": "64000000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        4,
        5
      ]
    ]
  },
  {
    "v": 6,
    "s": 4,
    "a": [
      32,
      96,
      112,
      56,
      8,
      0,
      0
    ],
    "numerator": "28684257131434115808",
    "denominator": "64000000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        3,
        4
      ],
      [
        3,
        5
      ]
    ]
  },
  {
    "v": 6,
    "s": 3,
    "a": [
      32,
      96,
      120,
      48,
      6,
      0,
      0
    ],
    "numerator": "28769289657801212192",
    "denominator": "64000000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        2,
        3
      ],
      [
        4,
        5
      ]
    ]
  },
  {
    "v": 6,
    "s": 4,
    "a": [
      32,
      96,
      120,
      56,
      8,
      0,
      0
    ],
    "numerator": "29345443735753664000",
    "denominator": "64000000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        3
      ],
      [
        4,
        5
      ]
    ]
  },
  {
    "v": 5,
    "s": 3,
    "a": [
      16,
      40,
      32,
      6,
      0,
      0
    ],
    "numerator": "13601803507370416",
    "denominator": "32000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        3,
        4
      ]
    ]
  },
  {
    "v": 4,
    "s": 3,
    "a": [
      8,
      12,
      6,
      0,
      0
    ],
    "numerator": "5734168042568",
    "denominator": "16000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ]
  },
  {
    "v": 5,
    "s": 4,
    "a": [
      16,
      40,
      32,
      8,
      0,
      0
    ],
    "numerator": "13768225829136000",
    "denominator": "32000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        1,
        4
      ]
    ]
  },
  {
    "v": 5,
    "s": 4,
    "a": [
      16,
      40,
      36,
      8,
      0,
      0
    ],
    "numerator": "14220473848506416",
    "denominator": "32000000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        3
      ],
      [
        2,
        4
      ]
    ]
  },
  {
    "v": 4,
    "s": 4,
    "a": [
      8,
      12,
      8,
      0,
      0
    ],
    "numerator": "6043503213136",
    "denominator": "16000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        1,
        2
      ]
    ]
  },
  {
    "v": 4,
    "s": 2,
    "a": [
      8,
      16,
      4,
      0,
      0
    ],
    "numerator": "6265442573432",
    "denominator": "16000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        2,
        3
      ]
    ]
  },
  {
    "v": 4,
    "s": 3,
    "a": [
      8,
      16,
      6,
      0,
      0
    ],
    "numerator": "6574777744000",
    "denominator": "16000000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        3
      ]
    ]
  },
  {
    "v": 3,
    "s": 2,
    "a": [
      4,
      4,
      0,
      0
    ],
    "numerator": "2712416436",
    "denominator": "8000000000",
    "example": [
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ]
  },
  {
    "v": 2,
    "s": 1,
    "a": [
      2,
      0,
      0
    ],
    "numerator": "1068722",
    "denominator": "4000000",
    "example": [
      [
        0,
        1
      ]
    ]
  }
]
```

Enumerate all subsets of size 1..4 of edges of K_v for v=2..8; reject isolated vertices. For every ternary assignment tally a_j by number of centers and XOR of L–R edge incidences. For each unique record put d=2000^v, p=Σ a_j 538^j731^(v−j). The integer certificate is (d−p)10000^v < d9223^v. All 19 checks pass. No reliance on approximate optimization for the displayed constant.

The result concerns error correction in the trusted binary deck setting; no conclusion follows for the Hamilton spectrum, factorization, or actual error statistics.
