# Thirteen-defect shell completely excluded

[S191 normalized multi-gap solver](https://github.com/eliottcassidy2000/each-problem/commit/6da2d3d048310b7f4529dccb9dc4571495aeaa8a), with ROOTMENUS=[] to ensure no k12-specific menu is reused. Run calc(13,0,3,0,100000), calc(13,4,4,0,1984), calc(13,5,5,0,770), calc(13,6,6,0,62) after removing original CLI line. All four exhaustive ranges have zero hits, zero unresolved. First range [prior verified receipt](https://github.com/eliottcassidy2000/each-problem/commit/3b75b4a16f1fb686ed2e7100353257a339bf270f), 3112 roots, 11713 nodes. The other 1984+770+62 roots verified:
```json
[
  {
    "k": 13,
    "patterns": 607,
    "raw": 5928,
    "unboundPatterns": 606,
    "rawUnbound": 5898,
    "inventories": 5928,
    "unboundInv": 5898,
    "nodes": 64314,
    "bound": 915,
    "hits": [],
    "unresolved": [],
    "free": {
      "0": 30,
      "1": 237,
      "2": 905,
      "3": 1940,
      "4": 1984,
      "5": 770,
      "6": 62
    },
    "unboundFree": {
      "1": 237,
      "2": 905,
      "3": 1940,
      "4": 1984,
      "5": 770,
      "6": 62
    },
    "hallReject": 36474,
    "branchReject": 0,
    "inventoryDone": 1984,
    "memo": 0,
    "deadMenu": 17004,
    "tested": 64870,
    "phaseReject": 2540,
    "maxR": 4,
    "maxSpeed": 88
  },
  {
    "k": 13,
    "patterns": 607,
    "raw": 5928,
    "unboundPatterns": 606,
    "rawUnbound": 5898,
    "inventories": 5928,
    "unboundInv": 5898,
    "nodes": 227912,
    "bound": 1560,
    "hits": [],
    "unresolved": [],
    "free": {
      "0": 30,
      "1": 237,
      "2": 905,
      "3": 1940,
      "4": 1984,
      "5": 770,
      "6": 62
    },
    "unboundFree": {
      "1": 237,
      "2": 905,
      "3": 1940,
      "4": 1984,
      "5": 770,
      "6": 62
    },
    "hallReject": 114069,
    "branchReject": 0,
    "inventoryDone": 770,
    "memo": 0,
    "deadMenu": 71147,
    "tested": 234109,
    "phaseReject": 6967,
    "maxR": 5,
    "maxSpeed": 173
  },
  {
    "k": 13,
    "patterns": 607,
    "raw": 5928,
    "unboundPatterns": 606,
    "rawUnbound": 5898,
    "inventories": 5928,
    "unboundInv": 5898,
    "nodes": 823135,
    "bound": 1131,
    "hits": [],
    "unresolved": [],
    "free": {
      "0": 30,
      "1": 237,
      "2": 905,
      "3": 1940,
      "4": 1984,
      "5": 770,
      "6": 62
    },
    "unboundFree": {
      "1": 237,
      "2": 905,
      "3": 1940,
      "4": 1984,
      "5": 770,
      "6": 62
    },
    "hallReject": 455488,
    "branchReject": 0,
    "inventoryDone": 62,
    "memo": 1,
    "deadMenu": 260071,
    "tested": 930514,
    "phaseReject": 107441,
    "maxR": 6,
    "maxSpeed": 339
  }
]
```
Total all 5928 inventories, 1,127,074 nodes (11713+64314+227912+823135), largest proven primary height bound1560 and generated speed339. Complete-menu weighted dual/actual gap state exact; no height truncation applied (oversized secondary groups skipped rather than used). Previous [twelve-defect closure](https://github.com/eliottcassidy2000/each-problem/commit/f30f6eb5d1f77d4eb7a58358ae515bb4a4c43d98) and earlier shells now give every non-AP/GW closed 13-speed row >=14 reflected bad pairs and minimal physical danger-arc cover >=58+28=86. This is not LRC14 proof.

Next k14 root distribution [24,278,971,2308,2761,1392,195] for r=0..6. Remove ROOTMENUS for all k!=12. For r<=5 work in index batches if needed; r6 195 much harder and must persist per-root progress. First r7 appears at k15, beyond r<N/2 mass menu theorem. No k14 computations yet.
