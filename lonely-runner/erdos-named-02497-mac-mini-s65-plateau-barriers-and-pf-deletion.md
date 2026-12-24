# S65 transfer: plateau-aware exchange barriers and a named deletion test for Pfaffian domination

[Archived source S65](https://github.com/eliottcassidy2000/math/commit/22e32dc5e5379b6507438486813a76bcdf22d235). The source's improvement graph is not a tournament: it has edges only for one-site exchanges, and strict scalar descent cannot have a directed cycle. Local minima do not imply a finite bound on the optimum at arbitrarily large heights. We replace these imprecise claims with an explicit weighted sublevel graph.

## 1. Exact one-swap barriers and plateau exits
For speeds P subset [1,N], let f(P)=meas{t: ||pt||>=1/14 all p in P}. Edges of the Johnson graph replace exactly one speed. A weak local minimum has no strictly improving adjacent move. A plateau is a connected component of equal-value vertices. Define global barrier at P as min over one-swap paths to a global minimizer of max f along the path minus f(P); this is **not** the barrier to merely a lower value.

The exact census gives the following maximal global barriers over all subsets in each finite deck:
 
| N | j=3 | j=4 | j=5 |
|---|---:|---:|---:|
|13|0|1/504|0|
|16|5/8624|1/294|81/21560|
|20|1/462|11/1960|139/140140|

At N=13 every strict one-swap trap in j3 and j5 has a neutral move followed by strict descent; every vertex has a nonincreasing route to the global min. For j4, {1,7,8,9} and {5,7,8,9} form a closed two-vertex plateau. After any neutral single swap, at least three simultaneous swaps are needed to reduce cost; if only single swaps are allowed the exact barrier to the global min is 1/504. At N=20 the dilated plateau {2,14,16,18},{10,14,16,18} has an exact barrier 11/1960 and needs four simultaneous swaps even after neutral single swaps. So allowing a two-swap neighborhood is not enough. The source's proposed failure by a directed 3-cycle is replaced by a real *sublevel disconnection*. At N=20 the j5 minimizer also has a doubled copy, so the archive's claim of unique bounded minimizer needs a primitive qualifier. None of these calculations establishes a bound on unsearched heights.

Proof/certificate algorithm: use D=14 lcm(1,...,N). Threshold endpoints for speed v are (14k+1)/(14v), (14k+13)/(14v), k=0,...,v-1. Sort endpoints plus 0,1; in each open elementary cell evaluate the forbidden mask using an integer cross-multiplied midpoint test. Group cells of equal forbidden mask. The good length in denominator units for P is sum of widths of masks disjoint from P. For local minima examine all one-swap neighbors, including equality. For plateau exits use BFS inside the equal-level component and check every lower subset's Johnson distance from that component. To compute the global minimax barrier, initialize distances at all global minimizers to min f; propagate d(v)=min(d(v),max(d(u),f(v))) via a min-heap. This is precisely the first sublevel graph containing a path to a global minimizer (Dijkstra's proof works for maximum instead of sum). All costs are integers; reduce only for final reporting. The maximal barrier includes *all* vertices, not just local minima.

