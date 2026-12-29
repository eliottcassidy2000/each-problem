# S496: exact circulant Hamilton-height census through order 19

Source [kind-pasteur S56](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc). Its finite Satake counterexample at order 13 is correct; its "unique" language must mean one orbit under multiplication by a unit, not one labeled connection set. The suggested Paley-prime extremizer extrapolation fails at 19.

For odd n, orient each of the (n−1)/2 opposite difference pairs by one bit. Multiplication by a unit permutes these masks and is an actual tournament isomorphism. Enumerate one representative per unit orbit (not claiming this is the full isomorphism classification at composite n). Translation makes H=n times the number of rooted Hamilton paths starting at 0. Exact subset recurrence f(M,j) with M⊂{1,…,n−1} is initialized at singletons in the outshore of 0 and extended across actual arcs. Every stored integer and even the total rooted count is at most (n−1)!; through n=19 this is 18!<2^53. Thus binary64 additions are exact, and final multiplication is BigInt. No stochastic estimate.

| n | unit orbits | max H | interval H | number of max masks |
|---:|---:|---:|---:|---:|
|5|1|15|15|4|
|7|2|189|175|2|
|9|4|3357|3267|6|
|11|4|95095|93027|2|
|13|6|3711175|3711175|12|
|15|16|198464295|198464295|8|
|17|16|13689269499|13689269499|16|
|19|30|1184212824763|1184212824763|18|

The Paley set at 19 is {1,4,5,6,7,9,11,16,17}. H=1,172,695,746,915, third among the 30 unit orbits; the cyclic interval has 1,184,212,824,763, gap 11,517,077,848. All 30 orbit H-values are distinct, so the unique maximizing unit class is the interval. This explicitly disproves the all-prime p≡3 mod 4 Paley-max hypothesis (as the later asymptotic analysis would also suggest). It is not the claim that every noncirculant tournament is beaten. n=17 maximizers are 16 masks in a single orbit; n=15 all 16 orbit heights distinct, maximum 198,464,295. The q=29 Satake question not addressed here.

