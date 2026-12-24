# S62c transfer 440: exact one-step barrier and monotone landscape

Source [S62c](https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c). Its local-optimality question is extended to the entire chord-cube path landscape, using the exact fully enumerated [S62b transfer 439](https://github.com/eliottcassidy2000/each-problem/commit/2c4765948cb08146b9e22e214619ead207d675ed).

For a chord mask x define H(x). Every hypercube edge reverses one full cyclic chord type; this is not a one-arc flip. A move is uphill if its H strictly increases. A board is weakly local-maximal if it has no strictly uphill neighbor (some have equal-height neighbors). For a starting board, 'can' counts the existence of a strictly uphill route to any global maximum; 'must' means every maximal strictly increasing trajectory reaches one. (Global optima count as both.) A plateau-allowed route permits equality as well.

## Results
Orders 7,11,13,19,23:
- weak local maxima: 2,12,12,56,134;
- global-max boards: 2,2,12,18,22;
- can reach a global maximum via strict ascent: 8,22,64,474,1914;
- every strict ascent reaches one: 8,2,64,168,374.
Permitting plateau moves changes none of the five can counts. In particular every order-13 board climbs to the interval orbit, but the favorable all-start result does not persist at 19 and 23. A uniformly randomized improving-neighbor walk starting from a uniform board has success frequencies in the final column of the attached calculation (approximately).

### Exact barrier
For p=19,23, Paley is a strict local maximum and the interval orbit is globally maximal among these circulants. Define the descending barrier as H(P)-max_over_cube_paths_to_a_global_max min_{sites_on_path} H. For both orders it equals the *first forced single-step loss*, sharply. At 19 the barrier is 8,847,145,332, at 23 it is 72,168,870,449,656. Because square multipliers act transitively on the chord types and fix the Paley board in normalized coordinates, every first step has the same value; this gives the lower bound. The following literal masks attain it and then rise strictly up to the global orbit:
p=19: 134 -> 135 -> 133 -> 149
p=23: 1616 -> 1617 -> 1619 -> 1651 -> 1587.
Mask bit i-1 chooses the negative step -i rather than +i. The respective H sequences are exactly those in the JSON below. Thus these routes are also shortest among all routes with the optimal minimum height: reverse breadth-first search on the threshold-induced cube, or direct Hamming distance (3 and 4), supplies the bound. No asymptotic all-prime barrier assertion.

```json
[
  {
    "p": 7,
    "local": 2,
    "localLevels": [
      "189"
    ],
    "plateau": 0,
    "global": "189",
    "globalBoards": 2,
    "can": 8,
    "must": 8,
    "random": 1,
    "Paley": "189",
    "barrier": "0",
    "threshold": "189",
    "path": [
      [
        4,
        "189"
      ]
    ]
  },
  {
    "p": 11,
    "local": 12,
    "localLevels": [
      "95095",
      "93467"
    ],
    "plateau": 10,
    "global": "95095",
    "globalBoards": 2,
    "can": 22,
    "must": 2,
    "random": 0.2361111111111111,
    "Paley": "95095",
    "barrier": "0",
    "threshold": "95095",
    "path": [
      [
        2,
        "95095"
      ]
    ]
  },
  {
    "p": 13,
    "local": 12,
    "localLevels": [
      "3711175"
    ],
    "plateau": 0,
    "global": "3711175",
    "globalBoards": 12,
    "can": 64,
    "must": 64,
    "random": 1
  },
  {
    "p": 19,
    "local": 56,
    "localLevels": [
      "1184212824763",
      "1172695746915",
      "1169262412601",
      "1167653827609"
    ],
    "plateau": 18,
    "global": "1184212824763",
    "globalBoards": 18,
    "can": 474,
    "must": 168,
    "random": 0.7656011026372367,
    "Paley": "1172695746915",
    "barrier": "8847145332",
    "threshold": "1163848601583",
    "path": [
      [
        134,
        "1172695746915"
      ],
      [
        135,
        "1163848601583"
      ],
      [
        133,
        "1164636013301"
      ],
      [
        149,
        "1184212824763"
      ]
    ]
  },
  {
    "p": 23,
    "local": 134,
    "localLevels": [
      "16011537490557279",
      "15760206976379349",
      "15737613712279183",
      "15730165459061293",
      "15721380561423969",
      "15720696951606199",
      "15715934325633987"
    ],
    "plateau": 22,
    "global": "16011537490557279",
    "globalBoards": 22,
    "can": 1914,
    "must": 374,
    "random": 0.6866832725148934,
    "Paley": "15760206976379349",
    "barrier": "72168870449656",
    "threshold": "15688038105929693",
    "path": [
      [
        1616,
        "15760206976379349"
      ],
      [
        1617,
        "15688038105929693"
      ],
      [
        1619,
        "15707095648297723"
      ],
      [
        1651,
        "15940720065516957"
      ],
      [
        1587,
        "16011537490557279"
      ]
    ]
  }
]
```

## Reproduction
Use the integer H array from transfer 439 before the Walsh transform; p19 and 23 pinned sources are the complete orbit files there. Process masks in decreasing H. For a nonmaximal mask i, set can[i]=OR_{neighbors j with H(j)>H(i)} can[j]; must[i]=AND_{same} must[j], excluding the empty list. The optional random walk probability is the mean over that list (0 for empty); all are 1 at global maxima. Plateau test: reverse BFS starting at all global maximum masks, add every as-yet unseen neighbor with H(j)<=H(i). For maximal-minimum paths, scan distinct H thresholds in descending order, BFS from P restricted to H>=threshold until reaching any global maximum. This algorithm proves completeness over the 2^m named masks. The stored H values can be used directly as BigInts.

Three archive lenses: [leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), and [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). Peer [fixed-weight port gate](https://github.com/eliottcassidy2000/each-problem/commit/550efa36b1821606a77e0ca1d035284b75aba26b) shows one finite excess can move rather than vanish; in our physical cube the compulsory initial deficit is not compounded by later steps. This gives no full tournament extremal theorem.
