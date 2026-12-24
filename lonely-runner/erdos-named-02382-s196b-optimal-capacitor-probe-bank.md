# S196b: sharp all-phase capacitor bank for the 38 residual packets

Source [S196b log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70629), [residual status-topology ledger S194](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_status_topology_gate_codex_s194.out). This answers the requested extension from the two original mixed pairs to all 15 coarse ET+unit mixed-route fibers, retaining their actual row labels. Labels are those in the S194 full-bank audit, not necessarily the separately constructed S196 named controls.

## Physical common-phase probe and exact optimum

Each test is one actual phase t and returns a Boolean strict-safe bit for every physical row. Goal: every one of the 38 rows must receive at least one YES, and each of the 23 cross-route pairs in the same coarse fiber must receive at least one differing bit. A test can do both jobs; no route labels in the probe itself. All 61 requirements are explicit, and both goals refer only to this finite bank.

**Exact optimum for any real phases (not merely rational-denominator search): 11 common-phase probes.** Positivity-only optimum 6, route-pair separation-only optimum 5. There is an eleven-probe optimal bank with largest reduced denominator 41; that denominator horizon itself is optimal for proving all rows strict:
[
t in {19/41,17/41,1/13,1/10,1/9,5/23,1/11,1/8,8/27,3/23,9/25}.
]
Two actual rows (12→96, 12→180) have no strict rational witness with denominator <=40; 17/41 certifies both. Not every row's maximum is at its first strict witness. This is a finite bank optimality theorem, not a classification of arbitrary LRC14 rows.

Proof: rational endpoints (14k±1)/(14w) of all physical speed waves partition the folded circle [0,1/2]. Test **each endpoint itself** and a mediant of each adjacent pair; the strict bits are constant on each open cell, but the endpoint bits may differ, so both are essential. For this bank there are 43 distinct speeds, 2874 distinct folded endpoints including 0,1/2, and exactly 98 nonempty distinct requirement-coverage patterns. Every real test has one of these patterns or is useless, including irrational phases. Scanning rational clocks q<=500 gives no new pattern. Use exact integer inequalities 14*min(wa mod q,q−wa mod q)>q at each rational representative.

Index row-positivity constraints 0..37 in the supplied ledger order, then cross-route pairs 38..60 in lex order within each fiber. The following is an explicit **integer dual packing certificate** for the lower bound on the joint task: assign weight1 to requirements 0,1,38 and weight2 to 4,8,14,17,20,41,45,49,50. All others weight0. Total21. Every one of the 98 phase masks covers weight at most2, verified over *all endpoint and cell patterns*. Hence at least ceil(21/2)=11 phases are necessary. This dual was discovered by relaxation but the listed integer checks are independent, no floating tolerance.

For positivity only, six requirements indices 26, 19, 36, 35, 23, 31 are pairwise disjoint over the set of allowed probes. For separation only, five requirements 51, 45, 59, 53, 57 are pairwise disjoint. These give exact lower bounds6 and5. The supplied banks below attain them. The joint optimum is not a naked sum of independent capacities: it has its own 21/2 dual.

The same construction extends to any finite row/fiber bank and any named repair predicate: build complete physical phase patterns; weighted requirement dual certifies no smaller joint bank. This is a literal finite certificate, not a claim of small optimal banks uniformly across unbounded speed heights.

## Exact replay data

