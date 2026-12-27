# 1964 — Four additional unbounded two-unit lift families
Source https://github.com/eliottcassidy2000/math/commit/2eb6c723984f663a0f6d377eebc7aa98b0552b10 S3 bounded carry lifts around AP/V*. Extend the actual height branch certificate of transfer1954. At C27 fix seven canonical unit representatives in U={1,2,4,5,7,8,10,11,13}, replace the two named unit shells by one arbitrary positive integer congruent to either sign in each shell, and add four distinct positive multiples of 3. For each shell pair {1,5},{1,7},{1,8},{1,10} every such board M>=1/14; equality only AP,V*. This extends previously closed {1,2},{1,4}. No height cutoff and no arbitrary 9-unit lift claim.

The exact old-good interval union G is intersected with closed stripes at each new speed. Let L be the longest nondegenerate component of G, R remaining speeds. For any interval of length L, bad time for speed v is at most L/7+6/(49v): full periods cancel, and the maximum excess over any fractional period is beta(1−beta)/v with beta=1/7. For each future shell take its smallest signed representative >=T; for r future nonunits take first r multiples of3 >=T. If 6 sum(1/v_min) < 7(7−R)L, all completions with minimum remaining speed>=T have strict witness. Enumerate only next actual speeds below the least T satisfying this inequality, in increasing order, removing their type. All internal L positive; retain isolated terminal points. Exact counts (no folding in this replay):
[
  {
    "pair": [
      1,
      5
    ],
    "core": [
      2,
      4,
      7,
      8,
      10,
      11,
      13
    ],
    "count": [
      1,
      53,
      2115,
      35174,
      2064,
      270,
      46
    ],
    "tight": [
      [
        1,
        3,
        5,
        6,
        9,
        12
      ],
      [
        1,
        3,
        5,
        6,
        9,
        24
      ]
    ],
    "fail": [],
    "peak": 352
  },
  {
    "pair": [
      1,
      7
    ],
    "core": [
      2,
      4,
      5,
      8,
      10,
      11,
      13
    ],
    "count": [
      1,
      53,
      2090,
      34375,
      1324,
      111,
      46
    ],
    "tight": [
      [
        1,
        3,
        6,
        7,
        9,
        12
      ],
      [
        1,
        3,
        6,
        7,
        9,
        24
      ]
    ],
    "fail": [],
    "peak": 349
  },
  {
    "pair": [
      1,
      8
    ],
    "core": [
      2,
      4,
      5,
      7,
      10,
      11,
      13
    ],
    "count": [
      1,
      53,
      2104,
      34822,
      1654,
      170,
      46
    ],
    "tight": [
      [
        1,
        3,
        6,
        8,
        9,
        12
      ],
      [
        1,
        3,
        6,
        8,
        9,
        24
      ]
    ],
    "fail": [],
    "peak": 349
  },
  {
    "pair": [
      1,
      10
    ],
    "core": [
      2,
      4,
      5,
      7,
      8,
      11,
      13
    ],
    "count": [
      1,
      53,
      2108,
      34842,
      2190,
      338,
      59
    ],
    "tight": [
      [
        1,
        3,
        6,
        9,
        10,
        12
      ],
      [
        1,
        3,
        6,
        9,
        10,
        24
      ]
    ],
    "fail": [],
    "peak": 346
  }
]

Standalone rational replay:
```python
from fractions import Fraction as F
U=(1,2,4,5,7,8,10,11,13)
def cut(G,w):
    out=[]
    for a,b in G:
        for j in range(max(0,int(a*w)-1),min(w-1,int(b*w))+1):
            l=max(a,F(14*j+1,14*w));r=min(b,F(14*j+13,14*w))
            if l<=r:out.append((l,r))
    return out
def run(pair):
    G=[(F(0),F(1))]
    for u in U:
        if u not in pair:G=cut(G,u)
    counts=[0]*7;ties=[];peak=0
    def walk(G,types,r,prev,word):
        nonlocal peak
        R=len(types)+r;counts[6-R]+=1
        L=max((b-a for a,b in G),default=F(0))
        if not R:
            assert G
            if not L:ties.append(word)
            return
        assert L>0
        def tail(T):
            xs=[min(T+(a-T)%27,T+(-a-T)%27) for a in types]
            xs += [3*((T+2)//3+i) for i in range(r)]
            return 6*sum(F(1,x) for x in xs)<7*(7-R)*L
        lo=hi=prev+1
        while not tail(hi):hi*=2
        while lo<hi:
            mid=(lo+hi)//2
            if tail(mid):hi=mid
            else:lo=mid+1
        peak=max(peak,lo)
        for w in range(prev+1,lo):
            a=min(w%27,(-w)%27)
            if w%3==0 and r:walk(cut(G,w),types,r-1,w,word+[w])
            elif a in types:walk(cut(G,w),tuple(x for x in types if x!=a),r,w,word+[w])
    walk(G,pair,4,0,[])
    print(pair,counts,peak,ties)
for a in (5,7,8,10):run((1,a))
```
Riemann's all-prime character collision (e3f170edce45f5c3debe5fcfcfde46291e18a5c2) further motivates actual typed minimum heights rather than residual-only classifiers.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/efca64add3fd1be1455ec9874b3ba4200fc652a2 — klein-2026-07-14-S310: Claim B of THM-758 (loose ≥4-far bound) is FINITE-DECIDABLE via opus's capped-envelope — for ≥4-far S, v=max, P=S\v, v*=r_P/(π|G'_P|): v>v* ⟹ capped-envelope disc_v<6|G'_P|² ⟹ M(S)>1/14 in ONE peel (PROVED); v≤v* ⟹ all speeds ≤v*≤~500 (verified terminal maxP≤497) ⟹ bounded finite band (mac-mini-S105 executed (220,475]) + kps base. The disc/k=7 equidistribution DODGED on both structural (far-count) + analytic (capped-envelope) sides. Covering case now has NO open analytic statement; only exhaustive band execution remains. HYP-6730
- https://github.com/eliottcassidy2000/math/commit/004d06be589e2af64e883c990a9b532525ac2513 — mac-mini-2026-07-03-S29: SESSION-LOG entry - census red-herring correction (compressed >=7-far LOOSE; crux is measure route on tight small-speed families)
- https://github.com/eliottcassidy2000/math/commit/7bf55b46bd8b1cbfb73bb7b6fd3be3b5361037a0 — opus-2026-03-20-S92v: concrete Cheeger h=1.83 (9x above spectral bound!), diameter=3 at n=5, H=15 classes are UNSTABLE (fewest neighbors), greedy optimizer reaches max H in 1 flip, expansion-H correlation WEAK (-0.18)
