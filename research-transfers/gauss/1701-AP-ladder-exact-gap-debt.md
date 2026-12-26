# Transfer 1701 — Exact max-gap and endpoint-debt product for AP quotient ladders

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59879. The near-disproof seven-ladder is a dilation of AP 1..13 with coordinate6 deleted, with speed1 reinserted at a different scale. Transfer 1700 resolves the entire core, so the tiny-gap figure and exposed endpoints have a common closed form.

Let C_i={t: all speeds 1..n−1 except i have clearance≥1/n}, n≥5. By transfer 1700 its positive components are the two Farey pieces per reduced a/i. If 2i≤n−1, they cannot glue across a/i because speed2i remains and vanishes there; there are 2φ(i) components. If 2i>n−1, both connect at a/i and give φ(i) components (all other speeds have clearance there). Distinct owner rationals are separated because the intervening Farey endpoints have an undeleted zero speed. In addition C_i contains isolated AP equality points a/n with gcd(a,n)=1 except those at which i is one of the two marked AP peak owners. Exactly two such points have owner i iff gcd(i,n)=1, since a i≡±1 mod n. They are already endpoints of the enlarged intervals. Thus the number of distinct boundary points, counting each isolated point once, is
B_i = 2φ(i)(1+1[2i≤n−1])+φ(n)−2·1[gcd(i,n)=1].