Row names, route labels, actual speeds, global M and geometric count data:
```json
[
  {
    "id": 0,
    "rows": [
      {
        "name": "single swap 11->99",
        "route": "COVERING-MOMENT",
        "M": "3/34",
        "mu": "119789/2522520",
        "k": 20,
        "p": 4,
        "W": [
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
          12,
          13,
          99
        ]
      },
      {
        "name": "single swap 11->15",
        "route": "Q-WITNESS",
        "M": "1/11",
        "mu": "4187/76440",
        "k": 10,
        "p": 4,
        "W": [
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
          12,
          13,
          15
        ]
      },
      {
        "name": "single swap 11->155",
        "route": "Q-WITNESS",
        "M": "1/11",
        "mu": "129251/2369640",
        "k": 18,
        "p": 4,
        "W": [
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
          12,
          13,
          155
        ]
      },
      {
        "name": "single swap 11->71",
        "route": "Q-WITNESS",
        "M": "1/11",
        "mu": "148229/2713620",
        "k": 12,
        "p": 4,
        "W": [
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
          12,
          13,
          71
        ]
      }
    ]
  },
  {
    "id": 1,
    "rows": [
      {
        "name": "single swap 13->143",
        "route": "COVERING-MOMENT",
        "M": "11/144",
        "mu": "4307/194040",
        "k": 20,
        "p": 6,
        "W": [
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
          143
        ]
      },
      {
        "name": "single swap 13->115",
        "route": "Q-WITNESS",
        "M": "1/13",
        "mu": "13469/405720",
        "k": 12,
        "p": 4,
        "W": [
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
          115
        ]
      },
      {
        "name": "single swap 13->31",
        "route": "Q-WITNESS",
        "M": "1/13",
        "mu": "194039/6015240",
        "k": 12,
        "p": 4,
        "W": [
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
          31
        ]
      },
      {
        "name": "single swap 13->59",
        "route": "Q-WITNESS",
        "M": "1/13",
        "mu": "53509/1635480",
        "k": 12,
        "p": 4,
        "W": [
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
          59
        ]
      }
    ]
  },
  {
    "id": 2,
    "rows": [
      {
        "name": "single swap 10->180",
        "route": "COVERING-MOMENT",
        "M": "18/187",
        "mu": "6599/315315",
        "k": 8,
        "p": 6,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          11,
          12,
          13,
          180
        ]
      },
      {
        "name": "single swap 10->152",
        "route": "Q-WITNESS",
        "M": "1/10",
        "mu": "1103/52668",
        "k": 6,
        "p": 6,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          11,
          12,
          13,
          152
        ]
      },
      {
        "name": "single swap 10->26",
        "route": "Q-WITNESS",
        "M": "1/10",
        "mu": "1520/63063",
        "k": 4,
        "p": 6,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          11,
          12,
          13,
          26
        ]
      }
    ]
  },
  {
    "id": 3,
    "rows": [
      {
        "name": "single swap 11->154",
        "route": "COVERING-MOMENT",
        "M": "14/157",
        "mu": "3953/76440",
        "k": 20,
        "p": 0,
        "W": [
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
          12,
          13,
          154
        ]
      },
      {
        "name": "single swap 11->70",
        "route": "Q-WITNESS",
        "M": "1/11",
        "mu": "587/10920",
        "k": 12,
        "p": 0,
        "W": [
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
          12,
          13,
          70
        ]
      },
      {
        "name": "single swap 11->98",
        "route": "Q-WITNESS",
        "M": "1/11",
        "mu": "28451/535080",
        "k": 14,
        "p": 0,
        "W": [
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
          12,
          13,
          98
        ]
      }
    ]
  },
  {
    "id": 4,
    "rows": [
      {
        "name": "single swap 8->152",
        "route": "COVERING-MOMENT",
        "M": "19/159",
        "mu": "63191/1597596",
        "k": 10,
        "p": 6,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          9,
          10,
          11,
          12,
          13,
          152
        ]
      },
      {
        "name": "single swap 8->180",
        "route": "Q-WITNESS",
        "M": "1/8",
        "mu": "12248/315315",
        "k": 12,
        "p": 6,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          9,
          10,
          11,
          12,
          13,
          180
        ]
      },
      {
        "name": "single swap 8->26",
        "route": "Q-WITNESS",
        "M": "1/8",
        "mu": "950/21021",
        "k": 4,
        "p": 6,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          9,
          10,
          11,
          12,
          13,
          26
        ]
      }
    ]
  },
  {
    "id": 5,
    "rows": [
      {
        "name": "single swap 9->99",
        "route": "COVERING-MOMENT",
        "M": "11/104",
        "mu": "8363/168168",
        "k": 12,
        "p": 4,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          10,
          11,
          12,
          13,
          99
        ]
      },
      {
        "name": "single swap 9->15",
        "route": "Q-WITNESS",
        "M": "1/9",
        "mu": "3273/56056",
        "k": 6,
        "p": 4,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          10,
          11,
          12,
          13,
          15
        ]
      },
      {
        "name": "single swap 9->155",
        "route": "Q-WITNESS",
        "M": "1/9",
        "mu": "15907/310310",
        "k": 12,
        "p": 4,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          10,
          11,
          12,
          13,
          155
        ]
      }
    ]
  },
  {
    "id": 6,
    "rows": [
      {
        "name": "magnitude liar 12->96",
        "route": "COVERING-MOMENT",
        "M": "8/101",
        "mu": "5219/840840",
        "k": 8,
        "p": 6,
        "W": [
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
          96
        ]
      },
      {
        "name": "single swap 11->123",
        "route": "Q-WITNESS",
        "M": "1/11",
        "mu": "39527/783510",
        "k": 12,
        "p": 6,
        "W": [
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
          12,
          13,
          123
        ]
      }
    ]
  },
  {
    "id": 7,
    "rows": [
      {
        "name": "single swap 11->121",
        "route": "COVERING-MOMENT",
        "M": "11/124",
        "mu": "463493/9249240",
        "k": 20,
        "p": 4,
        "W": [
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
          12,
          13,
          121
        ]
      },
      {
        "name": "single swap 11->163",
        "route": "Q-WITNESS",
        "M": "1/11",
        "mu": "662279/12459720",
        "k": 20,
        "p": 4,
        "W": [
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
          12,
          13,
          163
        ]
      }
    ]
  },
  {
    "id": 8,
    "rows": [
      {
        "name": "single swap 13->156",
        "route": "COVERING-MOMENT",
        "M": "12/157",
        "mu": "58301/2522520",
        "k": 22,
        "p": 6,
        "W": [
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
          156
        ]
      },
      {
        "name": "single swap 13->100",
        "route": "Q-WITNESS",
        "M": "1/13",
        "mu": "701/21560",
        "k": 12,
        "p": 4,
        "W": [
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
          100
        ]
      }
    ]
  },
  {
    "id": 9,
    "rows": [
      {
        "name": "single swap 12->180",
        "route": "COVERING-MOMENT",
        "M": "3/37",
        "mu": "2833/315315",
        "k": 8,
        "p": 6,
        "W": [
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
          180
        ]
      },
      {
        "name": "single swap 13->27",
        "route": "Q-WITNESS",
        "M": "1/13",
        "mu": "13691/582120",
        "k": 12,
        "p": 6,
        "W": [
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
          27
        ]
      }
    ]
  },
  {
    "id": 10,
    "rows": [
      {
        "name": "single swap 13->117",
        "route": "COVERING-MOMENT",
        "M": "9/118",
        "mu": "4609/229320",
        "k": 16,
        "p": 6,
        "W": [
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
          117
        ]
      },
      {
        "name": "single swap 13->61",
        "route": "Q-WITNESS",
        "M": "1/13",
        "mu": "130439/3945480",
        "k": 12,
        "p": 4,
        "W": [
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
          61
        ]
      }
    ]
  },
  {
    "id": 11,
    "rows": [
      {
        "name": "single swap 13->104",
        "route": "COVERING-MOMENT",
        "M": "8/105",
        "mu": "37/1960",
        "k": 14,
        "p": 6,
        "W": [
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
          104
        ]
      },
      {
        "name": "single swap 13->76",
        "route": "Q-WITNESS",
        "M": "1/13",
        "mu": "11143/335160",
        "k": 12,
        "p": 4,
        "W": [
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
          76
        ]
      }
    ]
  },
  {
    "id": 12,
    "rows": [
      {
        "name": "single swap 8->56",
        "route": "COVERING-MOMENT",
        "M": "1/9",
        "mu": "1471/42042",
        "k": 8,
        "p": 0,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          9,
          10,
          11,
          12,
          13,
          56
        ]
      },
      {
        "name": "single swap 8->140",
        "route": "Q-WITNESS",
        "M": "1/8",
        "mu": "556/15015",
        "k": 12,
        "p": 0,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          9,
          10,
          11,
          12,
          13,
          140
        ]
      }
    ]
  },
  {
    "id": 13,
    "rows": [
      {
        "name": "single swap 8->24",
        "route": "COVERING-MOMENT",
        "M": "3/31",
        "mu": "899/42042",
        "k": 8,
        "p": 6,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          9,
          10,
          11,
          12,
          13,
          24
        ]
      },
      {
        "name": "single swap 8->150",
        "route": "Q-WITNESS",
        "M": "1/8",
        "mu": "20747/525525",
        "k": 10,
        "p": 6,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          9,
          10,
          11,
          12,
          13,
          150
        ]
      }
    ]
  },
  {
    "id": 14,
    "rows": [
      {
        "name": "single swap 10->70",
        "route": "COVERING-MOMENT",
        "M": "1/11",
        "mu": "718/45045",
        "k": 8,
        "p": 0,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          11,
          12,
          13,
          70
        ]
      },
      {
        "name": "two drop(10, 13)->add(14, 27)",
        "route": "Q-WITNESS",
        "M": "1/10",
        "mu": "29959/582120",
        "k": 14,
        "p": 0,
        "W": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          11,
          12,
          14,
          27
        ]
      }
    ]
  }
]
```

