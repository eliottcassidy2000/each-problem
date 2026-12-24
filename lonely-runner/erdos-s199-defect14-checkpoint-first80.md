# Fourteen-defect continuation checkpoint — 80/195 six-free roots closed

Initial [checkpoint](https://github.com/eliottcassidy2000/each-problem/commit/3497ad97477f55525c2b2255b67d6cd327568917) excluded 7734 r<=5 roots and six-free indices0..14 (658017 live nodes). [Exact replay](https://github.com/eliottcassidy2000/each-problem/commit/6da2d3d048310b7f4529dccb9dc4571495aeaa8a) with ROOTMENUS=[] for k14, original CLI removed. Two completed disjoint ranges calc(14,6,6,15,40), calc(14,6,6,40,80). Stats:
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
    "nodes": 352167,
    "bound": 1069,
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
    "hallReject": 193209,
    "branchReject": 0,
    "inventoryDone": 25,
    "memo": 0,
    "deadMenu": 111754,
    "tested": 404831,
    "phaseReject": 52689,
    "maxR": 6,
    "maxSpeed": 339
  },
  {
    "k": 14,
    "patterns": 779,
    "raw": 7929,
    "unboundPatterns": 778,
    "rawUnbound": 7905,
    "inventories": 7929,
    "unboundInv": 7905,
    "nodes": 548652,
    "bound": 1131,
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
    "hallReject": 334366,
    "branchReject": 0,
    "inventoryDone": 40,
    "memo": 0,
    "deadMenu": 156651,
    "tested": 656500,
    "phaseReject": 107888,
    "maxR": 6,
    "maxSpeed": 336
  }
]
```
25+40 roots, 352167+548652=900819 nodes, no hits/unresolved. In total first80 six-free roots closed, 115 remain indices80..194. Overall 7814/7929 inventories excluded. Next calc(14,6,6,80,120), then 120..160 and160..195 (or smaller chunks). Track live per-index completions if interrupted. Use no cached k12 root menu. Do not claim entire fourteen-defect shell closed until all ranges confirmed. Thirteen-defect shell fully closed; no unrestricted LRC14 proof. Rotation S200 next.