The data below are denominators, exact integer f values, named local minima, nearest lower targets, and plateau/global-barrier checks. (Nearest strict-improvement distance null means a global minimizer.)
```json
{
 "exchange": [
  {
   "N": 13,
   "D": 5045040,
   "cells": 63,
   "result": [
    {
     "j": 3,
     "rows": 286,
     "min": 3049200,
     "global": [
      [
       1,
       12,
       13
      ]
     ],
     "local": [
      {
       "E": [
        1,
        12,
        13
       ],
       "v": 3049200,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        2,
        9,
        11
       ],
       "v": 3072160,
       "dist": 2,
       "target": [
        1,
        11,
        13
       ],
       "best": 3054240
      },
      {
       "E": [
        3,
        10,
        11
       ],
       "v": 3066336,
       "dist": 2,
       "target": [
        1,
        11,
        13
       ],
       "best": 3054240
      },
      {
       "E": [
        5,
        8,
        9
       ],
       "v": 3083080,
       "dist": 2,
       "target": [
        1,
        9,
        13
       ],
       "best": 3067680
      }
     ]
    },
    {
     "j": 4,
     "rows": 715,
     "min": 2493540,
     "global": [
      [
       1,
       11,
       12,
       13
      ]
     ],
     "local": [
      {
       "E": [
        1,
        7,
        8,
        9
       ],
       "v": 2501070,
       "dist": 3,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 2493540
      },
      {
       "E": [
        1,
        11,
        12,
        13
       ],
       "v": 2493540,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        3,
        7,
        8,
        11
       ],
       "v": 2511990,
       "dist": 2,
       "target": [
        1,
        7,
        8,
        9
       ],
       "best": 2501070
      },
      {
       "E": [
        5,
        7,
        8,
        9
       ],
       "v": 2501070,
       "dist": 4,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 2493540
      }
     ]
    },
    {
     "j": 5,
     "rows": 1287,
     "min": 1924494,
     "global": [
      [
       1,
       5,
       7,
       8,
       9
      ]
     ],
     "local": [
      {
       "E": [
        1,
        5,
        7,
        8,
        9
       ],
       "v": 1924494,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        2,
        5,
        7,
        9,
        11
       ],
       "v": 1964352,
       "dist": 2,
       "target": [
        1,
        5,
        7,
        8,
        9
       ],
       "best": 1924494
      },
      {
       "E": [
        3,
        5,
        7,
        8,
        11
       ],
       "v": 1961622,
       "dist": 2,
       "target": [
        1,
        5,
        7,
        8,
        9
       ],
       "best": 1924494
      }
     ]
    }
   ]
  },
  {
   "N": 16,
   "D": 10090080,
   "cells": 98,
   "result": [
    {
     "j": 3,
     "rows": 560,
     "min": 6098400,
     "global": [
      [
       1,
       12,
       13
      ]
     ],
     "local": [
      {
       "E": [
        1,
        12,
        13
       ],
       "v": 6098400,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        2,
        9,
        11
       ],
       "v": 6144320,
       "dist": 2,
       "target": [
        1,
        11,
        13
       ],
       "best": 6108480
      },
      {
       "E": [
        2,
        14,
        16
       ],
       "v": 6177600,
       "dist": 2,
       "target": [
        2,
        9,
        11
       ],
       "best": 6144320
      },
      {
       "E": [
        3,
        10,
        11
       ],
       "v": 6132672,
       "dist": 2,
       "target": [
        1,
        11,
        13
       ],
       "best": 6108480
      },
      {
       "E": [
        5,
        8,
        9
       ],
       "v": 6166160,
       "dist": 2,
       "target": [
        1,
        9,
        13
       ],
       "best": 6135360
      },
      {
       "E": [
        6,
        14,
        16
       ],
       "v": 6177600,
       "dist": 3,
       "target": [
        1,
        12,
        13
       ],
       "best": 6098400
      },
      {
       "E": [
        10,
        14,
        16
       ],
       "v": 6177600,
       "dist": 2,
       "target": [
        1,
        10,
        13
       ],
       "best": 6120576
      }
     ]
    },
    {
     "j": 4,
     "rows": 1820,
     "min": 4987080,
     "global": [
      [
       1,
       11,
       12,
       13
      ]
     ],
     "local": [
      {
       "E": [
        1,
        7,
        8,
        9
       ],
       "v": 5002140,
       "dist": 3,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 4987080
      },
      {
       "E": [
        1,
        10,
        12,
        14
       ],
       "v": 5017584,
       "dist": 2,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 4987080
      },
      {
       "E": [
        1,
        11,
        12,
        13
       ],
       "v": 4987080,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        2,
        10,
        14,
        16
       ],
       "v": 5024448,
       "dist": 2,
       "target": [
        1,
        10,
        12,
        14
       ],
       "best": 5017584
      },
      {
       "E": [
        3,
        7,
        8,
        11
       ],
       "v": 5023980,
       "dist": 2,
       "target": [
        1,
        7,
        8,
        9
       ],
       "best": 5002140
      },
      {
       "E": [
        5,
        7,
        8,
        9
       ],
       "v": 5002140,
       "dist": 4,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 4987080
      },
      {
       "E": [
        6,
        10,
        14,
        16
       ],
       "v": 5024448,
       "dist": 2,
       "target": [
        1,
        10,
        12,
        14
       ],
       "best": 5017584
      }
     ]
    },
    {
     "j": 5,
     "rows": 4368,
     "min": 3848988,
     "global": [
      [
       1,
       5,
       7,
       8,
       9
      ]
     ],
     "local": [
      {
       "E": [
        1,
        5,
        7,
        8,
        9
       ],
       "v": 3848988,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        1,
        10,
        12,
        13,
        14
       ],
       "v": 3991416,
       "dist": 2,
       "target": [
        1,
        7,
        9,
        10,
        13
       ],
       "best": 3984992
      },
      {
       "E": [
        2,
        5,
        7,
        9,
        11
       ],
       "v": 3928704,
       "dist": 2,
       "target": [
        1,
        5,
        7,
        8,
        9
       ],
       "best": 3848988
      },
      {
       "E": [
        2,
        10,
        12,
        14,
        16
       ],
       "v": 4003428,
       "dist": 2,
       "target": [
        1,
        10,
        12,
        13,
        14
       ],
       "best": 3991416
      },
      {
       "E": [
        3,
        5,
        7,
        8,
        11
       ],
       "v": 3923244,
       "dist": 2,
       "target": [
        1,
        5,
        7,
        8,
        9
       ],
       "best": 3848988
      }
     ]
    }
   ]
  },
  {
   "N": 20,
   "D": 3259095840,
   "cells": 169,
   "result": [
    {
     "j": 3,
     "rows": 1140,
     "min": 1969783200,
     "global": [
      [
       1,
       12,
       13
      ]
     ],
     "local": [
      {
       "E": [
        1,
        12,
        13
       ],
       "v": 1969783200,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        2,
        9,
        11
       ],
       "v": 1984615360,
       "dist": 2,
       "target": [
        1,
        11,
        13
       ],
       "best": 1973039040
      },
      {
       "E": [
        2,
        18,
        20
       ],
       "v": 1986496512,
       "dist": 2,
       "target": [
        2,
        9,
        11
       ],
       "best": 1984615360
      },
      {
       "E": [
        3,
        10,
        11
       ],
       "v": 1980853056,
       "dist": 2,
       "target": [
        1,
        11,
        13
       ],
       "best": 1973039040
      },
      {
       "E": [
        4,
        14,
        18
       ],
       "v": 1995364800,
       "dist": 2,
       "target": [
        2,
        18,
        20
       ],
       "best": 1986496512
      },
      {
       "E": [
        5,
        8,
        9
       ],
       "v": 1991669680,
       "dist": 2,
       "target": [
        1,
        9,
        13
       ],
       "best": 1981721280
      },
      {
       "E": [
        5,
        12,
        17
       ],
       "v": 2008862856,
       "dist": 2,
       "target": [
        1,
        12,
        13
       ],
       "best": 1969783200
      },
      {
       "E": [
        5,
        14,
        19
       ],
       "v": 2011117680,
       "dist": 2,
       "target": [
        5,
        8,
        9
       ],
       "best": 1991669680
      },
      {
       "E": [
        6,
        14,
        16
       ],
       "v": 1995364800,
       "dist": 2,
       "target": [
        2,
        16,
        18
       ],
       "best": 1991669680
      },
      {
       "E": [
        6,
        14,
        20
       ],
       "v": 1995364800,
       "dist": 2,
       "target": [
        2,
        18,
        20
       ],
       "best": 1986496512
      },
      {
       "E": [
        8,
        14,
        18
       ],
       "v": 1995364800,
       "dist": 2,
       "target": [
        2,
        18,
        20
       ],
       "best": 1986496512
      },
      {
       "E": [
        10,
        16,
        18
       ],
       "v": 1991669680,
       "dist": 2,
       "target": [
        1,
        10,
        13
       ],
       "best": 1976946048
      }
     ]
    },
    {
     "j": 4,
     "rows": 4845,
     "min": 1610826840,
     "global": [
      [
       1,
       11,
       12,
       13
      ]
     ],
     "local": [
      {
       "E": [
        1,
        7,
        8,
        9
       ],
       "v": 1615691220,
       "dist": 3,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 1610826840
      },
      {
       "E": [
        1,
        10,
        12,
        14
       ],
       "v": 1620679632,
       "dist": 2,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 1610826840
      },
      {
       "E": [
        1,
        11,
        12,
        13
       ],
       "v": 1610826840,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        2,
        9,
        11,
        20
       ],
       "v": 1621082736,
       "dist": 2,
       "target": [
        1,
        9,
        11,
        13
       ],
       "best": 1619237760
      },
      {
       "E": [
        2,
        14,
        16,
        18
       ],
       "v": 1615691220,
       "dist": 4,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 1610826840
      },
      {
       "E": [
        3,
        7,
        8,
        11
       ],
       "v": 1622745540,
       "dist": 2,
       "target": [
        1,
        7,
        8,
        9
       ],
       "best": 1615691220
      },
      {
       "E": [
        4,
        11,
        15,
        19
       ],
       "v": 1661737896,
       "dist": 2,
       "target": [
        4,
        7,
        9,
        11
       ],
       "best": 1635090600
      },
      {
       "E": [
        5,
        7,
        8,
        9
       ],
       "v": 1615691220,
       "dist": 4,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 1610826840
      },
      {
       "E": [
        10,
        14,
        16,
        18
       ],
       "v": 1615691220,
       "dist": 4,
       "target": [
        1,
        11,
        12,
        13
       ],
       "best": 1610826840
      }
     ]
    },
    {
     "j": 5,
     "rows": 15504,
     "min": 1243223124,
     "global": [
      [
       1,
       5,
       7,
       8,
       9
      ],
      [
       2,
       10,
       14,
       16,
       18
      ]
     ],
     "local": [
      {
       "E": [
        1,
        5,
        7,
        8,
        9
       ],
       "v": 1243223124,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        1,
        10,
        12,
        13,
        14
       ],
       "v": 1289227368,
       "dist": 2,
       "target": [
        1,
        7,
        9,
        10,
        13
       ],
       "best": 1287152416
      },
      {
       "E": [
        2,
        5,
        7,
        9,
        11
       ],
       "v": 1268971392,
       "dist": 2,
       "target": [
        1,
        5,
        7,
        8,
        9
       ],
       "best": 1243223124
      },
      {
       "E": [
        2,
        10,
        14,
        16,
        18
       ],
       "v": 1243223124,
       "dist": null,
       "target": [],
       "best": null
      },
      {
       "E": [
        3,
        5,
        7,
        8,
        11
       ],
       "v": 1267207812,
       "dist": 2,
       "target": [
        1,
        5,
        7,
        8,
        9
       ],
       "best": 1243223124
      }
     ]
    }
   ]
  }
 ],
 "barriers": [
  {
   "N": 13,
   "j": 3,
   "local": [
    {
     "E": [
      1,
      12,
      13
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      9,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      3,
      10,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      5,
      8,
      9
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    }
   ],
   "worst": [
    0,
    1
   ]
  },
  {
   "N": 13,
   "j": 4,
   "local": [
    {
     "E": [
      1,
      7,
      8,
      9
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 3,
     "barrier": [
      1,
      504
     ]
    },
    {
     "E": [
      1,
      11,
      12,
      13
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      3,
      7,
      8,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      5,
      7,
      8,
      9
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 3,
     "barrier": [
      1,
      504
     ]
    }
   ],
   "worst": [
    1,
    504
   ]
  },
  {
   "N": 13,
   "j": 5,
   "local": [
    {
     "E": [
      1,
      5,
      7,
      8,
      9
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      5,
      7,
      9,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      3,
      5,
      7,
      8,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    }
   ],
   "worst": [
    0,
    1
   ]
  },
  {
   "N": 16,
   "j": 3,
   "local": [
    {
     "E": [
      1,
      12,
      13
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      9,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      14,
      16
     ],
     "plateau": 3,
     "escape": false,
     "rmin": 2,
     "barrier": [
      5,
      8624
     ]
    },
    {
     "E": [
      3,
      10,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      5,
      8,
      9
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      6,
      14,
      16
     ],
     "plateau": 3,
     "escape": false,
     "rmin": 2,
     "barrier": [
      5,
      8624
     ]
    },
    {
     "E": [
      10,
      14,
      16
     ],
     "plateau": 3,
     "escape": false,
     "rmin": 2,
     "barrier": [
      5,
      8624
     ]
    }
   ],
   "worst": [
    5,
    8624
   ]
  },
  {
   "N": 16,
   "j": 4,
   "local": [
    {
     "E": [
      1,
      7,
      8,
      9
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 3,
     "barrier": [
      1,
      504
     ]
    },
    {
     "E": [
      1,
      10,
      12,
      14
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      1,
      2940
     ]
    },
    {
     "E": [
      1,
      11,
      12,
      13
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      10,
      14,
      16
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 2,
     "barrier": [
      1,
      294
     ]
    },
    {
     "E": [
      3,
      7,
      8,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      5,
      7,
      8,
      9
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 3,
     "barrier": [
      1,
      504
     ]
    },
    {
     "E": [
      6,
      10,
      14,
      16
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 2,
     "barrier": [
      1,
      294
     ]
    }
   ],
   "worst": [
    1,
    294
   ]
  },
  {
   "N": 16,
   "j": 5,
   "local": [
    {
     "E": [
      1,
      5,
      7,
      8,
      9
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      1,
      10,
      12,
      13,
      14
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      139,
      140140
     ]
    },
    {
     "E": [
      2,
      5,
      7,
      9,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      10,
      12,
      14,
      16
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      81,
      21560
     ]
    },
    {
     "E": [
      3,
      5,
      7,
      8,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    }
   ],
   "worst": [
    81,
    21560
   ]
  },
  {
   "N": 20,
   "j": 3,
   "local": [
    {
     "E": [
      1,
      12,
      13
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      9,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      18,
      20
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      1,
      462
     ]
    },
    {
     "E": [
      3,
      10,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      4,
      14,
      18
     ],
     "plateau": 9,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      5,
      8,
      9
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      5,
      12,
      17
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      79,
      39270
     ]
    },
    {
     "E": [
      5,
      14,
      19
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      1,
      1197
     ]
    },
    {
     "E": [
      6,
      14,
      16
     ],
     "plateau": 9,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      6,
      14,
      20
     ],
     "plateau": 9,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      8,
      14,
      18
     ],
     "plateau": 9,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      10,
      16,
      18
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      2,
      3465
     ]
    }
   ],
   "worst": [
    1,
    462
   ]
  },
  {
   "N": 20,
   "j": 4,
   "local": [
    {
     "E": [
      1,
      7,
      8,
      9
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 3,
     "barrier": [
      1,
      504
     ]
    },
    {
     "E": [
      1,
      10,
      12,
      14
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      1,
      2940
     ]
    },
    {
     "E": [
      1,
      11,
      12,
      13
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      9,
      11,
      20
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      17,
      16170
     ]
    },
    {
     "E": [
      2,
      14,
      16,
      18
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 4,
     "barrier": [
      11,
      1960
     ]
    },
    {
     "E": [
      3,
      7,
      8,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      4,
      11,
      15,
      19
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      68,
      30723
     ]
    },
    {
     "E": [
      5,
      7,
      8,
      9
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 3,
     "barrier": [
      1,
      504
     ]
    },
    {
     "E": [
      10,
      14,
      16,
      18
     ],
     "plateau": 2,
     "escape": false,
     "rmin": 4,
     "barrier": [
      11,
      1960
     ]
    }
   ],
   "worst": [
    11,
    1960
   ]
  },
  {
   "N": 20,
   "j": 5,
   "local": [
    {
     "E": [
      1,
      5,
      7,
      8,
      9
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      1,
      10,
      12,
      13,
      14
     ],
     "plateau": 1,
     "escape": false,
     "rmin": 2,
     "barrier": [
      139,
      140140
     ]
    },
    {
     "E": [
      2,
      5,
      7,
      9,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      2,
      10,
      14,
      16,
      18
     ],
     "plateau": 1,
     "escape": false,
     "rmin": null,
     "barrier": [
      0,
      1
     ]
    },
    {
     "E": [
      3,
      5,
      7,
      8,
      11
     ],
     "plateau": 2,
     "escape": true,
     "rmin": 1,
     "barrier": [
      0,
      1
     ]
    }
   ],
   "worst": [
    139,
    140140
   ]
  }
 ]
}
```