Optimal banks (all phases), minimum-denominator restricted result, and exact dual weights:
```json
{
  "all": [
    {
      "possible": true,
      "Q": "all",
      "only": "both",
      "candidates": 60,
      "nodes": 236,
      "failed": [
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          3,
          1
        ],
        [
          4,
          2
        ],
        [
          5,
          3
        ],
        [
          6,
          4
        ],
        [
          7,
          6
        ],
        [
          8,
          30
        ],
        [
          9,
          70
        ],
        [
          10,
          106
        ]
      ],
      "optimal": 11,
      "phases": [
        {
          "t": [
            17,
            41
          ],
          "z": "68157440",
          "c": "40532396714491904"
        },
        {
          "t": [
            1,
            10
          ],
          "z": "137438955008",
          "c": "1152974418603935232"
        },
        {
          "t": [
            1,
            9
          ],
          "z": "786432",
          "c": "3377699721314304"
        },
        {
          "t": [
            5,
            23
          ],
          "z": "917504",
          "c": "917504"
        },
        {
          "t": [
            1,
            8
          ],
          "z": "42949771264",
          "c": "865535596335038464"
        },
        {
          "t": [
            1,
            13
          ],
          "z": "140291080416",
          "c": "1423153015702946016"
        },
        {
          "t": [
            19,
            41
          ],
          "z": "141650034928",
          "c": "1188950443275845872"
        },
        {
          "t": [
            8,
            27
          ],
          "z": "68719478016",
          "c": "1152939165512369408"
        },
        {
          "t": [
            3,
            23
          ],
          "z": "64424624128",
          "c": "64424624128"
        },
        {
          "t": [
            1,
            11
          ],
          "z": "10498062",
          "c": "13723829270491150"
        },
        {
          "t": [
            9,
            25
          ],
          "z": "14694415",
          "c": "4503599642064911"
        }
      ],
      "greedy": 11
    },
    {
      "possible": true,
      "Q": "all",
      "only": "positive",
      "candidates": 6,
      "nodes": 18,
      "failed": [
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          3,
          1
        ],
        [
          4,
          3
        ],
        [
          5,
          5
        ]
      ],
      "optimal": 6,
      "phases": [
        {
          "t": [
            9,
            25
          ],
          "z": "14694415",
          "c": "14694415"
        },
        {
          "t": [
            19,
            41
          ],
          "z": "141650034928",
          "c": "141650034928"
        },
        {
          "t": [
            4,
            39
          ],
          "z": "206158432000",
          "c": "206158432000"
        },
        {
          "t": [
            3,
            23
          ],
          "z": "64424624128",
          "c": "64424624128"
        },
        {
          "t": [
            5,
            23
          ],
          "z": "917504",
          "c": "917504"
        },
        {
          "t": [
            17,
            41
          ],
          "z": "68157440",
          "c": "68157440"
        }
      ],
      "greedy": 6
    },
    {
      "possible": true,
      "Q": "all",
      "only": "separate",
      "candidates": 6,
      "nodes": 15,
      "failed": [
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          3,
          3
        ],
        [
          4,
          4
        ]
      ],
      "optimal": 5,
      "phases": [
        {
          "t": [
            1,
            11
          ],
          "z": "10498062",
          "c": "13723829259993088"
        },
        {
          "t": [
            1,
            13
          ],
          "z": "140291080416",
          "c": "1423152875411865600"
        },
        {
          "t": [
            1,
            10
          ],
          "z": "137438955008",
          "c": "1152974281164980224"
        },
        {
          "t": [
            1,
            8
          ],
          "z": "42949771264",
          "c": "865535553385267200"
        },
        {
          "t": [
            1,
            9
          ],
          "z": "786432",
          "c": "3377699720527872"
        }
      ],
      "greedy": 5
    }
  ],
  "denominator41": {
    "possible": true,
    "Q": 41,
    "only": "both",
    "candidates": 26,
    "nodes": 67,
    "failed": [
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        3,
        1
      ],
      [
        4,
        2
      ],
      [
        5,
        3
      ],
      [
        6,
        5
      ],
      [
        7,
        6
      ],
      [
        8,
        8
      ],
      [
        9,
        12
      ],
      [
        10,
        16
      ]
    ],
    "optimal": 11,
    "phases": [
      {
        "t": [
          19,
          41
        ],
        "z": "141650034928",
        "c": "1188950443275845872"
      },
      {
        "t": [
          17,
          41
        ],
        "z": "68157440",
        "c": "40532396714491904"
      },
      {
        "t": [
          1,
          13
        ],
        "z": "140291080416",
        "c": "1423153015702946016"
      },
      {
        "t": [
          1,
          10
        ],
        "z": "137438955008",
        "c": "1152974418603935232"
      },
      {
        "t": [
          1,
          9
        ],
        "z": "786432",
        "c": "3377699721314304"
      },
      {
        "t": [
          5,
          23
        ],
        "z": "917504",
        "c": "917504"
      },
      {
        "t": [
          1,
          11
        ],
        "z": "10498062",
        "c": "13723829270491150"
      },
      {
        "t": [
          1,
          8
        ],
        "z": "42949771264",
        "c": "865535596335038464"
      },
      {
        "t": [
          8,
          27
        ],
        "z": "68719478016",
        "c": "1152939165512369408"
      },
      {
        "t": [
          3,
          23
        ],
        "z": "64424624128",
        "c": "64424624128"
      },
      {
        "t": [
          9,
          25
        ],
        "z": "14694415",
        "c": "4503599642064911"
      }
    ],
    "greedy": 11
  },
  "dual": [
    1,
    1,
    0,
    0,
    2,
    0,
    0,
    0,
    2,
    0,
    0,
    0,
    0,
    0,
    2,
    0,
    0,
    2,
    0,
    0,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    2,
    0,
    0,
    0,
    2,
    0,
    0,
    0,
    2,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "packs": {
    "p": [
      26,
      19,
      36,
      35,
      23,
      31
    ],
    "s": [
      51,
      45,
      59,
      53,
      57
    ]
  }
}
```

