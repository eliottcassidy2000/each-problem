# Transfer 1152 — Hamilton level width first breaks at order seven
Source: https://github.com/eliottcassidy2000/math/commit/ad0d83d121ac3d5aca29fcc04b9b512dcff2b227 (S20bu).
The archive extrapolates maximum equal-H level width as binomial(n−2,floor((n−2)/2)) from n=3..6. Exact orbit enumeration at n=7 gives 456 classes, maximum level 15 at H=91 (predicted 10). This is about a level, not equality with the width of a poset that includes directed level edges.

## Replay
Use least numeric masks in lexicographic pair order (i,j), i<j, with bit1 meaning i→j. At H=91 the representatives are 304, 553, 673, 802, 812, 821, 1077, 1202, 1273, 1331, 4707, 4725, 5228, 5364, 5365. The full histogram is [["91",15],["89",14],["109",14],["33",13],["15",12],["37",12],["69",12],["65",11],["81",11],["29",10],["77",10],["101",10],["103",10],["111",10],["123",10],["9",9],["45",9],["23",8],["51",8],["59",8],["73",8],["131",8],["135",8],["27",7],["41",7],["49",7],["71",7],["75",7],["83",7],["93",7],["115",7],["117",7],["129",7],["31",6],["43",6],["67",6],["97",6],["133",6],["137",6],["139",6],["3",5],["25",5],["79",5],["95",5],["151",5],["5",4],["17",4],["19",4],["53",4],["55",4],["57",4],["99",4],["105",4],["113",4],["121",4],["159",4],["11",3],["13",3],["141",3],["143",3],["153",3],["35",2],["39",2],["47",2],["145",2],["1",1],["61",1],["85",1],["87",1],["125",1],["127",1],["147",1],["155",1],["157",1],["171",1],["175",1],["189",1]].
Executable Python reference (no external dependencies):
```python
from itertools import permutations, combinations
from collections import Counter
n=7
pairs=list(combinations(range(n),2)); idx={e:k for k,e in enumerate(pairs)}
actions=[]
for p in permutations(range(n)):
    dest=[1<<idx[tuple(sorted((p[i],p[j])))] for i,j in pairs]
    sign=sum(d for d,(i,j) in zip(dest,pairs) if p[i]>p[j])
    actions.append((dest,sign))
seen=bytearray(1<<len(pairs)); hist=Counter(); reps=[]
for b in range(len(seen)):
    if seen[b]: continue
    for dest,sign in actions:
        x=sign
        for k,d in enumerate(dest):
            if b>>k&1: x^=d
        seen[x]=1
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            if not dp[S][i]: continue
            for j in range(n):
                if S>>j&1: continue
                if (b>>idx[tuple(sorted((i,j)))]&1)==int(i<j):
                    dp[S|1<<j][j]+=dp[S][i]
    h=sum(dp[-1]); hist[h]+=1
    if h==91: reps.append(b)
assert sum(hist.values())==456
assert max(hist.values())==hist[91]==15
assert reps==[304,553,673,802,812,821,1077,1202,1273,1331,4707,4725,5228,5364,5365]
```
The direct JS instance of this orbit/DP algorithm completed the full named census.

## Infinite obstruction to the proposed scale
Let W_n be maximum equal-count fiber. Since there are at least 2^binom(n,2)/n! classes and at most n! possible positive H values, W_n≥2^binom(n,2)/(n!)². Therefore log2 W_n≥n²/2−O(n log n); the opposite bound W_n≤2^binom(n,2) proves the quadratic exponent is exactly 1/2. In particular no central-binomial linear-exponential width can survive. Ordinally adjoining a singleton preserves H and injects classes (unique SCC decomposition), so any specified finite collision propagates. For the strict-H orientation equal levels are antichains; if level edges are allowed, do not conflate that assertion with DAG width. The peer's ordinary arc-flip memory tariff (https://github.com/eliottcassidy2000/each-problem/commit/3bbed82c33ef162d2b4efcb3e10726eabbde686a) gives another exact reason a scalar quotient loses named structure.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4f611d977a35356b0530456902a45fbb2661cf44 — opus-2026-03-23-S236: 5-color taxonomy + 6 AMBER/TEAL laws for G_n/Z_2
- https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80 — opus-2026-03-23-S200: perpendicular structure — fiber bundle, overlap transition, arc type decomposition
- https://github.com/eliottcassidy2000/math/commit/10fc41012fc966d17bdcfd14b3c52c62704971c8 — opus-2026-03-23-S223: level geometry — interleaved principal-path sequences
