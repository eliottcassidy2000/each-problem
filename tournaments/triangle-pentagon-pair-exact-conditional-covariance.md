# Transfer 1141 — conditional cycle-packing covariance
Source https://github.com/eliottcassidy2000/math/commit/9661b7a487cce8dc66480fce9e03414e9de5a8d4 (S104).

For uniform labeled tournaments group by sorted score. For n≤7, H=1+2c3+2c5+2c7+4b, where b counts unordered disjoint directed triangle pairs (c7=0 below n=7). The size cap excludes any other two-cycle packing and any three-cycle packing. Thus the conditional residual is the quadratic form of E Cov((c5,c7,b)|score) with coefficient vector (2,2,4), not simply a sum of variances. Direct exact census (all 32,768 n6 labels, 456 n7 classes with weights 7!/aut, also n5) gives:

{
  "5": {
    "N": "1024",
    "scores": 9,
    "cov": [
      [
        [
          "15",
          "112"
        ],
        [
          "0",
          "1"
        ],
        [
          "0",
          "1"
        ]
      ],
      [
        [
          "0",
          "1"
        ],
        [
          "0",
          "1"
        ],
        [
          "0",
          "1"
        ]
      ],
      [
        [
          "0",
          "1"
        ],
        [
          "0",
          "1"
        ],
        [
          "0",
          "1"
        ]
      ]
    ],
    "total": [
      "15",
      "28"
    ],
    "value": 0.5357142857142857
  },
  "6": {
    "N": "32768",
    "scores": 22,
    "cov": [
      [
        [
          "32499",
          "39424"
        ],
        [
          "0",
          "1"
        ],
        [
          "-22401",
          "157696"
        ]
      ],
      [
        [
          "0",
          "1"
        ],
        [
          "0",
          "1"
        ],
        [
          "0",
          "1"
        ]
      ],
      [
        [
          "-22401",
          "157696"
        ],
        [
          "0",
          "1"
        ],
        [
          "48921",
          "157696"
        ]
      ]
    ],
    "total": [
      "59019",
      "9856"
    ],
    "value": 5.988129058441558
  },
  "7": {
    "N": "2097152",
    "scores": 59,
    "cov": [
      [
        [
          "356838986300247048201",
          "117353113448536604672"
        ],
        [
          "17546411064388504191",
          "29338278362134151168"
        ],
        [
          "-2471611868202420327",
          "2667116214739468288"
        ]
      ],
      [
        [
          "17546411064388504191",
          "29338278362134151168"
        ],
        [
          "17374823440451449179",
          "7334569590533537792"
        ],
        [
          "22201063217133998793",
          "14669139181067075584"
        ]
      ],
      [
        [
          "-2471611868202420327",
          "2667116214739468288"
        ],
        [
          "22201063217133998793",
          "14669139181067075584"
        ],
        [
          "29078783701996564167",
          "14669139181067075584"
        ]
      ]
    ],
    "total": [
      "1981158862471130305761",
      "29338278362134151168"
    ],
    "value": 67.52812274861158
  }
}

In particular at n6, E Var(c5|D)=32499/39424, E Var(b|D)=48921/157696, E Cov(c5,b|D)=−22401/157696. Their signed contributions 4Var(c5),16Var(b),16Cov sum exactly 59019/9856 (the archived total); the mixed term is negative and substantial. At n7 c7/b covariance instead positive, while c5/b negative; the above full matrix checks which named register interacts.

Replay: enumerate each simple odd cycle once by fixing its smallest vertex as start, DFS on remaining larger vertices, only count when final arc points to the start. Store c[S], number on each named support S. Then c_k=Σ_{|S|=k} c[S], b=Σ_{S<T:S∩T=∅} c[S]c[T]. In each score bin calculate weights W, weighted first moment s_i and second moment q_ij; conditional covariance times class weight is q_ij−s_i s_j/W. Sum and divide by total label count. At n5 b=c7=0 and variance of c5 is 15/112, reproducing 15/28 Hamilton residual. At n6 the archive's 19673/480480 residual ratio follows exactly after dividing by 585/4. The all-order formula must retain all disjoint odd-cycle packing coefficients rather than just individual cycle counts.
