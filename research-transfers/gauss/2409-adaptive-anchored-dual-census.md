# Transfer 2409 — adaptive factorial duals on the anchored 14-span atlas

Source: https://github.com/eliottcassidy2000/math/commit/5a87fae88c97f879484face4c411c47535c21caa (mac-mini S13). The fixed archived rows are feasible; ask whether the best row of the full vertex bank changes with physical shape. Use the explicitly anchored convention E includes 0, k=|E|. q_t is the measure on x in [0,1] for which exactly t of the seven half-open sectors [j/7,(j+1)/7) are missed. No comparison is intended to an unanchored convention.

Exact census of primitive E subset [0,14], 0 in E, k=8..13. For each shape calculate q using all rational sector walls, then minimize the degree-4 (k8), degree-3 (k9,10), degree-2 (k11..13) polynomial bank of transfer 2408. Here is the replay output; best entries are maxima of q0, fixed bound, adaptive bound, all on common denominator 908107200; maxGain is the largest fixed-minus-adaptive numerator. win lists candidate minimizer counts in lexicographic order of positive root lists. Ties would be counted multiply.
```json
{
  "8": {
    "n": 3431,
    "improve": 0,
    "win": [
      0,
      3431,
      0,
      0,
      0,
      0
    ],
    "best": [
      297142560,
      325312416,
      325312416
    ],
    "maxE": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ]
    ],
    "maxGain": 0,
    "den": 908107200
  },
  "9": {
    "n": 3003,
    "improve": 2132,
    "win": [
      2132,
      871,
      0,
      0
    ],
    "best": [
      377914680,
      447584280,
      447584280
    ],
    "maxE": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ]
    ],
    "maxGain": 58232460,
    "gainE": [
      0,
      1,
      2,
      3,
      4,
      5,
      8,
      10,
      14
    ],
    "den": 908107200
  },
  "10": {
    "n": 2002,
    "improve": 1707,
    "win": [
      1707,
      295,
      0,
      0
    ],
    "best": [
      458120520,
      517694320,
      517694320
    ],
    "maxE": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    "maxGain": 71323800,
    "gainE": [
      0,
      1,
      2,
      6,
      7,
      8,
      10,
      11,
      13,
      14
    ],
    "den": 908107200
  },
  "11": {
    "n": 1001,
    "improve": 974,
    "win": [
      0,
      974,
      27,
      0,
      0
    ],
    "best": [
      528030360,
      627644160,
      627644160
    ],
    "maxE": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10
      ],
      [
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        10,
        12,
        14
      ],
      [
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        10,
        12,
        14
      ]
    ],
    "maxGain": 51801300,
    "gainE": [
      0,
      1,
      3,
      4,
      5,
      8,
      10,
      11,
      12,
      13,
      14
    ],
    "den": 908107200
  },
  "12": {
    "n": 364,
    "improve": 291,
    "win": [
      0,
      291,
      73,
      0,
      0
    ],
    "best": [
      585893880,
      665627820,
      665627820
    ],
    "maxE": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        12
      ],
      [
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        12,
        14
      ],
      [
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        12,
        14
      ]
    ],
    "maxGain": 30609900,
    "gainE": [
      0,
      1,
      3,
      4,
      5,
      6,
      8,
      10,
      11,
      12,
      13,
      14
    ],
    "den": 908107200
  },
  "13": {
    "n": 91,
    "improve": 17,
    "win": [
      0,
      17,
      74,
      0,
      0
    ],
    "best": [
      618944040,
      688896780,
      688896780
    ],
    "maxE": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        12,
        14
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        12,
        14
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        12,
        14
      ]
    ],
    "maxGain": 11790240,
    "gainE": [
      0,
      2,
      3,
      4,
      5,
      6,
      7,
      9,
      10,
      11,
      12,
      13,
      14
    ],
    "den": 908107200
  }
}
```
Replay (Python, exact, no floating arithmetic):
```python
from itertools import combinations
from math import gcd,prod
from functools import reduce
L=2522520
D=360
for k in range(8,14):
 d=4 if k==8 else 3 if k<=10 else 2
 V=[]
 for R in combinations(range(1,7),d):
  den=prod(R); z=[D*prod(r-t for r in R)//den for t in range(7)]
  assert all(D*prod(r-t for r in R)%den==0 for t in range(7))
  if min(z)>=0: V.append((R,z))
 fixed={4:(1,2,4,5),3:(2,3,6),2:(3,4)}[d]
 n=imp=0; wins=[0]*len(V); best=[0]*3; gain=0
 for rest in combinations(range(1,15),k-1):
  if reduce(gcd,rest)!=1: continue
  E=(0,)+rest; n+=1
  cuts=sorted({j*(L//(7*e)) for e in rest for j in range(7*e+1)})
  q=[0]*7
  for a,b in zip(cuts,cuts[1:]):
   mask={((e*(a+b))%(2*L))*7//(2*L) for e in E}
   q[7-len(mask)]+=b-a
  vals=[sum(x*y for x,y in zip(z,q)) for R,z in V]
  f=vals[[R for R,z in V].index(fixed)]; m=min(vals)
  imp+=m<f; gain=max(gain,f-m)
  wins=[w+(v==m) for w,v in zip(wins,vals)]
  best=list(map(max,zip(best,[D*q[0],f,m])))
 print(k,n,imp,wins,best,gain)
```
The archive degree-4 row wins every anchored k8 shape in this atlas. For k9 and k10 the alternative {1,2,6} often wins; for k11..13 the alternative {2,3} wins many. Improvement of individual certificates does not improve the worst bounded-atlas cap for these six rows: the worst fixed and adaptive maxima tie in every row. This is a precise finite obstruction to closing a uniform inequality merely by optimizing each shape. It is not an unrestricted extremum.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/470a20f3babf9a234192ca2a0c71a36f35b57f52 — codex-2026-06-28-S277: add HYP-3147 n3 edge flip Worpitzky kernel
- https://github.com/eliottcassidy2000/math/commit/d7ee095875dc7a316e9c82be19e0a99e9a1dd1fb — kind-pasteur-2026-03-22-S20p: Tiling recursion — delta_k embeds delta_{k-2}, transfer matrix on hypotenuse, y=x = SC = max H
- https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737 — opus-2026-07-11-S230: pair-sum shallow lemma FALSE unconditionally (diameter-dependent) -- clean ruler on THM-701's core is a BOUNDED small modulus (diameter-free, q<=37, 0 fails to Vmax 5000). PROVED small-prime {0,±1}-band criterion (q in {17,19,23}: z=0 & max fold-mult<=5 & some fold empty; 0/90000). Redirects last LRC14 gap to bounded-modulus anti-concentration. Reflection + HYP-6015 + script/out
Peer connection: Hadamard's moving hard-core crossover distinguishes the change of active response from a uniform scalar bound. Here the switches are polyhedral rather than analytic.