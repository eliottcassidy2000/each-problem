# Exact odd-prime-axis debt for the five remaining coefficients

In response to Hadamard's mixed even/non-dyadic doubling-order obstruction, with [historical eight-guard census](https://github.com/eliottcassidy2000/math/blob/e8294eec9005c439c8db2b4188b3c5133773b07f/research/hadamard-eight-guard-cover-and-two-axis-perfect-graph.md). This is a conditional necessary property of any covering collection of prime divisors of k*2^n+1, not a proof of primality, Sierpinski status or a decision that a finite cover exists.

For a guard prime p define its odd-axis set A(p) to be the set of odd prime divisors of ord_p(2). Given any putative prime covering of all exponents, let U be the union of the odd-axis sets of all its guards. At every fixed exponent n at least one prime factor p of k*2^n+1 must be in the cover. Consequently U contains at least one of the sets A(p) for the complete factorization of that term. This is a monotone exact constraint on the global axes, not a count of guards or a heuristic density.

For each coefficient all terms at exponents 1 through 46 are factored and checked. The minimum cardinalities of U satisfying these finite constraints are respectively **3,2,3,3,4** for k=21181,22699,24737,55459,67607. In each case the following much smaller witness core alone certifies the lower bound. The given sets w attain the bound for the finite bank only; this does not show that they cover all exponents or that any actual covering collection exists.