## Complete machine-readable census
[
  {
    "n": 5,
    "orbits": 1,
    "ms": 0,
    "hist": {
      "15": 4
    },
    "max": [
      {
        "m": 0,
        "S": [
          1,
          2
        ],
        "orbit": 4,
        "H": "15"
      }
    ],
    "interval": {
      "m": 0,
      "S": [
        1,
        2
      ],
      "orbit": 4,
      "H": "15"
    },
    "R": [
      {
        "m": 0,
        "S": [
          1,
          2
        ],
        "orbit": 4,
        "H": "15"
      }
    ]
  },
  {
    "n": 7,
    "orbits": 2,
    "ms": 0,
    "hist": {
      "175": 6,
      "189": 2
    },
    "max": [
      {
        "m": 3,
        "S": [
          6,
          5,
          3
        ],
        "orbit": 2,
        "H": "189"
      }
    ],
    "interval": {
      "m": 0,
      "S": [
        1,
        2,
        3
      ],
      "orbit": 6,
      "H": "175"
    },
    "R": [
      {
        "m": 3,
        "S": [
          6,
          5,
          3
        ],
        "orbit": 2,
        "H": "189"
      },
      {
        "m": 0,
        "S": [
          1,
          2,
          3
        ],
        "orbit": 6,
        "H": "175"
      }
    ]
  },
  {
    "n": 9,
    "orbits": 4,
    "ms": 1,
    "hist": {
      "3159": 4,
      "3267": 6,
      "3357": 6
    },
    "max": [
      {
        "m": 1,
        "S": [
          8,
          2,
          3,
          4
        ],
        "orbit": 6,
        "H": "3357"
      }
    ],
    "interval": {
      "m": 0,
      "S": [
        1,
        2,
        3,
        4
      ],
      "orbit": 6,
      "H": "3267"
    },
    "R": [
      {
        "m": 1,
        "S": [
          8,
          2,
          3,
          4
        ],
        "orbit": 6,
        "H": "3357"
      },
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4
        ],
        "orbit": 6,
        "H": "3267"
      },
      {
        "m": 2,
        "S": [
          1,
          7,
          3,
          4
        ],
        "orbit": 2,
        "H": "3159"
      },
      {
        "m": 6,
        "S": [
          1,
          7,
          6,
          4
        ],
        "orbit": 2,
        "H": "3159"
      }
    ]
  },
  {
    "n": 11,
    "orbits": 4,
    "ms": 4,
    "hist": {
      "92411": 10,
      "93027": 10,
      "93467": 10,
      "95095": 2
    },
    "max": [
      {
        "m": 2,
        "S": [
          1,
          9,
          3,
          4,
          5
        ],
        "orbit": 2,
        "H": "95095"
      }
    ],
    "interval": {
      "m": 0,
      "S": [
        1,
        2,
        3,
        4,
        5
      ],
      "orbit": 10,
      "H": "93027"
    },
    "R": [
      {
        "m": 2,
        "S": [
          1,
          9,
          3,
          4,
          5
        ],
        "orbit": 2,
        "H": "95095"
      },
      {
        "m": 4,
        "S": [
          1,
          2,
          8,
          4,
          5
        ],
        "orbit": 10,
        "H": "93467"
      },
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5
        ],
        "orbit": 10,
        "H": "93027"
      },
      {
        "m": 1,
        "S": [
          10,
          2,
          3,
          4,
          5
        ],
        "orbit": 10,
        "H": "92411"
      }
    ]
  },
  {
    "n": 13,
    "orbits": 6,
    "ms": 35,
    "hist": {
      "3669497": 12,
      "3683797": 12,
      "3703011": 4,
      "3704857": 12,
      "3707483": 12,
      "3711175": 12
    },
    "max": [
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "orbit": 12,
        "H": "3711175"
      }
    ],
    "interval": {
      "m": 0,
      "S": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "orbit": 12,
      "H": "3711175"
    },
    "R": [
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "orbit": 12,
        "H": "3711175"
      },
      {
        "m": 3,
        "S": [
          12,
          11,
          3,
          4,
          5,
          6
        ],
        "orbit": 12,
        "H": "3707483"
      },
      {
        "m": 11,
        "S": [
          12,
          11,
          3,
          9,
          5,
          6
        ],
        "orbit": 12,
        "H": "3704857"
      },
      {
        "m": 5,
        "S": [
          12,
          2,
          10,
          4,
          5,
          6
        ],
        "orbit": 4,
        "H": "3703011"
      },
      {
        "m": 2,
        "S": [
          1,
          11,
          3,
          4,
          5,
          6
        ],
        "orbit": 12,
        "H": "3683797"
      },
      {
        "m": 1,
        "S": [
          12,
          2,
          3,
          4,
          5,
          6
        ],
        "orbit": 12,
        "H": "3669497"
      }
    ]
  },
  {
    "n": 15,
    "orbits": 16,
    "ms": 569,
    "hist": {
      "193215375": 8,
      "195695145": 8,
      "196216545": 8,
      "196261035": 8,
      "196264905": 8,
      "196277235": 8,
      "196361595": 8,
      "196922055": 8,
      "196963035": 8,
      "197030475": 8,
      "197068455": 8,
      "197094945": 8,
      "197127315": 8,
      "197347005": 8,
      "197728485": 8,
      "198464295": 8
    },
    "max": [
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "198464295"
      }
    ],
    "interval": {
      "m": 0,
      "S": [
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "orbit": 8,
      "H": "198464295"
    },
    "R": [
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "198464295"
      },
      {
        "m": 15,
        "S": [
          14,
          13,
          12,
          11,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "197728485"
      },
      {
        "m": 9,
        "S": [
          14,
          2,
          3,
          11,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "197347005"
      },
      {
        "m": 4,
        "S": [
          1,
          2,
          12,
          4,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "197127315"
      },
      {
        "m": 11,
        "S": [
          14,
          13,
          3,
          11,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "197094945"
      },
      {
        "m": 33,
        "S": [
          14,
          2,
          3,
          4,
          5,
          9,
          7
        ],
        "orbit": 8,
        "H": "197068455"
      },
      {
        "m": 12,
        "S": [
          1,
          2,
          12,
          11,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "197030475"
      },
      {
        "m": 3,
        "S": [
          14,
          13,
          3,
          4,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "196963035"
      },
      {
        "m": 13,
        "S": [
          14,
          2,
          12,
          11,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "196922055"
      },
      {
        "m": 14,
        "S": [
          1,
          13,
          12,
          11,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "196361595"
      },
      {
        "m": 5,
        "S": [
          14,
          2,
          12,
          4,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "196277235"
      },
      {
        "m": 19,
        "S": [
          14,
          13,
          3,
          4,
          10,
          6,
          7
        ],
        "orbit": 8,
        "H": "196264905"
      },
      {
        "m": 30,
        "S": [
          1,
          13,
          12,
          11,
          10,
          6,
          7
        ],
        "orbit": 8,
        "H": "196261035"
      },
      {
        "m": 2,
        "S": [
          1,
          13,
          3,
          4,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "196216545"
      },
      {
        "m": 1,
        "S": [
          14,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "orbit": 8,
        "H": "195695145"
      },
      {
        "m": 18,
        "S": [
          1,
          13,
          3,
          4,
          10,
          6,
          7
        ],
        "orbit": 8,
        "H": "193215375"
      }
    ]
  },
  {
    "n": 17,
    "orbits": 16,
    "ms": 2950,
    "hist": {
      "13689269499": 16,
      "13496380733": 16,
      "13486964977": 16,
      "13491417243": 16,
      "13551423911": 16,
      "13526567225": 16,
      "13478929757": 16,
      "13627838945": 16,
      "13560055389": 16,
      "13519308361": 16,
      "13506158929": 16,
      "13544403013": 16,
      "13551813041": 16,
      "13492503135": 16,
      "13540194969": 16,
      "13507244311": 16
    },
    "max": [
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13689269499"
      }
    ],
    "interval": {
      "m": 0,
      "S": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      "orbit": 16,
      "H": "13689269499"
    },
    "R": [
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13689269499"
      },
      {
        "m": 7,
        "S": [
          16,
          15,
          14,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13627838945"
      },
      {
        "m": 9,
        "S": [
          16,
          2,
          3,
          13,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13560055389"
      },
      {
        "m": 19,
        "S": [
          16,
          15,
          3,
          4,
          12,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13551813041"
      },
      {
        "m": 4,
        "S": [
          1,
          2,
          14,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13551423911"
      },
      {
        "m": 17,
        "S": [
          16,
          2,
          3,
          4,
          12,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13544403013"
      },
      {
        "m": 27,
        "S": [
          16,
          15,
          3,
          13,
          12,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13540194969"
      },
      {
        "m": 5,
        "S": [
          16,
          2,
          14,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13526567225"
      },
      {
        "m": 11,
        "S": [
          16,
          15,
          3,
          13,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13519308361"
      },
      {
        "m": 41,
        "S": [
          16,
          2,
          3,
          13,
          5,
          11,
          7,
          8
        ],
        "orbit": 16,
        "H": "13507244311"
      },
      {
        "m": 16,
        "S": [
          1,
          2,
          3,
          4,
          12,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13506158929"
      },
      {
        "m": 1,
        "S": [
          16,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13496380733"
      },
      {
        "m": 25,
        "S": [
          16,
          2,
          3,
          13,
          12,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13492503135"
      },
      {
        "m": 3,
        "S": [
          16,
          15,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13491417243"
      },
      {
        "m": 2,
        "S": [
          1,
          15,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13486964977"
      },
      {
        "m": 6,
        "S": [
          1,
          15,
          14,
          4,
          5,
          6,
          7,
          8
        ],
        "orbit": 16,
        "H": "13478929757"
      }
    ]
  },
  {
    "n": 19,
    "orbits": 30,
    "ms": 28266,
    "hist": {
      "1184212824763": 18,
      "1168209512629": 18,
      "1164636013301": 18,
      "1162651682029": 18,
      "1164476313893": 18,
      "1164389556473": 18,
      "1163848601583": 18,
      "1170808019243": 18,
      "1165755868589": 18,
      "1169262412601": 18,
      "1166923533919": 18,
      "1163523338645": 18,
      "1168804549841": 18,
      "1167612276395": 18,
      "1167008560401": 18,
      "1168324974527": 18,
      "1167273189589": 18,
      "1167859801669": 18,
      "1169003452785": 18,
      "1164510185725": 18,
      "1166747731935": 18,
      "1167404174753": 18,
      "1165882939791": 18,
      "1163095255307": 18,
      "1178609421219": 18,
      "1166763885355": 18,
      "1166614794027": 18,
      "1167595581285": 6,
      "1167653827609": 18,
      "1172695746915": 2
    },
    "max": [
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1184212824763"
      }
    ],
    "interval": {
      "m": 0,
      "S": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "orbit": 18,
      "H": "1184212824763"
    },
    "R": [
      {
        "m": 0,
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1184212824763"
      },
      {
        "m": 31,
        "S": [
          18,
          17,
          16,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1178609421219"
      },
      {
        "m": 134,
        "S": [
          1,
          17,
          16,
          4,
          5,
          6,
          7,
          11,
          9
        ],
        "orbit": 2,
        "H": "1172695746915"
      },
      {
        "m": 7,
        "S": [
          18,
          17,
          16,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1170808019243"
      },
      {
        "m": 10,
        "S": [
          1,
          17,
          3,
          15,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1169262412601"
      },
      {
        "m": 23,
        "S": [
          18,
          17,
          16,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1169003452785"
      },
      {
        "m": 17,
        "S": [
          18,
          2,
          3,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1168804549841"
      },
      {
        "m": 20,
        "S": [
          1,
          2,
          16,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1168324974527"
      },
      {
        "m": 1,
        "S": [
          18,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1168209512629"
      },
      {
        "m": 22,
        "S": [
          1,
          17,
          16,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1167859801669"
      },
      {
        "m": 92,
        "S": [
          1,
          2,
          16,
          15,
          14,
          6,
          12,
          8,
          9
        ],
        "orbit": 18,
        "H": "1167653827609"
      },
      {
        "m": 18,
        "S": [
          1,
          17,
          3,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1167612276395"
      },
      {
        "m": 71,
        "S": [
          18,
          17,
          16,
          4,
          5,
          6,
          12,
          8,
          9
        ],
        "orbit": 6,
        "H": "1167595581285"
      },
      {
        "m": 28,
        "S": [
          1,
          2,
          16,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1167404174753"
      },
      {
        "m": 21,
        "S": [
          18,
          2,
          16,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1167273189589"
      },
      {
        "m": 19,
        "S": [
          18,
          17,
          3,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1167008560401"
      },
      {
        "m": 11,
        "S": [
          18,
          17,
          3,
          15,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1166923533919"
      },
      {
        "m": 36,
        "S": [
          1,
          2,
          16,
          4,
          5,
          13,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1166763885355"
      },
      {
        "m": 27,
        "S": [
          18,
          17,
          3,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1166747731935"
      },
      {
        "m": 52,
        "S": [
          1,
          2,
          16,
          4,
          14,
          13,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1166614794027"
      },
      {
        "m": 29,
        "S": [
          18,
          2,
          16,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1165882939791"
      },
      {
        "m": 8,
        "S": [
          1,
          2,
          3,
          15,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1165755868589"
      },
      {
        "m": 2,
        "S": [
          1,
          17,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1164636013301"
      },
      {
        "m": 26,
        "S": [
          1,
          17,
          3,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1164510185725"
      },
      {
        "m": 4,
        "S": [
          1,
          2,
          16,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1164476313893"
      },
      {
        "m": 5,
        "S": [
          18,
          2,
          16,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1164389556473"
      },
      {
        "m": 6,
        "S": [
          1,
          17,
          16,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1163848601583"
      },
      {
        "m": 16,
        "S": [
          1,
          2,
          3,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1163523338645"
      },
      {
        "m": 30,
        "S": [
          1,
          17,
          16,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1163095255307"
      },
      {
        "m": 3,
        "S": [
          18,
          17,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "orbit": 18,
        "H": "1162651682029"
      }
    ]
  }
]

## Reproduction pseudocode
For each mask from 0 to 2^k−1 not previously visited, k=(n−1)/2, let S contain i+1 if mask bit i is zero, n−i−1 otherwise. For each a in 1..n−1 with gcd(a,n)=1 mark the mask of aS; orbit size is the count of distinct marked masks. Let dp[mask][j] be zero initially, except dp[1<<i][i]=1 iff i+1∈S. For each mask in increasing integer order, each present i, and each absent j such that (j−i) mod n belongs to S, add dp[mask][i] to dp[mask|(1<<j)][j]. Return n*sum_j dp[full][j]. Sum orbit sizes gives 2^k at every order.

Archive lenses: [Paley vs cyclic walk trace](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4), [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [marked pair transport and boundary windows](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The [later asymptotic normalization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) separates quasirandom and interval limits; this finite result resolves the first explicit larger order comparison in this transfer, rather than claiming a new universal extremal theorem.