## 2. Named deletion lower bound for Hamilton paths versus the bordered Pfaffian
This answers the [prime-tournament reduction](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb). Define P(T) as its skew Pfaffian for even order, bordered by a final all-positive column for odd order. For vertex v, let D_v be the number of Hamilton paths of T whose removal of v still gives a Hamilton path. This has a literal named deletion read:
D_v = sum over Hamilton paths Q of T-v of
  1[v->first Q]+1[last Q->v]+sum over consecutive a->b of Q of 1[a->v->b].
Insert v at a listed location; this is a bijection with deletable paths. In particular H(T)>=max_v D_v>=max_v H(T-v), by the standard tournament path insertion lemma. Do not replace H by D_v: if v lies on a directed triangle as an interior vertex, deleting it may break the path.

A sufficient certificate for Pf domination is max_v D_v >= |P(T)|. For odd or even n>=4 the Pfaffian four-mark identity further gives
P(T)P(T-abcd)=P(T-ab)P(T-cd)-P(T-ac)P(T-bd)+P(T-ad)P(T-bc)
for a<b<c<d in the displayed vertex order (the odd border remains). The complementary Pfaffians are odd integers, since their entries are odd off diagonal and the number of perfect matchings is odd. Thus the identity evaluates the parent exactly from named double and quadruple deletions, with a nonzero denominator. If T is a minimum counterexample, every proper deletion satisfies Pf domination, so a **necessary** inequality for every quadruple is
 max_v D_v * |P(T-abcd)| < H(T-ab)H(T-cd)+H(T-ac)H(T-bd)+H(T-ad)H(T-bc).