[
  {
    "K": 21181,
    "cap": 3,
    "w": [
      "13367",
      "3",
      "11"
    ],
    "core": [
      {
        "n": 20,
        "fac": [
          "83077",
          "267341"
        ],
        "orders": [
          [
            "83077",
            "1932"
          ],
          [
            "267341",
            "53468"
          ]
        ],
        "opts": [
          [
            "3",
            "7",
            "23"
          ],
          [
            "13367"
          ]
        ]
      },
      {
        "n": 36,
        "fac": [
          "7",
          "11",
          "41",
          "421",
          "10211",
          "107251"
        ],
        "orders": [
          [
            "7",
            "3"
          ],
          [
            "11",
            "10"
          ],
          [
            "41",
            "20"
          ],
          [
            "421",
            "420"
          ],
          [
            "10211",
            "2042"
          ],
          [
            "107251",
            "390"
          ]
        ],
        "opts": [
          [
            "3"
          ],
          [
            "5"
          ],
          [
            "5"
          ],
          [
            "3",
            "5",
            "7"
          ],
          [
            "1021"
          ],
          [
            "3",
            "5",
            "13"
          ]
        ]
      },
      {
        "n": 44,
        "fac": [
          "89",
          "353",
          "2887237",
          "4107893"
        ],
        "orders": [
          [
            "89",
            "11"
          ],
          [
            "353",
            "88"
          ],
          [
            "2887237",
            "262476"
          ],
          [
            "4107893",
            "4107892"
          ]
        ],
        "opts": [
          [
            "11"
          ],
          [
            "11"
          ],
          [
            "3",
            "23",
            "317"
          ],
          [
            "23",
            "44651"
          ]
        ]
      }
    ]
  },
  {
    "K": 22699,
    "cap": 2,
    "w": [
      "5",
      "3"
    ],
    "core": [
      {
        "n": 38,
        "fac": [
          "7",
          "109",
          "3539",
          "2310688801"
        ],
        "orders": [
          [
            "7",
            "3"
          ],
          [
            "109",
            "36"
          ],
          [
            "3539",
            "3538"
          ],
          [
            "2310688801",
            "72209025"
          ]
        ],
        "opts": [
          [
            "3"
          ],
          [
            "3"
          ],
          [
            "29",
            "61"
          ],
          [
            "3",
            "5",
            "7",
            "19",
            "127"
          ]
        ]
      },
      {
        "n": 46,
        "fac": [
          "11",
          "233",
          "1213",
          "5507",
          "6329",
          "14741"
        ],
        "orders": [
          [
            "11",
            "10"
          ],
          [
            "233",
            "29"
          ],
          [
            "1213",
            "1212"
          ],
          [
            "5507",
            "5506"
          ],
          [
            "6329",
            "3164"
          ],
          [
            "14741",
            "14740"
          ]
        ],
        "opts": [
          [
            "5"
          ],
          [
            "29"
          ],
          [
            "3",
            "101"
          ],
          [
            "2753"
          ],
          [
            "7",
            "113"
          ],
          [
            "5",
            "11",
            "67"
          ]
        ]
      }
    ]
  },
  {
    "K": 24737,
    "cap": 3,
    "w": [
      "3",
      "151",
      "251"
    ],
    "core": [
      {
        "n": 7,
        "fac": [
          "907",
          "3491"
        ],
        "orders": [
          [
            "907",
            "906"
          ],
          [
            "3491",
            "3490"
          ]
        ],
        "opts": [
          [
            "3",
            "151"
          ],
          [
            "5",
            "349"
          ]
        ]
      },
      {
        "n": 31,
        "fac": [
          "503",
          "12689",
          "8323031"
        ],
        "orders": [
          [
            "503",
            "251"
          ],
          [
            "12689",
            "6344"
          ],
          [
            "8323031",
            "4161515"
          ]
        ],
        "opts": [
          [
            "251"
          ],
          [
            "13",
            "61"
          ],
          [
            "5",
            "17",
            "173",
            "283"
          ]
        ]
      }
    ]
  },
  {
    "K": 55459,
    "cap": 3,
    "w": [
      "3",
      "5",
      "23"
    ],
    "core": [
      {
        "n": 22,
        "fac": [
          "11",
          "709",
          "1151",
          "25913"
        ],
        "orders": [
          [
            "11",
            "10"
          ],
          [
            "709",
            "708"
          ],
          [
            "1151",
            "575"
          ],
          [
            "25913",
            "3239"
          ]
        ],
        "opts": [
          [
            "5"
          ],
          [
            "3",
            "59"
          ],
          [
            "5",
            "23"
          ],
          [
            "41",
            "79"
          ]
        ]
      },
      {
        "n": 38,
        "fac": [
          "7",
          "2177779120172471"
        ],
        "orders": [
          [
            "7",
            "3"
          ],
          [
            "2177779120172471",
            "1088889560086235"
          ]
        ],
        "opts": [
          [
            "3"
          ],
          [
            "5",
            "217777912017247"
          ]
        ]
      },
      {
        "n": 46,
        "fac": [
          "47",
          "19477",
          "208889",
          "20408747"
        ],
        "orders": [
          [
            "47",
            "23"
          ],
          [
            "19477",
            "6492"
          ],
          [
            "208889",
            "26111"
          ],
          [
            "20408747",
            "20408746"
          ]
        ],
        "opts": [
          [
            "23"
          ],
          [
            "3",
            "541"
          ],
          [
            "26111"
          ],
          [
            "43",
            "307",
            "773"
          ]
        ]
      }
    ]
  },
  {
    "K": 67607,
    "cap": 4,
    "w": [
      "7",
      "13",
      "17",
      "5"
    ],
    "core": [
      {
        "n": 11,
        "fac": [
          "19",
          "29",
          "251287"
        ],
        "orders": [
          [
            "19",
            "18"
          ],
          [
            "29",
            "28"
          ],
          [
            "251287",
            "41881"
          ]
        ],
        "opts": [
          [
            "3"
          ],
          [
            "7"
          ],
          [
            "7",
            "31",
            "193"
          ]
        ]
      },
      {
        "n": 27,
        "fac": [
          "198017",
          "45824641"
        ],
        "orders": [
          [
            "198017",
            "99008"
          ],
          [
            "45824641",
            "381872"
          ]
        ],
        "opts": [
          [
            "7",
            "13",
            "17"
          ],
          [
            "29",
            "823"
          ]
        ]
      },
      {
        "n": 35,
        "fac": [
          "11",
          "22129",
          "9543046483"
        ],
        "orders": [
          [
            "11",
            "10"
          ],
          [
            "22129",
            "3688"
          ],
          [
            "9543046483",
            "9543046482"
          ]
        ],
        "opts": [
          [
            "5"
          ],
          [
            "461"
          ],
          [
            "3",
            "176723083"
          ]
        ]
      }
    ]
  }
]