Runnable JavaScript: uses exact integer arithmetic for the phases of these small speeds and BigInt for 61 requirements. Input above is the archived parsed groups. Mediant representatives avoid midpoint denominator inflation. This code constructs every pattern and searches with dominance and memoization; the dual/packing checks below independently prove minimality.
```js

function gcd(a,b){return b?gcd(b,a%b):a}function rat(a,b){let g=gcd(Math.abs(a),b);return[a/g,b/g]}function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function build(groups){let rows=[],pairs=[];for(let g of groups){let off=rows.length;rows.push(...g.rows.map(r=>({...r,fiber:g.id})));for(let i=0;i<g.rows.length;i++)for(let j=i+1;j<g.rows.length;j++)if(g.rows[i].route!==g.rows[j].route)pairs.push([off+i,off+j])}let speeds=[...new Set(rows.flatMap(r=>r.W))];let E=new Map([['0/1',[0,1]],['1/2',[1,2]]]);for(let w of speeds)for(let k=0;2*k<=w;k++)for(let s of [-1,1]){let t=rat(14*k+s,14*w);if(cmp(t,[0,1])>=0&&cmp(t,[1,2])<=0)E.set(t.join('/'),t)}let X=[...E.values()].sort(cmp);function mask(t){let [a,b]=t;let flags=rows.map(({W})=>W.every(w=>{let d=w*a%b;return 14*Math.min(d,b-d)>b}));let z=0n,c=0n;for(let i=0;i<flags.length;i++)if(flags[i])z|=1n<<BigInt(i);c=z;for(let i=0;i<pairs.length;i++){let[u,v]=pairs[i];if(flags[u]!==flags[v])c|=1n<<BigInt(rows.length+i)}return{z,c}}
let cand=new Map();function take(t){let {z,c}=mask(t);if(!c)return;let k=c.toString();let old=cand.get(k);if(!old||t[1]<old.t[1])cand.set(k,{t,z:String(z),c:String(c)});}
for(let i=0;i<X.length;i++){take(X[i]);if(i)take(rat(X[i][0]+X[i-1][0],X[i][1]+X[i-1][1]))} // mediant inside each open cell
let initial=cand.size;for(let q=2;q<=500;q++)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1)take([a,q]);if(cand.size!==initial)throw Error("incomplete cells");
let A=[...cand.values()].sort((a,b)=>a.t[1]-b.t[1]);return{rows,pairs,A,endpointCount:X.length,speeds:speeds.length}}


const pop=z=>{let n=0;for(;z;z&=z-1n)n++;return n};
function optimize(bank,Q=Infinity,limit=null,only="both"){let {rows,pairs,A}=bank;let n=rows.length+pairs.length,all=(1n<<BigInt(n))-1n;if(only==="positive")all=(1n<<BigInt(rows.length))-1n;if(only==="separate")all=all^((1n<<BigInt(rows.length))-1n);let C=A.filter(x=>x.t[1]<=Q).map(x=>({...x,c:BigInt(x.c)&all})).filter(x=>x.c);C=C.filter((x,i)=>!C.some((y,j)=>i!==j&&(x.c&y.c)===x.c&&(x.c!==y.c||j<i)));let by=Array.from({length:n},(_,i)=>C.map((x,j)=>x.c&(1n<<BigInt(i))?j:-1).filter(j=>j>=0));let full=C.reduce((a,b)=>a|b.c,0n);if(full!==all)return{possible:false,Q,uncovered:String(all^full),candidates:C.length};let greedy=[],R=all;while(R){let best=0;for(let i=1;i<C.length;i++)if(pop(C[i].c&R)>pop(C[best].c&R))best=i;greedy.push(best);R&=~C[best].c}
let nodes=0,vis=new Map();function dfs(R,k,chosen){nodes++;if(!R)return chosen;if(k===0)return null;let prev=vis.get(R);if(prev!==undefined&&prev>=k)return null;vis.set(R,k);let max=0;for(let x of C)max=Math.max(max,pop(x.c&R));if(pop(R)>max*k)return null;let opts=null;for(let i=0;i<n;i++)if(R&(1n<<BigInt(i))){if(opts===null||by[i].length<opts.length)opts=by[i];}let ranked=opts.slice().sort((i,j)=>pop(C[j].c&R)-pop(C[i].c&R));for(let i of ranked){let result=dfs(R&~C[i].c,k-1,chosen.concat(i));if(result)return result;}return null}
let sol=null,failed=[];for(let k=1;k<=(limit??greedy.length);k++){vis.clear();let before=nodes;sol=dfs(all,k,[]);if(sol)break;failed.push([k,nodes-before]);}return{possible:!!sol,Q:Q===Infinity?"all":Q,only,candidates:C.length,nodes,failed,optimal:sol?.length??null,phases:sol?.map(i=>({t:C[i].t,z:C[i].z,c:String(C[i].c)}))??[],greedy:greedy.length}}

const groups=[{"id":0,"rows":[{"name":"single swap 11->99","route":"COVERING-MOMENT","M":"3/34","mu":"119789/2522520","k":20,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,99]},{"name":"single swap 11->15","route":"Q-WITNESS","M":"1/11","mu":"4187/76440","k":10,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,15]},{"name":"single swap 11->155","route":"Q-WITNESS","M":"1/11","mu":"129251/2369640","k":18,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,155]},{"name":"single swap 11->71","route":"Q-WITNESS","M":"1/11","mu":"148229/2713620","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,71]}]},{"id":1,"rows":[{"name":"single swap 13->143","route":"COVERING-MOMENT","M":"11/144","mu":"4307/194040","k":20,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,143]},{"name":"single swap 13->115","route":"Q-WITNESS","M":"1/13","mu":"13469/405720","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,115]},{"name":"single swap 13->31","route":"Q-WITNESS","M":"1/13","mu":"194039/6015240","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,31]},{"name":"single swap 13->59","route":"Q-WITNESS","M":"1/13","mu":"53509/1635480","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,59]}]},{"id":2,"rows":[{"name":"single swap 10->180","route":"COVERING-MOMENT","M":"18/187","mu":"6599/315315","k":8,"p":6,"W":[1,2,3,4,5,6,7,8,9,11,12,13,180]},{"name":"single swap 10->152","route":"Q-WITNESS","M":"1/10","mu":"1103/52668","k":6,"p":6,"W":[1,2,3,4,5,6,7,8,9,11,12,13,152]},{"name":"single swap 10->26","route":"Q-WITNESS","M":"1/10","mu":"1520/63063","k":4,"p":6,"W":[1,2,3,4,5,6,7,8,9,11,12,13,26]}]},{"id":3,"rows":[{"name":"single swap 11->154","route":"COVERING-MOMENT","M":"14/157","mu":"3953/76440","k":20,"p":0,"W":[1,2,3,4,5,6,7,8,9,10,12,13,154]},{"name":"single swap 11->70","route":"Q-WITNESS","M":"1/11","mu":"587/10920","k":12,"p":0,"W":[1,2,3,4,5,6,7,8,9,10,12,13,70]},{"name":"single swap 11->98","route":"Q-WITNESS","M":"1/11","mu":"28451/535080","k":14,"p":0,"W":[1,2,3,4,5,6,7,8,9,10,12,13,98]}]},{"id":4,"rows":[{"name":"single swap 8->152","route":"COVERING-MOMENT","M":"19/159","mu":"63191/1597596","k":10,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,152]},{"name":"single swap 8->180","route":"Q-WITNESS","M":"1/8","mu":"12248/315315","k":12,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,180]},{"name":"single swap 8->26","route":"Q-WITNESS","M":"1/8","mu":"950/21021","k":4,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,26]}]},{"id":5,"rows":[{"name":"single swap 9->99","route":"COVERING-MOMENT","M":"11/104","mu":"8363/168168","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,10,11,12,13,99]},{"name":"single swap 9->15","route":"Q-WITNESS","M":"1/9","mu":"3273/56056","k":6,"p":4,"W":[1,2,3,4,5,6,7,8,10,11,12,13,15]},{"name":"single swap 9->155","route":"Q-WITNESS","M":"1/9","mu":"15907/310310","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,10,11,12,13,155]}]},{"id":6,"rows":[{"name":"magnitude liar 12->96","route":"COVERING-MOMENT","M":"8/101","mu":"5219/840840","k":8,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,13,96]},{"name":"single swap 11->123","route":"Q-WITNESS","M":"1/11","mu":"39527/783510","k":12,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,12,13,123]}]},{"id":7,"rows":[{"name":"single swap 11->121","route":"COVERING-MOMENT","M":"11/124","mu":"463493/9249240","k":20,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,121]},{"name":"single swap 11->163","route":"Q-WITNESS","M":"1/11","mu":"662279/12459720","k":20,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,163]}]},{"id":8,"rows":[{"name":"single swap 13->156","route":"COVERING-MOMENT","M":"12/157","mu":"58301/2522520","k":22,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,156]},{"name":"single swap 13->100","route":"Q-WITNESS","M":"1/13","mu":"701/21560","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,100]}]},{"id":9,"rows":[{"name":"single swap 12->180","route":"COVERING-MOMENT","M":"3/37","mu":"2833/315315","k":8,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,13,180]},{"name":"single swap 13->27","route":"Q-WITNESS","M":"1/13","mu":"13691/582120","k":12,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,27]}]},{"id":10,"rows":[{"name":"single swap 13->117","route":"COVERING-MOMENT","M":"9/118","mu":"4609/229320","k":16,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,117]},{"name":"single swap 13->61","route":"Q-WITNESS","M":"1/13","mu":"130439/3945480","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,61]}]},{"id":11,"rows":[{"name":"single swap 13->104","route":"COVERING-MOMENT","M":"8/105","mu":"37/1960","k":14,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,104]},{"name":"single swap 13->76","route":"Q-WITNESS","M":"1/13","mu":"11143/335160","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,76]}]},{"id":12,"rows":[{"name":"single swap 8->56","route":"COVERING-MOMENT","M":"1/9","mu":"1471/42042","k":8,"p":0,"W":[1,2,3,4,5,6,7,9,10,11,12,13,56]},{"name":"single swap 8->140","route":"Q-WITNESS","M":"1/8","mu":"556/15015","k":12,"p":0,"W":[1,2,3,4,5,6,7,9,10,11,12,13,140]}]},{"id":13,"rows":[{"name":"single swap 8->24","route":"COVERING-MOMENT","M":"3/31","mu":"899/42042","k":8,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,24]},{"name":"single swap 8->150","route":"Q-WITNESS","M":"1/8","mu":"20747/525525","k":10,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,150]}]},{"id":14,"rows":[{"name":"single swap 10->70","route":"COVERING-MOMENT","M":"1/11","mu":"718/45045","k":8,"p":0,"W":[1,2,3,4,5,6,7,8,9,11,12,13,70]},{"name":"two drop(10, 13)->add(14, 27)","route":"Q-WITNESS","M":"1/10","mu":"29959/582120","k":14,"p":0,"W":[1,2,3,4,5,6,7,8,9,11,12,14,27]}]}];
const bank=build(groups), sol=optimize(bank), pos=optimize(bank,Infinity,null,'positive'), sep=optimize(bank,Infinity,null,'separate');
if(bank.rows.length!==38||bank.pairs.length!==23||bank.endpointCount!==2874||bank.A.length!==98||sol.optimal!==11||pos.optimal!==6||sep.optimal!==5)throw Error('unexpected bank');
const weights=[1,1,0,0,2,0,0,0,2,0,0,0,0,0,2,0,0,2,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,2,0,0,0,2,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0], packs={"p":[26,19,36,35,23,31],"s":[51,45,59,53,57]};
for(const x of bank.A){const z=BigInt(x.c);if(weights.reduce((a,b,i)=>a+(z&(1n<<BigInt(i))?b:0),0)>2)throw Error('dual invalid');for(const set of [packs.p,packs.s])if(set.filter(i=>z&(1n<<BigInt(i))).length>1)throw Error('packing invalid');}
if(weights.reduce((a,b)=>a+b,0)!==21)throw Error('weight total');
const q40=optimize(bank,40,11),q41=optimize(bank,41,11);if(q40.possible||q41.optimal!==11)throw Error('horizon');
console.log({sol,pos,sep,q40,q41});
```

