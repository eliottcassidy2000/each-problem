# Pass 1009 — exact odd/even two-pole fiber sizes and the vanishing closed-shell fraction

Source [Opus March 21 S111](https://github.com/eliottcassidy2000/math/commit/0c7dabfc05b4afa3e44471bb3128f967187a6ac3), index745/raw746. The case-count factor at n5 and n6 is correct. Previous [pass1008](https://github.com/eliottcassidy2000/each-problem/commit/1c55ed798a475e77c29efed25539cd9926bf3406) proved the all-order same-port triangle sign and the exact odd two-pole recursion. We now close the even count and, without a prescribed-score asymptotic enumeration theorem, show that the closed shell is asymptotically only 1/(n−2)^2 of its own score fiber. We audit the claim that every closed shell gives a maximum. The literal claim fails first at n8; the weaker assertion that the global maximum of this particular score fiber occurs somewhere in the closed-shell branch survives through n10 but is not proved for all n.

## 1. Closed forms for both parity cases

Let m=n−2≥3, and consider the extreme low/high fiber with unique outdegrees 1 and n−2=m. The remaining m scores are balanced around (n−1)/2. In odd n all middle scores equal (n−1)/2; in even n with m=2r there are r copies each of r,r+1. Write S(B) for the l→h case, l→h→B→l. Write T(B;x,y) for the h→l case with unique l→x and y→h. The poles are uniquely determined by their degrees, so the labeled score-fiber count is n(n−1) times the fixed named pole count.

For both parities define R_m to be the labeled middle count of the balanced score multiset: regular if m is odd; r copies of r−1 and r copies r if m=2r. The S branch has R_m choices. Its same-port T(B;z,z) counterpart has m R_m choices.

Odd m=2r−1: for distinct ports x,y, the middle has centered degrees r−2 at y, r at x and r−1 everywhere else. Denote the labeled count by N_m. Its unique exceptional names determine x,y. Thus
   F_m=(m+1)R_m+N_m.

Even m=2r: define
   A_m = labeled count with score (r−2 once, r−1 repeated r−2 times, r repeated r+1 times),
   E_m = labeled count with score (r−2 once, r−1 repeated r−1 times, r repeated r−1 times, r+1 once).
Converse gives the same count A_m for the reflected multiset. For distinct x,y, x has ZERO exterior wins, y TWO, everyone else one. Classify the two ports by whether their *outer* middle score is r (low) or r+1 (high).

| x,y outer scores | inner multiset | number of ways to name x,y on given inner board |
|---|---|---:|
| low,high | balanced | r² |
| low,low | A-type | r+1 |
| high,high | converse A-type | r+1 |
| high,low | E-type | 1 |

For instance if both are low, the unique inner r−2 site is y and any of the r+1 inner r sites can be x. If both are high the converse description applies. The outer labels are retained in every count. The table gives all possibilities and their contact realizations are unique. Therefore
   F_m=(m+1+r²)R_m+2(r+1)A_m+E_m.
This is the requested T_per_pair formula in terms of three ordinary labeled score fibers, not an unexplained calibration constant.

Exact canonical-augmentation census of the inner ordinary isotypes (1,2,4,12,56,456,6880 at m2..8), weighted by m!/|Aut|, verifies the following:
```json
[
  {
    "m": 3,
    "R": 2,
    "N": 6,
    "pred": 14,
    "ratio": 0.5
  },
  {
    "m": 4,
    "R": 24,
    "A": 8,
    "E": 24,
    "pred": 288,
    "ratioA": 0.5,
    "ratioE": 0.25
  },
  {
    "m": 5,
    "R": 24,
    "N": 280,
    "pred": 424,
    "ratio": 0.5833333333333334
  },
  {
    "m": 6,
    "R": 2640,
    "A": 2400,
    "E": 8640,
    "pred": 70080,
    "ratioA": 0.6060606060606061,
    "ratioE": 0.36363636363636365
  },
  {
    "m": 7,
    "R": 2640,
    "N": 72240,
    "pred": 93360,
    "ratio": 0.6515151515151515
  },
  {
    "m": 8,
    "R": 3230080,
    "A": 5201280,
    "E": 23157120,
    "pred": 155921920,
    "ratioA": 0.6709431345353676,
    "ratioE": 0.4480755894590846
  }
]
```

## 2. Elementary asymptotic rarity: probability of the closed shell is 1/m²(1+O(log m/m))

We use two exact ingredients. First a universal geometric bound for the adjacency-row distance. For vertices i≠j let k_ij be the number of third sites on which i,j point in different directions (one beats the third and the other loses). The binary row Hamming distance, including zero diagonals, equals k_ij+1. On an arbitrary t-site subset S, the sum of k restricted to third sites within S over its unordered pairs is at least binom(t,3): each directed triangle contributes three and each transitive triangle one. Hence for ANY tournament and any fixed vertex i,
  #{j≠i:k_ij≤K} ≤ 6(K+1)+1.
Proof: include i in the ball; two rows therein have Hamming distance ≤2(K+1) by the triangle inequality, so binom(t,3)≤2(K+1)binom(t,2), or t≤6(K+1)+2. This works without regularity and without an assumption of independent rows.

Second the paired-score ratio. Fix a named degree vector d, and distinct i,j; condition on the tournament of all other vertices, holding their prescribed total degrees and the sum d_i+d_j fixed. Each third vertex is forced to beat both, lose to both, or split its contacts with i,j. In the k split positions one chooses which of i,j wins, and their mutual arc is one more independent binary choice. Thus the remaining count for i is a binomial coefficient on t=k+1 binary slots, shifted by the common wins. When d_i=d_j the two binomial positions are at the center; increasing d_i and decreasing d_j by one replaces the central coefficient by its next neighbor, with ratio t/(t+2)=(k+1)/(k+3). When d_i=d_j+1, making the difference three instead gives ratio (t−1)/(t+3)=k/(k+4). If the shifted position is impossible the ratio is zero as given. A group that cannot realize the central degree split cannot realize the more unbalanced split either. Summing these ratios weighted by the original balanced completions proves the exact ratio of the two NAMED score-fiber cardinalities:
  1− E_d[2/(k_ij+3)] in the equal case, and 1−E_d[4/(k_ij+4)] in the high/low case.
This is the two-contact version of the binomial score-concavity argument of [pass998](https://github.com/eliottcassidy2000/each-problem/commit/4d50f3b1a499b8672cf0b65f11fd65700fded351). The new point is the geometric bound on the distribution of the contact count in the *conditioned* score fiber.

In a fixed balanced named vector, the uniform score-fiber law is invariant under permutations within each degree bucket. For fixed i and j in a specified bucket with at least m/2−1 eligible other names, exchangeability and the universal Hamming-ball bound give
   Pr_d(k_ij≤K)≤min(1, C(K+1)/m)
for an absolute C. Partition k+1 into dyadic intervals from 1 to m; each contributes O(1/m) to E[(k+c)^−1], for c≥1 fixed. Thus the two exact named ratios are both 1−O(log m/m), uniformly in these balanced degree buckets. No probability transfer from the unconditional tournament law to the extremely rare balanced fiber is used.

For odd m compare the regular named vector with one given high and low specified; there are m(m−1) such named assignments. Hence
   N_m = m(m−1) R_m [1−O(log m/m)].
For even m, R_m is a sum over binom(m,r) equally sized named near-regular fibers. For A_m take two named low vertices in that vector and move one unit between them. Its number of named vectors compared with binom(m,r) is r(r−1)/(r+1) (from the multinomial multiplicities 1,r−2,r+1). For E_m move one unit from a low to a high vertex; its named-vector ratio is r². The preceding uniform binomial estimates therefore give
   A_m/R_m = [r(r−1)/(r+1)] (1−O(log m/m)),
   E_m/R_m = r² (1−O(log m/m)).
Combining with the exact F_m formulas yields for both parities
   F_m/R_m = m² (1+O(log m/m)).
More concretely, conditional on the actual extreme score fiber the proportions are
   Pr(S) = m^(-2)(1+O(log m/m)),
   Pr(same-port T) = m^(-1)(1+O(log m/m)),
   Pr(distinct-port T) = 1−m^(-1)(1+O(log m/m))−m^(-2)(1+O(log m/m)).
The identity Pr(same)=m Pr(S) is exact. For every sufficiently large m the balanced fibers and perturbed counts are positive, as also follows directly from the ratio bound and existence of balanced tournaments. Existence for odd m by the cyclic interval tournament and for even m by deleting one vertex of an odd regular tournament.

This is an elementary relative enumeration theorem for these extreme score families. It does not rely on a high-dimensional local CLT or prove the asymptotic proportion of all tournaments in any globally most ambiguous score class. In particular the rare S branch may still carry a large fraction of the variance *inside* its own rare outer score fiber because its H values are far from the others.

## 3. Case1 maxima: exact scope and distinction from a global theorem

The fully weighted inner enumeration (every ordinary isotype up through m8, every ordered distinct or same pair of port marks) gives these branch ranges:
```json
[
  {
    "n": 5,
    "target": "1,2,2,2,3",
    "types": 2,
    "ranges": {
      "distinct": {
        "min": 13,
        "max": 13,
        "values": 1,
        "count": 6
      },
      "S": {
        "min": 15,
        "max": 15,
        "values": 1,
        "count": 2
      },
      "same": {
        "min": 11,
        "max": 11,
        "values": 1,
        "count": 6
      }
    },
    "S_low": {
      "H": 15,
      "b": [
        4,
        1,
        2
      ],
      "x": null,
      "y": null,
      "c": [
        12,
        9,
        10,
        16,
        7
      ]
    },
    "S_high": {
      "H": 15,
      "b": [
        4,
        1,
        2
      ],
      "x": null,
      "y": null,
      "c": [
        12,
        9,
        10,
        16,
        7
      ]
    }
  },
  {
    "n": 6,
    "target": "1,2,2,3,3,4",
    "types": 4,
    "ranges": {
      "distinct": {
        "min": 25,
        "max": 33,
        "values": 4,
        "count": 168
      },
      "S": {
        "min": 37,
        "max": 37,
        "values": 1,
        "count": 24
      },
      "same": {
        "min": 23,
        "max": 29,
        "values": 2,
        "count": 96
      }
    },
    "S_low": {
      "H": 37,
      "b": [
        8,
        1,
        3,
        6
      ],
      "x": null,
      "y": null,
      "c": [
        24,
        17,
        19,
        22,
        32,
        15
      ]
    },
    "S_high": {
      "H": 37,
      "b": [
        8,
        1,
        3,
        6
      ],
      "x": null,
      "y": null,
      "c": [
        24,
        17,
        19,
        22,
        32,
        15
      ]
    }
  },
  {
    "n": 7,
    "target": "1,3,3,3,3,3,5",
    "types": 12,
    "ranges": {
      "distinct": {
        "min": 93,
        "max": 99,
        "values": 3,
        "count": 280
      },
      "S": {
        "min": 135,
        "max": 135,
        "values": 1,
        "count": 24
      },
      "same": {
        "min": 83,
        "max": 83,
        "values": 1,
        "count": 120
      }
    },
    "S_low": {
      "H": 135,
      "b": [
        24,
        17,
        3,
        6,
        12
      ],
      "x": null,
      "y": null,
      "c": [
        56,
        49,
        35,
        38,
        44,
        64,
        31
      ]
    },
    "S_high": {
      "H": 135,
      "b": [
        24,
        17,
        3,
        6,
        12
      ],
      "x": null,
      "y": null,
      "c": [
        56,
        49,
        35,
        38,
        44,
        64,
        31
      ]
    }
  },
  {
    "n": 8,
    "target": "1,3,3,3,4,4,4,6",
    "types": 56,
    "ranges": {
      "distinct": {
        "min": 233,
        "max": 341,
        "values": 28,
        "count": 51600
      },
      "S": {
        "min": 457,
        "max": 477,
        "values": 3,
        "count": 2640
      },
      "same": {
        "min": 227,
        "max": 283,
        "values": 8,
        "count": 15840
      }
    },
    "S_low": {
      "H": 457,
      "b": [
        48,
        33,
        3,
        7,
        14,
        28
      ],
      "x": null,
      "y": null,
      "c": [
        112,
        97,
        67,
        71,
        78,
        92,
        128,
        63
      ]
    },
    "S_high": {
      "H": 477,
      "b": [
        34,
        20,
        9,
        35,
        13,
        22
      ],
      "x": null,
      "y": null,
      "c": [
        98,
        84,
        73,
        99,
        77,
        86,
        128,
        63
      ]
    }
  },
  {
    "n": 9,
    "target": "1,4,4,4,4,4,4,4,7",
    "types": 456,
    "ranges": {
      "distinct": {
        "min": 1155,
        "max": 1267,
        "values": 10,
        "count": 72240
      },
      "S": {
        "min": 2151,
        "max": 2205,
        "values": 3,
        "count": 2640
      },
      "same": {
        "min": 1059,
        "max": 1089,
        "values": 4,
        "count": 18480
      }
    },
    "S_low": {
      "H": 2151,
      "b": [
        100,
        97,
        82,
        7,
        11,
        28,
        56
      ],
      "x": null,
      "y": null,
      "c": [
        228,
        225,
        210,
        135,
        139,
        156,
        184,
        256,
        127
      ]
    },
    "S_high": {
      "H": 2205,
      "b": [
        100,
        81,
        74,
        35,
        13,
        22,
        56
      ],
      "x": null,
      "y": null,
      "c": [
        228,
        209,
        202,
        163,
        141,
        150,
        184,
        256,
        127
      ]
    }
  },
  {
    "n": 10,
    "target": "1,4,4,4,4,5,5,5,5,8",
    "types": 6880,
    "ranges": {
      "distinct": {
        "min": 3501,
        "max": 5597,
        "values": 635,
        "count": 126851200
      },
      "S": {
        "min": 9253,
        "max": 9509,
        "values": 26,
        "count": 3230080
      },
      "same": {
        "min": 3627,
        "max": 4689,
        "values": 166,
        "count": 25840640
      }
    },
    "S_low": {
      "H": 9253,
      "b": [
        224,
        193,
        131,
        7,
        15,
        30,
        60,
        120
      ],
      "x": null,
      "y": null,
      "c": [
        480,
        449,
        387,
        263,
        271,
        286,
        316,
        376,
        512,
        255
      ]
    },
    "S_high": {
      "H": 9509,
      "b": [
        196,
        193,
        42,
        19,
        135,
        27,
        60,
        108
      ],
      "x": null,
      "y": null,
      "c": [
        452,
        449,
        298,
        275,
        391,
        283,
        316,
        364,
        512,
        255
      ]
    }
  }
]
```
Every closed-shell value exceeds every open-shell value through n10. But at n8 already the three distinct closed-shell H values range from 457 to477, so the archived phrase "Case1 ALWAYS gives maximum" is false if read as every case1 board being a maximizer. The two explicit n8 S candidates in the table have the same outer score and H differing by20. Thus the only viable conjecture here is that SOME S maximizes this extreme score fiber at every n, or its stronger uniform separation from T. Neither of those two is proved above. The distinct-port open shell can be much more varied than the same-port one, so pass1008's monotone triangle reversal cannot settle it by itself.

There is an additional partial structural route. For a distinct-port T(B;x,y) with x→y in B, reversing the directed outer 4-cycle h→l→x→y→h changes it into S(B') with B' the reversal of x→y. All named scores remain equal. If y→x and d_B(x)≥d_B(y), there exists a z with x→z→y: otherwise every out-neighbor of x is also beaten by y, and additionally y beats x, contradiction. Reversing that 5-cycle with the two poles also lands in an S shell with the same scores. Such degree condition always holds for the extreme balanced-middle distinct-port shell, since x's inner degree is its outer degree and y's is its outer degree minus2. In the even case the difference is at least1, odd case exactly2.

Exact tests of every B on m2..5 and every suitable marked 4-cycle or best eligible 5-cycle show NO negative Hamilton gap for these moves:
```json
[
  {
    "m": 2,
    "cnt": 2,
    "neg": 0,
    "eq": 2,
    "min": 0,
    "ex": null,
    "cnt2": 0,
    "neg2": 0,
    "min2": 999,
    "ex2": null
  },
  {
    "m": 3,
    "cnt": 24,
    "neg": 0,
    "eq": 18,
    "min": 0,
    "ex": null,
    "cnt2": 6,
    "neg2": 0,
    "min2": 0,
    "ex2": null
  },
  {
    "m": 4,
    "cnt": 384,
    "neg": 0,
    "eq": 48,
    "min": 0,
    "ex": null,
    "cnt2": 120,
    "neg2": 0,
    "min2": 0,
    "ex2": null
  },
  {
    "m": 5,
    "cnt": 10240,
    "neg": 0,
    "eq": 160,
    "min": 0,
    "ex": null,
    "cnt2": 3520,
    "neg2": 0,
    "min2": 2,
    "ex2": null
  }
]
```
Seeded random checks at m6..10 (two thousand trials each before rejecting x=y or the ineligible degree case) also find no negative gap:
```json
[
  {
    "m": 6,
    "cnt": 839,
    "min": 0,
    "neg": 0,
    "cnt2": 307,
    "min2": 12,
    "neg2": 0
  },
  {
    "m": 7,
    "cnt": 820,
    "min": 0,
    "neg": 0,
    "cnt2": 324,
    "min2": 44,
    "neg2": 0
  },
  {
    "m": 8,
    "cnt": 865,
    "min": 218,
    "neg": 0,
    "cnt2": 347,
    "min2": 426,
    "neg2": 0
  },
  {
    "m": 9,
    "cnt": 922,
    "min": 1186,
    "neg": 0,
    "cnt2": 354,
    "min2": 1074,
    "neg2": 0
  },
  {
    "m": 10,
    "cnt": 907,
    "min": 7422,
    "neg": 0,
    "cnt2": 342,
    "min2": 11924,
    "neg2": 0
  }
]
```
These finite tests support a possible local sign theorem stronger than the weaker global maximizer conjecture, but they are not a proof.

One attractive proof attempt actually fails: fix the entire order of the other m−2 vertices and compare only interleavings of the four special vertices of a 4-cycle. The coefficientwise inequality need not hold. In the test below there are two remaining vertices 0,1 in that order, x=2,y=3,l=4,h=5. The partial row masks record just the relevant adjacent edge and the contacts to the four special sites. The 13 vs16 interleaving counts show a signed deficit at this fixed remainder order. Summing over both orientations of valid remainder orders or allowing more refined splits is essential.
```json
[
  {
    "r": 0,
    "patterns": 24,
    "limit": 1,
    "neg": 0,
    "eq": 1,
    "min": 0
  },
  {
    "r": 1,
    "patterns": 120,
    "limit": 4,
    "neg": 0,
    "eq": 3,
    "min": 0
  },
  {
    "r": 2,
    "patterns": 360,
    "limit": 32,
    "neg": 1,
    "eq": 5,
    "min": -3,
    "ex": {
      "r": 2,
      "mask": 7,
      "s": 13,
      "t": 16,
      "a": [
        30,
        16,
        18,
        22,
        32,
        15
      ],
      "b": [
        30,
        16,
        10,
        50,
        4,
        23
      ]
    }
  }
]
```
Even fixing an unordered bank of directed R path blocks does not give a coefficientwise inequality for arbitrary allowed first/last port contacts (negative patterns already at one block):
```json
[
  {
    "r": 0,
    "count": 1,
    "patterns": 24,
    "neg": 0,
    "eq": 1,
    "min": 0
  },
  {
    "r": 1,
    "count": 16,
    "patterns": 120,
    "neg": 3,
    "eq": 7,
    "min": -3,
    "ex": {
      "types": [
        0
      ],
      "s": 2,
      "t": 5,
      "a": [
        8,
        8,
        10,
        16,
        7
      ],
      "b": [
        8,
        4,
        24,
        2,
        11
      ]
    }
  }
]
```
This is a precise failed proof route, not a counterexample to the full Hamilton count comparison. The same-port direction in pass1008 succeeded by pairing both block orders and paying insertion slack; an additional crossing repair is required for this distinct-port case.

## 4. Rare branch can explain variance within a rare fiber

For fixed poles aggregate each branch's integer count N, sum A of H and sum B of H². The between-group S-vs-(T) variance divided by the total conditional variance is
  (A_S N_T−A_T N_S)²/[N_S N_T (B_total N_total−A_total²)].
This is a disjoint mixing decomposition, not independent variance contributions. All quantities below are direct integer sums from the exact inner census; the ratios are exact BigInt reductions.
```json
[
  {
    "n": 5,
    "countFixed": "14",
    "countLabeled": "280",
    "weightS": 0.14285714285714285,
    "conditionalMean": 12.428571428571429,
    "conditionalVar": 1.9591836734693877,
    "SvsRestVarianceShare": 0.5625,
    "exactShare": [
      "9",
      "16"
    ],
    "scoreShape": "1,2,2,2,3",
    "branches": {
      "distinct": {
        "n": "6",
        "s": "78",
        "q": "1014"
      },
      "S": {
        "n": "2",
        "s": "30",
        "q": "450"
      },
      "same": {
        "n": "6",
        "s": "66",
        "q": "726"
      }
    }
  },
  {
    "n": 6,
    "countFixed": "288",
    "countLabeled": "8640",
    "weightS": 0.08333333333333333,
    "conditionalMean": 28.666666666666668,
    "conditionalVar": 15.88888888888889,
    "SvsRestVarianceShare": 0.39732994278448824,
    "exactShare": [
      "625",
      "1573"
    ],
    "scoreShape": "1,2,2,3,3,4",
    "branches": {
      "distinct": {
        "n": "168",
        "s": "4872",
        "q": "142632"
      },
      "S": {
        "n": "24",
        "s": "888",
        "q": "32856"
      },
      "same": {
        "n": "96",
        "s": "2496",
        "q": "65760"
      }
    }
  },
  {
    "n": 7,
    "countFixed": "424",
    "countLabeled": "17808",
    "weightS": 0.05660377358490566,
    "conditionalMean": 93.67924528301887,
    "conditionalVar": 132.2178711285155,
    "SvsRestVarianceShare": 0.7748142164781906,
    "exactShare": [
      "47961",
      "61900"
    ],
    "scoreShape": "1,3,3,3,3,3,5",
    "branches": {
      "distinct": {
        "n": "280",
        "s": "26520",
        "q": "2512920"
      },
      "S": {
        "n": "24",
        "s": "3240",
        "q": "437400"
      },
      "same": {
        "n": "120",
        "s": "9960",
        "q": "826680"
      }
    }
  },
  {
    "n": 8,
    "countFixed": "70080",
    "countLabeled": "3924480",
    "weightS": 0.03767123287671233,
    "conditionalMean": 286.2739726027397,
    "conditionalVar": 1979.1989116156878,
    "SvsRestVarianceShare": 0.639525860259725,
    "exactShare": [
      "6949779483",
      "10867081247"
    ],
    "scoreShape": "1,3,3,3,4,4,4,6",
    "branches": {
      "distinct": {
        "n": "51600",
        "s": "14746320",
        "q": "4250376720"
      },
      "S": {
        "n": "2640",
        "s": "1230480",
        "q": "573633360"
      },
      "same": {
        "n": "15840",
        "s": "4085280",
        "q": "1057943520"
      }
    }
  },
  {
    "n": 9,
    "countFixed": "93360",
    "countLabeled": "6721920",
    "weightS": 0.028277634961439587,
    "conditionalMean": 1197.3239074550129,
    "conditionalVar": 30611.956780618686,
    "SvsRestVarianceShare": 0.8794914790213003,
    "exactShare": [
      "1067002225",
      "1213203596"
    ],
    "scoreShape": "1,4,4,4,4,4,4,4,7",
    "branches": {
      "distinct": {
        "n": "72240",
        "s": "86400720",
        "q": "103427175600"
      },
      "S": {
        "n": "2640",
        "s": "5700240",
        "q": "12308481360"
      },
      "same": {
        "n": "18480",
        "s": "19681200",
        "q": "20961727920"
      }
    }
  },
  {
    "n": 10,
    "countFixed": "155921920",
    "countLabeled": "14032972800",
    "weightS": 0.020716009654062752,
    "conditionalMean": 4688.997931272267,
    "conditionalVar": 618828.5040757111,
    "SvsRestVarianceShare": 0.7662510002074646,
    "exactShare": [
      "111132654026123762",
      "145034269444391315"
    ],
    "scoreShape": "1,4,4,4,4,5,5,5,5,8",
    "branches": {
      "distinct": {
        "n": "126851200",
        "s": "591165187200",
        "q": "2772838807401600"
      },
      "S": {
        "n": "3230080",
        "s": "30438576000",
        "q": "286850562042240"
      },
      "same": {
        "n": "25840640",
        "s": "109513797120",
        "q": "465008286919680"
      }
    }
  }
]
```
In particular the S share of boards falls from 1/7 to about .0207 by n10, but its between-branch contribution is 76.63% at n10. This explicitly illustrates why neither a structural rarity claim nor a small conditional count alone settles OCR. The [residual-weighted symmetry escape in pass1005](https://github.com/eliottcassidy2000/each-problem/commit/ec356c2e56cb38d249347c674f3b316585263edd) concerns the entire labeled population; today's mixture is conditional on a special fiber.

## Three archive lenses and peer connection

- [Moore row Hamming and elliptic–Pell bridge](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/05-knowledge/results/nemenyi_collatz27_moore_row_hamming_elliptic_pell_20261212.md) measures literal row distances. Here a universal row-ball bound is used to transfer exact binomial local ratios, not infer Pell structure.
- [Order-27 regular row variance](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/05-knowledge/results/shannon_27_regular_tournament_row_variance_carousel_paley_20261212.md) cautions against assuming conditional row concentration from equal scores. The row-ball argument is deterministic and holds even on a carousel.
- [Genus-two transfers with source attached](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/05-knowledge/results/genus_two_transfer_words_20261011.md) distinguishes composition with actual source labels from scalar state. The named 4- and 5-cycle moves preserve degrees but cannot be charged to an arbitrary fixed remainder order.

The [peer's joint-slot fiber product gate](https://github.com/eliottcassidy2000/each-problem/commit/47a33112484e1949512661b1337e56b931371422) likewise illustrates why independent marginal counts do not certify a physical joint assignment. Searches across abstract-structures, numerology, translations and each-problem did not return the exact odd/even relative two-pole enumeration. This is an asymptotic count and a finite extremal test on a restricted family, not Chan–Pak coverage or a global tournament optimum.
