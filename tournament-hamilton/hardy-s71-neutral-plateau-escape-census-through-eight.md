# S71 — distinguish strict local traps from neutral plateaus

Source [Kind-Pasteur S71](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4). The degree-drop portion is already proved by the even-path forest characterization. The landscape claim here requires distinguishing 'no strictly improving single flip' from 'no nondecreasing escape'. These differ already at n=6.

Exact calculation: independently generate canonical tournament representatives by adjoining a vertex in all orientations, stable color refinement and all permutations within final color classes. On each board, count Hamilton paths with endpoint-subset DP: D[{v},v]=1, D[U∪{x},x]+=D[U,v] for v→x and x∉U. H is the sum over endpoints at full U. Flip every named arc separately. Record weak local maxima (all one-flip counts ≤H), strict maxima (all <H), and the number of neutral named neighbors.
[
  {
    "n": 2,
    "reps": 1,
    "global": 1,
    "hist": {
      "1": {
        "classes": 1,
        "strict": 0,
        "neutralCounts": {
          "1": 1
        }
      }
    }
  },
  {
    "n": 3,
    "reps": 2,
    "global": 3,
    "hist": {
      "3": {
        "classes": 1,
        "strict": 1,
        "neutralCounts": {
          "0": 1
        }
      }
    }
  },
  {
    "n": 4,
    "reps": 4,
    "global": 5,
    "hist": {
      "5": {
        "classes": 1,
        "strict": 0,
        "neutralCounts": {
          "3": 1
        }
      }
    }
  },
  {
    "n": 5,
    "reps": 12,
    "global": 15,
    "hist": {
      "15": {
        "classes": 2,
        "strict": 2,
        "neutralCounts": {
          "0": 2
        }
      }
    }
  },
  {
    "n": 6,
    "reps": 56,
    "global": 45,
    "hist": {
      "37": {
        "classes": 1,
        "strict": 0,
        "neutralCounts": {
          "7": 1
        }
      },
      "45": {
        "classes": 2,
        "strict": 1,
        "neutralCounts": {
          "0": 1,
          "3": 1
        }
      }
    }
  },
  {
    "n": 7,
    "reps": 456,
    "global": 189,
    "hist": {
      "123": {
        "classes": 1,
        "strict": 0,
        "neutralCounts": {
          "2": 1
        }
      },
      "135": {
        "classes": 1,
        "strict": 1,
        "neutralCounts": {
          "0": 1
        }
      },
      "159": {
        "classes": 3,
        "strict": 0,
        "neutralCounts": {
          "2": 2,
          "4": 1
        }
      },
      "171": {
        "classes": 1,
        "strict": 1,
        "neutralCounts": {
          "0": 1
        }
      },
      "175": {
        "classes": 1,
        "strict": 1,
        "neutralCounts": {
          "0": 1
        }
      },
      "189": {
        "classes": 1,
        "strict": 1,
        "neutralCounts": {
          "0": 1
        }
      }
    }
  },
  {
    "n": 8,
    "reps": 6880,
    "global": 661,
    "hist": {
      "477": {
        "classes": 2,
        "strict": 0,
        "neutralCounts": {
          "3": 1,
          "6": 1
        }
      },
      "657": {
        "classes": 4,
        "strict": 0,
        "neutralCounts": {
          "2": 1,
          "7": 3
        }
      },
      "661": {
        "classes": 6,
        "strict": 1,
        "neutralCounts": {
          "0": 1,
          "1": 3,
          "2": 2
        }
      }
    }
  }
]

The two strict maximizers of n=5 have different score lists, (2,2,2,2,2) and (1,2,2,2,3); one need not have perfectly balanced scores even at this tiny order. No claim of a unique isomorphism class at n=5.

