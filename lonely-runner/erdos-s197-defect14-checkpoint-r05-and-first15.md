# Fourteen-defect shell checkpoint (Dec24 03:00 UTC)

Verified complete runs using [S191 dynamic normalized multi-gap replay](https://github.com/eliottcassidy2000/each-problem/commit/6da2d3d048310b7f4529dccb9dc4571495aeaa8a), ROOTMENUS=[] (do not use defect12-specific menus). Remove CLI and call calc(14,0,4,0,100000) and calc(14,5,5,0,1392). Exact receipts:
```json
[
  {
    "k": 14,
    "patterns": 779,
    "raw": 7929,
    "unboundPatterns": 778,
    "rawUnbound": 7905,
    "inventories": 7929,
    "unboundInv": 7905,
    "nodes": 105936,
    "bound": 832,
    "hits": [],
    "unresolved": [],
    "free": {
      "0": 24,
      "1": 278,
      "2": 971,
      "3": 2308,
      "4": 2761,
      "5": 1392,
      "6": 195
    },
    "unboundFree": {
      "1": 278,
      "2": 971,
      "3": 2308,
      "4": 2761,
      "5": 1392,
      "6": 195
    },
    "hallReject": 61367,
    "branchReject": 0,
    "inventoryDone": 6342,
    "memo": 0,
    "deadMenu": 27409,
    "tested": 104606,
    "phaseReject": 5012,
    "maxR": 4,
    "maxSpeed": 91
  },
  {
    "k": 14,
    "patterns": 779,
    "raw": 7929,
    "unboundPatterns": 778,
    "rawUnbound": 7905,
    "inventories": 7929,
    "unboundInv": 7905,
    "nodes": 435296,
    "bound": 1716,
    "hits": [],
    "unresolved": [],
    "free": {
      "0": 24,
      "1": 278,
      "2": 971,
      "3": 2308,
      "4": 2761,
      "5": 1392,
      "6": 195
    },
    "unboundFree": {
      "1": 278,
      "2": 971,
      "3": 2308,
      "4": 2761,
      "5": 1392,
      "6": 195
    },
    "hallReject": 223328,
    "branchReject": 0,
    "inventoryDone": 1392,
    "memo": 1,
    "deadMenu": 131008,
    "tested": 448917,
    "phaseReject": 15013,
    "maxR": 5,
    "maxSpeed": 193
  }
]
```
All 7734 r<=5 inventories closed in 541232 nodes. The r6 range 0..25 was started; **indices 0..14 inclusive completed**, live cumulative progress 658017 nodes, zero hits, zero unresolved; the task was deliberately interrupted in the next index. Thus 15/195 r6 roots closed, remaining indices15..194. Exact per-inventory cumulative progress: 0:148212,1:216860,2:324687,3:332331,4:356129,5:379081,6:396907,7:441108,8:480102,9:492800,10:508750,11:539713,12:570746,13:620370,14:658017. Use deterministic same solver and ROOTMENUS=[]; next calc(14,6,6,15,25). Keep batches modest; each complete inventory prefix can be recorded via live counter. No full defect14 claim.

Total 7929 roots, 180 still pending. Defect13 fully excluded [here](https://github.com/eliottcassidy2000/each-problem/commit/044762cd835c99533e930e00252520df7c29f58f). Chronological rotation S198 next. Unrestricted LRC open.