To replay the finite set search, start with U empty. If a term has no option set contained in U, choose that unsatisfied term and branch over its option sets A(p), replacing U by U union A(p). Prune any branch beyond the proposed size cap. A branch with no unsatisfied rows is feasible. All feasible U extend one of these options at every branch, so this is exhaustive. The displayed cores can also be inspected directly: for 24737, exponent 7 forces either {3,151} or {5,349}, neither suffices for exponent 31. For 67607, exponent 27 needs either {7,13,17} or {29,823}; the former needs a new axis for exponent 35, and the latter needs at least two additional axes to meet both exponents 11 and 35. This shows how a few named terms force genuinely different axes without assuming independence of different guards.

## Exact primality and order certificates

For each prime factor in the displayed witness cores, and all prime factors of their orders, recursive Lucas primality certificates were constructed using complete factorization of p−1 and one integer base g with pow(g,p−1,p)=1 and gcd(pow(g,(p−1)/q,p)−1,p)=1 for every prime q|(p−1). The recursion includes all such q, down to 2. These checks prove primality, not merely probable primality. For each order d verify d|p−1, pow(2,d,p)=1, and pow(2,d/q,p)≠1 for every prime q|d. Verify product of the listed prime factors equals k*2^n+1. All these tests were performed exactly on the displayed core. The exploratory scan used deterministic 64-bit Miller–Rabin and Pollard rho; the independent core certificate below removes reliance on those search choices.

