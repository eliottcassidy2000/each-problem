# Complete twelve-defect Farey bracket (S191 continuation)

With [normalized multi-gap compiler](https://github.com/eliottcassidy2000/each-problem/commit/45da1dcd14d8528ffa920255d137b3bb25b5a41a) and [exact replay](https://github.com/eliottcassidy2000/each-problem/commit/6da2d3d048310b7f4529dccb9dc4571495aeaa8a), all 27 six-free inventories at exactly twelve bad reflected Farey pairs have now been independently completed. Three disjoint run ranges 0..4, 5, 6..26 (CLI start inclusive/end exclusive). Each has zero hits and zero unresolved. The first five were also separately checked by the pre-weighted S189 engine (257,456 cumulative nodes), agreeing with the new solver.

Exact full stats (same deterministic inventory order):
```json
{
  "first5": {
    "k": 12,
    "patterns": 466,
    "raw": 4310,
    "unboundPatterns": 465,
    "rawUnbound": 4284,
    "inventories": 4310,
    "unboundInv": 4284,
    "nodes": 18548,
    "bound": 720,
    "hits": [],
    "unresolved": [],
    "free": {
      "0": 26,
      "1": 224,
      "2": 818,
      "3": 1593,
      "4": 1243,
      "5": 379,
      "6": 27
    },
    "unboundFree": {
      "1": 224,
      "2": 818,
      "3": 1593,
      "4": 1243,
      "5": 379,
      "6": 27
    },
    "hallReject": 7300,
    "branchReject": 0,
    "inventoryDone": 5,
    "memo": 0,
    "deadMenu": 7814,
    "tested": 19163,
    "phaseReject": 620,
    "maxR": 6,
    "maxSpeed": 178
  },
  "root5": {
    "k": 12,
    "patterns": 466,
    "raw": 4310,
    "unboundPatterns": 465,
    "rawUnbound": 4284,
    "inventories": 4310,
    "unboundInv": 4284,
    "nodes": 13820,
    "bound": 468,
    "hits": [],
    "unresolved": [],
    "free": {
      "0": 26,
      "1": 224,
      "2": 818,
      "3": 1593,
      "4": 1243,
      "5": 379,
      "6": 27
    },
    "unboundFree": {
      "1": 224,
      "2": 818,
      "3": 1593,
      "4": 1243,
      "5": 379,
      "6": 27
    },
    "hallReject": 7470,
    "branchReject": 0,
    "inventoryDone": 1,
    "memo": 0,
    "deadMenu": 4198,
    "tested": 15002,
    "phaseReject": 1183,
    "maxR": 6,
    "maxSpeed": 213
  },
  "remaining": {
    "k": 12,
    "patterns": 466,
    "raw": 4310,
    "unboundPatterns": 465,
    "rawUnbound": 4284,
    "inventories": 4310,
    "unboundInv": 4284,
    "nodes": 75040,
    "bound": 1260,
    "hits": [],
    "unresolved": [],
    "free": {
      "0": 26,
      "1": 224,
      "2": 818,
      "3": 1593,
      "4": 1243,
      "5": 379,
      "6": 27
    },
    "unboundFree": {
      "1": 224,
      "2": 818,
      "3": 1593,
      "4": 1243,
      "5": 379,
      "6": 27
    },
    "hallReject": 31418,
    "branchReject": 0,
    "inventoryDone": 21,
    "memo": 0,
    "deadMenu": 28900,
    "tested": 78777,
    "phaseReject": 3758,
    "maxR": 6,
    "maxSpeed": 250
  }
}
```

Total 18,548+13,820+75,040=107,408 recursion nodes for the six-free branch, max proven primary candidate bound 1260 and maximum generated speed 250. [S189](https://github.com/eliottcassidy2000/each-problem/commit/b37dc9e6a12de1a8e37a29f9e8172c3636655891) already disposed of all 4283 r<=5 inventories at defect12 using 247,536 nodes. Thus the whole 4310-inventory twelve-defect shell is excluded (354,944 nodes with the two verified engine variants).

The earlier shells 1..11 were excluded by [S175](https://github.com/eliottcassidy2000/each-problem/commit/14b839bbefdacdd6347b44597cb06d9f28a73323), [S181](https://github.com/eliottcassidy2000/each-problem/commit/6788a3b9a736e6f581f4b6eb8bb6b2c5272a4d3c), [S182](https://github.com/eliottcassidy2000/each-problem/commit/8c2b7ebfa031612f7da118615e7a51217c81d0a6), [S183](https://github.com/eliottcassidy2000/each-problem/commit/042cd5cd9dd6ce5e453b1b11df58f71e4bd61858), [S184](https://github.com/eliottcassidy2000/each-problem/commit/ad01b1fc92274ed631616014f530e3d44e1b0c7f), [S186](https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244). Every remaining non-AP/GW closed 13-speed row must have >=13 bad reflected Farey pairs. Its minimal physical danger-arc cover has >=58+2*13=84 arcs. This is an exact structural obstruction bracket, not a proof of unrestricted LRC14.

Soundness of dynamic selection: every fully evaluated normalized gap group supplies a necessary menu by weighted integral averaging. A group with oversized or truncated menu is skipped, never used to reject. Branch only on a complete menu (including group minima retained among shortest), partition by first chosen eligible member and ban previous members. The finite Hall mask DP combines only complete necessary menus. Sat minima and actual uncovered intervals remain exact. Both inherited and added checks operate on physical gaps, not random independence.

Next shell k13: full inventory distribution 30,237,905,1940,1984,770,62 by remaining r=0..6. Retain sound dynamic group formulas; root-specific cached k12 menus must NOT be applied on k13 simply by W coincidence, unless recomputed at the actual target F and m. For k13 remove ROOTMENUS or condition root menu on k===12, and run weighted dynamic groups generically. No k13 result yet.
