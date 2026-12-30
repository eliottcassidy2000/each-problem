# All seven valuations have positive Haar fenced inverse-avoidance measure

Strengthens [first-hit certificate](https://github.com/eliottcassidy2000/each-problem/commit/ec81c9698087e3a37183e3e0d8a2aa44caf58c7b) and independently checked Ramanujan's tuned-pressure inequalities (Slack 1798670194.265129, both exact comparisons true). No new negative-orbit or exponent-word enumeration needed. This demonstrates a limitation of the restricted inverse grammar, not an integer survivor or Collatz counterexample.

## Exact critical change of measure

Take λ=2, t=1/4, L=9, β=1. A word of inverse exponents e≥1 now carries child factor 3/4^e, summing exactly 1. Thus each shadow root's weighted tree is an ordinary geometric-distribution probability space with e=1 of probability 3/4, e=2 of probability 3/16, etc. The node probability times initial A₀^-2 equals 3^-r A^-2. At any first slope-fence hit A<1 this dominates 3^-r, the unconditioned cylinder mass. Consequently the normalized ternary unit mass of all first hits after depth R is bounded by 3/2 times A₀^-2 times the probability the weighted word has **not yet hit at ANY of the first R slots**, not simply the whole level weight.

For each known shadow (h,D), use S_j=max{E≥0:2^(D+E)<3^(h+j)} (−1 if empty). A live word satisfies E_j>S_j at every j≤R, where E_j is cumulative exponents. Because E_j increases, once E_j>S_R the path can never hit before R. Exact DP: retain integer states E≤S_R and an absorbing safe mass. At each transition from E add probability 4^−max(0,S_R−E) to safe, enumerate e=1,...,S_R−E with probability 3/4^e, and discard E+e≤S_j. At j=R all unabsorbed states have hit; the safe mass is the probability of surviving the full R-window. This is a strict refinement of the marginal count/union bound and applies separately at every named (h,D).

## Exact finite result at R=14

Use all seven shadow count tables from the same memoized 1,000,001 census (see preceding proof for the replay):
```json
[
  {
    "h": 0,
    "Dmin": 16,
    "counts": [
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        3,
        1
      ],
      [
        4,
        3
      ],
      [
        5,
        8
      ],
      [
        6,
        17
      ],
      [
        7,
        34
      ],
      [
        8,
        62
      ],
      [
        9,
        124
      ],
      [
        10,
        231
      ],
      [
        11,
        448
      ],
      [
        12,
        881
      ],
      [
        13,
        1800
      ],
      [
        14,
        3487
      ],
      [
        15,
        6851
      ],
      [
        16,
        12488
      ],
      [
        17,
        387
      ]
    ]
  },
  {
    "h": 1,
    "Dmin": 18,
    "counts": [
      [
        2,
        1
      ],
      [
        3,
        1
      ],
      [
        4,
        1
      ],
      [
        5,
        3
      ],
      [
        6,
        5
      ],
      [
        7,
        11
      ],
      [
        8,
        23
      ],
      [
        9,
        44
      ],
      [
        10,
        81
      ],
      [
        11,
        163
      ],
      [
        12,
        314
      ],
      [
        13,
        602
      ],
      [
        14,
        1229
      ],
      [
        15,
        2364
      ],
      [
        16,
        4674
      ],
      [
        17,
        9084
      ],
      [
        18,
        5006
      ],
      [
        19,
        26
      ],
      [
        20,
        1
      ]
    ]
  },
  {
    "h": 2,
    "Dmin": 19,
    "counts": [
      [
        4,
        1
      ],
      [
        5,
        1
      ],
      [
        6,
        2
      ],
      [
        7,
        4
      ],
      [
        8,
        8
      ],
      [
        9,
        16
      ],
      [
        10,
        29
      ],
      [
        11,
        60
      ],
      [
        12,
        110
      ],
      [
        13,
        207
      ],
      [
        14,
        407
      ],
      [
        15,
        820
      ],
      [
        16,
        1611
      ],
      [
        17,
        3198
      ],
      [
        18,
        6223
      ],
      [
        19,
        12121
      ],
      [
        20,
        805
      ],
      [
        21,
        2
      ]
    ]
  },
  {
    "h": 3,
    "Dmin": 21,
    "counts": [
      [
        5,
        1
      ],
      [
        6,
        1
      ],
      [
        7,
        1
      ],
      [
        8,
        1
      ],
      [
        9,
        6
      ],
      [
        10,
        11
      ],
      [
        11,
        21
      ],
      [
        12,
        37
      ],
      [
        13,
        76
      ],
      [
        14,
        146
      ],
      [
        15,
        283
      ],
      [
        16,
        562
      ],
      [
        17,
        1095
      ],
      [
        18,
        2152
      ],
      [
        19,
        4267
      ],
      [
        20,
        8273
      ],
      [
        21,
        7870
      ],
      [
        22,
        65
      ]
    ]
  },
  {
    "h": 4,
    "Dmin": 22,
    "counts": [
      [
        8,
        1
      ],
      [
        9,
        2
      ],
      [
        10,
        4
      ],
      [
        11,
        9
      ],
      [
        12,
        12
      ],
      [
        13,
        26
      ],
      [
        14,
        51
      ],
      [
        15,
        100
      ],
      [
        16,
        206
      ],
      [
        17,
        371
      ],
      [
        18,
        748
      ],
      [
        19,
        1466
      ],
      [
        20,
        2912
      ],
      [
        21,
        5634
      ],
      [
        22,
        11006
      ],
      [
        23,
        1283
      ],
      [
        24,
        4
      ]
    ]
  },
  {
    "h": 5,
    "Dmin": 24,
    "counts": [
      [
        9,
        1
      ],
      [
        10,
        1
      ],
      [
        11,
        1
      ],
      [
        12,
        6
      ],
      [
        13,
        10
      ],
      [
        14,
        19
      ],
      [
        15,
        35
      ],
      [
        16,
        65
      ],
      [
        17,
        135
      ],
      [
        18,
        268
      ],
      [
        19,
        510
      ],
      [
        20,
        1000
      ],
      [
        21,
        1963
      ],
      [
        22,
        3854
      ],
      [
        23,
        7494
      ],
      [
        24,
        10986
      ],
      [
        25,
        138
      ],
      [
        26,
        1
      ]
    ]
  },
  {
    "h": 6,
    "Dmin": 26,
    "counts": [
      [
        10,
        1
      ],
      [
        11,
        1
      ],
      [
        12,
        1
      ],
      [
        13,
        4
      ],
      [
        14,
        5
      ],
      [
        15,
        12
      ],
      [
        16,
        24
      ],
      [
        17,
        45
      ],
      [
        18,
        84
      ],
      [
        19,
        180
      ],
      [
        20,
        345
      ],
      [
        21,
        677
      ],
      [
        22,
        1340
      ],
      [
        23,
        2623
      ],
      [
        24,
        5110
      ],
      [
        25,
        10006
      ],
      [
        26,
        2645
      ],
      [
        27,
        15
      ],
      [
        28,
        1
      ]
    ]
  }
]
```
For unchecked n>N, geometric tail bound on Σ A₀^-2 is 20·3^h/2^Dmin, without assuming their negative trajectories terminate. Multiply by 3/2. For the known shadows use Σ count·9^h/4^D·live_probability(h,D,14), also multiplied by 3/2. Add the exact finite union mass through 14 (same overcount of algebraic cylinders as before). The resulting upper bounds for union coverage, and thus conservative lower bounds for the complement, are:
| h | coverage through 14 | total upper (rounded UP) | avoidance lower |
|---:|---:|---:|---:|
|0|1761743/3188646|63.50%|36.50%|
|1|62663/118098|61.96%|38.04%|
|2|33205/354294|17.86%|82.14%|
|3|660907/1062882|71.68%|28.32%|
|4|154745/3188646|12.36%|87.64%|
|5|30818/531441|12.62%|87.38%|
|6|875/6561|22.17%|77.83%|

Exact upper fractions:
```json
[
  {
    "h": 0,
    "upper": [
      "8904301332739324319",
      "14023813415445725184"
    ]
  },
  {
    "h": 1,
    "upper": [
      "321770834959018001",
      "519400496868360192"
    ]
  },
  {
    "h": 2,
    "upper": [
      "71230112919114140923",
      "398899581594900627456"
    ]
  },
  {
    "h": 3,
    "upper": [
      "214427858533495708321",
      "299174686196175470592"
    ]
  },
  {
    "h": 4,
    "upper": [
      "14197468589254728392263",
      "114883079499331380707328"
    ]
  },
  {
    "h": 5,
    "upper": [
      "38661634642210105254211",
      "306354878664883681886208"
    ]
  },
  {
    "h": 6,
    "upper": [
      "1676699106374704302191",
      "7564317991725523009536"
    ]
  }
]
```

The calculation uses integer comparisons of powers and exact rational arithmetic (BigInt). All seven valuations have a strictly positive Haar avoidance bank; notably h4 and h5 exceed 87% each. This is substantially stronger than a tail estimate based on unconditional level mass.

Minimal reproducible DP:
```python
from fractions import Fraction as Q
def maxS(h,D,j):
    s=-1
    while 2**(D+s+1)<3**(h+j): s+=1
    return s
def live(h,D,R):
    S=maxS(h,D,R)
    states={0:Q(1)}; safe=Q(0)
    for j in range(1,R+1):
        nxt={}; sj=maxS(h,D,j)
        for E,w in states.items():
            m=max(0,S-E)
            safe+=w*Q(1,4**m)
            for e in range(1,m+1):
                En=E+e
                if En>sj:
                    nxt[En]=nxt.get(En,Q(0))+w*Q(3,4**e)
        states=nxt
    return safe+sum(states.values(),Q(0))
# For each h, known=sum(Q(c*9**h,4**D)*live(h,D,14) for D,c in counts[h])
# unknown=Q(20*3**h,2**Dmin[h])
# upper=early[h]+Q(3,2)*(known+unknown)
```

Scope reminder: prefix-free first hits are counted in the larger algebraic family; full-word integrality implies suffix-word integrality. The positive-measure survivor may contain no positive integer in the required progression. The slope>1 affine-intercept branch is not controlled at unbounded depth. A physical proof must use genuinely more arithmetic data than this fenced inverse tree. This is an exact probabilistic obstruction to universal coverage in the ternary unit space, not forward descent.