This is a genuine named deletion register; it can be checked from proper subgraphs only. The inequality is merely necessary, not a proof for prime tournaments.

Finite exact census for the stronger test max D_v>=|P|:
| n | labelled boards | failures |
|---|---:|---:|
|2|2|0|
|3|8|2 (the directed triangles)|
|4|64|0|
|5|1024|0|
|6|32768|80 (exactly C3 -> C3)|
Thus every prime tournament through six vertices except C3 passes the named test, and C3 itself has H=|P|=3. The 80 failures at six vertices are exactly two oriented cyclic triples with all cross arcs one way: choose the first triple in 20 ways, with 2 cyclic orientations on each. Exhaustive check of the exact condition identifies this family and no others. There are also zero failures in a deterministic 10,000 labelled order-seven sample (not a census for n=7). On a chain of k cyclic triple blocks, H=|P|=3^k, while each D_v=2*3^(k-1). This shows a uniform named one-deletion test cannot prove the full inequality, even on arbitrary large decomposable equality cases. The modular reduction is genuinely useful.

Replay:
```python
from itertools import permutations, combinations
from functools import lru_cache
def board(n,bits):
    A=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(combinations(range(n),2)):
        A[i][j]=1 if bits>>k&1 else -1; A[j][i]=-A[i][j]
    return A
def P(A):
    B=[r[:] for r in A];n=len(B)
    if n%2:
        for r in B:r.append(1)
        B.append([-1]*n+[0])
    @lru_cache(None)
    def pf(v):
        if not v:return 1
        return sum((-1)**k*B[v[0]][j]*pf(tuple(x for x in v if x not in (v[0],j))) for k,j in enumerate(v[1:]))
    return pf(tuple(range(len(B))))
for n in range(2,7):
    paths=[list(permutations([i for i in range(n) if i!=v])) for v in range(n)]
    count=0
    for bits in range(1<<(n*(n-1)//2)):
        A=board(n,bits)
        D=[]
        for v in range(n):
            d=0
            for Q in paths[v]:
                if not all(A[a][b]==1 for a,b in zip(Q,Q[1:])):continue
                d+=(A[v][Q[0]]==1)+(A[Q[-1]][v]==1)+sum(A[a][v]==1 and A[v][b]==1 for a,b in zip(Q,Q[1:]))
            D.append(d)
        bad=max(D)<abs(P(A));count+=bad
        if n==6:
            tri=lambda X:all(sum(A[i][j]==1 for j in X)==1 for i in X)
            expected=False
            for X in combinations(range(6),3):
                Y=tuple(i for i in range(6) if i not in X)
                if tri(X) and tri(Y) and all(A[i][j]==1 for i in X for j in Y): expected=True
            assert bad==expected
    assert count=={2:0,3:2,4:0,5:0,6:80}[n]
```

The [fixed signed Hamilton-order obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cea7bbd62b93227a491988295d27fbc7c123854b) rules out a board-independent signed weight on orders. Here the v-deletion bank is board dependent, and its failure is explicitly modular at order six. Open: do all prime tournaments of order >=4 satisfy the stronger named-deletion test? This narrower conjecture implies the original inequality using modular decomposition and the C3 base. The exchange graph and this Pf register share a principle: keeping the physical move (rather than only its scalar sign) is essential to distinguish barriers and equality cases.