{
  "2": {},
  "3": {
    "factor": [
      "2"
    ],
    "base": "2"
  },
  "5": {
    "factor": [
      "2",
      "2"
    ],
    "base": "2"
  },
  "7": {
    "factor": [
      "2",
      "3"
    ],
    "base": "3"
  },
  "11": {
    "factor": [
      "2",
      "5"
    ],
    "base": "2"
  },
  "13": {
    "factor": [
      "2",
      "2",
      "3"
    ],
    "base": "2"
  },
  "17": {
    "factor": [
      "2",
      "2",
      "2",
      "2"
    ],
    "base": "3"
  },
  "19": {
    "factor": [
      "2",
      "3",
      "3"
    ],
    "base": "2"
  },
  "23": {
    "factor": [
      "2",
      "11"
    ],
    "base": "5"
  },
  "29": {
    "factor": [
      "2",
      "2",
      "7"
    ],
    "base": "2"
  },
  "31": {
    "factor": [
      "2",
      "3",
      "5"
    ],
    "base": "3"
  },
  "41": {
    "factor": [
      "2",
      "2",
      "2",
      "5"
    ],
    "base": "6"
  },
  "43": {
    "factor": [
      "2",
      "3",
      "7"
    ],
    "base": "3"
  },
  "47": {
    "factor": [
      "2",
      "23"
    ],
    "base": "5"
  },
  "59": {
    "factor": [
      "2",
      "29"
    ],
    "base": "2"
  },
  "61": {
    "factor": [
      "2",
      "2",
      "3",
      "5"
    ],
    "base": "2"
  },
  "67": {
    "factor": [
      "2",
      "3",
      "11"
    ],
    "base": "2"
  },
  "79": {
    "factor": [
      "2",
      "3",
      "13"
    ],
    "base": "3"
  },
  "89": {
    "factor": [
      "2",
      "2",
      "2",
      "11"
    ],
    "base": "3"
  },
  "97": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "3"
    ],
    "base": "5"
  },
  "101": {
    "factor": [
      "2",
      "2",
      "5",
      "5"
    ],
    "base": "2"
  },
  "109": {
    "factor": [
      "2",
      "2",
      "3",
      "3",
      "3"
    ],
    "base": "6"
  },
  "113": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "7"
    ],
    "base": "3"
  },
  "127": {
    "factor": [
      "2",
      "3",
      "3",
      "7"
    ],
    "base": "3"
  },
  "137": {
    "factor": [
      "2",
      "2",
      "2",
      "17"
    ],
    "base": "3"
  },
  "151": {
    "factor": [
      "2",
      "3",
      "5",
      "5"
    ],
    "base": "6"
  },
  "163": {
    "factor": [
      "2",
      "3",
      "3",
      "3",
      "3"
    ],
    "base": "2"
  },
  "173": {
    "factor": [
      "2",
      "2",
      "43"
    ],
    "base": "2"
  },
  "193": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "3"
    ],
    "base": "5"
  },
  "233": {
    "factor": [
      "2",
      "2",
      "2",
      "29"
    ],
    "base": "3"
  },
  "251": {
    "factor": [
      "2",
      "5",
      "5",
      "5"
    ],
    "base": "6"
  },
  "283": {
    "factor": [
      "2",
      "3",
      "47"
    ],
    "base": "3"
  },
  "307": {
    "factor": [
      "2",
      "3",
      "3",
      "17"
    ],
    "base": "5"
  },
  "317": {
    "factor": [
      "2",
      "2",
      "79"
    ],
    "base": "2"
  },
  "349": {
    "factor": [
      "2",
      "2",
      "3",
      "29"
    ],
    "base": "2"
  },
  "353": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "11"
    ],
    "base": "3"
  },
  "373": {
    "factor": [
      "2",
      "2",
      "3",
      "31"
    ],
    "base": "2"
  },
  "421": {
    "factor": [
      "2",
      "2",
      "3",
      "5",
      "7"
    ],
    "base": "2"
  },
  "461": {
    "factor": [
      "2",
      "2",
      "5",
      "23"
    ],
    "base": "2"
  },
  "503": {
    "factor": [
      "2",
      "251"
    ],
    "base": "5"
  },
  "541": {
    "factor": [
      "2",
      "2",
      "3",
      "3",
      "3",
      "5"
    ],
    "base": "2"
  },
  "709": {
    "factor": [
      "2",
      "2",
      "3",
      "59"
    ],
    "base": "2"
  },
  "773": {
    "factor": [
      "2",
      "2",
      "193"
    ],
    "base": "2"
  },
  "823": {
    "factor": [
      "2",
      "3",
      "137"
    ],
    "base": "3"
  },
  "907": {
    "factor": [
      "2",
      "3",
      "151"
    ],
    "base": "2"
  },
  "929": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "29"
    ],
    "base": "3"
  },
  "1021": {
    "factor": [
      "2",
      "2",
      "3",
      "5",
      "17"
    ],
    "base": "10"
  },
  "1151": {
    "factor": [
      "2",
      "5",
      "5",
      "23"
    ],
    "base": "17"
  },
  "1213": {
    "factor": [
      "2",
      "2",
      "3",
      "101"
    ],
    "base": "2"
  },
  "1747": {
    "factor": [
      "2",
      "3",
      "3",
      "97"
    ],
    "base": "2"
  },
  "2753": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "43"
    ],
    "base": "3"
  },
  "3491": {
    "factor": [
      "2",
      "5",
      "349"
    ],
    "base": "2"
  },
  "3539": {
    "factor": [
      "2",
      "29",
      "61"
    ],
    "base": "2"
  },
  "5507": {
    "factor": [
      "2",
      "2753"
    ],
    "base": "2"
  },
  "6329": {
    "factor": [
      "2",
      "2",
      "2",
      "7",
      "113"
    ],
    "base": "3"
  },
  "10211": {
    "factor": [
      "2",
      "5",
      "1021"
    ],
    "base": "6"
  },
  "11311": {
    "factor": [
      "2",
      "3",
      "5",
      "13",
      "29"
    ],
    "base": "3"
  },
  "12689": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "13",
      "61"
    ],
    "base": "3"
  },
  "13367": {
    "factor": [
      "2",
      "41",
      "163"
    ],
    "base": "5"
  },
  "14741": {
    "factor": [
      "2",
      "2",
      "5",
      "11",
      "67"
    ],
    "base": "2"
  },
  "19477": {
    "factor": [
      "2",
      "2",
      "3",
      "3",
      "541"
    ],
    "base": "6"
  },
  "22129": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "3",
      "461"
    ],
    "base": "19"
  },
  "25913": {
    "factor": [
      "2",
      "2",
      "2",
      "41",
      "79"
    ],
    "base": "3"
  },
  "26111": {
    "factor": [
      "2",
      "5",
      "7",
      "373"
    ],
    "base": "7"
  },
  "44651": {
    "factor": [
      "2",
      "5",
      "5",
      "19",
      "47"
    ],
    "base": "2"
  },
  "83077": {
    "factor": [
      "2",
      "2",
      "3",
      "7",
      "23",
      "43"
    ],
    "base": "14"
  },
  "107251": {
    "factor": [
      "2",
      "3",
      "5",
      "5",
      "5",
      "11",
      "13"
    ],
    "base": "3"
  },
  "198017": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "7",
      "13",
      "17"
    ],
    "base": "6"
  },
  "208889": {
    "factor": [
      "2",
      "2",
      "2",
      "26111"
    ],
    "base": "3"
  },
  "251287": {
    "factor": [
      "2",
      "3",
      "7",
      "31",
      "193"
    ],
    "base": "5"
  },
  "267341": {
    "factor": [
      "2",
      "2",
      "5",
      "13367"
    ],
    "base": "3"
  },
  "475649": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "929"
    ],
    "base": "3"
  },
  "951299": {
    "factor": [
      "2",
      "475649"
    ],
    "base": "2"
  },
  "2887237": {
    "factor": [
      "2",
      "2",
      "3",
      "3",
      "11",
      "23",
      "317"
    ],
    "base": "13"
  },
  "4107893": {
    "factor": [
      "2",
      "2",
      "23",
      "44651"
    ],
    "base": "2"
  },
  "8323031": {
    "factor": [
      "2",
      "5",
      "17",
      "173",
      "283"
    ],
    "base": "13"
  },
  "9817949": {
    "factor": [
      "2",
      "2",
      "7",
      "31",
      "11311"
    ],
    "base": "2"
  },
  "20408747": {
    "factor": [
      "2",
      "43",
      "307",
      "773"
    ],
    "base": "2"
  },
  "45824641": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "3",
      "5",
      "29",
      "823"
    ],
    "base": "13"
  },
  "176723083": {
    "factor": [
      "2",
      "3",
      "3",
      "9817949"
    ],
    "base": "11"
  },
  "2310688801": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "3",
      "3",
      "5",
      "5",
      "7",
      "19",
      "19",
      "127"
    ],
    "base": "13"
  },
  "1728396127121": {
    "factor": [
      "2",
      "2",
      "2",
      "2",
      "5",
      "13",
      "1747",
      "951299"
    ],
    "base": "3"
  },
  "217777912017247": {
    "factor": [
      "2",
      "3",
      "3",
      "7",
      "1728396127121"
    ],
    "base": "5"
  },
  "2177779120172471": {
    "factor": [
      "2",
      "5",
      "217777912017247"
    ],
    "base": "7"
  },
  "9543046483": {
    "factor": [
      "2",
      "3",
      "3",
      "3",
      "176723083"
    ],
    "base": "2"
  }
}

There are 85 recursive prime certificates. The order factors themselves are obtained by integer trial division, or directly from each certified factorization of p−1 (each order divides it). All prime weights, field sizes and residues are literal. This improves the mixed-axis necessary condition; does not imply that any of these coefficients has a prime term.