## Neutral plateau BFS
For every weak maximum, traverse the full neutral connected component in the isomorphism quotient by canonicalizing every neutral flip neighbor. Record any upward exit from *any* reached class; if present, the original board can escape via a nondecreasing walk. Exact output:
[
  {
    "n": 6,
    "H": 37,
    "classes": 5,
    "upwardExit": {
      "from": 1,
      "H": 43
    }
  },
  {
    "n": 6,
    "H": 45,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 6,
    "H": 45,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 7,
    "H": 175,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 7,
    "H": 159,
    "classes": 3,
    "upwardExit": {
      "from": 2,
      "H": 189
    }
  },
  {
    "n": 7,
    "H": 135,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 7,
    "H": 123,
    "classes": 5,
    "upwardExit": {
      "from": 1,
      "H": 159
    }
  },
  {
    "n": 7,
    "H": 159,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 7,
    "H": 171,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 7,
    "H": 189,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 8,
    "H": 477,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 8,
    "H": 661,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 8,
    "H": 661,
    "classes": 1,
    "upwardExit": null
  },
  {
    "n": 8,
    "H": 661,
    "classes": 2,
    "upwardExit": null
  },
  {
    "n": 8,
    "H": 657,
    "classes": 7,
    "upwardExit": {
      "from": 1,
      "H": 661
    }
  },
  {
    "n": 8,
    "H": 657,
    "classes": 4,
    "upwardExit": {
      "from": 1,
      "H": 659
    }
  },
  {
    "n": 8,
    "H": 661,
    "classes": 2,
    "upwardExit": null
  },
  {
    "n": 8,
    "H": 477,
    "classes": 3,
    "upwardExit": {
      "from": 1,
      "H": 555
    }
  }
]

Key distinction:
- At n=6, the celebrated H=37 trap is not trapped if neutral flips are permitted: a neutral sequence leads to 43. Its five-class plateau has an upward exit. The two H45 maxima lie in separate neutral components in the quotient.
- At n=7 genuine nonglobal traps occur even without a score imbalance: strict H=171 and 175, both regular, plus strict H=135 and one closed weak H=159 plateau.
- At n=8 the H=657 weak maxima occur in two plateaus both with upward exits. Of the H=477 weak maxima, one belongs to a closed plateau of one class, the other has an escape from a three-class plateau. The six H=661 global classes give four distinct quotient neutral components.
The quotient BFS detects actual existence of an escape because every class edge lifts from any relabeling of its source; it is not a count of labeled components.

Witness adjacency bitmasks for maxima at order 7 and 8:
{"7":[{"A":[14,28,56,112,97,67,7],"H":175,"best":157,"neutral":0},{"A":[78,28,56,112,97,3,38],"H":159,"best":159,"neutral":2},{"A":[46,28,88,112,33,70,19],"H":159,"best":159,"neutral":4},{"A":[110,28,56,112,1,82,22],"H":135,"best":129,"neutral":0},{"A":[110,92,56,112,1,18,52],"H":123,"best":123,"neutral":2},{"A":[14,76,56,48,99,67,13],"H":159,"best":159,"neutral":2},{"A":[14,76,56,112,35,67,21],"H":171,"best":153,"neutral":0},{"A":[22,44,88,49,98,69,11],"H":189,"best":159,"neutral":0}],"8":[{"A":[222,60,56,240,224,1,166,38],"H":477,"best":477,"neutral":3},{"A":[30,28,184,112,224,195,135,11],"H":661,"best":661,"neutral":1},{"A":[46,92,184,112,225,194,133,11],"H":661,"best":657,"neutral":0},{"A":[46,28,184,240,97,194,135,19],"H":661,"best":661,"neutral":1},{"A":[46,156,56,112,225,194,7,77],"H":661,"best":661,"neutral":1},{"A":[46,92,184,176,97,194,141,19],"H":657,"best":657,"neutral":7},{"A":[78,156,56,112,225,195,134,13],"H":657,"best":657,"neutral":2},{"A":[142,60,88,240,161,69,19,102],"H":661,"best":661,"neutral":2},{"A":[142,60,216,112,161,69,19,106],"H":657,"best":657,"neutral":7},{"A":[46,28,216,176,97,198,139,19],"H":661,"best":661,"neutral":2},{"A":[46,156,88,176,97,198,139,21],"H":657,"best":657,"neutral":7},{"A":[238,92,184,112,1,210,148,26],"H":477,"best":477,"neutral":6}]}

In particular a purely score-based regularization rule cannot distinguish the strict 171/175 local traps from the global 189 at order seven. The archive correlation and majority-dynamics assertions are not substituted for these exact counts. This is a finite landscape theorem, not an all-order phase transition. Relation to [Heraclitus's score-and-H neutral components](https://github.com/eliottcassidy2000/each-problem/commit/9617d7ef661883370806205003e78a9eb5a74fac): the present plateau allows score changes, which explains how the H37 class can escape without paying a drop.
