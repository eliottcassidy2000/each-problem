# Transfer 1702 — All-scale residue correction for the ladder gap-debt product

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59869. Transfer 1701 resolves the exact gap and exposed endpoint ledger when n|2d for V={1} ∪ d(AP minus i). The remaining scale classes admit a simple periodic clipping law, including the archive's n16 two plateaus.

Let C_i,W_i,L_i,B_i be the closed core safe set, positive width, maximum component length and boundary count from transfers 1700–1701. Extend C_i periodically to the real line. For 0≤r<n define the fixed finite interval
I_r=[r/n, r−r/n].
Let W_r be the measure of C_i(periodic)∩I_r, and E_r the number of its component boundary points, counting isolated points once. At r=0 both vanish, since 0 is not safe.

Write d=qn+r, d≥2. Multiplication by d and translation by integer q turns the anchor's admissible t range into [r/n,q(n−2)+r−r/n]. Its length differs from |I_r| by exactly q(n−2) periods and the two right endpoints have the same periodic phase. Because C_i is a finite union of intervals and isolated points and 0 is outside every period, extending this range by an integer period adds exactly W_i measure and B_i component boundary points. For the boundary count this can also be checked by counting intrinsic boundary points in the open interval and adding the two clipped endpoints if safe. Thus
safe_measure = [q(n−2)W_i+W_r]/d,
exposed_endpoints = q(n−2)B_i+E_r.
For d≥n a whole C_i component fits inside an uncut period (n−2≥3), giving max_gap=L_i/d. Therefore for all d≥n the normalized gap-debt product is exactly
(n−2)L_i B_i + L_i·[nE_r−r(n−2)B_i]/d.
The first term is the old scale-invariant plateau and the correction is an exact rational residue-class constant divided by d. For d<n compute max gap by direct finite clipping, not an asymptotic extrapolation.

