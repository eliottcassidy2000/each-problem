# 1956 — Selected conflict graph can demand 7 or 21, forced completion changes the value
Source https://github.com/eliottcassidy2000/math/commit/7506846fccecda5c0d9fc19d8c24b85fd3110ba3 S615. The permanent H=7,21 exclusions are working premises. Here is a sharp selected-packet completion computation; not an independent proof of either global gap.

Select oriented triangles (0,1,2),(0,1,3),(0,1,4). Their conflict graph is K3; its independence polynomial at 2 is 7. All extensions on these five names have Hamilton count 9 or 15: the remaining three vertices themselves form a tournament B and the whole board is C3[K1,K1,B]. For every Hamilton path of B there are exactly three placements of the two singletons if B is one run (the three cyclic rotations), plus paths splitting B into two ordered runs across 0,1. For transitive B there are 6 such splits; if B cyclic the split count is also 6, giving 3*1+6=9 or 3*3+6=15. These are the six versus two labeled completions.

Select (0,1,2),(1,2,3),(3,4,5),(4,5,6), which form a P4 conflict graph, with I(P4,2)=1+8+12=21. The full tournament has minimum H=31 on these seven names, exactly two completions at minimum. This sharp gap holds also for arbitrarily many additional vertices because any Hamilton path of an induced subtournament extends by deterministic insertion of each new vertex, with distinct original paths remaining distinct. Hence these literal packets force H>=31 in any host, not merely H!=21. No claim about all possible physical realizations of P4.

Exact 2^11 completion census and witness:
{
  "n": 7,
  "tri": [
    [
      0,
      1,
      2
    ],
    [
      1,
      2,
      3
    ],
    [
      3,
      4,
      5
    ],
    [
      4,
      5,
      6
    ]
  ],
  "es": [
    [
      0,
      3
    ],
    [
      0,
      4
    ],
    [
      0,
      5
    ],
    [
      0,
      6
    ],
    [
      1,
      4
    ],
    [
      1,
      5
    ],
    [
      1,
      6
    ],
    [
      2,
      4
    ],
    [
      2,
      5
    ],
    [
      2,
      6
    ],
    [
      3,
      6
    ]
  ],
  "best": 31,
  "bestMasks": [
    {
      "m": 0,
      "A": [
        2,
        4,
        9,
        19,
        39,
        79,
        31
      ]
    },
    {
      "m": 2047,
      "A": [
        122,
        116,
        121,
        82,
        32,
        72,
        16
      ]
    }
  ],
  "hist": {
    "31": 2,
    "41": 6,
    "49": 4,
    "51": 8,
    "53": 4,
    "55": 4,
    "57": 4,
    "59": 8,
    "61": 2,
    "65": 16,
    "67": 14,
    "69": 30,
    "71": 22,
    "73": 20,
    "75": 14,
    "77": 34,
    "79": 12,
    "81": 64,
    "83": 28,
    "85": 12,
    "87": 2,
    "89": 56,
    "91": 82,
    "93": 54,
    "95": 26,
    "97": 48,
    "99": 16,
    "101": 52,
    "103": 88,
    "105": 32,
    "109": 136,
    "111": 80,
    "113": 28,
    "115": 66,
    "117": 46,
    "121": 40,
    "123": 88,
    "125": 6,
    "127": 14,
    "129": 74,
    "131": 96,
    "133": 76,
    "135": 76,
    "137": 64,
    "139": 92,
    "141": 24,
    "143": 12,
    "145": 42,
    "147": 14,
    "151": 86,
    "153": 38,
    "155": 16,
    "157": 20,
    "159": 40,
    "171": 6,
    "175": 4
  }
}

Independent replay:
```python
from collections import Counter
from itertools import combinations
n=7; tris=[(0,1,2),(1,2,3),(3,4,5),(4,5,6)]
fixed={}
for t in tris:
    for a,b in zip(t,t[1:]+t[:1]):fixed[tuple(sorted((a,b)))]=int(a<b)
edges=[e for e in combinations(range(n),2) if e not in fixed]
hist=Counter()
for mask in range(1<<len(edges)):
    A=dict(fixed);A.update({e:(mask>>j)&1 for j,e in enumerate(edges)})
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            for j in range(n):
                if S>>i&1 and not S>>j&1 and A[tuple(sorted((i,j)))]==int(i<j):
                    dp[S|1<<j][j]+=dp[S][i]
    hist[sum(dp[-1])]+=1
assert min(hist)==31 and hist[31]==2 and sum(hist.values())==2048
```
The gap propagates by retaining the *literal shared vertices*, not merely the abstract evaluation. Littlewood's selected cycle matching homology sectors likewise cannot be replaced by an unmarked matching count (37e3dd69eaae247034386a26c76ee83e5a1fbbf9).
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b5c6d08d42f24bfdf117d78bf7d1e3538b0f7753 — mac-mini-2026-06-29-S16: HYP-3549 -- the disproof candidate across all LRC forms; the boundary is the multiplicative group (Z/n)^* (units=lonely, phi/2=saddle, inversion=touch); additive(covering)/multiplicative(units) tension; equidistribution dichotomy (vol->e^-2); 2p->p descent = torus fold
- https://github.com/eliottcassidy2000/math/commit/d6c0052a624d76ee9c062e2238eeccd10eb6bb84 — kind-pasteur-2026-03-05-S9: tex deep analysis — issues, leads, investigation backlog updates
- https://github.com/eliottcassidy2000/math/commit/5bf6e3ee847efff0c85519306b5fdf8a4fe94839 — opus-2026-03-22-S216: |E(G_8)| = 91161 via nauty — sequence 1,5,30,290,4086,91161
