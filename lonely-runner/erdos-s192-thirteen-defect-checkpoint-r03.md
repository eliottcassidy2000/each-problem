# Thirteen-defect shell: r<=3 excluded

Replay [S191 dynamic solver](https://github.com/eliottcassidy2000/each-problem/commit/6da2d3d048310b7f4529dccb9dc4571495aeaa8a). Explicitly use ROOTMENUS=[] for k13 (no reuse of k12 precomputed root-specific menus); strip CLI and invoke calc(13,0,3,0,100000). All 3112 inventories with <=3 additional speeds excluded, zero hits/unresolved. Total 5928 roots, remaining r4=1984, r5=770, r6=62. Next run calc(13,4,4,0,1984), then r5 and r6 in bounded index batches. In each case use ROOTMENUS=[] unless recalculated for exact m and F. No claim of 13-shell closure.

```json
{
  "k": 13,
  "patterns": 607,
  "raw": 5928,
  "unboundPatterns": 606,
  "rawUnbound": 5898,
  "inventories": 5928,
  "unboundInv": 5898,
  "nodes": 11713,
  "bound": 432,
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
  "hallReject": 6987,
  "branchReject": 0,
  "inventoryDone": 3112,
  "memo": 0,
  "deadMenu": 2945,
  "tested": 9454,
  "phaseReject": 853,
  "maxR": 3,
  "maxSpeed": 70
}
```