## Exact residue tables
Computed the rational interval union from Farey owner pieces plus isolated a/n equality points. Clip against I_r, count endpoints once per connected component (isolated component contributes once), and sum exact lengths. Rows list E_r, W_r, max clipped component L_r (before division by d), and correction numerator nE_r−r(n−2)B_i:
[
  {
    "n": 14,
    "i": 6,
    "C": [
      [
        [
          1,
          14
        ],
        [
          1,
          14
        ]
      ],
      [
        [
          29,
          182
        ],
        [
          9,
          56
        ]
      ],
      [
        [
          29,
          168
        ],
        [
          27,
          154
        ]
      ],
      [
        [
          3,
          14
        ],
        [
          3,
          14
        ]
      ],
      [
        [
          5,
          14
        ],
        [
          5,
          14
        ]
      ],
      [
        [
          9,
          14
        ],
        [
          9,
          14
        ]
      ],
      [
        [
          11,
          14
        ],
        [
          11,
          14
        ]
      ],
      [
        [
          127,
          154
        ],
        [
          139,
          168
        ]
      ],
      [
        [
          47,
          56
        ],
        [
          153,
          182
        ]
      ],
      [
        [
          13,
          14
        ],
        [
          13,
          14
        ]
      ]
    ],
    "B": 14,
    "R": [
      {
        "r": 0,
        "E": 0,
        "W": [
          0,
          1
        ],
        "L": [
          0,
          1
        ],
        "correction": 0
      },
      {
        "r": 1,
        "E": 14,
        "W": [
          7,
          858
        ],
        "L": [
          5,
          1848
        ],
        "correction": 28
      },
      {
        "r": 2,
        "E": 26,
        "W": [
          7,
          429
        ],
        "L": [
          5,
          1848
        ],
        "correction": 28
      },
      {
        "r": 3,
        "E": 32,
        "W": [
          7,
          429
        ],
        "L": [
          5,
          1848
        ],
        "correction": -56
      },
      {
        "r": 4,
        "E": 44,
        "W": [
          7,
          286
        ],
        "L": [
          5,
          1848
        ],
        "correction": -56
      },
      {
        "r": 5,
        "E": 58,
        "W": [
          14,
          429
        ],
        "L": [
          5,
          1848
        ],
        "correction": -28
      },
      {
        "r": 6,
        "E": 70,
        "W": [
          35,
          858
        ],
        "L": [
          5,
          1848
        ],
        "correction": -28
      },
      {
        "r": 7,
        "E": 84,
        "W": [
          7,
          143
        ],
        "L": [
          5,
          1848
        ],
        "correction": 0
      },
      {
        "r": 8,
        "E": 98,
        "W": [
          49,
          858
        ],
        "L": [
          5,
          1848
        ],
        "correction": 28
      },
      {
        "r": 9,
        "E": 112,
        "W": [
          28,
          429
        ],
        "L": [
          5,
          1848
        ],
        "correction": 56
      },
      {
        "r": 10,
        "E": 124,
        "W": [
          21,
          286
        ],
        "L": [
          5,
          1848
        ],
        "correction": 56
      },
      {
        "r": 11,
        "E": 138,
        "W": [
          35,
          429
        ],
        "L": [
          5,
          1848
        ],
        "correction": 84
      },
      {
        "r": 12,
        "E": 142,
        "W": [
          35,
          429
        ],
        "L": [
          5,
          1848
        ],
        "correction": -28
      },
      {
        "r": 13,
        "E": 156,
        "W": [
          7,
          78
        ],
        "L": [
          5,
          1848
        ],
        "correction": 0
      }
    ]
  },
  {
    "n": 15,
    "i": 6,
    "C": [
      [
        [
          1,
          15
        ],
        [
          1,
          15
        ]
      ],
      [
        [
          2,
          15
        ],
        [
          2,
          15
        ]
      ],
      [
        [
          31,
          195
        ],
        [
          29,
          180
        ]
      ],
      [
        [
          31,
          180
        ],
        [
          29,
          165
        ]
      ],
      [
        [
          4,
          15
        ],
        [
          4,
          15
        ]
      ],
      [
        [
          7,
          15
        ],
        [
          7,
          15
        ]
      ],
      [
        [
          8,
          15
        ],
        [
          8,
          15
        ]
      ],
      [
        [
          11,
          15
        ],
        [
          11,
          15
        ]
      ],
      [
        [
          136,
          165
        ],
        [
          149,
          180
        ]
      ],
      [
        [
          151,
          180
        ],
        [
          164,
          195
        ]
      ],
      [
        [
          13,
          15
        ],
        [
          13,
          15
        ]
      ],
      [
        [
          14,
          15
        ],
        [
          14,
          15
        ]
      ]
    ],
    "B": 16,
    "R": [
      {
        "r": 0,
        "E": 0,
        "W": [
          0,
          1
        ],
        "L": [
          0,
          1
        ],
        "correction": 0
      },
      {
        "r": 1,
        "E": 16,
        "W": [
          73,
          6435
        ],
        "L": [
          7,
          1980
        ],
        "correction": 32
      },
      {
        "r": 2,
        "E": 30,
        "W": [
          146,
          6435
        ],
        "L": [
          7,
          1980
        ],
        "correction": 34
      },
      {
        "r": 3,
        "E": 36,
        "W": [
          146,
          6435
        ],
        "L": [
          7,
          1980
        ],
        "correction": -84
      },
      {
        "r": 4,
        "E": 52,
        "W": [
          73,
          2145
        ],
        "L": [
          7,
          1980
        ],
        "correction": -52
      },
      {
        "r": 5,
        "E": 66,
        "W": [
          292,
          6435
        ],
        "L": [
          7,
          1980
        ],
        "correction": -50
      },
      {
        "r": 6,
        "E": 82,
        "W": [
          73,
          1287
        ],
        "L": [
          7,
          1980
        ],
        "correction": -18
      },
      {
        "r": 7,
        "E": 98,
        "W": [
          146,
          2145
        ],
        "L": [
          7,
          1980
        ],
        "correction": 14
      },
      {
        "r": 8,
        "E": 112,
        "W": [
          511,
          6435
        ],
        "L": [
          7,
          1980
        ],
        "correction": 16
      },
      {
        "r": 9,
        "E": 126,
        "W": [
          584,
          6435
        ],
        "L": [
          7,
          1980
        ],
        "correction": 18
      },
      {
        "r": 10,
        "E": 142,
        "W": [
          73,
          715
        ],
        "L": [
          7,
          1980
        ],
        "correction": 50
      },
      {
        "r": 11,
        "E": 158,
        "W": [
          146,
          1287
        ],
        "L": [
          7,
          1980
        ],
        "correction": 82
      },
      {
        "r": 12,
        "E": 172,
        "W": [
          73,
          585
        ],
        "L": [
          7,
          1980
        ],
        "correction": 84
      },
      {
        "r": 13,
        "E": 180,
        "W": [
          73,
          585
        ],
        "L": [
          7,
          1980
        ],
        "correction": -4
      },
      {
        "r": 14,
        "E": 194,
        "W": [
          292,
          2145
        ],
        "L": [
          7,
          1980
        ],
        "correction": -2
      }
    ]
  },
  {
    "n": 16,
    "i": 14,
    "C": [
      [
        [
          1,
          16
        ],
        [
          1,
          16
        ]
      ],
      [
        [
          17,
          240
        ],
        [
          15,
          208
        ]
      ],
      [
        [
          3,
          16
        ],
        [
          3,
          16
        ]
      ],
      [
        [
          17,
          80
        ],
        [
          31,
          144
        ]
      ],
      [
        [
          5,
          16
        ],
        [
          5,
          16
        ]
      ],
      [
        [
          17,
          48
        ],
        [
          63,
          176
        ]
      ],
      [
        [
          7,
          16
        ],
        [
          7,
          16
        ]
      ],
      [
        [
          9,
          16
        ],
        [
          9,
          16
        ]
      ],
      [
        [
          113,
          176
        ],
        [
          31,
          48
        ]
      ],
      [
        [
          11,
          16
        ],
        [
          11,
          16
        ]
      ],
      [
        [
          113,
          144
        ],
        [
          63,
          80
        ]
      ],
      [
        [
          13,
          16
        ],
        [
          13,
          16
        ]
      ],
      [
        [
          193,
          208
        ],
        [
          223,
          240
        ]
      ],
      [
        [
          15,
          16
        ],
        [
          15,
          16
        ]
      ]
    ],
    "B": 20,
    "R": [
      {
        "r": 0,
        "E": 0,
        "W": [
          0,
          1
        ],
        "L": [
          0,
          1
        ],
        "correction": 0
      },
      {
        "r": 1,
        "E": 20,
        "W": [
          101,
          6435
        ],
        "L": [
          1,
          264
        ],
        "correction": 40
      },
      {
        "r": 2,
        "E": 34,
        "W": [
          371,
          12870
        ],
        "L": [
          1,
          264
        ],
        "correction": -16
      },
      {
        "r": 3,
        "E": 54,
        "W": [
          191,
          4290
        ],
        "L": [
          1,
          264
        ],
        "correction": 24
      },
      {
        "r": 4,
        "E": 68,
        "W": [
          469,
          8580
        ],
        "L": [
          1,
          264
        ],
        "correction": -32
      },
      {
        "r": 5,
        "E": 88,
        "W": [
          1811,
          25740
        ],
        "L": [
          1,
          264
        ],
        "correction": 8
      },
      {
        "r": 6,
        "E": 102,
        "W": [
          101,
          1287
        ],
        "L": [
          1,
          264
        ],
        "correction": -48
      },
      {
        "r": 7,
        "E": 122,
        "W": [
          202,
          2145
        ],
        "L": [
          1,
          264
        ],
        "correction": -8
      },
      {
        "r": 8,
        "E": 140,
        "W": [
          707,
          6435
        ],
        "L": [
          1,
          264
        ],
        "correction": 0
      },
      {
        "r": 9,
        "E": 160,
        "W": [
          808,
          6435
        ],
        "L": [
          1,
          264
        ],
        "correction": 40
      },
      {
        "r": 10,
        "E": 178,
        "W": [
          101,
          715
        ],
        "L": [
          1,
          264
        ],
        "correction": 48
      },
      {
        "r": 11,
        "E": 194,
        "W": [
          769,
          5148
        ],
        "L": [
          1,
          264
        ],
        "correction": 24
      },
      {
        "r": 12,
        "E": 212,
        "W": [
          4249,
          25740
        ],
        "L": [
          1,
          264
        ],
        "correction": 32
      },
      {
        "r": 13,
        "E": 228,
        "W": [
          41,
          234
        ],
        "L": [
          1,
          264
        ],
        "correction": 8
      },
      {
        "r": 14,
        "E": 246,
        "W": [
          21,
          110
        ],
        "L": [
          1,
          264
        ],
        "correction": 16
      },
      {
        "r": 15,
        "E": 262,
        "W": [
          101,
          495
        ],
        "L": [
          1,
          264
        ],
        "correction": -8
      }
    ]
  },
  {
    "n": 16,
    "i": 6,
    "C": [
      [
        [
          1,
          16
        ],
        [
          1,
          16
        ]
      ],
      [
        [
          33,
          208
        ],
        [
          31,
          192
        ]
      ],
      [
        [
          11,
          64
        ],
        [
          31,
          176
        ]
      ],
      [
        [
          3,
          16
        ],
        [
          3,
          16
        ]
      ],
      [
        [
          5,
          16
        ],
        [
          5,
          16
        ]
      ],
      [
        [
          7,
          16
        ],
        [
          7,
          16
        ]
      ],
      [
        [
          9,
          16
        ],
        [
          9,
          16
        ]
      ],
      [
        [
          11,
          16
        ],
        [
          11,
          16
        ]
      ],
      [
        [
          13,
          16
        ],
        [
          13,
          16
        ]
      ],
      [
        [
          145,
          176
        ],
        [
          53,
          64
        ]
      ],
      [
        [
          161,
          192
        ],
        [
          175,
          208
        ]
      ],
      [
        [
          15,
          16
        ],
        [
          15,
          16
        ]
      ]
    ],
    "B": 16,
    "R": [
      {
        "r": 0,
        "E": 0,
        "W": [
          0,
          1
        ],
        "L": [
          0,
          1
        ],
        "correction": 0
      },
      {
        "r": 1,
        "E": 16,
        "W": [
          97,
          6864
        ],
        "L": [
          3,
          704
        ],
        "correction": 32
      },
      {
        "r": 2,
        "E": 30,
        "W": [
          97,
          3432
        ],
        "L": [
          3,
          704
        ],
        "correction": 32
      },
      {
        "r": 3,
        "E": 38,
        "W": [
          97,
          3432
        ],
        "L": [
          3,
          704
        ],
        "correction": -64
      },
      {
        "r": 4,
        "E": 52,
        "W": [
          97,
          2288
        ],
        "L": [
          3,
          704
        ],
        "correction": -64
      },
      {
        "r": 5,
        "E": 68,
        "W": [
          97,
          1716
        ],
        "L": [
          3,
          704
        ],
        "correction": -32
      },
      {
        "r": 6,
        "E": 82,
        "W": [
          485,
          6864
        ],
        "L": [
          3,
          704
        ],
        "correction": -32
      },
      {
        "r": 7,
        "E": 98,
        "W": [
          97,
          1144
        ],
        "L": [
          3,
          704
        ],
        "correction": 0
      },
      {
        "r": 8,
        "E": 112,
        "W": [
          679,
          6864
        ],
        "L": [
          3,
          704
        ],
        "correction": 0
      },
      {
        "r": 9,
        "E": 128,
        "W": [
          97,
          858
        ],
        "L": [
          3,
          704
        ],
        "correction": 32
      },
      {
        "r": 10,
        "E": 142,
        "W": [
          291,
          2288
        ],
        "L": [
          3,
          704
        ],
        "correction": 32
      },
      {
        "r": 11,
        "E": 158,
        "W": [
          485,
          3432
        ],
        "L": [
          3,
          704
        ],
        "correction": 64
      },
      {
        "r": 12,
        "E": 172,
        "W": [
          97,
          624
        ],
        "L": [
          3,
          704
        ],
        "correction": 64
      },
      {
        "r": 13,
        "E": 188,
        "W": [
          97,
          572
        ],
        "L": [
          3,
          704
        ],
        "correction": 96
      },
      {
        "r": 14,
        "E": 194,
        "W": [
          97,
          572
        ],
        "L": [
          3,
          704
        ],
        "correction": -32
      },
      {
        "r": 15,
        "E": 210,
        "W": [
          97,
          528
        ],
        "L": [
          3,
          704
        ],
        "correction": 0
      }
    ]
  }
]