## Three roots and peer bridge

* [S190 common-clock repair](https://github.com/eliottcassidy2000/each-problem/commit/573305ec071485cea721f0ae05bd7a61c855f77a) separates common feasible phase from separate witnesses; the new bank imposes both per-row positivity and cross-route distinction.
* [S191 normalized multi-gap Hall](https://github.com/eliottcassidy2000/each-problem/commit/45da1dcd14d8528ffa920255d137b3bb25b5a41a) uses complete menus and positive dual; here the exact dual is 21/2, slightly larger than the size10 disjoint-demand packing.
* [S195 two-switch physical Haar](https://github.com/eliottcassidy2000/each-problem/commit/3911c000267e52242652205e02451ff42dd62c23) demonstrates scalar zero can hide support; probe masks retain actual support rather than aggregate cancellation.
* Peer [Euler shared-address minimum bank](https://github.com/eliottcassidy2000/each-problem/commit/5db4d8fa90dd3e4a72bc8017ba15a3b664e3c6de) uses named time-lane agreement and exact distance; here exact phase cells yield a different joint set-cover receiver. [Euclid variable-width citation chain](https://github.com/eliottcassidy2000/each-problem/commit/28aa0b850a0ed282427f2f8a9bd55151d9229ad7) and [Shannon weighted seams](https://github.com/eliottcassidy2000/each-problem/commit/824061d65c981c45afdfa970da05ae82cdcb06f2) supply complementary physical joint constraints: local budget alone never certifies common closure.

Next S197. All 38 named rows individually strict, unrestricted LRC14 open.