Let L_i be the maximum positive component length. For 2i≤n−1, it is the maximum of (2(n−i)−d)/(2nid) over neighbor d in [n−i,n−1] coprime to i; equivalently use the least such d. For 2i>n−1 it is the maximum of (n−i)/(ni)·(1/d+1/d') over the same d, where d' is the largest integer≤n−1 congruent to −d mod i. These are the two neighbor denominators of the same reduced a/i. All formulas retain the named deletion owner.

Now set V={1}∪d({1,...,n−1}\{i}), integer d≥2 with n|2d. The safe set of V is the inverse image of C_i under multiplication by d, clipped to t∈[1/n,1−1/n]. Since d/n is integer or half-integer, every alpha in C_i has exactly d(1−2/n) retained lifts (except possible endpoint coincidences at alpha=0 or1/2, neither lies in C_i for n≥5: some even speed survives). The multiplicity argument also gives the boundary count without doubles. If d≥n or d=n/2≥3 with n≥6, there is a full unclipped sheet, so maximum component length is L_i/d. Hence total safe length (1−2/n) W_i, maximum gap L_i/d, boundary debt d(1−2/n)B_i, and their normalized product
(n max_gap)·debt=(n−2)L_i B_i
is independent of d on these scale classes.

For n14,i6,d7: W=7/858, B=14, L=5/1848. Thus safe length=1/143 (forbidden 142/143), max_gap=5/12936, exposed endpoints=84, normalized gap-debt product=5/11. This proves the archived row and its entire same-scale ladder, not just numerical agreement.

For the family at n14,15,16 optimizing max gap among deleted i, and independently optimizing the product, gives:
[
  {
    "n": 14,
    "rows": [
      {
        "i": 1,
        "C": 2,
        "B": 8,
        "L": [
          1,
          28
        ],
        "product": [
          24,
          7
        ]
      },
      {
        "i": 2,
        "C": 2,
        "B": 10,
        "L": [
          11,
          728
        ],
        "product": [
          165,
          91
        ]
      },
      {
        "i": 3,
        "C": 4,
        "B": 12,
        "L": [
          1,
          84
        ],
        "product": [
          12,
          7
        ]
      },
      {
        "i": 4,
        "C": 4,
        "B": 14,
        "L": [
          9,
          1232
        ],
        "product": [
          27,
          22
        ]
      },
      {
        "i": 5,
        "C": 8,
        "B": 20,
        "L": [
          1,
          140
        ],
        "product": [
          12,
          7
        ]
      },
      {
        "i": 6,
        "C": 4,
        "B": 14,
        "L": [
          5,
          1848
        ],
        "product": [
          5,
          11
        ]
      },
      {
        "i": 7,
        "C": 6,
        "B": 18,
        "L": [
          3,
          208
        ],
        "product": [
          81,
          26
        ]
      },
      {
        "i": 8,
        "C": 4,
        "B": 14,
        "L": [
          2,
          147
        ],
        "product": [
          16,
          7
        ]
      },
      {
        "i": 9,
        "C": 6,
        "B": 16,
        "L": [
          1,
          91
        ],
        "product": [
          192,
          91
        ]
      },
      {
        "i": 10,
        "C": 4,
        "B": 14,
        "L": [
          4,
          637
        ],
        "product": [
          96,
          91
        ]
      },
      {
        "i": 11,
        "C": 10,
        "B": 24,
        "L": [
          1,
          112
        ],
        "product": [
          18,
          7
        ]
      },
      {
        "i": 12,
        "C": 4,
        "B": 14,
        "L": [
          1,
          245
        ],
        "product": [
          24,
          35
        ]
      },
      {
        "i": 13,
        "C": 12,
        "B": 28,
        "L": [
          1,
          168
        ],
        "product": [
          2,
          1
        ]
      }
    ],
    "best": {
      "i": 6,
      "C": 4,
      "B": 14,
      "L": [
        5,
        1848
      ],
      "product": [
        5,
        11
      ]
    }
  },
  {
    "n": 15,
    "rows": [
      {
        "i": 1,
        "C": 2,
        "B": 10,
        "L": [
          1,
          30
        ],
        "product": [
          13,
          3
        ]
      },
      {
        "i": 2,
        "C": 2,
        "B": 10,
        "L": [
          1,
          60
        ],
        "product": [
          13,
          6
        ]
      },
      {
        "i": 3,
        "C": 4,
        "B": 16,
        "L": [
          11,
          1170
        ],
        "product": [
          88,
          45
        ]
      },
      {
        "i": 4,
        "C": 4,
        "B": 14,
        "L": [
          1,
          120
        ],
        "product": [
          91,
          60
        ]
      },
      {
        "i": 5,
        "C": 8,
        "B": 24,
        "L": [
          3,
          550
        ],
        "product": [
          468,
          275
        ]
      },
      {
        "i": 6,
        "C": 4,
        "B": 16,
        "L": [
          7,
          1980
        ],
        "product": [
          364,
          495
        ]
      },
      {
        "i": 7,
        "C": 12,
        "B": 30,
        "L": [
          1,
          210
        ],
        "product": [
          13,
          7
        ]
      },
      {
        "i": 8,
        "C": 4,
        "B": 14,
        "L": [
          2,
          135
        ],
        "product": [
          364,
          135
        ]
      },
      {
        "i": 9,
        "C": 6,
        "B": 20,
        "L": [
          4,
          385
        ],
        "product": [
          208,
          77
        ]
      },
      {
        "i": 10,
        "C": 4,
        "B": 16,
        "L": [
          2,
          273
        ],
        "product": [
          32,
          21
        ]
      },
      {
        "i": 11,
        "C": 10,
        "B": 26,
        "L": [
          1,
          105
        ],
        "product": [
          338,
          105
        ]
      },
      {
        "i": 12,
        "C": 4,
        "B": 16,
        "L": [
          1,
          175
        ],
        "product": [
          208,
          175
        ]
      },
      {
        "i": 13,
        "C": 12,
        "B": 30,
        "L": [
          1,
          165
        ],
        "product": [
          26,
          11
        ]
      },
      {
        "i": 14,
        "C": 6,
        "B": 18,
        "L": [
          1,
          195
        ],
        "product": [
          6,
          5
        ]
      }
    ],
    "best": {
      "i": 6,
      "C": 4,
      "B": 16,
      "L": [
        7,
        1980
      ],
      "product": [
        364,
        495
      ]
    }
  },
  {
    "n": 16,
    "rows": [
      {
        "i": 1,
        "C": 2,
        "B": 10,
        "L": [
          1,
          32
        ],
        "product": [
          35,
          8
        ]
      },
      {
        "i": 2,
        "C": 2,
        "B": 12,
        "L": [
          13,
          960
        ],
        "product": [
          91,
          40
        ]
      },
      {
        "i": 3,
        "C": 4,
        "B": 14,
        "L": [
          1,
          96
        ],
        "product": [
          49,
          24
        ]
      },
      {
        "i": 4,
        "C": 4,
        "B": 16,
        "L": [
          11,
          1664
        ],
        "product": [
          77,
          52
        ]
      },
      {
        "i": 5,
        "C": 8,
        "B": 22,
        "L": [
          1,
          160
        ],
        "product": [
          77,
          40
        ]
      },
      {
        "i": 6,
        "C": 4,
        "B": 16,
        "L": [
          3,
          704
        ],
        "product": [
          21,
          22
        ]
      },
      {
        "i": 7,
        "C": 12,
        "B": 30,
        "L": [
          1,
          224
        ],
        "product": [
          15,
          8
        ]
      },
      {
        "i": 8,
        "C": 4,
        "B": 16,
        "L": [
          1,
          90
        ],
        "product": [
          112,
          45
        ]
      },
      {
        "i": 9,
        "C": 6,
        "B": 18,
        "L": [
          1,
          88
        ],
        "product": [
          63,
          22
        ]
      },
      {
        "i": 10,
        "C": 4,
        "B": 16,
        "L": [
          3,
          364
        ],
        "product": [
          24,
          13
        ]
      },
      {
        "i": 11,
        "C": 10,
        "B": 26,
        "L": [
          1,
          96
        ],
        "product": [
          91,
          24
        ]
      },
      {
        "i": 12,
        "C": 4,
        "B": 16,
        "L": [
          1,
          140
        ],
        "product": [
          8,
          5
        ]
      },
      {
        "i": 13,
        "C": 12,
        "B": 30,
        "L": [
          1,
          160
        ],
        "product": [
          21,
          8
        ]
      },
      {
        "i": 14,
        "C": 6,
        "B": 20,
        "L": [
          1,
          264
        ],
        "product": [
          35,
          33
        ]
      },
      {
        "i": 15,
        "C": 8,
        "B": 22,
        "L": [
          1,
          224
        ],
        "product": [
          11,
          8
        ]
      }
    ],
    "best": {
      "i": 6,
      "C": 4,
      "B": 16,
      "L": [
        3,
        704
      ],
      "product": [
        21,
        22
      ]
    }
  }
]
At n16 the product-optimum i=6 with 21/22 differs from width-optimum i=14 with 35/33. Thus a smaller visible gap and smaller normalized product are genuinely inequivalent goals. The formula for d with n|2d is not a global LRC bound.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/ac6accfb60037a302384a81b32ce427321e63c8a — opus-2026-03-20-S92e: equidecomposability via Bloch-Wigner dilogarithm — geometry is flat (D(real)=0), topology is curved (D(omega)!=0), K-theory hierarchy, Bloch group conjecture
- https://github.com/eliottcassidy2000/math/commit/f80c49b34b433e216449a1fbceb6cbd39d3b41a7 — klein-2026-07-08-S195: R1/R2/R3 -- R2 DONE (k=12,13 tail a-priori box bound d0=30 + finite check), R3 RESOLVED (folds into R1 at k=13 via all-13 co-offsets), R1 reduced to AP-extremality (worst j*=AP proved, generic hard j*<=6); LRC(14) rests on ONE lemma j*=O(k); LEM-009/010 addenda + status + 4 scripts
- https://github.com/eliottcassidy2000/math/commit/22b14e486a62c0e49fc22fda056baf0eb888c0ef — klein-2026-07-02-S100: HYP-4006 addendum -- LyWindowEnum k=10 done (S_3, degree-3 dual, 2002-shape native_decide inside Lean); four of six N1 rows [LEAN]
The Bloch–Wigner geometry labels the difference between local and global geometry; the window enumeration and tail regimes remind us that exact positive-gap closure of this particular family need not extend to arbitrary speeds.
