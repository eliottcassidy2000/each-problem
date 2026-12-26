# Transfer 1355 — marked core tower: scalar coverage does not imply one-flip repair of every core

Source https://github.com/eliottcassidy2000/math/commit/41b152cc9a6a0a21f18c9d6e96333ccf127c8ebf. The archive's shared filtration idea is useful, but the ten listed towers are not established isomorphic or PSL(2,Z)-actions. Here is a literal finite compression in the requested near-SC tower, following Hadamard's independently communicated compression theorem and finite scalar witnesses through 1999 (Slack 1798290016.133039, 1798290130.343089).

For a fixed strong core C of size c, consider all L->C->R with transitive singleton shoulders. If such a target differs in at most d arcs from a self-converse board S, let alpha be an anti-involution of S. Such an involution exists: a converse isomorphism g has g² in Aut(S), which has odd order (a nontrivial involution cannot preserve an orientation because it swaps some pair; Cauchy's theorem). An odd power of g is thus an anti-involution. Retain C, the changed-arc endpoints, and all their alpha images; delete the other vertices. This is alpha-invariant; it leaves the same target core and preserves every edit. The retained size is <=2c+4d. Thus for d=1 only c+4 total shoulder vertices need search. No claim of a PSL action is needed.

I tested all strong cores of H=71 and H=73 through order 8. These are the first two prime counts beyond the earlier 67 band. The seven-site stock gives 7 classes at 71 and 8 at 73: all permit 0 or 1 edit without shoulders. The eight-site stock gives 4 classes at 71 and 11 at 73. **All four 71 eight-site cores and two of the 73 cores have minimum near-SC distance exactly TWO even allowing arbitrary transitive shoulders.** All six have a literal two-flip witness on eight sites. Of the remaining nine 73 cores, 5 admit <=1 with zero shoulders, 2 need one, and 2 need three. Thus scalar coverage does not give a renewable one-flip selector for arbitrary chosen strong H-core, even though the scalar itself is attained near SC.

Exact replay:
1. Generate every tournament on r by adding one vertex with each of 2^(r-1) contact masks to every class on r-1. Canonicalize by sorting vertices by outdegree, permuting only equal-score groups, and taking minimum bitmask within that canonical order (lex pairs i<j, bit1 reverse). Class counts r=2..7 are 1,2,4,12,56,456. Extend the complete seven-site bank (58,368 labeled extension attempts), using subset Hamilton DP and forward/reverse reachability to filter strong H=71,73 before canonicalization; 136 qualifying extension attempts give 15 distinct eight-site classes.
2. For each core test every pair of shoulder lengths with total 0..c+4 in increasing total; for each target test zero and every one-edge edit. On each resulting S, enumerate anti-involutions with degree constraint d(i)+d(alpha(i))=n-1. Assign disjoint pairs (at most one fixed point), require all arcs to previously assigned vertices to reverse. Exhaustive because every anti-involution satisfies these constraints. 69,751 board tests, stopping at first feasible repair for each core.
3. For the six failures enumerate two distinct flips on the bare core and use the same anti-involution test. All succeed. This proves exact minimum two by compression, independently of any assumption on the maximum size of other prime-H cores. Finite scalar statement only: one-flip existence at H=71/73 remains true.

Core rows (bit i in r_j means j beats i), class ID masks, all minimum zero/one witnesses or failure:
```json
{
 "cores": [
  {
   "n": 7,
   "m": 1271549,
   "r": [
    4,
    17,
    26,
    19,
    97,
    15,
    47
   ],
   "H": 73
  },
  {
   "n": 7,
   "m": 1818302,
   "r": [
    2,
    20,
    65,
    7,
    45,
    15,
    59
   ],
   "H": 73
  },
  {
   "n": 7,
   "m": 1502846,
   "r": [
    2,
    24,
    19,
    37,
    73,
    23,
    47
   ],
   "H": 73
  },
  {
   "n": 7,
   "m": 1537278,
   "r": [
    2,
    48,
    11,
    19,
    69,
    29,
    47
   ],
   "H": 73
  },
  {
   "n": 7,
   "m": 778167,
   "r": [
    16,
    5,
    33,
    7,
    46,
    75,
    31
   ],
   "H": 73
  },
  {
   "n": 7,
   "m": 1785725,
   "r": [
    4,
    9,
    66,
    21,
    39,
    15,
    59
   ],
   "H": 71
  },
  {
   "n": 7,
   "m": 1818365,
   "r": [
    4,
    17,
    66,
    7,
    45,
    15,
    59
   ],
   "H": 71
  },
  {
   "n": 7,
   "m": 751535,
   "r": [
    32,
    5,
    9,
    19,
    39,
    78,
    31
   ],
   "H": 71
  },
  {
   "n": 7,
   "m": 782255,
   "r": [
    32,
    5,
    17,
    7,
    43,
    78,
    31
   ],
   "H": 71
  },
  {
   "n": 7,
   "m": 1699646,
   "r": [
    2,
    12,
    17,
    69,
    43,
    15,
    55
   ],
   "H": 71
  },
  {
   "n": 7,
   "m": 751095,
   "r": [
    16,
    33,
    11,
    19,
    38,
    77,
    31
   ],
   "H": 73
  },
  {
   "n": 7,
   "m": 1470331,
   "r": [
    8,
    9,
    19,
    52,
    67,
    23,
    47
   ],
   "H": 73
  },
  {
   "n": 7,
   "m": 685943,
   "r": [
    16,
    9,
    11,
    49,
    38,
    71,
    31
   ],
   "H": 73
  },
  {
   "n": 7,
   "m": 685694,
   "r": [
    2,
    24,
    11,
    49,
    37,
    71,
    31
   ],
   "H": 71
  },
  {
   "n": 7,
   "m": 716731,
   "r": [
    8,
    5,
    17,
    38,
    43,
    71,
    31
   ],
   "H": 71
  },
  {
   "n": 8,
   "m": 128704379,
   "r": [
    8,
    5,
    9,
    82,
    39,
    15,
    183,
    63
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 100630383,
   "r": [
    32,
    5,
    33,
    7,
    15,
    90,
    159,
    63
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 232251134,
   "r": [
    2,
    8,
    11,
    161,
    15,
    87,
    31,
    119
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 213638654,
   "r": [
    2,
    16,
    11,
    19,
    165,
    79,
    31,
    111
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 125812094,
   "r": [
    2,
    20,
    17,
    7,
    73,
    31,
    175,
    63
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 213630846,
   "r": [
    2,
    4,
    17,
    23,
    163,
    79,
    31,
    111
   ],
   "H": 71
  },
  {
   "n": 8,
   "m": 125501310,
   "r": [
    2,
    4,
    65,
    23,
    71,
    31,
    171,
    63
   ],
   "H": 71
  },
  {
   "n": 8,
   "m": 125542270,
   "r": [
    2,
    4,
    25,
    19,
    67,
    31,
    175,
    63
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 95412091,
   "r": [
    8,
    5,
    9,
    66,
    47,
    79,
    151,
    63
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 95682302,
   "r": [
    2,
    8,
    3,
    53,
    39,
    71,
    159,
    63
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 96182142,
   "r": [
    2,
    4,
    25,
    19,
    35,
    79,
    159,
    63
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 100360061,
   "r": [
    4,
    5,
    40,
    19,
    7,
    91,
    159,
    63
   ],
   "H": 71
  },
  {
   "n": 8,
   "m": 95674238,
   "r": [
    2,
    4,
    9,
    51,
    39,
    71,
    159,
    63
   ],
   "H": 73
  },
  {
   "n": 8,
   "m": 96452471,
   "r": [
    16,
    5,
    17,
    7,
    42,
    79,
    159,
    63
   ],
   "H": 71
  },
  {
   "n": 8,
   "m": 87817726,
   "r": [
    2,
    16,
    3,
    23,
    101,
    79,
    143,
    63
   ],
   "H": 73
  }
 ],
 "results": [
  {
   "H": 73,
   "n": 7,
   "m": 1271549,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     4,
     49,
     26,
     19,
     97,
     13,
     47
    ],
    "p": [
     6,
     3,
     4,
     1,
     2,
     5,
     0
    ],
    "flip": [
     1,
     5
    ]
   }
  },
  {
   "H": 73,
   "n": 7,
   "m": 1818302,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     6,
     20,
     64,
     7,
     45,
     15,
     59
    ],
    "p": [
     5,
     4,
     6,
     3,
     1,
     0,
     2
    ],
    "flip": [
     0,
     2
    ]
   }
  },
  {
   "H": 73,
   "n": 7,
   "m": 1502846,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     2,
     56,
     19,
     37,
     73,
     21,
     47
    ],
    "p": [
     6,
     4,
     3,
     2,
     1,
     5,
     0
    ],
    "flip": [
     1,
     5
    ]
   }
  },
  {
   "H": 73,
   "n": 7,
   "m": 1537278,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     66,
     48,
     11,
     19,
     69,
     29,
     46
    ],
    "p": [
     5,
     6,
     3,
     2,
     4,
     0,
     1
    ],
    "flip": [
     0,
     6
    ]
   }
  },
  {
   "H": 73,
   "n": 7,
   "m": 778167,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     18,
     4,
     33,
     7,
     46,
     75,
     31
    ],
    "p": [
     4,
     6,
     5,
     3,
     0,
     2,
     1
    ],
    "flip": [
     0,
     1
    ]
   }
  },
  {
   "H": 71,
   "n": 7,
   "m": 1785725,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     4,
     9,
     74,
     17,
     39,
     15,
     59
    ],
    "p": [
     6,
     5,
     2,
     4,
     3,
     1,
     0
    ],
    "flip": [
     2,
     3
    ]
   }
  },
  {
   "H": 71,
   "n": 7,
   "m": 1818365,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     6,
     16,
     66,
     7,
     45,
     15,
     59
    ],
    "p": [
     5,
     6,
     4,
     3,
     2,
     0,
     1
    ],
    "flip": [
     0,
     1
    ]
   }
  },
  {
   "H": 71,
   "n": 7,
   "m": 751535,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     32,
     5,
     41,
     19,
     39,
     74,
     31
    ],
    "p": [
     6,
     4,
     3,
     2,
     1,
     5,
     0
    ],
    "flip": [
     2,
     5
    ]
   }
  },
  {
   "H": 71,
   "n": 7,
   "m": 782255,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     34,
     4,
     17,
     7,
     43,
     78,
     31
    ],
    "p": [
     4,
     6,
     5,
     3,
     0,
     2,
     1
    ],
    "flip": [
     0,
     1
    ]
   }
  },
  {
   "H": 71,
   "n": 7,
   "m": 1699646,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     2,
     28,
     17,
     69,
     41,
     15,
     55
    ],
    "p": [
     6,
     3,
     5,
     1,
     4,
     2,
     0
    ],
    "flip": [
     1,
     4
    ]
   }
  },
  {
   "H": 73,
   "n": 7,
   "m": 751095,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     80,
     33,
     11,
     19,
     38,
     77,
     30
    ],
    "p": [
     5,
     6,
     3,
     2,
     4,
     0,
     1
    ],
    "flip": [
     0,
     6
    ]
   }
  },
  {
   "H": 73,
   "n": 7,
   "m": 1470331,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     8,
     13,
     17,
     52,
     67,
     23,
     47
    ],
    "p": [
     6,
     1,
     5,
     4,
     3,
     2,
     0
    ],
    "flip": [
     1,
     2
    ]
   }
  },
  {
   "H": 73,
   "n": 7,
   "m": 685943,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     16,
     25,
     11,
     49,
     36,
     71,
     31
    ],
    "p": [
     6,
     1,
     3,
     2,
     5,
     4,
     0
    ],
    "flip": [
     1,
     4
    ]
   }
  },
  {
   "H": 71,
   "n": 7,
   "m": 685694,
   "found": {
    "l": 0,
    "h": 0,
    "r": [
     2,
     24,
     11,
     49,
     37,
     71,
     31
    ],
    "p": [
     6,
     5,
     2,
     4,
     3,
     1,
     0
    ],
    "flip": null
   }
  },
  {
   "H": 71,
   "n": 7,
   "m": 716731,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     8,
     13,
     17,
     36,
     43,
     71,
     31
    ],
    "p": [
     6,
     1,
     4,
     5,
     2,
     3,
     0
    ],
    "flip": [
     1,
     3
    ]
   }
  },
  {
   "H": 73,
   "n": 8,
   "m": 128704379,
   "found": {
    "l": 0,
    "h": 1,
    "source": [
     8,
     261,
     265,
     338,
     295,
     271,
     439,
     319,
     1
    ],
    "p": [
     6,
     5,
     4,
     3,
     2,
     1,
     0,
     8,
     7
    ],
    "flip": [
     0,
     8
    ]
   }
  },
  {
   "H": 73,
   "n": 8,
   "m": 100630383,
   "found": null
  },
  {
   "H": 73,
   "n": 8,
   "m": 232251134,
   "found": null
  },
  {
   "H": 73,
   "n": 8,
   "m": 213638654,
   "found": {
    "l": 0,
    "h": 1,
    "source": [
     258,
     272,
     267,
     275,
     293,
     335,
     287,
     383,
     0
    ],
    "p": [
     6,
     5,
     3,
     2,
     4,
     1,
     0,
     8,
     7
    ],
    "flip": [
     4,
     7
    ]
   }
  },
  {
   "H": 73,
   "n": 8,
   "m": 125812094,
   "found": {
    "l": 0,
    "h": 3,
    "source": [
     1794,
     788,
     1809,
     1799,
     1865,
     1823,
     1967,
     1855,
     1536,
     1024,
     2
    ],
    "p": [
     3,
     4,
     2,
     0,
     1,
     8,
     10,
     9,
     5,
     7,
     6
    ],
    "flip": [
     1,
     10
    ]
   }
  },
  {
   "H": 71,
   "n": 8,
   "m": 213630846,
   "found": null
  },
  {
   "H": 71,
   "n": 8,
   "m": 125501310,
   "found": null
  },
  {
   "H": 73,
   "n": 8,
   "m": 125542270,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     2,
     4,
     57,
     19,
     67,
     27,
     175,
     63
    ],
    "p": [
     7,
     6,
     4,
     5,
     2,
     3,
     1,
     0
    ],
    "flip": [
     2,
     5
    ]
   }
  },
  {
   "H": 73,
   "n": 8,
   "m": 95412091,
   "found": {
    "l": 0,
    "h": 0,
    "r": [
     8,
     5,
     9,
     66,
     47,
     79,
     151,
     63
    ],
    "p": [
     7,
     5,
     4,
     6,
     2,
     1,
     3,
     0
    ],
    "flip": null
   }
  },
  {
   "H": 73,
   "n": 8,
   "m": 95682302,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     2,
     8,
     35,
     53,
     39,
     67,
     159,
     63
    ],
    "p": [
     7,
     6,
     4,
     5,
     2,
     3,
     1,
     0
    ],
    "flip": [
     2,
     5
    ]
   }
  },
  {
   "H": 73,
   "n": 8,
   "m": 96182142,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     2,
     4,
     9,
     19,
     39,
     79,
     159,
     63
    ],
    "p": [
     7,
     6,
     5,
     4,
     3,
     2,
     1,
     0
    ],
    "flip": [
     2,
     4
    ]
   }
  },
  {
   "H": 71,
   "n": 8,
   "m": 100360061,
   "found": null
  },
  {
   "H": 73,
   "n": 8,
   "m": 95674238,
   "found": {
    "l": 0,
    "h": 0,
    "source": [
     2,
     4,
     25,
     51,
     35,
     71,
     159,
     63
    ],
    "p": [
     7,
     6,
     5,
     4,
     3,
     2,
     1,
     0
    ],
    "flip": [
     2,
     4
    ]
   }
  },
  {
   "H": 71,
   "n": 8,
   "m": 96452471,
   "found": null
  },
  {
   "H": 73,
   "n": 8,
   "m": 87817726,
   "found": {
    "l": 3,
    "h": 0,
    "source": [
     1534,
     2044,
     2040,
     16,
     128,
     24,
     184,
     808,
     632,
     1145,
     504
    ],
    "p": [
     4,
     3,
     5,
     1,
     0,
     2,
     10,
     9,
     8,
     7,
     6
    ],
    "flip": [
     0,
     9
    ]
   }
  }
 ],
 "twoFlip": [
  {
   "H": 73,
   "n": 8,
   "m": 100630383,
   "found": null,
   "w": {
    "flips": [
     [
      0,
      1
     ],
     [
      0,
      5
     ]
    ],
    "p": [
     7,
     6,
     5,
     4,
     3,
     2,
     1,
     0
    ],
    "source": [
     2,
     4,
     33,
     7,
     15,
     91,
     159,
     63
    ]
   }
  },
  {
   "H": 73,
   "n": 8,
   "m": 232251134,
   "found": null,
   "w": {
    "flips": [
     [
      0,
      1
     ],
     [
      0,
      5
     ]
    ],
    "p": [
     7,
     6,
     4,
     5,
     2,
     3,
     1,
     0
    ],
    "source": [
     32,
     9,
     11,
     161,
     15,
     86,
     31,
     119
    ]
   }
  },
  {
   "H": 71,
   "n": 8,
   "m": 213630846,
   "found": null,
   "w": {
    "flips": [
     [
      0,
      3
     ],
     [
      2,
      5
     ]
    ],
    "p": [
     6,
     7,
     4,
     5,
     2,
     3,
     0,
     1
    ],
    "source": [
     10,
     4,
     49,
     22,
     163,
     75,
     31,
     111
    ]
   }
  },
  {
   "H": 71,
   "n": 8,
   "m": 125501310,
   "found": null,
   "w": {
    "flips": [
     [
      0,
      2
     ],
     [
      2,
      3
     ]
    ],
    "p": [
     5,
     7,
     6,
     4,
     3,
     0,
     2,
     1
    ],
    "source": [
     6,
     4,
     72,
     19,
     71,
     31,
     171,
     63
    ]
   }
  },
  {
   "H": 71,
   "n": 8,
   "m": 100360061,
   "found": null,
   "w": {
    "flips": [
     [
      1,
      2
     ],
     [
      2,
      3
     ]
    ],
    "p": [
     6,
     7,
     5,
     4,
     3,
     2,
     0,
     1
    ],
    "source": [
     4,
     1,
     34,
     23,
     7,
     91,
     159,
     63
    ]
   }
  },
  {
   "H": 71,
   "n": 8,
   "m": 96452471,
   "found": null,
   "w": {
    "flips": [
     [
      1,
      2
     ],
     [
      2,
      5
     ]
    ],
    "p": [
     6,
     7,
     3,
     2,
     5,
     4,
     0,
     1
    ],
    "source": [
     16,
     1,
     51,
     7,
     42,
     75,
     159,
     63
    ]
   }
  }
 ]
}
```

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a — opus-2026-05-30-S1: close Boolean-cube bucket balance
- https://github.com/eliottcassidy2000/math/commit/b502adbe7e4268b85f91cdeb1c4dd33bcf32218b — boxeph-2026-07-16-S40: close-out -- ledger seam 1 closed (k=11 margin +0.12; W0 = 2.27 diam; propagation table complete) + HYP-7097
- https://github.com/eliottcassidy2000/math/commit/4e15d3c5d489c05b8f13eaf27b637d335b6c8056 — death-star-2026-07-21-S95: THM-2022 non-cancellation face_sum_frobenius (=Q-bar^p) + face_sum_ne_zero + charge_radial (kernel-pure); DvdK formalization roadmap (Monsky-algebraic ~4-9 person-months, analytic ~years, symbolic-coeff caveat); memory + reflection
The cube bucket, seam ledger and Frobenius noncancellation all retain a literal obstruction under compression; this is a concrete version of the archive's broad tower analogy. Hadamard's square-multiplier lift preserves one chosen witness, not every strong core; the six counterexamples identify that precise distinction.