At n16,i14 and r=2, E=34, r=4 E=68, r=8 E=140; the recorded small-d debt jump is a literal clipping residue effect. The d≥n formula uses L_i=1/264, with correction sign given by the table; it does not assume the optimum deletion i remains fixed across d. For n14,i6, r=0 and7 have zero correction, recovering exactly 5/11.

This closes the all-height single-deletion quotient-ladder family without saying anything about arbitrary speed repairs. In particular the positive core safe measure persists; the asymptotic tiny component width alone does not make a counterexample. The archive's proposed positive product obstruction is not established for other architectures.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b — kind-pasteur-2026-06-14-S2: LRC PZ route improved by diagnosis - THM-504 (|T|=3 correction conditionally convergent: signed converges ~0.205/0.95, absolute diverges log; almost-Sidon = absolute-convergence boundary; within-level sqrt-cancellation RULED OUT via half-period positivity s(t)>0 for |t|<=6; real cancellation is cross-support alternation, redirect to Abel summation + Polya-Vinogradov). HYP-2510 refuted/2511/2512; reflection. Builds on THM-501/503
- https://github.com/eliottcassidy2000/math/commit/8c3967b4b3a552c7f0110d69efc7c747bde7dedd — mac-mini-2026-07-06-S18: session log + memory (equicontinuity synthesis)
- https://github.com/eliottcassidy2000/math/commit/1e0972affaca5b18d7310773aea41c11e282d2d8 — opus-2026-05-27-S7: New A038375 terms a(18,19,22,23) + circulant algorithm + THM-336,337,338
The signed-versus-absolute correction lens and equicontinuity framework are analogies to the residue term that disappears only in particular classes. The circulant spectral family likewise requires a separate phase register; a scalar asymptotic limit does not determine the finite residue ledger.
